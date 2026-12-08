import { expect, test } from "@playwright/test";

test("wordmark hover is decorative, reduced motion settles immediately, and no hero WebGL is created", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.addInitScript(() =>
    sessionStorage.setItem("jxck-v23-intro", "seen"),
  );
  await page.goto("/");
  await expect(page.locator(".hero__wordmark")).toBeVisible();
  await expect(page.locator(".hero canvas")).toHaveCount(0);
  const effect = page.locator(".hero__wordmark-effect");
  await page.locator(".hero__wordmark").hover();
  await expect(effect).toHaveClass(/is-active/);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(effect).toHaveCSS("display", "none");
  await expect(page.locator(".hero__glyph").first()).toHaveCSS(
    "transform",
    "none",
  );
});
