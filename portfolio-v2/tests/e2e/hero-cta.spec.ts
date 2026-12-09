import { expect, test } from "@playwright/test";

test("the compact square Explore work link reaches Projects", async ({
  page,
}) => {
  await page.emulateMedia({
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  await page.goto("/#main");
  const link = page.getByRole("link", { name: "Explore work" });
  await expect(link).toHaveCSS("border-radius", "0px");
  await expect(link).toHaveAttribute("href", "#work");
  await expect(link.locator("canvas")).toHaveCount(0);
  expect((await link.boundingBox())?.height).toBeLessThanOrEqual(48);
  expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await link.click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.getByRole("heading", { name: "Projects." })).toBeVisible();
});

test("touch/reduced motion retains a native Explore work link without a GPU canvas", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const link = page.getByRole("link", { name: "Explore work" });
  await expect(link).toBeVisible();
  await expect(link.locator("canvas")).toHaveCount(0);
  await link.press("Enter");
  await expect(page).toHaveURL(/#work$/);
});

test("touch-first phones keep the approved portrait without starting a WebGL renderer", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    colorScheme: "light",
    reducedMotion: "no-preference",
  });
  try {
    const page = await context.newPage();
    await page.goto("/#main");
    const art = page.locator(".hero-artwork");
    await expect(art.locator(".hero-artwork__mobile-light")).toBeVisible();
    await expect(art.locator(".hero-artwork__base")).toBeHidden();
    await expect(art.locator("canvas")).toHaveCount(0);
  } finally {
    await context.close();
  }
});
