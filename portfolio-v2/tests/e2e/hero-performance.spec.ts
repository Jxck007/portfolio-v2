import { expect, test } from "@playwright/test";

test("reduced motion keeps the first frame readable and mounts no hero WebGL", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator(".hero__wordmark")).toBeVisible();
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(hero.getByRole("button", { name: "Skip intro" })).toBeHidden();
  await expect(hero.getByRole("link", { name: "Explore work" })).toBeVisible();
  await expect(hero.locator(".hero__glyph").first()).toHaveCSS(
    "transform",
    "none",
  );
});
