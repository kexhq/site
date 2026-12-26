import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { CATALOGUES, type Key } from "../src/i18n";

// `npm run check` finds these too, as type errors.
test("every language has every text, with the same tags and values", () => {
  const { en, ...others } = CATALOGUES;
  const parts = (text: string) => [...new Set(text.match(/<\w+>|\{\w+\}/g) ?? [])].sort();
  for (const texts of Object.values(others)) {
    expect(Object.keys(texts).sort()).toEqual(Object.keys(en).sort());
    for (const key of Object.keys(en) as Key[]) expect(parts(texts[key]), key).toEqual(parts(en[key]));
  }
});

test("no text is left over", () => {
  const source = readdirSync("src", { recursive: true, encoding: "utf8" })
    .filter((f) => /\.(astro|ts)$/.test(f) && !f.startsWith("i18n/"))
    .map((f) => readFileSync(`src/${f}`, "utf8"))
    .join("\n");
  const unused = Object.keys(CATALOGUES.en).filter(
    // the category names are put together: `examples.category.${category}`
    (key) => !source.includes(`"${key}"`) && !key.startsWith("examples.category."),
  );
  expect(unused).toEqual([]);
});

test("a page says which language it is in, and where the other is", async ({ page }) => {
  await page.goto("/hu/install");
  await expect(page.locator("html")).toHaveAttribute("lang", "hu");
  await expect(page.locator("h1")).toHaveText("A Kex telepítése");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /^https:\/\/www\.kex\.run\/hu\/install\/?$/);
  await expect(page.locator('link[hreflang="en"]')).toHaveAttribute("href", /^https:\/\/www\.kex\.run\/install\/?$/);
  await expect(page.locator('link[hreflang="hu"]')).toHaveAttribute("href", /^https:\/\/www\.kex\.run\/hu\/install\/?$/);
  // Links stay in the language.
  await page.getByRole("navigation", { name: "Fő navigáció" }).getByRole("link", { name: "Példák" }).click();
  await expect(page).toHaveURL(/\/hu\/examples\/?$/);
});

test("changing language keeps the page and the lesson", async ({ page }) => {
  await page.goto("/repl#records");
  await page.getByRole("link", { name: "Magyar" }).click();
  await expect(page).toHaveURL(/\/hu\/repl\/?#records$/);
  await expect(page.locator("[data-progress]")).toHaveText("7 / 13");
  await expect(page.locator('[data-lesson-panel="records"] h1')).toHaveText("Rekordok és Result");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/repl\/?#records$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the Hungarian playground runs a program from the examples", async ({ page }) => {
  await page.goto("/hu/examples");
  const href = await page.locator("#hello").getByLabel("Megnyitás a játszótéren").getAttribute("href");
  expect(href).toMatch(/^\/hu\/playground#code\/hello\.kex\//);
  await page.goto(href!);
  await expect(page.locator("#pg-status")).toHaveText("kész", { timeout: 60_000 });
  await page.getByRole("button", { name: "Futtatás" }).click();
  await expect(page.locator("#pg-output")).toContainText("Hello, world!");
  await page.locator("#pg-new-tab").click();
  await page.locator("#pg-new-tab").click();
  await expect(page.locator(".pg-tab-name")).toHaveText(["hello.kex", "Névtelen", "Névtelen 2"]);
});

test("the old docs pages lead to docs.kex.run", async ({ request }) => {
  for (const [page, target] of [["", "/"], ["/purity", "/effects/"], ["/pattern-matching", "/patterns/"], ["/prelude", "/prelude/"]]) {
    const html = await (await request.get(`/docs${page}/`)).text();
    const to = html.match(/http-equiv="refresh" content="0;\s*url=([^"]+)"/)?.[1];
    // Without a connection to docs.kex.run the build only knows its homepage.
    expect(to).toMatch(/^https:\/\/docs\.kex\.run\//);
    if (to !== "https://docs.kex.run/") expect(to!.endsWith(target)).toBe(true);
  }
});
