/**
 * Build-time syntax highlighting for every code window on the site.
 *
 * Kex is highlighted with the language's own TextMate grammar, copied from
 * the VS Code extension (see grammars/SOURCE for the commit), so new syntax
 * shows up here when the grammar is re-synced rather than when someone
 * remembers to edit a keyword list. Elixir, Erlang and Gleam use Shiki's
 * bundled grammars. They all share one theme, built from the site's code colours.
 */
import { createHighlighter, type HighlighterGeneric, type ThemeRegistration } from "shiki";
import kexGrammar from "./grammars/kex.tmLanguage.json";

const C = {
  fg: "#e9e0cf",
  comment: "#94876a",
  keyword: "#f0c987",
  type: "#e6a960",
  string: "#c9e0a0",
  number: "#ffc18a",
  fn: "#ffe0a0",
  op: "#d8b878",
  punct: "#a89a78",
  field: "#f0e8d4",
};

const theme: ThemeRegistration = {
  name: "kex-site",
  type: "dark",
  colors: { "editor.background": "#00000000", "editor.foreground": C.fg },
  settings: [
    { settings: { foreground: C.fg } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: C.comment, fontStyle: "italic" } },
    { scope: ["keyword", "storage", "keyword.control", "keyword.other"], settings: { foreground: C.keyword } },
    { scope: ["keyword.operator", "punctuation.separator.arrow"], settings: { foreground: C.op } },
    { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class", "entity.name.type.class.module", "entity.name.type.module"], settings: { foreground: C.type } },
    { scope: ["entity.name.function", "support.function", "meta.function-call entity.name.function"], settings: { foreground: C.fn } },
    { scope: ["string", "string.regexp", "punctuation.definition.string"], settings: { foreground: C.string } },
    { scope: ["constant.numeric", "constant.language", "constant.character.escape", "punctuation.definition.template-expression"], settings: { foreground: C.number } },
    { scope: ["constant.other.symbol", "constant.other.symbol.hashkey"], settings: { foreground: C.type } },
    { scope: ["variable.language", "variable.other.readwrite.instance", "variable.other.member", "entity.other.attribute-name", "variable.other.constant"], settings: { foreground: C.field } },
    { scope: ["meta.embedded.expression"], settings: { foreground: C.fg } },
    { scope: ["punctuation", "meta.brace", "punctuation.section", "punctuation.separator"], settings: { foreground: C.punct } },
  ],
};

export type Lang = "kex" | "elixir" | "erlang" | "gleam" | "shellscript";

let highlighter: Promise<HighlighterGeneric<Lang, "kex-site">> | undefined;
const load = () =>
  (highlighter ??= createHighlighter({
    themes: [theme],
    langs: ["elixir", "erlang", "gleam", "shellscript", { ...(kexGrammar as object), name: "kex" } as never],
  }) as unknown as Promise<HighlighterGeneric<Lang, "kex-site">>);

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Highlighted HTML for the inside of a <code> element (no <pre> wrapper). */
export async function highlight(code: string, lang: Lang = "kex"): Promise<string> {
  const h = await load();
  const { tokens } = h.codeToTokens(code, { lang, theme: "kex-site" });
  return tokens
    .map((line) =>
      line
        .map((t) => {
          const italic = t.fontStyle && t.fontStyle & 1 ? "font-style:italic;" : "";
          const color = t.color && t.color.toLowerCase() !== C.fg ? `color:${t.color};` : "";
          return color || italic ? `<span style="${color}${italic}">${esc(t.content)}</span>` : esc(t.content);
        })
        .join(""),
    )
    .join("\n");
}
