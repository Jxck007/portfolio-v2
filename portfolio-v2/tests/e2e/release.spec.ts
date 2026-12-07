import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Release matrix includes narrow wrapping and the four mandated capture sizes.
const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];
for (const palette of ["light", "dark"] as const) {
  for (const [width, height] of sizes) {
    test(`home ${width}x${height} ${palette}`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({
        reducedMotion: "reduce",
        colorScheme: palette,
      });
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", palette);
      await expect(page.locator(".entry")).toBeHidden();
      await expect(page.locator(".project")).toHaveCount(6);
      for (const detail of await page.locator(".layers details").all())
        await detail.evaluate((el) => el.setAttribute("open", ""));
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.locator("img").evaluateAll(async (images) => {
        await Promise.all(
          images.map((image) => {
            (image as HTMLImageElement).loading = "eager";
            return (image as HTMLImageElement).decode();
          }),
        );
      });
      await page.waitForTimeout(1200);
      await page.screenshot({
        path: `artifacts/screenshots/release-${width}x${height}-${palette}.png`,
        fullPage: false,
      });
      expect(errors).toEqual([]);
    });
  }
  for (const route of ["/", "/work/jlpt-seat-watcher/"]) {
    test(`axe ${route} ${palette}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({
        reducedMotion: "reduce",
        colorScheme: palette,
      });
      await page.goto(route);
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
    });
  }
}
test("theme persistence, system updates and keyboard path", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.locator("#theme-preference").selectOption("light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.goto("/work/jlpt-seat-watcher/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("#theme-preference").selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
test("entry skip and session suppression", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".entry")).toBeVisible();
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.locator(".entry")).toBeHidden();
  await page.reload();
  await expect(page.locator(".entry")).toBeHidden();
});
test("home WebGL produces pixels, responds to pointer and survives loss", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator(".entry")).toBeHidden({ timeout: 10000 });
  const canvas = page.locator(".scene-control canvas");
  await expect(canvas).toBeVisible();
  await page.waitForTimeout(2000);
  const before = await canvas.screenshot();
  await canvas.hover({ position: { x: 20, y: 20 } });
  await page.waitForTimeout(500);
  expect(
    (await canvas.screenshot()).toString("base64") ===
      before.toString("base64"),
  ).toBe(false);
  // Buffers are transient; a capped renderer need not draw on every display frame.
  const pixels = await canvas.evaluate(
    (el) =>
      new Promise<number>((resolve) => {
        const gl = (el as HTMLCanvasElement).getContext("webgl2");
        if (!gl) return resolve(0);
        const data = new Uint8Array(
          gl.drawingBufferWidth * gl.drawingBufferHeight * 4,
        );
        let attempts = 0;
        const sample = () => {
          gl.readPixels(
            0,
            0,
            gl.drawingBufferWidth,
            gl.drawingBufferHeight,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            data,
          );
          const count = data.filter(
            (value, i) => i % 4 === 3 && value > 0,
          ).length;
          if (count > 100 || ++attempts >= 10) resolve(count);
          else requestAnimationFrame(sample);
        };
        requestAnimationFrame(sample);
      }),
  );
  expect(pixels).toBeGreaterThan(100);
  await canvas.evaluate((el) =>
    el.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
  );
  await expect(canvas).toHaveCount(0);
  await expect(page.locator(".orbit-static")).toBeVisible();
});
test("home unavailable WebGL retains static artwork", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      id: string,
      ...args: unknown[]
    ) {
      return id.startsWith("webgl")
        ? null
        : Reflect.apply(original, this, [id, ...args]);
    } as typeof original;
  });
  await page.goto("/");
  await expect(page.locator(".entry")).toBeHidden({ timeout: 10000 });
  await expect(page.locator(".orbit-static")).toBeVisible();
  await expect(page.locator(".scene-control canvas")).toHaveCount(0);
});

for (const palette of ["light", "dark"] as const) {
  test(`no JavaScript ${palette} menu and content`, async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      colorScheme: palette,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".project")).toHaveCount(6);
    await expect(page.locator(".entry")).toBeHidden();
    await page.locator(".mobile-menu summary").click();
    await expect(page.locator(".mobile-menu")).toHaveAttribute("open", "");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator("#theme-preference")).toBeDisabled();
    await expect(page.locator("#contact-form button")).toBeEnabled();
    await expect(page.locator("#contact-form")).toHaveAttribute(
      "action",
      "https://formspree.io/f/xjyrkbzy",
    );
    await context.close();
  });
}

test("all case studies fit all release viewports in both palettes", async ({
  page,
}) => {
  const { projects } = await import("../../src/data/projects");
  for (const palette of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: palette, reducedMotion: "reduce" });
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      for (const project of projects) {
        await page.goto(`/work/${project.slug}/`);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          `${project.slug}: ${width} ${palette}`,
        ).toBe(true);
      }
    }
  }
});
