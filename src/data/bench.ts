/**
 * Kex against Erlang, Elixir and Gleam, from bench.kex.run's raw session data.
 *
 * Read from GitHub at build time (like `latestRelease`), so the daily deploy
 * carries the night's session without anyone editing copy. The numbers use
 * bench.kex.run's own method (kexhq/bench, tools/report.kex):
 *
 * - each round pairs Kex with the other runtime: ratio = kex / other;
 * - a benchmark's ratio is the median of its round ratios;
 * - `startup` is judged by process time, every other benchmark by kernel time;
 * - a session whose frozen Erlang control varies more than 3% (coefficient
 *   of variation) is unreliable and is never the headline.
 *
 * The suite figure is the geometric mean of the benchmark ratios.
 *
 * Gleam joined the suite after the others, so older sessions lack it. It
 * counts in a session only when every benchmark has it, so its average covers
 * the same programs as the others'.
 */

const RESULTS_API = "https://api.github.com/repos/kexhq/bench/contents/results";
const RAW = "https://raw.githubusercontent.com/kexhq/bench/main/results";
export const BENCH_SITE = "https://bench.kex.run";

/** How many recent sessions the trend shows. */
const TREND_SESSIONS = 14;
const MAX_CONTROL_SPREAD = 0.03;
const PROCESS_TIMED = new Set(["startup"]);

export type Rival = "erlang" | "elixir" | "gleam";
/** The first is what the chart shows until the visitor picks another. */
const RIVALS: Rival[] = ["elixir", "erlang", "gleam"];

/** The rivals a session measured. */
export const rivalsIn = (session: SessionSummary): Rival[] =>
  RIVALS.filter((rival) => session[rival] !== undefined);

export interface BenchmarkRatio {
  benchmark: string;
  /** kex time / rival time: below 1 means Kex is faster. */
  erlang: number;
  elixir: number;
  gleam?: number;
}

export interface SessionSummary {
  date: string;
  kexVersion: string;
  reliable: boolean;
  /** Geometric mean over the suite of kex / rival. */
  erlang: number;
  elixir: number;
  gleam?: number;
  benchmarks: BenchmarkRatio[];
}

export interface BenchData {
  /** The newest reliable session. */
  latest: SessionSummary;
  /** Reliable sessions, oldest first, ending with `latest`. */
  trend: { date: string; erlang: number; elixir: number; gleam?: number }[];
  live: boolean;
}

interface Sample {
  round: number;
  kernelNs: number;
  processNs: number;
}
interface Session {
  session: { date: string };
  implementations: { implementation: string; version: string }[];
  results: { benchmark: string; implementation: string; samples: Sample[] }[];
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const geomean = (xs: number[]) =>
  Math.exp(xs.reduce((sum, x) => sum + Math.log(x), 0) / xs.length);

function spread(values: number[]): number | undefined {
  if (values.length < 2) return undefined;
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const variance =
    values.reduce((a, v) => a + (v - mean) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance) / mean;
}

export function summarize(data: Session): SessionSummary | undefined {
  const runs = new Map<string, Sample[]>();
  for (const r of data.results) runs.set(`${r.benchmark}|${r.implementation}`, r.samples);

  const control = (runs.get("control|erlang") ?? []).map((s) => s.kernelNs);
  const controlSpread = spread(control);

  const ratio = (benchmark: string, rival: Rival): number | undefined => {
    const kex = runs.get(`${benchmark}|kex@head`);
    const other = runs.get(`${benchmark}|${rival}`);
    if (!kex || !other) return undefined;
    const time = (s: Sample) => (PROCESS_TIMED.has(benchmark) ? s.processNs : s.kernelNs);
    const byRound = new Map(other.map((s) => [s.round, time(s)]));
    const paired = kex.flatMap((s) => {
      const o = byRound.get(s.round);
      return o && o > 0 ? [time(s) / o] : [];
    });
    return paired.length ? median(paired) : undefined;
  };

  const names = [...new Set(data.results.map((r) => r.benchmark))]
    .filter((b) => b !== "control")
    .sort();
  const benchmarks = names.flatMap((benchmark) => {
    const erlang = ratio(benchmark, "erlang");
    const elixir = ratio(benchmark, "elixir");
    return erlang && elixir ? [{ benchmark, erlang, elixir, gleam: ratio(benchmark, "gleam") }] : [];
  });
  if (benchmarks.length === 0) return undefined;
  const gleam = benchmarks.flatMap((b) => b.gleam ?? []);

  const version =
    data.implementations.find((i) => i.implementation === "kex@head")?.version ?? "";
  return {
    date: data.session.date,
    kexVersion: version.match(/kex (\S+)/)?.[1] ?? version,
    reliable: controlSpread !== undefined && controlSpread <= MAX_CONTROL_SPREAD,
    erlang: geomean(benchmarks.map((b) => b.erlang)),
    elixir: geomean(benchmarks.map((b) => b.elixir)),
    gleam: gleam.length === benchmarks.length ? geomean(gleam) : undefined,
    benchmarks,
  };
}

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json() as Promise<T>;
}

let cached: Promise<BenchData> | undefined;

/** The bench numbers, fetched once per build. */
export function benchData(): Promise<BenchData> {
  cached ??= load().catch((error) => {
    console.warn(`[bench] using the fallback numbers: ${error}`);
    return FALLBACK;
  });
  return cached;
}

async function load(): Promise<BenchData> {
  const listing = await fetchJson<{ name: string }[]>(RESULTS_API, {
    headers: { accept: "application/vnd.github+json" },
  });
  const files = listing
    .map((f) => f.name)
    .filter((n) => /^\d{4}-\d{2}-\d{2}-github-.*\.json$/.test(n))
    .sort()
    .slice(-TREND_SESSIONS);

  const sessions = (
    await Promise.all(
      files.map(async (name) => {
        try {
          return summarize(await fetchJson<Session>(`${RAW}/${name}`));
        } catch {
          return undefined; // one bad file costs one point, not the section
        }
      }),
    )
  ).filter((s): s is SessionSummary => s?.reliable === true);

  const latest = sessions.at(-1);
  if (!latest) throw new Error("no reliable session");
  return {
    latest,
    trend: sessions.map(({ date, erlang, elixir, gleam }) => ({ date, erlang, elixir, gleam })),
    live: true,
  };
}

/**
 * Safety net for an offline build: the 2027-01-02 session (kex 0.5.0-alpha.1,
 * control spread 1.5%). Refresh it when the live numbers move a lot.
 */
const FALLBACK: BenchData = {
  live: false,
  latest: {
    date: "2027-01-02",
    kexVersion: "0.5.0-alpha.1",
    reliable: true,
    erlang: 0.979,
    elixir: 0.854,
    gleam: 0.713,
    benchmarks: [
      { benchmark: "binary-parse", erlang: 1.54, elixir: 1.65, gleam: 1.43 },
      { benchmark: "binary-trees", erlang: 1.08, elixir: 1.01, gleam: 1 },
      { benchmark: "fannkuch-redux", erlang: 0.8, elixir: 0.87, gleam: 0.64 },
      { benchmark: "interpreter", erlang: 1.5, elixir: 1.35, gleam: 1 },
      { benchmark: "json-roundtrip", erlang: 0.99, elixir: 1.07, gleam: 0.69 },
      { benchmark: "map-heavy", erlang: 0.95, elixir: 1.01, gleam: 0.96 },
      { benchmark: "nbody", erlang: 0.68, elixir: 0.41, gleam: 0.54 },
      { benchmark: "parallel-map", erlang: 0.94, elixir: 0.96, gleam: 1 },
      { benchmark: "pidigits", erlang: 1, elixir: 1.01, gleam: 1 },
      { benchmark: "pipeline", erlang: 0.73, elixir: 0.22, gleam: 0.11 },
      { benchmark: "process-ring", erlang: 0.99, elixir: 1, gleam: 0.9 },
      { benchmark: "regex-redux", erlang: 1.08, elixir: 1.09, gleam: 1.01 },
      { benchmark: "server-calls", erlang: 1.34, elixir: 1.34, gleam: 1.04 },
      { benchmark: "spectral-norm", erlang: 0.48, elixir: 0.49, gleam: 0.35 },
      { benchmark: "startup", erlang: 1.25, elixir: 0.82, gleam: 1.26 },
      { benchmark: "string-build", erlang: 0.94, elixir: 0.72, gleam: 0.3 },
    ],
  },
  trend: [
    { date: "2026-12-20", erlang: 0.992, elixir: 0.839 },
    { date: "2026-12-21", erlang: 0.91, elixir: 0.769 },
    { date: "2026-12-22", erlang: 0.825, elixir: 0.681 },
    { date: "2026-12-23", erlang: 0.91, elixir: 0.742 },
    { date: "2026-12-24", erlang: 0.916, elixir: 0.744 },
    { date: "2026-12-25", erlang: 0.889, elixir: 0.744 },
    { date: "2026-12-26", erlang: 0.877, elixir: 0.724 },
    { date: "2026-12-27", erlang: 0.899, elixir: 0.753 },
    { date: "2026-12-28", erlang: 0.885, elixir: 0.715 },
    { date: "2026-12-30", erlang: 1.042, elixir: 0.91, gleam: 0.765 },
    { date: "2026-12-31", erlang: 1.11, elixir: 0.952, gleam: 0.8 },
    { date: "2027-01-01", erlang: 1.08, elixir: 0.926, gleam: 0.779 },
    { date: "2027-01-02", erlang: 0.979, elixir: 0.854, gleam: 0.713 },
  ],
};

/** "9% faster" / "3% slower" / "level", from a kex / rival ratio. */
export function speedPhrase(ratio: number): { amount: string; word: string } {
  if (ratio < 1) {
    const pct = Math.round((1 / ratio - 1) * 100);
    if (pct >= 1) return { amount: `${pct}%`, word: "faster" };
  } else {
    const pct = Math.round((ratio - 1) * 100);
    if (pct >= 1) return { amount: `${pct}%`, word: "slower" };
  }
  return { amount: "Level", word: "with" };
}
