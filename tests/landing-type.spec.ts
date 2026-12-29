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
    // Headings, text links and the main button are set in Fraunces; the switches
    // and the code windows' own buttons stay in the body sans, like the navbar.
    // The Erlang/Elixir/Gleam choice in the comparison is a column heading, like Kex's.
    expect(await fonts(".home :is(h1, h2, h3, strong, dt), .home a:not(nav a, figure a), .compare .others .picks button")).toEqual(["Fraunces"]);
    expect(await fonts(".picks button:not(.compare .others button), .home figure :is(a, button), .bench-filter button")).toEqual(["Cabin"]);
    expect(await fonts(".pitch p, .prose-block p, .sec-lead, .tools dd, .bench-name, footer p, footer a, nav a, #site-header a:not(.kex-wordmark)")).toEqual(["Cabin"]);
    await expect(page.locator("#panel-pattern-matching pre code").first()).toHaveCSS("font-family", /IBM Plex Mono/);
    const sizes = await page.locator(".pitch p, .prose-block p, .sec-lead, .tools dd").evaluateAll(nodes => [...new Set(nodes.map(n => getComputedStyle(n).fontSize))]);
    expect(sizes).toEqual(["17px"]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}

test("the homepage and install page copy the README install command", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const command = "curl -fsSL https://kex.run/install.sh | sh";
  const brew = "brew tap kexhq/tey\nbrew install kexhq/tey/tey";
  const plugin = "/plugin marketplace add kexhq/kex\n/plugin install kex@kexhq";
  for (const path of ["/", "/install"]) {
    await page.goto(path);
    for (const block of await page.locator(".quick-install").all()) {
      const shown = (await block.locator("code").textContent())!;
      expect([command, brew, plugin]).toContain(shown);
      if (shown === command) {
        await expect(block.getByRole("link", { name: "view the script" })).toHaveAttribute("href", "https://kex.run/install.sh");
        const otherWays = block.getByRole("link", { name: "other ways to install" });
        if (path === "/install") await expect(otherWays).toHaveCount(0);
        else await expect(otherWays).toHaveAttribute("href", "/install");
      }
      await block.getByRole("button", { name: "Copy install command" }).click();
      await expect(block.getByRole("status")).toHaveText("Copied!");
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(shown);
    }
    await expect(page.locator(".quick-install").first()).toBeVisible();
  }
});
