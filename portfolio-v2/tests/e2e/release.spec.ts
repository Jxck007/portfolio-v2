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
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(
        page
          .getByRole("navigation", { name: "Main navigation" })
          .getByRole("link", { name: "Work" }),
      ).toBeVisible();
      await expect(
        page
          .getByRole("navigation", { name: "Main navigation" })
          .getByRole("link", { name: "Contact" }),
      ).toBeVisible();
      await expect(
        page.getByRole("switch", { name: "Dark appearance" }),
      ).toHaveCount(1);
      await expect(page.locator("#work summary")).toHaveCount(
        featuredProjects.length,
      );
      await expect(page.locator(".hero canvas")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: `artifacts/screenshots/v24-${width}x${height}-${palette}.png`,
        fullPage: false,
      });
      expect(errors).toEqual([]);
    });
  }
  for (const route of ["/", "/work/jlpt-seat-watcher/", "/missing-v24-route"]) {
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

test("one theme switch persists the explicit Light or Dark choice", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  const toggle = page.getByRole("switch", { name: "Dark appearance" });
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  await expect(
    page.getByRole("button", { name: "System", exact: true }),
  ).toHaveCount(0);
  await toggle.press("Space");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-checked", "false");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "light" });
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-checked", "true");
});

test("opening is brief, skippable and settles into the actual hero", async ({
  page,
}) => {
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

test("project navigation exposes the matching screenshot and keyboard details", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const stage = page.locator("#work");
  await stage.scrollIntoViewIfNeeded();
  const next = stage.getByRole("button", { name: "Next project" });
  await expect(next).toBeVisible();
  const first = stage.getByLabel(
    `View project details: ${featuredProjects[0].title}`,
  );
  const second = stage.getByLabel(
    `View project details: ${featuredProjects[1].title}`,
  );
  await first.focus();
  await first.press("Enter");
  await expect(
    stage.locator(`a[href="/work/${featuredProjects[0].slug}/"]`),
  ).toBeVisible();
  await first.press("Escape");
  await expect(first).toBeFocused();
  await expect(
    stage.locator(`a[href="/work/${featuredProjects[0].slug}/"]`),
  ).toBeHidden();
  await expect(next).toHaveCount(1);
  await next.click();
  await expect(second).toBeVisible();
  await second.click();
  await expect(
    stage.locator(`a[href="/work/${featuredProjects[1].slug}/"]`),
  ).toBeVisible();
  await expect(stage.locator("img:visible")).toHaveCount(1);
});

test("tapping a project image opens its details on a touch viewport", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await page.locator("#work").scrollIntoViewIfNeeded();
    await expect(
      page.getByRole("button", { name: "Next project" }),
    ).toBeVisible();
    const opener = page.getByLabel(
      `View project details: ${featuredProjects[0].title}`,
    );
    await opener.tap();
    const link = page.locator(
      `#work a[href="/work/${featuredProjects[0].slug}/"]`,
    );
    await expect(link).toBeVisible();
    await page.getByRole("button", { name: "Close project details" }).tap();
    await expect(link).toBeHidden();
  } finally {
    await context.close();
  }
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
  await expect(page.locator("#work summary")).toHaveCount(
    featuredProjects.length,
  );
  await expect(
    page.getByRole("switch", { name: "Dark appearance" }),
  ).toBeHidden();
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

test("Route Relay keeps the HTTP 404 while the optional simulation can succeed", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("/missing-v24-route");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("404");
  await expect(page.getByRole("link", { name: /return home/i })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,nofollow",
  );
  await page.getByRole("button", { name: "Origin", exact: true }).click();
  await expect(page.getByRole("status")).toContainText(/try port 1/i);
  for (const name of ["Edge", "Cache", "Origin"]) {
    await page.getByRole("button", { name, exact: true }).click();
  }
  await expect(page.locator("[data-digits]")).toHaveText("ROUTED");
  await expect(page.getByRole("status")).toContainText(/simulation/i);
  await expect(page).toHaveURL(/missing-v24-route/);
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
