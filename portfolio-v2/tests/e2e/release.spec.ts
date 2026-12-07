import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { featuredProjects } from "../../src/data/projects";

const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
] as const;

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
      await expect(page.locator("[data-intro]")).toBeHidden();
      await expect(page.locator("main > section")).toHaveCount(4);
      await expect(page.locator(".work-carousel__semantic a")).toHaveCount(3);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: `artifacts/screenshots/v22-${width}x${height}-${palette}.png`,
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
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(result.violations).toEqual([]);
    });
  }
}

test("theme persistence and system updates", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("#theme-preference").selectOption("light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("#theme-preference").selectOption("system");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("cinematic opening can be skipped without clipping the hero", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const intro = page.locator("[data-intro]");
  await expect(intro).toBeVisible();
  await page.getByRole("button", { name: /skip the opening/i }).click();
  await expect(intro).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(page.locator(".hero__actions a").first()).toBeVisible();
  await page.reload();
  await expect(intro).toBeHidden();
});

test("carousel controls select the named project and survive viewport leave", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const stage = page.locator(".work-carousel");
  await stage.scrollIntoViewIfNeeded();
  await expect(page.locator(".work-carousel__visual canvas")).toBeVisible();
  const title = page.locator(".work-carousel__info h3");
  await expect(title).toHaveText("JLPT Seat Watcher");
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(title).toHaveText("Forge Resume");
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(title).toHaveText("BillEase");
  await expect(page.locator(".work-carousel__info a").first()).toHaveAttribute(
    "href",
    "/work/bill-ease/",
  );
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await stage.scrollIntoViewIfNeeded();
  await expect(title).toHaveText("BillEase");
});

test("hero WebGL paints and restores the static artwork after context loss", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const canvas = page.locator(".scene-control canvas");
  await expect(canvas).toBeVisible();
  await expect(page.locator(".scene-control")).toHaveClass(
    /scene-control--ready/,
  );
  await expect(page.locator(".hero-art__fallback")).toHaveCSS(
    "visibility",
    "hidden",
  );
  const pixels = await canvas.evaluate((el) => {
    return new Promise<number>((resolve) => {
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
          (value, index) => index % 4 === 3 && value > 0,
        ).length;
        if (count > 100 || ++attempts >= 10) resolve(count);
        else requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
  });
  expect(pixels).toBeGreaterThan(100);
  await canvas.evaluate((el) =>
    el.dispatchEvent(new Event("webglcontextlost", { cancelable: true })),
  );
  await expect(canvas).toHaveCount(0);
  await expect(page.locator(".hero-art__fallback")).toHaveCSS(
    "visibility",
    "visible",
  );
});

test("no JavaScript retains every project link and contact fallback", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    colorScheme: "light",
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".work-carousel__semantic a")).toHaveCount(3);
  await expect(page.locator("#theme-preference")).toBeDisabled();
  await expect(page.locator("#contact-form button")).toBeEnabled();
  await expect(page.locator("#contact-form")).toHaveAttribute(
    "action",
    "https://formspree.io/f/xjyrkbzy",
  );
  await page.locator(".mobile-menu summary").click();
  await expect(page.locator(".mobile-menu")).toHaveAttribute("open", "");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await context.close();
});

test("sitemap matches indexable routes and utility pages set correct robots rules", async ({
  page,
}) => {
  await page.goto("/sitemap.xml");
  const xml = await page.locator("body").textContent();
  expect(xml).not.toContain("/privacy/");
  for (const project of featuredProjects)
    expect(xml).toContain(`/work/${project.slug}/`);
  await page.goto("/privacy/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,nofollow",
  );
});

test("static not found route renders a useful branded recovery", async ({
  page,
}) => {
  const response = await page.goto("/missing-v22-route");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("404");
  await expect(page.getByRole("link", { name: /return home/i })).toBeVisible();
});

test("case studies fit all release viewports in both palettes", async ({
  page,
}) => {
  for (const palette of ["light", "dark"] as const) {
    await page.emulateMedia({ colorScheme: palette, reducedMotion: "reduce" });
    for (const project of featuredProjects) {
      await page.goto(`/work/${project.slug}/`, {
        waitUntil: "domcontentloaded",
      });
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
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
