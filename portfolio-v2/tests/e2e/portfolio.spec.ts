import { expect, test } from "@playwright/test";
import { projects } from "../../src/data/projects";

for (const width of [390, 1440]) {
  test(`portfolio reading path ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator(".entry")).toBeHidden();
    await expect(page.locator("main > section")).toHaveCount(8);
    await page.locator(".layers summary").last().click();
    await expect(page.locator(".layers details").last()).toHaveAttribute(
      "open",
      "",
    );
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.locator(".project").first().click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "JLPT Seat Watcher",
    );
  });
}
test("content survives without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".project")).toHaveCount(projects.length);
  await expect(page.locator(".entry")).toBeHidden();
  await context.close();
});
