import { expect, test, type Page } from "@playwright/test";

// Every "Playground" link next to an example that shows its output must give
// that output when it is run there. The examples come from the compiler repo
// and the interpreter from @kexhq/kex, so either can move without the other.

/** Timings differ from run to run, and "…" or "..." marks output cut short on the page. */
const steady = (text: string) => text.replace(/\d+ ms\b/g, "N ms").trim();

async function linkedExamples(page: Page, path: string) {
  await page.goto(path);
  return page.locator("figure").evaluateAll((figures) =>
    figures.flatMap((figure) => {
      const link = figure.querySelector<HTMLAnchorElement>('a[aria-label="Open in Playground"]');
      const output = figure.querySelector(":scope > .border-t pre")?.textContent;
      return link && output ? [{ href: link.getAttribute("href")!, output }] : [];
    }),
  );
}

for (const path of ["/", "/examples"]) {
  test(`linked examples on ${path} print what the page says`, async ({ page, context }) => {
    test.setTimeout(180_000);
    const examples = await linkedExamples(page, path);
    expect(examples.length).toBeGreaterThan(0);
    const queue = [...examples];
    const worker = async () => {
      for (let ex = queue.shift(); ex; ex = queue.shift()) {
        const name = ex.href.split("/")[2];
        const tab = await context.newPage();
        await tab.goto(ex.href);
        await expect(tab.locator("#pg-status")).toHaveText("ready", { timeout: 60_000 });
        await tab.waitForSelector("#pg-editor .monaco-editor");
        await tab.locator("#pg-run").click();
        const cut = ex.output.trimEnd().match(/(…|\.\.\.)$/) !== null;
        const want = steady(ex.output.replace(/(…|\.\.\.)\s*$/, ""));
        const got = async () => {
          const text = steady((await tab.locator("#pg-output").textContent()) ?? "");
          return cut ? text.slice(0, want.length) : text;
        };
        await expect.soft.poll(got, { message: `${name} on ${path}`, timeout: 15_000 }).toBe(want);
        await tab.close();
      }
    };
    await Promise.all([worker(), worker(), worker()]);
  });
}
