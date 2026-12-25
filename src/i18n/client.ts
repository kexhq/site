import type { Key } from "./index";
import { fill, type Values } from "./fill";

type ClientKey = Extract<Key, `client.${string}`>;

/**
 * `t` for scripts in the browser. BaseLayout puts the `client.*` texts in the
 * page, so the catalogues themselves are never downloaded.
 */
let texts: Record<string, string> | undefined;
export function tc(key: ClientKey, values?: Values): string {
  texts ??= JSON.parse(document.getElementById("i18n")?.textContent || "{}") as Record<string, string>;
  return fill(texts[key] ?? key, values);
}
