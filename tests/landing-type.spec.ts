import { expect, test } from "@playwright/test";

for (const width of [375, 1024, 1440]) {
  test(`landing typography at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const wordmark = page.getByRole("link", { name: "kex home", exact: true }).first();
    await expect(wordmark).toHaveCSS("font-family", /Fraunces/);
    await expect(wordmark).toHaveCSS("font-weight", "700");
    await expect(wordmark).toHaveCSS("opacity", "1");
    const fonts = (selector: string) => page.locator(selector).evaluateAll(nodes =>
      [...new Set(nodes.map(n => getComputedStyle(n).fontFamily.split(",")[0].replaceAll('"', "")))]
    );
    expect(await fonts(".home :is(h1, h2, h3, strong, dt), .home a:not(nav a), button")).toEqual(["Fraunces"]);
    expect(await fonts(".pitch p, .prose-block p, .sec-lead, .tools dd, .bench-name, footer p, footer a, nav a, #site-header a:not(.kex-wordmark)")).toEqual(["Cabin"]);
    await expect(page.locator("#panel-hello pre code").first()).toHaveCSS("font-family", /IBM Plex Mono/);
    const sizes = await page.locator(".pitch p, .prose-block p, .sec-lead, .tools dd").evaluateAll(nodes => [...new Set(nodes.map(n => getComputedStyle(n).fontSize))]);
    expect(sizes).toEqual(["17px"]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
