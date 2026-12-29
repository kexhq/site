import type { Key } from "~/i18n";

/**
 * Kex beside the other BEAM languages, for the homepage's table. The rows
 * about mistakes were tried in each compiler: Kex 0.4.0, Gleam 1.19.2, the
 * Elixir release in the caption and Erlang/OTP 29. Try them again before
 * changing a cell.
 */
export const LANGUAGES = ["Kex", "Gleam", "Elixir", "Erlang"] as const;

export interface LanguageRow {
  label: Key;
  /** One per language, in the order of LANGUAGES. */
  cells: [Key, Key, Key, Key];
}

export const LANGUAGE_ROWS: LanguageRow[] = [
  { label: "home.versus.syntax", cells: ["home.versus.ruby", "home.versus.rust", "home.versus.rubyLoosely", "home.versus.prolog"] },
  { label: "home.versus.types", cells: ["home.versus.static", "home.versus.static", "home.versus.gradual", "home.versus.dynamic"] },
  { label: "home.versus.wrongType", cells: ["home.versus.compileError", "home.versus.compileError", "home.versus.warningWhenCertain", "home.versus.crash"] },
  { label: "home.versus.missingCase", cells: ["home.versus.compileError", "home.versus.compileError", "home.versus.crash", "home.versus.crash"] },
  { label: "home.versus.sideEffects", cells: ["home.versus.foul", "home.versus.notMarked", "home.versus.notMarked", "home.versus.notMarked"] },
  { label: "home.versus.wrongMessage", cells: ["home.versus.compileError", "home.versus.compileError", "home.versus.notChecked", "home.versus.notChecked"] },
  { label: "home.versus.deadServer", cells: ["home.versus.returnsResult", "home.versus.callerCrashes", "home.versus.callerCrashes", "home.versus.callerCrashes"] },
  { label: "home.versus.bitPatterns", cells: ["home.versus.no", "home.versus.yes", "home.versus.yes", "home.versus.yes"] },
  { label: "home.versus.compileTime", cells: ["home.versus.compiledBlocks", "home.versus.no", "home.versus.macros", "home.versus.macros"] },
  { label: "home.versus.compilesTo", cells: ["home.versus.beam", "home.versus.beamAndJavaScript", "home.versus.beam", "home.versus.beam"] },
  { label: "home.versus.packages", cells: ["home.versus.gitWithTey", "home.versus.hex", "home.versus.hex", "home.versus.hex"] },
  { label: "home.versus.stableSince", cells: ["home.versus.notYet", "home.versus.year2024", "home.versus.year2014", "home.versus.the1990s"] },
];
