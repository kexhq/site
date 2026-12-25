import type { Key } from "../i18n";

export interface TutorialEntry {
  title: Key;
  slug: string; // data-lesson-panel id on /repl, also the #hash deep link (see src/pages/repl.astro)
  blurb?: string;
  /** Lessons not yet written render a short "coming soon" placeholder. */
  status: "ready" | "soon";
}
export interface TutorialSection {
  heading: Key;
  entries: TutorialEntry[];
}

export const TUTORIAL_NAV: TutorialSection[] = [
  {
    heading: "tutorial.nav.basics",
    entries: [
      { title: "tutorial.nav.helloKex", slug: "hello-kex", blurb: "Your first program, the REPL, running files.", status: "ready" },
      { title: "tutorial.nav.variables", slug: "variables", blurb: "let/var, primitive types, Optional.", status: "ready" },
      { title: "tutorial.nav.functions", slug: "functions", blurb: "Defining functions, multi-clause, chaining.", status: "ready" },
    ],
  },
  {
    heading: "tutorial.nav.coreLanguage",
    entries: [
      { title: "tutorial.nav.patternMatching", slug: "pattern-matching", blurb: "match, destructuring, guards.", status: "ready" },
      { title: "tutorial.nav.records", slug: "records", blurb: "Modeling data: records, unions, fallible functions.", status: "ready" },
      { title: "tutorial.nav.make", slug: "make", blurb: "make, operators, no classes.", status: "ready" },
      { title: "tutorial.nav.chaining", slug: "chaining", blurb: "Chaining functions like methods.", status: "ready" },
      { title: "tutorial.nav.purity", slug: "purity", blurb: "foul, ?, and what stays pure.", status: "ready" },
    ],
  },
  {
    heading: "tutorial.nav.buildingThings",
    entries: [
      { title: "tutorial.nav.smallProject", slug: "small-project", blurb: "Put it together: a tiny end-to-end program.", status: "ready" },
    ],
  },
];
