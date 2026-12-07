import { expect, test } from "@playwright/test";
import { featuredProjects } from "../../src/data/projects";

test("homepage has the compact editorial reading path", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "Thinking in systems. Building forward.",
    }),
  ).toBeVisible();
  await expect(page.locator("main > section")).toHaveCount(4);
  await expect(page.locator(".work-carousel__semantic a")).toHaveCount(3);
  for (const project of featuredProjects) {
    await expect(
      page.locator(`.work-carousel__semantic a[href="/work/${project.slug}/"]`),
    ).toHaveCount(1);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("project links remain available without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".work-carousel__semantic a")).toHaveCount(
    featuredProjects.length,
  );
  await expect(page.locator("[data-intro]")).toBeHidden();
  await context.close();
});
