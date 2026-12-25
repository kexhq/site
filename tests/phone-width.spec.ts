import { expect, test } from "@playwright/test";
import { ALL_DOC_ENTRIES } from "../src/data/docs";

const PAGES = [
  "/",
  "/examples",
  "/install",
  "/repl",
  "/playground",
  "/docs",
  ...ALL_DOC_ENTRIES.filter((e) => !e.slug.startsWith("../")).map((e) => `/docs/${e.slug}`),
];

test.use({ viewport: { width: 390, height: 844 } });

for (const path of PAGES) {
  test(`${path} doesn't scroll sideways on a phone`, async ({ page }) => {
    await page.goto(path);
    // The REPL's terminal and the Playground's editor size themselves once loaded.
    if (path === "/repl") await expect(page.locator("#repl-status")).toHaveText("ready", { timeout: 30_000 });
    if (path === "/playground") await expect(page.locator(".monaco-editor").first()).toBeVisible({ timeout: 30_000 });
    const width = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(width).toBeLessThanOrEqual(390);
  });
}
