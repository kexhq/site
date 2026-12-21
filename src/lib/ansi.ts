/**
 * Turns the compiler's ANSI-coloured terminal output into HTML spans, so the
 * landing page can show real `kex --colors` output instead of a re-typed copy.
 * Only the SGR codes `kex` emits are mapped; anything else is dropped.
 */
const CLASSES: Record<string, string> = {
  "1": "ansi-bold",
  "31": "ansi-red",
  "33": "ansi-yellow",
  "35": "ansi-magenta",
  "36": "ansi-cyan",
  "90": "ansi-gray",
};

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function ansiToHtml(text: string): string {
  let open: string[] = [];
  let html = "";
  const span = () => (open.length ? `<span class="${open.join(" ")}">` : "");
  const close = () => (open.length ? "</span>" : "");
  for (const part of text.replace(/\n+$/, "").split(/(\x1b\[[0-9;]*m)/)) {
    const sgr = part.match(/^\x1b\[([0-9;]*)m$/);
    if (!sgr) {
      if (part) html += span() + escape(part) + close();
      continue;
    }
    for (const code of sgr[1].split(";")) {
      if (code === "" || code === "0") open = [];
      else if (CLASSES[code] && !open.includes(CLASSES[code])) open = [...open, CLASSES[code]];
    }
  }
  return html;
}
