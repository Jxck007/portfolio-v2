import { expect, test } from "@playwright/test";

test("masthead letters have four independent, non-overlapping phases that loop without hover", async ({
  page,
}) => {
  await page.emulateMedia({
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  await page.goto("/#main");
  const home = page.getByRole("link", { name: "JXCK home" });
  await expect(home).toHaveAttribute("href", "/");
  const phases = await home.locator(".wordmark__glyph").evaluateAll((letters) =>
    letters.map((letter) => {
      const style = getComputedStyle(letter, "::after");
      const box = letter.getBoundingClientRect();
      return {
        name: style.animationName,
        iterations: style.animationIterationCount,
        delay: parseFloat(style.animationDelay) * 1000,
        left: box.left,
        right: box.right,
      };
    }),
  );
  expect(phases.map((phase) => phase.delay)).toEqual([0, 290, 580, 870]);
  for (const [index, phase] of phases.entries()) {
    expect(phase.name).toBe("nav-glint");
    expect(phase.iterations).toBe("infinite");
    if (index > 0) expect(phase.left).toBeGreaterThan(phases[index - 1].right);
  }
});

test("reduced motion retains the plain masthead wordmark", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const home = page.getByRole("link", { name: "JXCK home" });
  await expect(home.locator(".wordmark__fallback")).toHaveText("JXCK.");
  await expect(home.locator(".wordmark__fallback")).toBeVisible();
  await expect(home.locator("canvas")).toHaveCount(0);
  expect(
    await home
      .locator(".wordmark__glyph")
      .first()
      .evaluate((glyph) => getComputedStyle(glyph, "::after").animationName),
  ).toBe("none");
});

test("all seven section links are usable at 320px and reach real sections", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  const links = nav.getByRole("link");
  await expect(links).toHaveCount(7);
  for (const link of await links.all()) {
    const href = await link.getAttribute("href");
    const hash = href?.split("#")[1];
    expect(hash).toBeTruthy();
    await expect(page.locator(`section[id="${hash}"]`)).toBeAttached();
    await expect(link).toBeVisible();
    const box = await link.boundingBox();
    expect((box?.x ?? -1) + (box?.width ?? 320)).toBeLessThanOrEqual(320);
  }
  await nav.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.locator("#experience")).toBeInViewport();
});
