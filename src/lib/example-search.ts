/**
 * The playground's search field over the examples: a combobox whose options
 * are rendered with the page. Every typed word has to be in the option's text
 * or in its code, without regard to case or accents.
 */
const plain = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export function mountExampleSearch(root: HTMLElement, codeOf: (slug: string) => string, open: (slug: string) => void) {
  const input = root.querySelector<HTMLInputElement>("[role=combobox]")!;
  const list = root.querySelector<HTMLElement>("[role=listbox]")!;
  const none = list.querySelector<HTMLElement>("[role=status]")!;
  const groups = [...list.querySelectorAll<HTMLElement>("[role=group]")];
  const options = [...list.querySelectorAll<HTMLElement>("[role=option]")].map((el) => ({
    el,
    text: plain(el.dataset.text ?? ""),
    code: plain(codeOf(el.dataset.slug!)),
  }));
  let shown = options;
  let current = -1;

  const mark = (index: number) => {
    shown[current]?.el.setAttribute("aria-selected", "false");
    current = index;
    const el = shown[current]?.el;
    el?.setAttribute("aria-selected", "true");
    el?.scrollIntoView({ block: "nearest" });
    if (el) input.setAttribute("aria-activedescendant", el.id);
    else input.removeAttribute("aria-activedescendant");
  };

  const filter = () => {
    mark(-1);
    const words = plain(input.value).split(/\s+/).filter(Boolean);
    shown = options.filter((o) => words.every((w) => o.text.includes(w) || o.code.includes(w)));
    for (const o of options) o.el.hidden = !shown.includes(o);
    for (const g of groups) g.hidden = !g.querySelector("[role=option]:not([hidden])");
    none.hidden = shown.length > 0;
    if (!words.length || !shown.length) return;
    // A match in the name or description comes before one in the code only.
    mark(Math.max(0, shown.findIndex((o) => words.every((w) => o.text.includes(w)))));
  };

  const toggle = (on: boolean) => {
    if (on === !list.hidden) return;
    if (on) filter();
    list.hidden = !on;
    input.setAttribute("aria-expanded", String(on));
    if (!on) mark(-1);
  };

  const choose = (el: HTMLElement) => {
    input.value = "";
    toggle(false);
    input.blur();
    open(el.dataset.slug!);
  };

  input.addEventListener("focus", () => toggle(true));
  input.addEventListener("click", () => toggle(true));
  input.addEventListener("input", () => {
    toggle(true);
    filter();
  });
  input.addEventListener("keydown", (e) => {
    if (e.isComposing) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      toggle(true);
      if (!shown.length) return;
      const step = e.key === "ArrowDown" ? 1 : -1;
      mark(current < 0 && step < 0 ? shown.length - 1 : (current + step + shown.length) % shown.length);
    } else if (e.key === "Enter" && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      if (shown[current]) choose(shown[current].el);
    } else if (e.key === "Escape") {
      if (input.value) {
        input.value = "";
        filter();
      } else toggle(false);
    }
  });
  // Pressing on the list must not take the focus from the field.
  list.addEventListener("pointerdown", (e) => e.preventDefault());
  list.addEventListener("mousedown", (e) => e.preventDefault());
  list.addEventListener("click", (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>("[role=option]");
    if (el) choose(el);
  });
  input.addEventListener("blur", () => toggle(false));
}
