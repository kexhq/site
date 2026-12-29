// Registers a "kex" language with Monaco: a Monarch tokenizer, and a theme in
// the colors the code samples have (~/lib/shiki.ts), so the playground editor
// looks like every other code block on the site.
import type * as Monaco from "monaco-editor";

// Reserved words, which can never be names. Mirrors the `keywords` table in
// src/lexer/lexer.cxx of kexhq/kex; update it when that table changes.
const KEYWORDS = [
  "after", "break", "capability", "compiled", "do", "elif", "else", "end",
  "export", "final", "foul", "if", "let", "loop", "main", "make", "match",
  "module", "next", "private", "public", "receive", "record", "rescue",
  "return", "serving", "slot", "spawn", "then", "this", "timeout", "trait",
  "try", "trying", "type", "using", "var", "when", "while", "with",
];

/** Literals and the prelude constructors, colored like constants. */
const CONSTANTS = [
  "true", "false",
  "Just", "None",
  "Ok", "Error",
  "Less", "Greater", "Equal",
  "This", "New",
];

// Words that are keywords only in one position, and ordinary names anywhere
// else: `or` / `or!` in a type, `implement:`, `distinct type`, `async slot`.
// `is` (after a type variable) and `starting` / `stopping` (at the start of a
// line) also depend on what comes before, so the tokenizer handles those.
const CONTEXTUAL_KEYWORD =
  /or!?(?![\p{L}\p{N}_(!?])|implement(?=\s*:)|distinct(?=\s+type\b)|async(?=\s+slot\b)/u;

/** A value name, with its optional `?` or `!` (but not the `!` of `!=`). */
const VALUE_NAME = /[\p{Ll}\p{Lo}_][\p{L}\p{N}_]*(?:\?|!(?!=))?/u;

const TYPE_NAME = /\p{Lu}[\p{L}\p{N}_]*/u;

const NUMBER =
  /0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d[\d_]*)?/u;

/** `:name`, `:name@host`; the quoted form `:"..."` is QUOTED_ATOM. */
const ATOM = /:[\p{Ll}\p{Lo}][\p{L}\p{N}_]*[?!]?(?:@[\p{L}\p{N}_]+)*/u;
const QUOTED_ATOM = /:"(?:[^"\\]|\\.)*"/u;

const ESCAPE = /\\(?:x[0-9a-fA-F]{2}|u\{[0-9a-fA-F]{1,6}\}|.)/u;
const CHAR =
  /'(?:\\(?:x[0-9a-fA-F]{2}|u\{[0-9a-fA-F]{1,6}\}|.)|[^'\\\n]+)'/u;

export const KEX_LANGUAGE_ID = "kex";

export function registerKexLanguage(monaco: typeof Monaco) {
  if (monaco.languages.getEncodedLanguageId(KEX_LANGUAGE_ID) !== 0) return;

  monaco.languages.register({ id: KEX_LANGUAGE_ID, extensions: [".kex"] });

  monaco.languages.setLanguageConfiguration(KEX_LANGUAGE_ID, {
    comments: { lineComment: "#" },
    brackets: [
      ["do", "end"],
      ["(", ")"],
      ["[", "]"],
      ["{", "}"],
    ],
    autoClosingPairs: [
      { open: "(", close: ")" },
      { open: "[", close: "]" },
      { open: "{", close: "}" },
      { open: '"', close: '"', notIn: ["string"] },
      { open: "`", close: "`", notIn: ["string", "comment"] },
    ],
    surroundingPairs: [
      { open: "(", close: ")" },
      { open: "[", close: "]" },
      { open: "{", close: "}" },
      { open: '"', close: '"' },
      { open: "`", close: "`" },
    ],
  });

  monaco.languages.setMonarchTokensProvider(KEX_LANGUAGE_ID, {
    defaultToken: "",
    unicode: true,
    keywords: KEYWORDS,
    constants: CONSTANTS,

    tokenizer: {
      root: [
        // `starting` / `stopping` hooks of a `serving` body
        [
          /^(\s*)(foul)(\s+)(starting|stopping)(?=\s*(?:do\b|\(|=))/,
          ["", "keyword", "", "keyword"],
        ],
        [/^(\s*)(starting|stopping)(?=\s*(?:do\b|\(|=))/, ["", "keyword"]],

        { include: "@whitespace" },

        // regex tags: re`\d+`, regex$`^${word}`
        [/(?:regex|re)(?=\$?`)/, "function"],

        // ranges and spreads, before the `.` of a call
        [/\.\.\.?/, "operator"],
        [/(\.)(\s*)(try)(?![\p{L}\p{N}_?!])/u, ["operator", "", "keyword"]],
        [
          /(\.)(\s*)([\p{Ll}\p{Lo}_][\p{L}\p{N}_]*(?:\?|!(?!=))?)/u,
          ["operator", "", "function"],
        ],

        // `A is Comparable` bounds a type variable
        [/(\p{Lu})(\s+)(is)(?=\s+\p{Lu})/u, ["type", "", "keyword"]],
        [
          /(slot)(\s+)([\p{Ll}\p{Lo}_][\p{L}\p{N}_]*[?!]?)/u,
          ["keyword", "", "function"],
        ],
        [CONTEXTUAL_KEYWORD, "keyword"],

        [
          TYPE_NAME,
          { cases: { "@constants": "constant", "@default": "type" } },
        ],
        // a name being called, or declared with `:>` / `::>`
        [
          /[\p{Ll}\p{Lo}_][\p{L}\p{N}_]*(?:\?|!(?!=))?(?=[ \t]*(?:\(|::?>))/u,
          { cases: { "@keywords": "keyword", "@default": "function" } },
        ],
        // a label, so that `sep:"x"` is not read as a quoted atom
        [
          /([\p{Ll}\p{Lo}_][\p{L}\p{N}_]*[?!]?)(:)(?=")/u,
          [
            { cases: { "@keywords": "keyword", "@default": "identifier" } },
            "operator",
          ],
        ],
        [
          VALUE_NAME,
          {
            cases: {
              "@keywords": "keyword",
              "@constants": "constant",
              "@default": "identifier",
            },
          },
        ],

        [/@[\p{L}_][\p{L}\p{N}_]*(?:\?|!(?!=))?/u, "variable.predefined"],
        [/%[\p{Ll}_][\p{L}\p{N}_]*/u, "variable.predefined"],

        [NUMBER, "number"],
        [CHAR, "string"],
        [QUOTED_ATOM, "constant"],
        [ATOM, "constant"],

        [/"/, { token: "string.quote", next: "@string" }],
        [/\$`/, { token: "string.quote", next: "@interpolatedRaw" }],
        [/`/, { token: "string.quote", next: "@raw" }],

        [/#\[/, "operator"],
        [/[{}()[\]]/, "@brackets"],
        [/[,;]/, "delimiter"],
        [/::?>|[=><!~?&|+\-*/^%]+|[:.@]/, "operator"],
      ],

      whitespace: [
        [/[ \t\r\n]+/, ""],
        [/#(?!\[).*$/, "comment"],
      ],

      string: [
        [/\$\{/, { token: "delimiter.bracket", next: "@interpolation" }],
        [/[^\\"$]+|\$/, "string"],
        [ESCAPE, "string.escape"],
        [/"/, { token: "string.quote", next: "@pop" }],
      ],

      // Backtick text: no escapes but the doubled backtick.
      raw: [
        [/[^`]+/, "string"],
        [/``/, "string.escape"],
        [/`/, { token: "string.quote", next: "@pop" }],
      ],

      interpolatedRaw: [
        [/\$\$\{|``/, "string.escape"],
        [/\$\{/, { token: "delimiter.bracket", next: "@interpolation" }],
        [/[^`$]+|\$/, "string"],
        [/`/, { token: "string.quote", next: "@pop" }],
      ],

      // A nested `{` pushes this state again, so its `}` does not end the hole.
      interpolation: [
        [/\{/, { token: "delimiter.bracket", next: "@interpolation" }],
        [/\}/, { token: "delimiter.bracket", next: "@pop" }],
        { include: "root" },
      ],
    },
  });
}

/** Dark theme matching the site's code-block colors (shiki.ts). */
export function defineKexTheme(monaco: typeof Monaco) {
  monaco.editor.defineTheme("kex-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "94876a", fontStyle: "italic" },
      { token: "keyword", foreground: "f0c987" },
      { token: "type", foreground: "e6a960" },
      { token: "string", foreground: "c9e0a0" },
      { token: "string.quote", foreground: "c9e0a0" },
      { token: "string.escape", foreground: "e9e0cf" },
      { token: "function", foreground: "ffe0a0" },
      { token: "number", foreground: "ffc18a" },
      { token: "operator", foreground: "d8b878" },
      { token: "delimiter", foreground: "a89a78" },
      { token: "delimiter.bracket", foreground: "e9e0cf" },
      { token: "constant", foreground: "e6a960" },
      { token: "variable.predefined", foreground: "f0e8d4" },
      { token: "identifier", foreground: "d6d6e6" },
    ],
    colors: {
      "editor.background": "#1b140a",
      "editor.foreground": "#d6d6e6",
      "editorLineNumber.foreground": "#6b6b80",
      "editorLineNumber.activeForeground": "#9a9ab0",
      "editor.selectionBackground": "#3a2c14",
      "editor.inactiveSelectionBackground": "#2a2010",
      "editorCursor.foreground": "#f0c987",
      "editor.lineHighlightBackground": "#221a0e",
      "editorGutter.background": "#1b140a",
      "editorWidget.background": "#221a0e",
      "editorWidget.border": "#382a16",
      // Everything below is grey, blue or bright yellow unless it is set.
      "editorBracketHighlight.foreground1": "#f0c987",
      "editorBracketHighlight.foreground2": "#d8b878",
      "editorBracketHighlight.foreground3": "#e6a960",
      "editorBracketHighlight.unexpectedBracket.foreground": "#e0a0a0",
      "editorBracketMatch.background": "#3a2c14",
      "editorBracketMatch.border": "#7a5a25",
      "editorIndentGuide.background1": "#2e2312",
      "editorIndentGuide.activeBackground1": "#54380f",
      "focusBorder": "#a86411",
      "editorError.foreground": "#e87a6a",
      "editorWarning.foreground": "#e6a960",
      "textLink.foreground": "#f0c987",
      "textLink.activeForeground": "#ffe0a0",
      "input.background": "#1b140a",
      "input.foreground": "#e9e0cf",
      "input.border": "#382a16",
      "input.placeholderForeground": "#94876a",
      "menu.background": "#221a0e",
      "menu.foreground": "#e9e0cf",
      "menu.border": "#382a16",
      "menu.separatorBackground": "#382a16",
      "menu.selectionBackground": "#3a2c14",
      "menu.selectionForeground": "#ffe0a0",
      "editorSuggestWidget.background": "#221a0e",
      "editorSuggestWidget.border": "#382a16",
      "editorSuggestWidget.foreground": "#e9e0cf",
      "editorSuggestWidget.selectedBackground": "#3a2c14",
      "editorSuggestWidget.highlightForeground": "#f0c987",
      "editorSuggestWidget.focusHighlightForeground": "#f0c987",
      "editorSuggestWidget.selectedForeground": "#ffe0a0",
      "editorHoverWidget.background": "#221a0e",
      "editorHoverWidget.border": "#382a16",
      "quickInput.background": "#221a0e",
      "quickInput.foreground": "#e9e0cf",
      "quickInputList.focusBackground": "#3a2c14",
      "list.hoverBackground": "#2a2010",
    },
  });
}
