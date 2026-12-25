export type Attributes = Record<string, string | boolean | undefined>;

const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/**
 * Gives the tags in a text their attributes: with { a: { href: "/repl" } },
 * `Open the <a>REPL</a>` gets its link. When a text has two links, the second
 * is <a2>. `scope` goes on every tag, for a page's own scoped styles.
 */
export function dress(text: string, tags: Record<string, Attributes>, scope: Attributes = {}): string {
  return text.replace(/<(\/?)([a-z]+)(\d*)>/g, (_, closing, name, number) => {
    if (closing) return `</${name}>`;
    const own = tags[name + number];
    if (!own && (number || name === "a")) {
      throw new Error(`[i18n] <${name}${number}> has no attributes on the page: ${text}`);
    }
    const attributes = Object.entries({ ...own, ...scope })
      .filter(([, value]) => value !== undefined && value !== false)
      .map(([key, value]) => (value === true ? ` ${key}` : ` ${key}="${escape(String(value))}"`));
    return `<${name}${attributes.join("")}>`;
  });
}
