/**
 * The site in more than one language.
 *
 * All text is in the catalogues, ./en.ts and ./hu.ts, under the same keys.
 * `t("home.whyKex")` gives a string, <T id="home.whyKex" /> (~/components/T.astro)
 * a piece of markup, and `tc("client.ready")` (./client.ts) a string in a
 * browser script.
 *
 * To add a language, write its catalogue and add it to LOCALES and CATALOGUES.
 * The pages under src/pages/[...lang]/ do the rest.
 */
import en from "./en";
import { fill, type Values } from "./fill";
import hu from "./hu";

/** Every text on the site. A key that isn't in en.ts is a type error. */
export type Key = keyof typeof en;

export const LOCALES = {
  en: { name: "English", tag: "en-US", og: "en_US" },
  hu: { name: "Magyar", tag: "hu-HU", og: "hu_HU" },
} as const;
export type Lang = keyof typeof LOCALES;
export const LANGS = Object.keys(LOCALES) as Lang[];
export const DEFAULT_LANG: Lang = "en";

export const CATALOGUES: Record<Lang, Record<Key, string>> = { en, hu };

/** English lives at the root, the others under their code: /install, /hu/install. */
export const localePaths = () =>
  LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang } }));

/** A text; the English where a translation is missing. An unknown key fails the build. */
export function lookup(lang: Lang, key: Key): string {
  const text = CATALOGUES[lang][key] ?? CATALOGUES[DEFAULT_LANG][key];
  if (text === undefined) throw new Error(`[i18n] no text called ${JSON.stringify(key)} in src/i18n/en.ts`);
  return text;
}

/** What scripts in the browser say. BaseLayout puts these in the page. */
export const clientTexts = (lang: Lang) =>
  Object.fromEntries(
    (Object.keys(CATALOGUES[DEFAULT_LANG]) as Key[])
      .filter((key) => key.startsWith("client."))
      .map((key) => [key, lookup(lang, key)]),
  );

/** The language of a page, and its path without the language. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const [, first = "", ...rest] = pathname.split("/");
  if (first !== DEFAULT_LANG && LANGS.includes(first as Lang)) {
    return { lang: first as Lang, path: `/${rest.join("/")}` };
  }
  return { lang: DEFAULT_LANG, path: pathname };
}

/** `path` ("/install") in the given language ("/hu/install"). */
export const localize = (lang: Lang, path: string) =>
  lang === DEFAULT_LANG ? path : `/${lang}${path}`;

/** What a page needs: `const { t, l } = i18n(Astro.url)`. */
export function i18n(url: URL) {
  const { lang, path } = splitPath(url.pathname);
  return {
    lang,
    /** This page's path without the language. */
    path,
    locale: LOCALES[lang],
    t: (key: Key, values?: Values) => fill(lookup(lang, key), values),
    /** Link to a page of the site in this language. */
    l: (to: string) => localize(lang, to),
  };
}
