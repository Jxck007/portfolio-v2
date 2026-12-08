import { expect, test } from "@playwright/test";
import { featuredProjects } from "../../src/data/projects";

test("homepage follows the compact typographic portfolio structure", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "JXCK — Thinking in systems. Building forward.",
    }),
  ).toBeVisible();
  await expect(page.locator("main > section")).toHaveCount(4);
  await expect(page.locator(".technology-lane")).toHaveCount(3);
  await expect(page.locator(".featured-projects__semantic a")).toHaveCount(
    featuredProjects.length,
  );
  await expect(page.locator(".hero canvas")).toHaveCount(0);
  for (const project of featuredProjects) {
    await expect(
      page.locator(
        `.featured-projects__semantic a[href="/work/${project.slug}/"]`,
      ),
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
  await expect(page.locator(".featured-projects__semantic a")).toHaveCount(
    featuredProjects.length,
  );
  await expect(page.locator(".featured-projects__semantic")).toBeVisible();
  await context.close();
});
