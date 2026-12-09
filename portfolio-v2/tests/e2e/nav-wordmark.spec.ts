import { expect, test } from "@playwright/test";

test("old TechText outlines all four letters in order and starts a second pass without hover", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() => {
    const letters: string[] = [];
    Object.assign(window, { logoLetters: letters });
    new MutationObserver((records) => {
      for (const { target } of records) {
        if (!(target instanceof HTMLElement)) continue;
        const letter = target.dataset.loopGlyph;
        if (letter && letters.at(-1) !== letter) letters.push(letter);
      }
    }).observe(document, {
      subtree: true,
      attributeFilter: ["data-loop-glyph"],
    });
  });
  await page.goto("/#main");
  const canvas = page.locator(".wordmark__graphic [data-tech-ready] canvas");
  await expect(canvas).toBeVisible();
  await expect
    .poll(
      () =>
        page.evaluate(() =>
          (Reflect.get(window, "logoLetters") as string[]).slice(0, 5).join(""),
        ),
      { timeout: 8500 },
    )
    .toBe("JXCKJ");
});

test("reduced motion retains the plain masthead wordmark", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const home = page.getByRole("link", { name: "JXCK home" });
  await expect(home.locator(".wordmark__fallback")).toHaveText("JXCK.");
  await expect(home.locator(".wordmark__fallback")).toBeVisible();
  await expect(home.locator("canvas")).toHaveCount(0);
});

test("320px menu supports keyboard, outside dismissal and links to all seven sections", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const toggle = nav.locator("summary");
  await expect(nav.getByRole("link")).toHaveCount(0);
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(nav.getByRole("link")).toHaveCount(7);
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "About" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(toggle).toBeFocused();
  await expect(nav.getByRole("link")).toHaveCount(0);
  await toggle.click();
  await page.mouse.click(6, 110); // Left gutter, outside the open menu.
  await expect(nav.getByRole("link")).toHaveCount(0);
  await toggle.click();
  for (const link of await nav.getByRole("link").all()) {
    const hash = (await link.getAttribute("href"))?.split("#")[1];
    expect(hash).toBeTruthy();
    await expect(page.locator(`section[id="${hash}"]`)).toBeAttached();
    const box = await link.boundingBox();
    expect((box?.x ?? -1) + (box?.width ?? 320)).toBeLessThanOrEqual(320);
  }
  await nav.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience")).toBeFocused();
  await expect(nav.getByRole("link")).toHaveCount(0);
});

test("native mobile navigation still works without scripts", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await page.locator("[data-mobile-menu] summary").click();
    await page.getByRole("link", { name: "Experience", exact: true }).click();
    await expect(page).toHaveURL(/#experience$/);
  } finally {
    await context.close();
  }
});
