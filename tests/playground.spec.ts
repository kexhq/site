import LZString from "lz-string";
import { test, expect, type Page } from "@playwright/test";

// Loading the ~2.5MB wasm interpreter + the Monaco editor chunks isn't instant
// on a cold run; flip the timeout up so a slow CI runner doesn't false-fire.
const READY_TIMEOUT = 60_000;

// Wait for the wasm interpreter to finish loading (status pill flips to
// "ready"). Both Monaco and the wasm module load in parallel inside
// mountPlayground, so once this passes the editor is interactive too.
async function waitForReady(page: Page) {
  await expect(page.locator("#pg-status")).toHaveText("ready", {
    timeout: READY_TIMEOUT,
  });
}

// Wait for the Monaco editor to mount. Distinct from `waitForReady` — the
// editor typically renders a beat or two before the wasm finishes initializing,
// but tests that interact with the editor model (keyboard input, content
// reads) need it explicitly.
async function waitForEditor(page: Page) {
  await page.waitForSelector("#pg-editor .monaco-editor", {
    timeout: READY_TIMEOUT,
  });
}

// Replace the entire editor buffer via Monaco's textarea (focused when the
// editor is clicked). Ctrl+A selects all, then type replaces: "Desktop Chrome"
// says it runs on Windows, so Monaco takes Ctrl on every machine.
async function replaceEditorText(page: Page, code: string) {
  await page.locator("#pg-editor").click();
  await page.keyboard.press("Control+a");
  await page.keyboard.type(code, { delay: 0 });
}

// Names of all visible tabs, in display order. Format: "name|transient|selected".
// Makes assertions on the tab bar shape easy to read at the call site.
async function tabSnapshot(page: Page): Promise<string[]> {
  return page.$$eval(".pg-tab", (els) =>
    els.map((e) => {
      const name = e.querySelector(".pg-tab-name")?.textContent ?? "";
      const transient = e.dataset.transient === "true" ? "T" : "S";
      const selected = e.getAttribute("aria-selected") === "true" ? "*" : " ";
      return `${selected} ${transient} ${name}`;
    }),
  );
}

test.describe("/playground", () => {
  test("status pill goes loading -> ready", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);
  });

  test("Monaco editor mounts", async ({ page }) => {
    await page.goto("/playground");
    await waitForEditor(page);
  });

  test("fresh visit opens a single transient Untitled tab", async ({ page }) => {
    await page.goto("/playground");
    await waitForEditor(page);
    const tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* T Untitled"]);
  });

  test("runs the starter code on first Run", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);

    await page.locator("#pg-run").click();
    // Starter prints "Hello, world!" and the 1..10 sum (55) — see
    // STARTER_CODE in src/lib/playground.ts.
    await expect(page.locator("#pg-output")).toContainText("Hello, world!", {
      timeout: 20_000,
    });
    await expect(page.locator("#pg-output")).toContainText("55");
    // Output pane is colored green-on-dark for success, not red-on-dark.
    await expect(page.locator("#pg-output")).toHaveAttribute(
      "data-state",
      "ok",
    );
  });

  test("Cmd/Ctrl+Enter runs the program from the editor", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);

    await page.locator("#pg-editor").click();
    await page.keyboard.press("Control+Enter");
    await expect(page.locator("#pg-output")).toContainText("Hello, world!", {
      timeout: 20_000,
    });
  });

  test("Clear button empties the output pane", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("Hello, world!");

    await page.locator("#pg-clear").click();
    await expect(page.locator("#pg-output")).toBeEmpty();
    await expect(page.locator("#pg-output")).toHaveAttribute(
      "data-state",
      "idle",
    );
  });

  test("An example from the search opens a new transient tab with a .kex name and auto-runs", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);

    await page.locator("#pg-examples").click();
    await page.locator('#pg-examples-list [data-slug="fact"]').click();
    // Auto-runs in the new tab — fact(4) prints 24.
    await expect(page.locator("#pg-output")).toContainText("24", {
      timeout: 20_000,
    });
    // The example opens a NEW tab — the original "Untitled" starter is
    // preserved alongside, and the new tab carries a `.kex` filename.
    const tabs = await tabSnapshot(page);
    expect(tabs).toContain("  T Untitled");
    expect(tabs).toContain("* T fact.kex");
    // The field is empty again, ready for the next search.
    await expect(page.locator("#pg-examples")).toHaveValue("");
  });

  test("the example search filters by name, description and code", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);
    const field = page.locator("#pg-examples");
    const options = page.locator("#pg-examples-list [role=option]:visible");

    await field.click();
    const all = await options.count();
    expect(all).toBeGreaterThan(20);
    await field.fill("MANDEL");
    await expect(options).toHaveCount(2);
    // Only in the code of the typed server.
    await field.fill("serving");
    await expect(options).toContainText(["Typed server"]);
    await field.fill("nothing like this");
    await expect(options).toHaveCount(0);
    await expect(page.getByText("No example matches.")).toBeVisible();

    // Escape clears the search, then closes the list.
    await field.press("Escape");
    await expect(options).toHaveCount(all);
    await field.press("Escape");
    await expect(page.locator("#pg-examples-list")).toBeHidden();

    // Arrows and Enter open an example.
    await field.fill("mandel");
    await field.press("ArrowDown");
    await field.press("Enter");
    await expect(page.locator("#pg-output")).toContainText("*****", { timeout: 20_000 });
    expect(await tabSnapshot(page)).toContain("* T simple_mandelbrot.kex");
  });

  test("the Hungarian example search doesn't need accents", async ({ page }) => {
    await page.goto("/hu/playground");
    await page.locator("#pg-examples").fill("mertekegyseg");
    await expect(page.locator("#pg-examples-list [role=option]:visible")).toContainText(["Mértékegységek"]);
  });

  test("Share encodes buffer + filename into the URL hash and copies the link", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto("/playground");
    await waitForReady(page);

    await page.locator("#pg-share").click();
    // Hash now carries a filename segment: `#code/<name>/<payload>`. The
    // starter tab's name is "Untitled" so that's what should appear (URL-encoded).
    await expect(page).toHaveURL(/#code\/Untitled\/[A-Za-z0-9+%-]+$/);
    await expect(page.locator("[data-share-label]")).toHaveText("Link copied!");
    await expect
      .poll(async () => await page.evaluate(() => navigator.clipboard.readText()))
      .toEqual(page.url());
  });

  test("a shared #code/<name>/<payload> link opens as a transient tab carrying the name", async ({
    page,
    context,
  }) => {
    // Producer: type a marker program into the starter transient, rename the
    // tab inline (so the URL hash picks up a filename), click Share.
    await page.goto("/playground");
    await waitForReady(page);
    const code = 'main do\n  IO.printLine("link-marker")\nend';
    await replaceEditorText(page, code);
    await page.locator(".pg-tab[aria-selected=true] .pg-tab-name").dblclick();
    await page.keyboard.press("Meta+a");
    await page.keyboard.type("incoming.kex");
    await page.keyboard.press("Enter");
    await page.locator("#pg-share").click();
    const url = page.url();
    expect(url).toMatch(/#code\/incoming\.kex\//);

    // Consumer: open as a fresh visit (wipe the producer's localStorage so
    // the producer's transient doesn't carry over and confuse assertions).
    await context.clearCookies();
    await page.evaluate(() => localStorage.clear());
    await page.goto(url);
    await waitForEditor(page);
    const tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* T incoming.kex"]);

    await waitForReady(page);
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("link-marker", {
      timeout: 20_000,
    });
  });

  // -------------------------------------------------------------------------
  // Multi-program: tab lifecycle, save, rename, close, per-tab output.
  // -------------------------------------------------------------------------

  test("+ button creates a new transient tab and switches to it", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);

    await page.locator("#pg-new-tab").click();
    const tabs = await tabSnapshot(page);
    // Original starter tab + the new Untitled 2 (counter-based naming).
    expect(tabs).toEqual(["  T Untitled", "* T Untitled 2"]);
  });

  test("switching tabs swaps editor content + restores per-tab output", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);

    // Tab 1: type a marker, run, leave the output populated.
    await replaceEditorText(
      page,
      'main do\n  IO.printLine("first-tab")\nend',
    );
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("first-tab");

    // Open a second tab, type a different marker, run.
    await page.locator("#pg-new-tab").click();
    await replaceEditorText(
      page,
      'main do\n  IO.printLine("second-tab")\nend',
    );
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("second-tab");

    // Switch back to the first tab — its editor content AND output should
    // both come back. (Per-tab output was the chosen design.)
    await page.locator(".pg-tab").first().click();
    await expect(page.locator("#pg-output")).toContainText("first-tab");
    // Editor content is restored too — re-running produces the same output.
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("first-tab");
  });

  test("Save as new promotes the active transient to a saved tab that survives reload", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);
    await replaceEditorText(
      page,
      'main do\n  IO.printLine("save-as-new-marker")\nend',
    );

    await page.locator("#pg-save").click();
    // Active tab is now saved (no transient dot).
    let tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* S Untitled"]);

    // Reload — the saved program should come back. The URL hash matches the
    // saved program's code (kept fresh by onEdit), so the initial-load
    // matching logic activates it directly and consumes the hash.
    await page.reload();
    await waitForReady(page);
    tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* S Untitled"]);

    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText(
      "save-as-new-marker",
      { timeout: 20_000 },
    );
  });

  test("editing a saved tab auto-saves (touch) and the edits survive reload", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);
    await page.locator("#pg-save").click(); // promote starter to a saved tab

    // Edit the saved tab — auto-save (debounced) updates the store.
    await replaceEditorText(
      page,
      'main do\n  IO.printLine("edited-marker")\nend',
    );
    await page.waitForTimeout(1200); // debounce + IO

    await page.reload();
    await waitForReady(page);
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("edited-marker", {
      timeout: 20_000,
    });
  });

  test("double-click a saved tab name renames it inline and persists", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);
    await page.locator("#pg-save").click();

    await page.locator(".pg-tab[aria-selected=true] .pg-tab-name").dblclick();
    await page.keyboard.press("Meta+a");
    await page.keyboard.type("my-program.kex");
    await page.keyboard.press("Enter");

    // Tab label updates immediately.
    await expect(page.locator(".pg-tab-name").first()).toHaveText(
      "my-program.kex",
    );
    // URL hash picks up the new name (Share uses it).
    await expect(page).toHaveURL(/#code\/my-program\.kex\//);

    // Persisted across reload.
    await page.reload();
    await waitForEditor(page);
    const tabs = await tabSnapshot(page);
    expect(tabs).toContain("* S my-program.kex");
  });

  test("closing a non-empty saved tab prompts for confirmation", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForReady(page);
    await page.locator("#pg-save").click(); // saved tab with starter code

    let dialogShown = false;
    page.once("dialog", (dialog) => {
      dialogShown = true;
      expect(dialog.message()).toContain("Delete");
      dialog.accept();
    });

    await page.locator(".pg-tab-close").first().click();
    await expect.poll(() => dialogShown).toBe(true);
    // Tab gone, replaced by a fresh transient.
    const tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* T Untitled"]);
  });

  test("closing an empty transient tab does not prompt", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);

    // Open a new tab — its buffer is identical to STARTER_CODE so it counts
    // as "empty" by the close-tab guard.
    await page.locator("#pg-new-tab").click();

    const dialogShown = false;
    page.on("dialog", () => {
      throw new Error("dialog should not have appeared for an empty tab");
    });

    await page.locator(".pg-tab-close").nth(1).click();
    // (No assertion on dialogShown — the page.on('dialog') throw is the
    // failure path. Just verify the tab is gone.)
    void dialogShown;
    const tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* T Untitled"]);
  });

  test("previewing an example does NOT create a saved slot", async ({ page }) => {
    await page.goto("/playground");
    await waitForReady(page);
    await page.locator("#pg-examples").click();
    await page.locator('#pg-examples-list [data-slug="fact"]').click();
    await expect(page.locator("#pg-output")).toContainText("24");

    // Reload with the hash cleared — the fact example should NOT come back
    // from the store. (It was opened as a transient preview.)
    await page.evaluate(() => localStorage.clear()); // belt-and-suspenders
    await page.goto("/playground");
    await waitForEditor(page);
    const tabs = await tabSnapshot(page);
    expect(tabs).toEqual(["* T Untitled"]);
  });

  test("split ratio persists across reload", async ({ page }) => {
    await page.goto("/playground");
    await waitForEditor(page);

    const sideBtn = page.locator('[data-layout-btn="side"]');
    await sideBtn.click();

    // Default ratio is now 60/40: "60fr 8px 40fr" in the inline style.
    const ratio1 = await page.locator("#pg-split").evaluate((el) =>
      el.style.gridTemplateColumns,
    );
    expect(ratio1).toBe("60fr 8px 40fr");

    // Set a custom ratio via inline style + localStorage.
    await page.evaluate(() => {
      const el = document.getElementById("pg-split")!;
      el.style.gridTemplateColumns = "65fr 8px 35fr";
      localStorage.setItem("kex-playground-split-ratio", "65");
    });

    await page.reload();
    await waitForEditor(page);
    await sideBtn.click();
    const ratio2 = await page.locator("#pg-split").evaluate((el) =>
      el.style.gridTemplateColumns,
    );
    expect(ratio2).toBe("65fr 8px 35fr");
  });

  test("layout toggle switches between stacked and side-by-side", async ({
    page,
  }) => {
    await page.goto("/playground");
    await waitForEditor(page);

    const split = page.locator("#pg-split");
    const stackedBtn = page.locator('[data-layout-btn="stacked"]');
    const sideBtn = page.locator('[data-layout-btn="side"]');

    // Default is stacked (matches the user's stated preference).
    await expect(split).toHaveAttribute("data-layout", "stacked");
    await expect(stackedBtn).toHaveAttribute("aria-pressed", "true");
    await expect(sideBtn).toHaveAttribute("aria-pressed", "false");

    // Click side-by-side: attribute flips, preference persisted.
    await sideBtn.click();
    await expect(split).toHaveAttribute("data-layout", "side");
    await expect(sideBtn).toHaveAttribute("aria-pressed", "true");
    await expect(stackedBtn).toHaveAttribute("aria-pressed", "false");

    // Preference persists across reload.
    await page.reload();
    await waitForEditor(page);
    await expect(split).toHaveAttribute("data-layout", "side");

    // Switching back also works.
    await stackedBtn.click();
    await expect(split).toHaveAttribute("data-layout", "stacked");
    await expect(stackedBtn).toHaveAttribute("aria-pressed", "true");
    await expect(sideBtn).toHaveAttribute("aria-pressed", "false");
  });
});

test.describe("Open in Playground links", () => {
  test("/examples renders one link per example", async ({ page }) => {
    await page.goto("/examples");
    const examples = page.locator("article.example-item");
    await expect(examples).toContainText(["Hello, world", "Dates", "Generics"]);
    for (const example of await examples.all()) {
      await expect(example.getByLabel("Open in Playground")).toHaveCount(1);
    }
  });

  test("example links encode the .kex filename in the URL hash", async ({
    page,
  }) => {
    await page.goto("/examples");
    const href = await page
      .locator('#hello a[aria-label="Open in Playground"]')
      .first()
      .getAttribute("href");
    expect(href).toMatch(/^\/playground#code\/hello\.kex\//);
  });

  test("clicking an example's Playground link loads its code under the right name", async ({
    page,
    context,
  }) => {
    await page.goto("/examples");
    const openLink = page
      .locator('#hello a[aria-label="Open in Playground"]')
      .first();

    // The link has target="_blank" — capture the popup and test on it.
    const [pgPage] = await Promise.all([
      context.waitForEvent("page"),
      openLink.click(),
    ]);
    await waitForEditor(pgPage);
    await waitForReady(pgPage);

    // The hello example lands in a transient tab named "hello.kex".
    const tabs = await tabSnapshot(pgPage);
    expect(tabs).toEqual(["* T hello.kex"]);

    // The hello example's #code/ link decodes to a program that prints
    // "Hello, world!" — proves the link carries real program text.
    await pgPage.locator("#pg-run").click();
    await expect(pgPage.locator("#pg-output")).toContainText("Hello, world!", {
      timeout: 20_000,
    });
  });

  test("/ (home) wires Playground links on the hero and section blocks", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("#panel-pattern-matching")).toBeVisible();
    await expect(page.locator("[data-showcase-tab]").last()).toHaveText("Web server");
    for (const panel of await page.locator("[data-showcase-panel]").all()) {
      const local = (await panel.getAttribute("data-showcase-panel")) === "rodolfo";
      await expect(panel.locator('a[aria-label="Open in Playground"]')).toHaveCount(local ? 0 : 1);
    }
    await expect(page.locator('#genserver a[aria-label="Open in Playground"]')).toHaveCount(1);
  });

  test("all four shopping list examples show the same client operations", async ({ page }) => {
    await page.goto("/");
    const section = page.locator("#genserver");
    for (const language of ["kex", "elixir", "erlang", "gleam"]) {
      if (language !== "kex") {
        await section.locator(`[data-compare-choice="${language}"]`).click();
      }
      const code = language === "kex"
        ? section.locator("pre code").first()
        : section.locator(`[data-compare-panel="${language}"] pre code`);
      await expect(code).toBeVisible();
      await expect(code).toContainText(/coffee[\s\S]*milk[\s\S]*items/);
    }
  });

  test("theme follows the system until a visitor chooses a mode", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: "Dark mode" }).click();
    await page.goto("/examples");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  });
});

// The interpreter used to lose the functions of these programs, or count their
// lines from the wrong place.
for (const [name, code, output] of [
  ["a comment", "# twice\nlet twice(n: Integer) -> Integer = n * 2\n\nmain do\n  IO.printLine(twice(21))\nend", "42"],
  ["a using", "using Complex\n\nlet size(a: Complex) -> Float = a.abs\n\nmain do\n  IO.printLine(size(Complex.of(3.0, 4.0)))\nend", "5.0"],
  ["a constant", "let ONE = [1]\n\nlet all(n: Integer) -> [Integer] = [n | ONE]\n\nmain do\n  IO.printLine(all(2))\nend", "[2, 1]"],
  ["a trait, with main indented", "trait Named do\n  let label = \"a\"\nend\n  main do\n    IO.printLine(1 + 1)\n  end", "2"],
  ["main, with an error on line 2", "main do\n  IO.printLine(1 / 0)\nend", "<stdin>:2:"],
  ["a comment, with an error on line 3", "# hi\nmain do\n  IO.printLine(1 / 0)\nend", "<stdin>:3:"],
  ["a constant, with an error on line 4", "let ONE = 1\n\nmain do\n  IO.printLine(1 / 0)\nend", "<stdin>:4:"],
] as const) {
  test(`a program can start with ${name}`, async ({ page }) => {
    await page.goto(`/playground#code/start.kex/${LZString.compressToEncodedURIComponent(code)}`);
    await expect(page.locator("#pg-status")).toHaveText("ready", { timeout: 60_000 });
    await page.waitForSelector("#pg-editor .monaco-editor");
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText(output);
  });
}

test("editor highlights the current keywords and literals", async ({ page }) => {
  const code = [
    "serving Counter do",
    "  async slot bump ::> Integer",
    "  foul starting do",
    "  let go = @name.match(re`\\d+`).try rescue None",
    "  let sum = 0b10 + 0o7",
    '  send(sep:"x", :ok, :"a b", \'A\')',
    '  let page = $`hi ${ {a: 1}.get("a") } there',
    "    let inside",
    "  `",
    "  let static = 1 when this",
  ].join("\n");
  await page.goto(`/playground#code/syntax.kex/${LZString.compressToEncodedURIComponent(code)}`);
  await waitForEditor(page);

  const KEYWORD = "rgb(240, 201, 135)";
  const STRING = "rgb(201, 224, 160)";
  const NUMBER = "rgb(255, 193, 138)";
  const CONSTANT = "rgb(230, 169, 96)";
  const FUNCTION = "rgb(255, 224, 160)";
  const NAME = "rgb(214, 214, 230)";

  // Color of the character where `text` starts on the given line.
  const colorOf = (line: number, text: string) =>
    page.evaluate(
      ([line, text]) => {
        const rows = [...document.querySelectorAll<HTMLElement>("#pg-editor .view-line")]
          .sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top));
        const row = rows[line];
        if (!row) return "no such line";
        let at = (row.textContent ?? "").replace(/\u00a0/g, " ").indexOf(text);
        if (at < 0) return "no such text";
        for (const span of row.querySelectorAll<HTMLElement>(":scope > span > span")) {
          const length = span.textContent?.length ?? 0;
          if (at < length) return getComputedStyle(span).color;
          at -= length;
        }
        return "no span";
      },
      [line, text] as const,
    );

  const expected: [number, string, string][] = [
    [0, "serving", KEYWORD],
    [1, "async", KEYWORD],
    [1, "slot", KEYWORD],
    [1, "bump", FUNCTION],
    [2, "foul", KEYWORD],
    [2, "starting", KEYWORD],
    [3, "match", FUNCTION], // a method here, not the keyword
    [3, "\\d+", STRING],
    [3, "try", KEYWORD],
    [3, "rescue", KEYWORD],
    [4, "0b10", NUMBER],
    [4, "0o7", NUMBER],
    [5, '"x"', STRING],
    [5, ":ok", CONSTANT],
    [5, ':"a b"', CONSTANT],
    [5, "'A'", STRING],
    [6, "hi", STRING],
    [6, "get", FUNCTION],
    [6, "there", STRING], // the record's `}` does not end the interpolation
    [7, "let", STRING],
    [9, "let", KEYWORD],
    [9, "static", NAME], // no longer a keyword
    [9, "when", KEYWORD],
    [9, "this", KEYWORD],
  ];
  for (const [line, text, color] of expected) {
    await expect.poll(() => colorOf(line, text), { message: `${line}: ${text}` }).toBe(color);
  }
});

// Every run starts from nothing: what an earlier run defined must not be seen.
test.describe("/playground runs the program as it is now", () => {
  const circle = (area: string) => `record Circle do
radius : Float
end
make Circle do
let area = ${area}
end
main do
IO.printLine(Circle { radius: 5.0 }.area)
end`;
  const open = async (page: Page, code: string) => {
    await page.goto(`/playground#code/edit.kex/${LZString.compressToEncodedURIComponent(code)}`);
    await waitForReady(page);
  };
  // In one go: typed key by key, a program sets off the editor's completion.
  const setProgram = async (page: Page, code: string) => {
    await page.locator("#pg-editor").click();
    await page.keyboard.press("Control+a");
    await page.keyboard.insertText(code);
  };
  const run = (page: Page) => page.locator("#pg-run").click();
  const output = (page: Page) => page.locator("#pg-output");

  test("after an edit to a function in a make block", async ({ page }) => {
    await open(page, circle("@radius"));
    await run(page);
    await expect(output(page)).toHaveText("5.0");
    // More than once: each run has to leave a clean start for the next.
    for (const [area, printed] of [["@radius * 2.0", "10.0"], ["@radius * 3.0", "15.0"]]) {
      await setProgram(page, circle(area));
      await run(page);
      await expect(output(page)).toHaveText(printed);
    }
  });

  test("after an edit to a trait's default function", async ({ page }) => {
    const shape = (text: string) => `trait Named do
let label = "${text}"
end
record Circle do
radius : Float
end
make Circle, implement: Named do
end
main do
IO.printLine(Circle { radius: 5.0 }.label)
end`;
    await open(page, shape("before"));
    await run(page);
    await expect(output(page)).toHaveText("before");
    await setProgram(page, shape("after"));
    await run(page);
    await expect(output(page)).toHaveText("after");
  });

  test("after a function it still calls is removed", async ({ page }) => {
    const main = "main do\nIO.printLine(twice(21))\nend";
    await open(page, `let twice(n: Integer) -> Integer = n * 2\n${main}`);
    await run(page);
    await expect(output(page)).toHaveText("42");
    await setProgram(page, main);
    await run(page);
    await expect(output(page)).toContainText("twice");
    await expect(output(page)).not.toHaveText("42");
  });

  test("in another tab that uses the same names", async ({ page }) => {
    await open(page, circle("@radius"));
    await run(page);
    await expect(output(page)).toHaveText("5.0");
    await page.locator("#pg-new-tab").click();
    await setProgram(page, circle("@radius * 4.0"));
    await run(page);
    await expect(output(page)).toHaveText("20.0");
  });

  test("when Run is pressed again right away", async ({ page }) => {
    await open(page, circle("@radius"));
    await run(page);
    await run(page);
    await run(page);
    await expect(page.locator("#pg-status")).toHaveText("ready");
    await expect(output(page)).toHaveText("5.0");
    await setProgram(page, circle("@radius * 2.0"));
    await run(page);
    await expect(output(page)).toHaveText("10.0");
  });

  for (const [name, code, error] of [
    ["a syntax error", 'main do\nIO.printLine("a"\nend', "KEXEP-0066"],
    ["a runtime error", "main do\nIO.printLine(1 / 0)\nend", "runtime error"],
    ["a type error", 'main do\nlet n: Integer = "a"\nend', "2:"],
  ]) {
    test(`and shows ${name} in red, on the screen`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await open(page, code);
      await run(page);
      await expect(output(page)).toContainText(error);
      await expect(output(page)).toHaveAttribute("data-state", "error");
      await expect(output(page).locator("..")).toBeInViewport({ ratio: 0.99 });
    });
  }
});

test("the editor's completion list is in the editor's font", async ({ page }) => {
  await page.goto(`/playground#code/x.kex/${LZString.compressToEncodedURIComponent("let circle = 1\n")}`);
  await waitForEditor(page);
  await page.locator("#pg-editor").click();
  await page.keyboard.press("Control+End");
  await page.keyboard.type("cir", { delay: 50 });
  await expect(page.locator(".suggest-widget .label-name").first()).toHaveCSS("font-family", /monospace/);
});

test("a runtime error is underlined in the editor until the next edit", async ({ page }) => {
  // The constant puts a line in front of what the interpreter sees.
  const code = "let ONE = 1\n\nmain do\n  IO.printLine(1 / 0)\nend";
  await page.goto(`/playground#code/x.kex/${LZString.compressToEncodedURIComponent(code)}`);
  await waitForReady(page);
  await page.locator("#pg-run").click();
  const mark = page.locator("#pg-editor .squiggly-error");
  await expect(mark).toHaveCount(1);
  const [marked, line] = await Promise.all([mark.boundingBox(), page.locator("#pg-editor .view-line", { hasText: "1 / 0" }).boundingBox()]);
  expect(Math.abs(marked!.y - line!.y)).toBeLessThan(line!.height);
  await page.locator("#pg-editor").click();
  await page.keyboard.press("Control+End");
  await page.keyboard.type(" ");
  await expect(mark).toHaveCount(0);
});

test.describe("/playground checks the program as `kex` does", () => {
  const PURE = "let hour -> Integer = DateTime.now.hour\n\nmain do\n  IO.printLine(hour)\nend";
  const open = async (page: Page, code: string) => {
    await page.goto(`/playground#code/check.kex/${LZString.compressToEncodedURIComponent(code)}`);
    await waitForReady(page);
  };
  const errors = (page: Page) => page.locator("#pg-editor .squiggly-error");

  test("and doesn't run one with an error", async ({ page }) => {
    await open(page, PURE);
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toHaveText(
      "1:35: [KEXEF-0001]: Error, cannot call foul function 'DateTime.now' from pure context",
    );
    await expect(page.locator("#pg-output")).toHaveAttribute("data-state", "error");
    await expect(page.locator("#pg-status")).toHaveText("ready");
  });

  test("and underlines errors without a run, until they are fixed", async ({ page }) => {
    await open(page, PURE);
    await expect(errors(page)).toHaveCount(1);
    await expect(page.locator("#pg-output")).toHaveAttribute("data-state", "idle");
    await page.locator("#pg-editor").click();
    await page.keyboard.press("Control+a");
    await page.keyboard.insertText(PURE.replace("let hour", "foul hour"));
    await expect(errors(page)).toHaveCount(0);
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toHaveText(/^\d+$/);
  });

  test("and links the hover to the error's page", async ({ page }) => {
    await open(page, PURE);
    await expect(errors(page)).toHaveCount(1);
    await errors(page).hover({ force: true });
    const hover = page.locator(".monaco-hover", { hasText: "cannot call foul function" });
    await expect(hover).toBeVisible();
    await expect(hover.locator("a", { hasText: "KEXEF-0001" })).toBeVisible();
  });

  test("and underlines the right place after an accent and an emoji", async ({ page }) => {
    await open(page, 'let twice(n: Integer) -> Integer = n * 2\nlet all = ["á😀", twice("á")]');
    await expect(errors(page)).toHaveCount(1);
    const [mark, line] = await Promise.all([errors(page).boundingBox(), page.locator("#pg-editor .view-line").nth(1).boundingBox()]);
    expect(Math.abs(mark!.y - line!.y)).toBeLessThan(line!.height);
  });

  test("and checks a program with a compiled block only when it runs", async ({ page }) => {
    await open(page, `compiled do\n  let TWO = 2\nend\n\n${PURE}`);
    await page.waitForTimeout(1500);
    await expect(errors(page)).toHaveCount(0);
    await page.locator("#pg-run").click();
    await expect(page.locator("#pg-output")).toContainText("KEXEF-0001");
    await expect(errors(page)).toHaveCount(1);
  });

  test("and finds nothing wrong with the examples", async ({ page }) => {
    test.setTimeout(120_000);
    await page.goto("/examples");
    const links = await page.locator('a[href*="/playground#code"]').evaluateAll((all) => [...new Set(all.map((a) => (a as HTMLAnchorElement).href))]);
    expect(links.length).toBeGreaterThan(10);
    await page.goto("/playground");
    await waitForReady(page);
    const programs = links.map((href) => LZString.decompressFromEncodedURIComponent(href.split("/").pop()!));
    const found = await page.evaluate(async (all) => {
      const { Kex } = await new Function("return import('/kex-repl/index.mjs')")();
      const kex = await Kex.create();
      const wrong: string[] = [];
      for (const code of all) for (const d of await kex.check(code)) wrong.push(`${code.slice(0, 40)}: ${d.message}`);
      return wrong;
    }, programs);
    expect(found).toEqual([]);
  });
});
