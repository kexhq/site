// The playground editor + run loop. Monaco on the left, plain-text stdout on
// the right; the same wasm interpreter the REPL uses runs the whole buffer on
// demand (Cmd/Ctrl+Enter or the Run button).
//
// Two pieces are loaded lazily and only on this page:
//
//   - monaco-editor (with its editor worker wired through Vite's `?worker`
//     import) — the worker import MUST run before any monaco code touches
//     `self.MonacoEnvironment`, so we set it up at the top of `loadMonaco()`
//     rather than at module top-level, keeping Monaco off the critical path
//     for every other page on the site.
//
//   - /kex-repl/index.mjs, the wasm bundle, via the same `new Function`
//     native-import trick as src/lib/repl.ts. See that file for why this
//     can't be a normal static import (Vite would rewrite it into a
//     `?import`-suffixed request that the static asset under public/ can't
//     answer).
import type * as Monaco from "monaco-editor";
import {
  registerKexLanguage,
  defineKexTheme,
  KEX_LANGUAGE_ID,
} from "~/lib/kex-monaco";
import { tc } from "~/i18n/client";

const nativeImport: (specifier: string) => Promise<any> = new Function(
  "specifier",
  "return import(specifier)",
) as (specifier: string) => Promise<any>;

/** What the package's `check` answers, as `kex -C --json` in the terminal. */
interface KexDiagnostic {
  severity: "error" | "warning";
  file: string;
  line: number;
  column: number;
  message: string;
  code?: string;
  url?: string;
  startOffset?: number;
  endOffset?: number;
  labels?: (Pick<KexDiagnostic, "file" | "line" | "column" | "startOffset" | "endOffset"> & { message: string })[];
}

export interface PlaygroundHandle {
  destroy(): void;
  /** Runs the current buffer through the interpreter, replaces the output pane. */
  run(): Promise<void>;
  /**
   * Replaces the editor's contents. Pass `{ silent: true }` for programmatic
   * loads (e.g. picking an example) — suppresses the next `onEdit` callback so
   * the caller can decide separately whether to update the share hash and/or
   * overwrite the saved draft. Default (`silent: false`) fires `onEdit`
   * exactly like a user keystroke.
   */
  setValue(code: string, opts?: { silent?: boolean }): void;
  getValue(): string;
  /** Clears the output pane only. */
  clearOutput(): void;
}

export interface PlaygroundOptions {
  editorContainer: HTMLElement;
  outputEl: HTMLElement;
  statusEl: HTMLElement;
  initialCode: string;
  /** Fired (debounced) when the editor's content changes due to user input
     (not programmatic setValue). The page closes over its own active-tab
     state to decide what to do with the new code — typically: update the
     active saved program in the store, and always refresh the URL hash. */
  onEdit?: (code: string) => void;
}

export const STARTER_CODE = `main do
  let who = "world"
  IO.printLine("Hello, \${who}!")
  IO.printLine((1..10).reduce(0, ~(+)))
end
`;

// Matches ANSI CSI sequences (color, cursor moves, etc.) so we can render
// the interpreter's output as plain text. The wasm REPL emits these to drive
// xterm.js; the playground strips them rather than spinning up a second
// terminal, which keeps the output pane light and selectable.
const ANSI_RE = /\x1b\[[0-9;]*[A-Za-z]/g;

function stripAnsi(s: string): string {
  return s.replace(ANSI_RE, "");
}

/**
 * The interpreter only knows what a `using` brings in from the next eval on,
 * so the ones at the top of a program are evaluated first. They are blanked
 * rather than removed, which keeps line numbers in errors right.
 */
function splitUsing(src: string): [imports: string, program: string] {
  const lines = src.split("\n");
  const imports: string[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^using\s/.test(lines[i])) {
      imports.push(lines[i]);
      lines[i] = "";
    } else if (!/^\s*(#.*)?$/.test(lines[i])) break;
  }
  return [imports.join("\n"), lines.join("\n")];
}

/**
 * The interpreter takes a program for definitions only if it starts with one.
 * After a comment, a blank line or a constant it wraps the whole text in a
 * `main`, and the functions in it are lost. So a program with a `main` gets a
 * definition in front: in place of its first line if that says nothing, else
 * on a line of its own, which `shift` takes off the line numbers again.
 */
function startWithDefinition(program: string): [program: string, shift: number] {
  if (!/^[ \t]*main\b/m.test(program) || /^(foul|module|type|record|make)\b/.test(program)) return [program, 0];
  const start = "foul playgroundStart() = ()";
  if (/^\s*(#.*)?(\n|$)/.test(program)) return [program.replace(/^.*/, start), 0];
  return [`${start}\n${program}`, 1];
}

const shiftLines = (out: string, shift: number) =>
  shift ? out.replace(/(<stdin>:)(\d+)/g, (_, at, line) => `${at}${Number(line) - shift}`) : out;

/**
 * Everything printed, then whatever else eval() reported: an error, or, for a
 * program that printed nothing, the `=> value` of its last expression.
 */
function joinOutput(printed: { text: string; err: boolean }[], result: string): string {
  const all = printed.map((p) => p.text).join("\n");
  const stdout = printed.filter((p) => !p.err).map((p) => `${p.text}\n`).join("");
  if (!result.startsWith(stdout)) return result;
  const rest = result.slice(stdout.length);
  if (!all) return rest;
  return stripAnsi(rest).startsWith("=> ") ? all : `${all}\n${rest}`;
}

// Monaco is a heavy import; load it once per page (a Playground is a singleton
// by design) and reuse the promise for any speculative re-mounts.
let monacoPromise: Promise<typeof Monaco> | null = null;
async function loadMonaco(): Promise<typeof Monaco> {
  if (!monacoPromise) {
    monacoPromise = (async () => {
      // Wire the editor worker before any monaco code reads MonacoEnvironment.
      // We deliberately don't load language-specific workers (json/css/ts) —
      // kex is just a Monarch tokenizer, the core worker is all we need.
      const { default: EditorWorker } = await import(
        "monaco-editor/esm/vs/editor/editor.worker?worker"
      );
      (self as unknown as { MonacoEnvironment: unknown }).MonacoEnvironment = {
        getWorker() {
          return new EditorWorker();
        },
      };
      const monaco = await import("monaco-editor");
      registerKexLanguage(monaco);
      defineKexTheme(monaco);
      return monaco;
    })();
  }
  return monacoPromise;
}

export async function mountPlayground(
  opts: PlaygroundOptions,
): Promise<PlaygroundHandle> {
  const [monaco, { Kex }] = await Promise.all([
    loadMonaco(),
    nativeImport("/kex-repl/index.mjs").then((m: any) => m),
  ]);

  const createSession = async () => {
    // What the program prints, in order. eval() returns stdout only, and
    // IO.inspect writes to stderr.
    const printed: { text: string; err: boolean }[] = [];
    const kex = await Kex.create({
      print: (text: string) => printed.push({ text, err: false }),
      printErr: (text: string) => printed.push({ text, err: true }),
    });
    return { kex, printed };
  };
  // Every run gets a session of its own: a session keeps the functions of a
  // `make` block, so an edited one would go on running as it was. Creating
  // one takes most of a second, so the next is made ahead of time.
  let next: ReturnType<typeof createSession> | null = createSession();
  await next;
  const prepareNext = () => {
    if (next) return;
    const made = (next = createSession());
    // If that fails, the next run tries again and shows the error.
    made.catch(() => {
      if (next === made) next = null;
    });
  };

  const editor = monaco.editor.create(opts.editorContainer, {
    value: opts.initialCode,
    language: KEX_LANGUAGE_ID,
    theme: "kex-dark",
    fontFamily:
      'ui-monospace, SFMono-Regular, Menlo, Consolas, "JetBrains Mono", monospace',
    fontSize: 14,
    fontLigatures: false,
    lineHeight: 1.7,
    tabSize: 2,
    automaticLayout: true,
    minimap: { enabled: false },
    scrollBeyondLastLine: false,
    smoothScrolling: true,
    cursorBlinking: "smooth",
    padding: { top: 16, bottom: 16 },
    renderWhitespace: "selection",
    fixedOverflowWidgets: true,
  });

  // Debounce external side-effects of editing (URL hash update + localStorage
  // persistence). The editor itself stays instant; only the slower work is
  // throttled. `suppressNextEdit` lets `setValue({ silent: true })` swap the
  // buffer without triggering persistence — used by the examples dropdown so
  // previewing an example doesn't overwrite the user's saved draft.
  let editTimer: ReturnType<typeof setTimeout> | null = null;
  let suppressNextEdit = false;
  editor.onDidChangeModelContent(() => {
    markErrors("");
    checkSoon();
    if (suppressNextEdit) {
      suppressNextEdit = false;
      return;
    }
    if (!opts.onEdit) return;
    if (editTimer) clearTimeout(editTimer);
    editTimer = setTimeout(() => {
      opts.onEdit?.(editor.getValue());
      editTimer = null;
    }, 400);
  });

  opts.statusEl.textContent = tc("client.ready");

  // From where a diagnostic says it is to where it ends, or to the end of the
  // word there. `check` counts offsets as JavaScript does.
  const rangeOf = (at: Pick<KexDiagnostic, "line" | "column" | "startOffset" | "endOffset">) => {
    const model = editor.getModel()!;
    const start = at.startOffset === undefined
      ? model.validatePosition({ lineNumber: at.line, column: at.column })
      : model.getPositionAt(at.startOffset);
    let end = at.endOffset === undefined ? start : model.getPositionAt(at.endOffset);
    if (end.lineNumber === start.lineNumber && end.column === start.column) {
      end = { lineNumber: start.lineNumber, column: model.getWordAtPosition(start)?.endColumn ?? start.column + 1 } as typeof end;
    }
    return {
      startLineNumber: start.lineNumber,
      startColumn: start.column,
      endLineNumber: end.lineNumber,
      endColumn: end.column,
    };
  };

  const markDiagnostics = (found: KexDiagnostic[]) => {
    const model = editor.getModel()!;
    const here = (at: { file: string }) => at.file === "<stdin>";
    monaco.editor.setModelMarkers(model, "kex-check", found.filter(here).map((d) => ({
      ...rangeOf(d),
      severity: d.severity === "error" ? monaco.MarkerSeverity.Error : monaco.MarkerSeverity.Warning,
      message: d.message,
      code: d.code && d.url ? { value: d.code, target: monaco.Uri.parse(d.url) } : d.code,
      relatedInformation: d.labels?.filter(here).map((label) => ({
        ...rangeOf(label),
        resource: model.uri,
        message: label.message,
      })),
    })));
  };

  // Checks the program once typing pauses. One with a `compiled` block is only
  // checked by Run: checking runs the block, and a half-written one could keep
  // the page busy.
  let checkTimer: ReturnType<typeof setTimeout> | null = null;
  const checkSoon = () => {
    if (checkTimer) clearTimeout(checkTimer);
    checkTimer = setTimeout(async () => {
      checkTimer = null;
      const src = editor.getValue();
      if (src.trim().length === 0 || /\bcompiled\b/.test(src)) return markDiagnostics([]);
      // A program is running; the next session comes after it.
      if (!next) return checkSoon();
      try {
        const found = await (await next).kex.check(src);
        if (editor.getModel() && editor.getValue() === src) markDiagnostics(found);
      } catch {
        // Run shows what is wrong with the interpreter.
      }
    }, 400);
  };
  checkSoon();

  // Underlines the places an output names, as `<stdin>:2:3: message`.
  const markErrors = (out: string) => {
    const model = editor.getModel()!;
    const markers = [...out.matchAll(/<stdin>:(\d+):(\d+): (.*)/g)].flatMap(([, l, c, message]) => {
      const lineNumber = Number(l);
      if (lineNumber < 1 || lineNumber > model.getLineCount()) return [];
      const column = Math.min(Number(c), model.getLineMaxColumn(lineNumber));
      const word = model.getWordAtPosition({ lineNumber, column });
      return [{
        severity: monaco.MarkerSeverity.Error,
        message,
        startLineNumber: lineNumber,
        startColumn: column,
        endLineNumber: lineNumber,
        endColumn: word?.endColumn ?? column + 1,
      }];
    });
    monaco.editor.setModelMarkers(model, "kex", markers);
    if (markers[0]) editor.revealLineInCenterIfOutsideViewport(markers[0].startLineNumber);
  };

  const renderOutput = (text: string, isError = false) => {
    const stripped = stripAnsi(text).replace(/\n$/, "");
    // textContent (not innerHTML) — program output must never be parsed as
    // HTML, and the pane re-flows fine with whitespace: pre-wrap.
    opts.outputEl.textContent = stripped.length > 0 ? stripped : tc("client.noOutput");
    opts.outputEl.dataset.state = isError ? "error" : "ok";
  };

  const run = async () => {
    const src = editor.getValue();
    if (src.trim().length === 0) {
      renderOutput(tc("client.emptyProgram"));
      return;
    }
    opts.statusEl.textContent = tc("client.running");
    const taken = next ?? createSession();
    next = null;
    try {
      const { kex: session, printed } = await taken;
      // Refused as `kex` refuses it in the terminal: with an error, it doesn't run.
      const found: KexDiagnostic[] = await session.check(src);
      markDiagnostics(found);
      const errors = found.filter((d) => d.severity === "error");
      if (errors.length > 0) {
        renderOutput(errors.map((d) =>
          `${d.file === "<stdin>" ? "" : `${d.file}:`}${d.line}:${d.column}: ${d.code ? `[${d.code}]: ` : ""}Error, ${d.message}`,
        ).join("\n"), true);
        editor.revealLineInCenterIfOutsideViewport(errors[0].line);
        opts.statusEl.textContent = tc("client.ready");
        return;
      }
      const [imports, program] = splitUsing(src);
      if (imports) await session.eval(imports);
      const [source, shift] = startWithDefinition(program);
      const out = joinOutput(printed, shiftLines(await session.eval(source), shift));
      // The interpreter routes compile-time / parse errors through the same
      // result channel, so we can't reliably tell success from failure by
      // return value alone. Treat anything that looks like a kex error
      // report (a line beginning with "error:", "Error" or "[KEXEP-0066]: Error") as the error
      // state purely for pane coloring.
      const looksLikeError =
        /(^|\n)\s*(\[KEX\w+-\d+\]: )?(error|Error|ParseError|TypeError)\b/.test(stripAnsi(out));
      renderOutput(out, looksLikeError);
      markErrors(looksLikeError ? stripAnsi(out) : "");
      opts.statusEl.textContent = tc("client.ready");
    } catch (err) {
      renderOutput(String(err instanceof Error ? err.message : err), true);
      opts.statusEl.textContent = tc("client.error");
    } finally {
      taken.then(({ kex }) => kex.destroy()).catch(() => {});
      prepareNext();
    }
  };

  const setValue = (code: string, setValueOpts: { silent?: boolean } = {}) => {
    // `executeEdits` is Monaco's standard "replace the whole buffer" gesture.
    // It fires `onDidChangeModelContent` like a real keystroke; we suppress
    // the resulting `onEdit` callback when the caller asked for a silent load
    // so the URL hash / localStorage are left untouched for the caller to
    // decide about.
    if (setValueOpts.silent) suppressNextEdit = true;
    editor.executeEdits("playground", [
      {
        range: editor.getModel()!.getFullModelRange(),
        text: code,
        forceMoveMarkers: true,
      },
    ]);
    editor.focus();
  };

  const getValue = () => editor.getValue();

  const clearOutput = () => {
    opts.outputEl.textContent = "";
    opts.outputEl.dataset.state = "idle";
  };

  const destroy = () => {
    if (editTimer) clearTimeout(editTimer);
    if (checkTimer) clearTimeout(checkTimer);
    next?.then(({ kex }) => kex.destroy()).catch(() => {});
    editor.dispose();
  };

  window.addEventListener("pagehide", destroy, { once: true });

  return { destroy, run, setValue, getValue, clearOutput };
}
