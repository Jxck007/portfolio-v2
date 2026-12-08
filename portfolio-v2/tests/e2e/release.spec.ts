import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { featuredProjects } from "../../src/data/projects";

const sizes = [
  [320, 568],
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [820, 1180],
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
      await expect(page.locator("main > section")).toHaveCount(4);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(
        "JXCK — Thinking in systems. Building forward.",
      );
      await expect(page.locator(".featured-projects__semantic a")).toHaveCount(
        2,
      );
      await expect(page.locator(".hero canvas")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: `artifacts/screenshots/v23-${width}x${height}-${palette}.png`,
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

test("theme control persists Light, Dark and System choices", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator("summary[data-theme-summary]").click();
  await page.getByRole("button", { name: "Light" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("summary[data-theme-summary]").click();
  await page.getByRole("button", { name: "System", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.emulateMedia({ colorScheme: "light" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("opening is brief, skippable and settles into the actual hero", async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.removeItem("jxck-v23-intro"));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const skip = page.getByRole("button", { name: "Skip intro" });
  await expect(skip).toBeVisible();
  await skip.click();
  await expect(skip).toBeHidden();
  const primary = page.getByRole("link", { name: "Explore work" });
  await expect(primary).toBeVisible();
  await expect(primary).toBeFocused();
  await page.reload();
  await expect(skip).toBeHidden();
});

test("featured project carousel changes projects without duplicate panels", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const stage = page.locator(".featured-projects");
  await stage.scrollIntoViewIfNeeded();
  const canvas = stage.locator("canvas");
  await expect(canvas).toBeVisible();
  const firstFrame = (await canvas.screenshot()).toString("base64");
  const caption = stage.locator(".featured-projects__caption > a");
  await expect(caption).toHaveAttribute("href", "/work/jlpt-seat-watcher/");
  await page.getByRole("button", { name: "Next project" }).click();
  await expect(caption).toHaveAttribute("href", "/work/bill-ease/");
  await expect
    .poll(async () => (await canvas.screenshot()).toString("base64"), {
      timeout: 4000,
    })
    .not.toBe(firstFrame);
  await expect(stage.locator(".featured-projects__caption")).toHaveCount(1);
  await expect(stage.locator(".featured-projects__controls")).toHaveCount(1);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await stage.scrollIntoViewIfNeeded();
  await expect(caption).toHaveAttribute("href", "/work/bill-ease/");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(canvas).toBeHidden();
  await expect(stage.locator(".featured-projects__still")).toBeVisible();
  await expect(stage.locator(".featured-projects__still")).toHaveCSS(
    "opacity",
    "1",
  );
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(canvas).toBeVisible();
});

test("no JavaScript retains project choices and the native contact fallback", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
    colorScheme: "light",
  });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator(".featured-projects__semantic a")).toHaveCount(
    featuredProjects.length,
  );
  await expect(page.locator(".featured-projects__semantic")).toBeVisible();
  await expect(page.locator(".theme-menu")).toBeHidden();
  await expect(page.locator("#contact-form button")).toBeEnabled();
  await expect(page.locator("#contact-form")).toHaveAttribute(
    "action",
    "https://formspree.io/f/xjyrkbzy",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await context.close();
});

test("sitemap and project routes remain valid; private utility is not indexed", async ({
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
  for (const project of featuredProjects) {
    const response = await page.goto(`/work/${project.slug}/`);
    expect(response?.status()).toBe(200);
  }
});

test("static not found route renders a useful branded recovery", async ({
  page,
}) => {
  const response = await page.goto("/missing-v23-route");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("404");
  await expect(page.getByRole("link", { name: /return home/i })).toBeVisible();
});

test("hero action is in the keyboard sequence without animation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const primary = page.getByRole("link", { name: "Explore work" });
  for (let tab = 0; tab < 10; tab++) {
    await page.keyboard.press("Tab");
    if (await primary.evaluate((link) => link === document.activeElement))
      break;
  }
  await expect(primary).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#work$/);
});

test("JLPT case study links to workflow evidence, not a live demo", async ({
  page,
}) => {
  await page.goto("/work/jlpt-seat-watcher/");
  await expect(
    page.getByRole("link", { name: "Visit public demo" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: ".github/workflows/monitor.yml" }),
  ).toHaveAttribute(
    "href",
    /Jxck007\/JLPT-Seat-Watcher\/blob\/[a-f0-9]{40}\/\.github\/workflows\/monitor.yml$/,
  );
});
