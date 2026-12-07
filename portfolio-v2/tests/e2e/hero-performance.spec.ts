import { expect, test } from "@playwright/test";

// Count actual GPU draws rather than implementation-specific animation callbacks.
test("hero bounds draws, pauses outside viewport and renders theme in reduced motion", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const state = window as unknown as { heroDraws: number };
    state.heroDraws = 0;
    const draw = WebGL2RenderingContext.prototype.drawElements;
    WebGL2RenderingContext.prototype.drawElements = function (...args) {
      state.heroDraws++;
      return Reflect.apply(draw, this, args);
    };
    sessionStorage.setItem("jxck-intro", "seen");
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".entry")).toBeHidden({ timeout: 10000 });
  await expect(page.locator(".scene-control canvas")).toBeVisible();
  const draws = () =>
    page.evaluate(() => (window as unknown as { heroDraws: number }).heroDraws);
  await expect.poll(draws).toBeGreaterThan(0);
  let before = await draws();
  await page.waitForTimeout(1000);
  const running = (await draws()) - before;
  expect(running).toBeGreaterThan(0);
  // Six meshes per frame; allow scheduling jitter around the 30fps budget.
  expect(running).toBeLessThanOrEqual(210);
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.waitForTimeout(1000);
  before = await draws();
  await page.waitForTimeout(500);
  expect(await draws()).toBe(before);
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect.poll(draws).toBeGreaterThan(before);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForTimeout(500);
  before = await draws();
  await page.waitForTimeout(500);
  expect(await draws()).toBe(before);
  await page.locator("#theme-preference").selectOption("dark");
  await expect.poll(draws).toBeGreaterThan(before);
  await page.waitForTimeout(500);
  before = await draws();
  await page.waitForTimeout(500);
  expect(await draws()).toBe(before);
});
