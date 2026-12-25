import type { Key } from "../i18n";

export interface DocEntry {
  title: Key;
  slug: string; // /docs/<slug>
  blurb?: Key;
}
export interface DocSection {
  heading: Key;
  entries: DocEntry[];
}

export const DOCS_NAV: DocSection[] = [
  {
    heading: "docs.nav.gettingStarted",
    entries: [
      { title: "docs.nav.overview", slug: "overview", blurb: "docs.nav.overviewBlurb" },
      { title: "docs.nav.install", slug: "../install", blurb: "docs.nav.installBlurb" },
    ],
  },
  {
    heading: "docs.nav.language",
    entries: [
      { title: "docs.nav.syntax", slug: "syntax", blurb: "docs.nav.syntaxBlurb" },
      { title: "docs.nav.types", slug: "types", blurb: "docs.nav.typesBlurb" },
      { title: "docs.nav.functions", slug: "functions", blurb: "docs.nav.functionsBlurb" },
      { title: "docs.nav.patternMatching", slug: "pattern-matching", blurb: "docs.nav.patternMatchingBlurb" },
      { title: "docs.nav.purity", slug: "purity", blurb: "docs.nav.purityBlurb" },
      { title: "docs.nav.traits", slug: "traits", blurb: "docs.nav.traitsBlurb" },
    ],
  },
  {
    heading: "docs.nav.reference",
    entries: [
      { title: "docs.nav.prelude", slug: "prelude", blurb: "docs.nav.preludeBlurb" },
      { title: "docs.nav.operators", slug: "operators", blurb: "docs.nav.operatorsBlurb" },
    ],
  },
];

export const ALL_DOC_ENTRIES = DOCS_NAV.flatMap((s) => s.entries);

/** Ordered list of docs pages (for prev/next navigation). */
export const DOC_ORDER = DOCS_NAV.flatMap((s) => s.entries).filter(
  (e) => !e.slug.startsWith("../")
);
