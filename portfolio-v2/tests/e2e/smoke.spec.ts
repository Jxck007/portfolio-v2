import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const viewports = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1366, height: 768 },
  { width: 1920, height: 1080 },
];

for (const viewport of viewports) {
  test(`smoke ${viewport.width}×${viewport.height}`, async ({ page }) => {
    await page.setViewportSize(viewport);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/smoke/");
    const heading = page.getByRole("heading", {
      name: "React and motion smoke test",
    });
    await page.getByRole("button", { name: "Hydration counter: 0" }).click();
    await expect(
      page.getByRole("button", { name: "Hydration counter: 1" }),
    ).toBeVisible();
    await expect(heading).toHaveAttribute("data-split-words", "5");
    await expect(heading).toHaveAttribute("data-timeline-done", "true");
    await expect(
      page.getByRole("img", { name: /Infrastructure diagram/ }),
    ).toBeVisible();
    await expect(
      page.locator('[data-scene-state="webgl"] canvas'),
    ).toBeVisible();
    expect(
      await page
        .locator("[data-tailwind-check]")
        .evaluate((el) => getComputedStyle(el).paddingTop),
    ).toBe("24px");
    const font = await page.evaluate(async () => {
      await document.fonts.load('400 16px "Geist Variable"');
      return [...document.fonts].some(
        (f) => f.family.includes("Geist") && f.status === "loaded",
      );
    });
    expect(font).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.screenshot({
      path: `artifacts/screenshots/smoke-${viewport.width}x${viewport.height}.png`,
      fullPage: false,
    });
    const marker = page.getByText("ScrollTrigger marker");
    await marker.evaluate((node) => node.scrollIntoView({ block: "center" }));
    await expect(marker).toHaveAttribute("data-entered", "true");
    expect(errors).toEqual([]);
  });
}

test("reduced motion and axe", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/smoke/");
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "reduced",
  );
  await expect(page.getByText("Static scene fallback")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "React and motion smoke test" }),
  ).not.toHaveAttribute("data-split-words", "5");
  const result = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(result.violations).toEqual([]);
});

test("unavailable WebGL uses static fallback", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      id: string,
      ...args: unknown[]
    ) {
      if (id.startsWith("webgl")) return null;
      return Reflect.apply(original, this, [id, ...args]);
    } as typeof original;
  });
  await page.goto("/smoke/");
  await expect(page.locator("[data-motion]")).toHaveAttribute(
    "data-motion",
    "full",
  );
  await expect(page.getByText("Static scene fallback")).toBeVisible();
});
