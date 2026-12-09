import { expect, test } from "@playwright/test";
import { featuredProjects } from "../../src/data/projects";

test("the homepage keeps one visible typographic hero and a single primary action", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero).toContainText("Jegadeesh Nandakumar");
  await expect(hero).toContainText(
    "DevOps · Cloud Infrastructure · Automation",
  );
  await expect(hero).toContainText("Thinking in systems.");
  await expect(hero).toContainText("Building forward.");
  await expect(hero.getByRole("link", { name: "Explore work" })).toHaveCount(1);
  await expect(hero.locator("canvas")).toHaveCount(0);
  const glyphs = await hero.locator(".hero__glyph").evaluateAll((items) =>
    items.map((glyph) => {
      const { left, right, height } = glyph.getBoundingClientRect();
      return { left, right, height };
    }),
  );
  expect(glyphs).toHaveLength(4);
  for (let i = 1; i < glyphs.length; i++) {
    expect(glyphs[i].left - glyphs[i - 1].right).toBeLessThan(
      glyphs[i].height * 0.08,
    );
  }
});

test("project evidence remains discoverable without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/");
    for (const project of featuredProjects) {
      await page.getByLabel(`View project details: ${project.title}`).click();
      await expect(
        page.locator(`#work a[href="/work/${project.slug}/"]`),
      ).toBeVisible();
    }
    await expect(
      page.getByRole("switch", { name: "Dark appearance" }),
    ).toBeHidden();
  } finally {
    await context.close();
  }
});

test("logo tracks expose names and one shared motion control", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#about");
  const infrastructure = page.getByRole("region", {
    name: "Infrastructure and cloud technologies",
  });
  const delivery = page.getByRole("region", {
    name: "Automation, delivery and supporting technologies",
  });
  await expect(infrastructure).toBeVisible();
  await expect(delivery).toBeVisible();
  const pause = page.getByRole("button", { name: "Pause logo motion" });
  await expect(pause).toHaveCount(1);
  await pause.click();
  const resume = page.getByRole("button", { name: "Resume logo motion" });
  await expect(resume).toBeVisible();
  const linux = infrastructure.getByRole("button", {
    name: "Linux",
    exact: true,
  });
  await expect(linux).toHaveCount(1);
  await linux.focus();
  await expect(page.locator(".stack-marquee__caption")).toContainText("Linux");
  await resume.click();
  await expect(pause).toBeVisible();
});

test("logo tracks have a readable static reduced-motion layout", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const stack = page.locator(".stack-marquee");
  await expect(stack).toBeVisible();
  await expect(stack.getByText("Linux", { exact: true })).toBeVisible();
  await expect(
    stack.getByText("GitHub Actions", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Pause logo motion" }),
  ).toBeHidden();
});
