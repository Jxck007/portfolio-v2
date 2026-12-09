import { expect, test } from "@playwright/test";

test("TechText enhances the masthead mark on hover without replacing its home link", async ({
  page,
}) => {
  await page.emulateMedia({
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  await page.goto("/#main");
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  const home = page.getByRole("link", { name: "JXCK home" });
  const canvas = home.locator("[data-tech-ready] canvas");
  await expect(canvas).toBeVisible();
  await expect(home).toHaveAttribute("href", "/");
  const ink = () =>
    canvas.evaluate((element: HTMLCanvasElement) => {
      const ctx = element.getContext("2d");
      if (!ctx) return 0;
      const samples = ctx.getImageData(
        0,
        0,
        element.width,
        element.height,
      ).data;
      let digest = 0;
      for (let i = 0; i < samples.length; i += 4)
        digest = (digest * 31 + samples[i] + samples[i + 3]) >>> 0;
      return digest;
    });
  const before = await ink();
  expect(before).not.toBe(0);
  await canvas.hover({ position: { x: 12, y: 22 } });
  await expect.poll(ink).not.toBe(before);
  await home.focus();
  await expect(home).toBeFocused();
});

test("reduced motion retains the plain masthead wordmark", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const home = page.getByRole("link", { name: "JXCK home" });
  await expect(home.locator(".wordmark__fallback")).toHaveText("JXCK.");
  await expect(home.locator(".wordmark__fallback")).toBeVisible();
  await expect(home.locator("canvas")).toHaveCount(0);
});
