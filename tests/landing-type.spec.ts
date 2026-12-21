import { expect, test } from "@playwright/test";

for (const width of [375, 1024, 1440]) {
  test(`landing typography at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const heading of await page.locator(".home :is(h1, h2, h3)").all()) {
      await expect(heading).toHaveCSS("font-family", /Fraunces/);
    }
    const text = page.locator(".pitch p, .prose-block p, .sec-lead, .tools dd, .picks button, .bench-name, footer p, #site-header a");
    const families = await text.evaluateAll(nodes => [...new Set(nodes.map(n => getComputedStyle(n).fontFamily))]);
    expect(families).toHaveLength(1);
    expect(families[0]).toContain("Plus Jakarta Sans");
    await expect(page.locator("#panel-hello pre code").first()).toHaveCSS("font-family", /JetBrains Mono/);
    const sizes = await page.locator(".pitch p, .prose-block p, .sec-lead, .tools dd").evaluateAll(nodes => [...new Set(nodes.map(n => getComputedStyle(n).fontSize))]);
    expect(sizes).toEqual(["16px"]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
