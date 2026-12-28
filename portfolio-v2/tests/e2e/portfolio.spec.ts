import { expect, test } from "@playwright/test";
import { featuredProjects } from "../../src/data/projects";

test("the homepage keeps one visible typographic hero and a single primary action", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero).not.toContainText("Jegadeesh Nandakumar (JXCK)");
  await expect(hero).toContainText("DevOps · Cloud Infrastructure · Chennai");
  await expect(hero.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Building systems that ship.",
  );
  await expect(hero.getByRole("link", { name: "Explore work" })).toHaveCount(1);
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(hero.locator(".hero__wordmark")).toBeHidden();
});

test("project evidence remains discoverable without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(
      page.locator("#about a", { hasText: "IGRIS homelab case study" }),
    ).toHaveAttribute("href", "/work/igris-cinema/");
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      "href",
      "/apple-touch-icon.png",
    );
    for (const project of featuredProjects) {
      await expect(
        page.locator("#work").getByRole("heading", { name: project.title }),
      ).toBeVisible();
      const panel = page.locator(`#case-file-${project.slug}`);
      await expect(panel.locator("a").first()).toBeHidden();
      await panel.locator("summary").click();
      await expect(
        page.locator(`#work a[href="/work/${project.slug}/"]`),
      ).toBeVisible();
      await expect(page.locator("#work details[open]")).toHaveCount(1);
      for (const other of featuredProjects.filter(
        ({ slug }) => slug !== project.slug,
      )) {
        await expect(page.locator(`#case-${other.slug}`)).toBeHidden();
      }
      await panel.locator("summary").click();
      await expect(page.locator("#work details[open]")).toHaveCount(0);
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
  // The career profile now sits between About and the visibility-hydrated stack.
  await page.goto("/#stack");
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
  await expect(page.locator(".stack-marquee__caption")).toBeEmpty();
  await pause.press("Space");
  const resume = page.getByRole("button", { name: "Resume logo motion" });
  await expect(resume).toBeVisible();
  const linux = infrastructure.getByRole("button", {
    name: "Linux",
    exact: true,
  });
  await expect(linux).toHaveCount(1);
  await page.keyboard.press("Tab");
  await linux.focus();
  await expect(page.locator(".stack-marquee__caption")).toContainText("Linux");
  await resume.focus();
  await expect(page.locator(".stack-marquee__caption")).toBeEmpty();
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
