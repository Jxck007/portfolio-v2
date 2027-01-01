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
      const toggle = page.locator("[data-mobile-menu] summary");
      if (width <= 820) await toggle.click();
      await expect(
        page
          .getByRole("navigation", { name: "Main navigation" })
          .getByRole("link", { name: "Projects" }),
      ).toBeVisible();
      await expect(
        page
          .getByRole("navigation", { name: "Main navigation" })
          .getByRole("link", { name: "Contact" }),
      ).toBeVisible();
      await expect(
        page.getByRole("switch", { name: "Dark appearance" }),
      ).toHaveCount(1);
      await expect(page.locator("#work article")).toHaveCount(
        featuredProjects.length,
      );
      if (width <= 820) await toggle.click();
      await expect(page.locator(".hero canvas")).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await page.screenshot({
        path: `artifacts/screenshots/v27-${width}x${height}-${palette}.png`,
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
  await expect(skip).toBeVisible();
  await skip.click();
  await expect(skip).toBeHidden();
});

test("project archive shows all three titles and direct reduced-motion links", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  const stage = page.locator("#work");
  for (const project of featuredProjects) {
    const entry = stage.getByRole("article", { name: project.title });
    await expect(
      entry.getByRole("heading", { name: project.title }),
    ).toBeVisible();
    await expect(entry.locator(".case-file__details")).toBeHidden();
    await entry.locator("summary").click();
    await expect(
      entry.getByRole("link", { name: /Read case study/ }),
    ).toHaveAttribute("href", `/work/${project.slug}/`);
    await expect(stage.locator("details[open]")).toHaveCount(1);
    await entry.locator("summary").click();
  }
  await expect(
    stage.getByRole("button", { name: "Project archive folder" }),
  ).toBeHidden();
  await expect(stage.locator("img[src*='jlpt-seat-watcher']")).toHaveCount(0);
  await expect(stage.getByRole("button", { name: "Next project" })).toHaveCount(
    0,
  );
  const firstEntry = stage.getByRole("article", {
    name: "Portfolio Cloud Delivery",
  });
  if (!((await firstEntry.locator("details").getAttribute("open")) === "")) {
    await firstEntry.locator("summary").click();
  }
  await expect(stage.locator("details[open]")).toHaveCount(1);
  const first = stage.getByRole("link", {
    name: /Read case study: Portfolio Cloud Delivery/,
  });
  await first.focus();
  await first.press("Enter");
  await expect(page).toHaveURL(/\/work\/portfolio-cloud-delivery\/$/);
});

test("the project folder opens, restores keyboard focus and routes a case file", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");
  const folder = page.getByRole("button", { name: "Project archive folder" });
  const igris = page.getByRole("button", {
    name: "Open project details: IGRIS Cinema",
  });
  const stage = page.locator(".case-files");
  const height = await stage.evaluate((el) => el.clientHeight);
  const caption = stage.locator(".project-folder__caption");
  await expect(caption).toHaveText("Open the folder to explore.");
  await expect(folder).toHaveAttribute("aria-expanded", "false");
  await folder.press("Enter");
  await expect(folder).toHaveAttribute("aria-expanded", "true");
  await expect(caption).toHaveText("Pick a project to see how it was built.");
  await expect(stage.locator(".case-files__index")).toBeHidden();
  await expect
    .poll(async () => {
      const box = await stage.boundingBox();
      const trigger = await folder.boundingBox();
      return box && trigger
        ? Math.abs(trigger.x + trigger.width / 2 - box.x - box.width / 2)
        : Infinity;
    })
    .toBeLessThan(8);
  await expect(igris).toBeVisible();
  await igris.focus();
  await igris.press("Escape");
  await expect(folder).toBeFocused();
  await expect(folder).toHaveAttribute("aria-expanded", "false");
  await folder.press("Space");
  await igris.locator("img").evaluate((image) => {
    const visual = image.ownerDocument.querySelector<HTMLElement>(
      "#case-file-igris-cinema [data-case-visual] > img",
    );
    if (!visual) throw new Error("Missing the enlarged project image");
    const animate = visual.animate.bind(visual);
    visual.animate = (...args) => {
      const before = image.getBoundingClientRect();
      const result = animate(...args);
      result.currentTime = 0;
      const start = visual.getBoundingClientRect();
      const delta = Math.max(
        Math.abs(before.left - start.left),
        Math.abs(before.top - start.top),
        Math.abs(before.width - start.width),
        Math.abs(before.height - start.height),
      );
      visual.dataset.zoomOriginDelta = String(delta);
      return result;
    };
  });
  await igris.press("Enter");
  const detail = page.locator("#case-file-igris-cinema");
  await expect(detail).toHaveAttribute("open", "");
  const enlarged = detail.locator("[data-case-visual] > img");
  await expect(enlarged).toHaveAttribute(
    "data-zoom-origin-delta",
    /^0(?:\.|$)/,
  );
  await expect(stage.locator(".project-folder")).toBeHidden();
  await expect(stage.locator(".project-folder")).toHaveAttribute("inert", "");
  await expect(
    stage.getByRole("button", { name: /Open project details:/ }),
  ).toHaveCount(0);
  await expect(detail.locator(".case-file__details")).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0)",
  );
  await expect(
    page.locator("#case-file-portfolio-cloud-delivery"),
  ).not.toHaveAttribute("open", "");
  await expect(
    detail.getByRole("link", { name: /Read case study/ }),
  ).toBeVisible();
  await expect(detail.locator("summary")).toBeFocused();
  await expect(detail.locator(".case-file__details")).toContainText(
    "IGRIS Cinema",
  );
  await expect(stage.locator(".case-file__summary").first()).toBeHidden();
  expect(await stage.evaluate((el) => el.clientHeight)).toBe(height);
  await detail.locator("summary").press("Escape");
  await expect(detail).not.toHaveAttribute("open", "");
  await expect(igris).toBeFocused();
});

test("project rows activate across their width and restore the open folder selection", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");
  const stage = page.locator(".case-files");
  const row = stage.locator(".case-file").filter({
    has: page.getByRole("heading", {
      name: "DevSecOps & Reliability Lab",
      exact: true,
    }),
  });
  await row.click({ position: { x: 30, y: 34 } });
  const selected = page.locator("#case-file-devsecops-reliability-lab");
  const cpu = page.getByRole("button", {
    name: "Open project details: DevSecOps & Reliability Lab",
  });
  const igris = page.getByRole("button", {
    name: "Open project details: IGRIS Cinema",
  });
  const career = page.getByRole("button", {
    name: /Open project details: Portfolio Cloud Delivery/,
  });
  const folder = page.getByRole("button", { name: "Project archive folder" });
  await expect(selected).toHaveAttribute("open", "");
  await expect(stage.locator(".project-folder")).toBeHidden();
  await expect(stage.locator("details[open]")).toHaveCount(1);
  await stage.click({ position: { x: 4, y: 4 } });
  await expect(stage.locator("details[open]")).toHaveCount(0);
  await expect(folder).toHaveAttribute("aria-expanded", "true");
  await expect(cpu).toHaveAttribute("aria-current", "true");
  await expect(cpu).toBeFocused();
  await expect(cpu).toHaveCSS("rotate", "none");
  await expect(igris).toHaveCSS("rotate", "-5deg");
  await expect(career).toHaveCSS("rotate", "5deg");
  await igris.click();
  await expect(page.locator("#case-file-igris-cinema")).toHaveAttribute(
    "open",
    "",
  );
  await expect(stage.locator(".project-folder")).toBeHidden();
  await page.getByLabel("Close project details: IGRIS Cinema").click();
  await expect(folder).toHaveAttribute("aria-expanded", "true");
  await expect(igris).toHaveAttribute("aria-current", "true");
  await expect(igris).toBeFocused();
});

test("project folder opens with touch and offers all three case studies", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  try {
    const page = await context.newPage();
    await page.goto("/#work");
    const folder = page.getByRole("button", { name: "Project archive folder" });
    await folder.tap();
    const items = page.getByRole("button", { name: /Open project details:/ });
    await expect(items).toHaveCount(3);
    await expect(items.locator("img")).toHaveCount(3);
    await expect
      .poll(() =>
        items
          .locator("img")
          .evaluateAll(
            (images) =>
              images.filter(
                (image) => (image as HTMLImageElement).naturalWidth >= 1000,
              ).length,
          ),
      )
      .toBe(3);
    const stage = page.locator(".case-files");
    expect((await stage.boundingBox())?.height).toBeLessThan(340);
    const igris = page.getByRole("button", {
      name: "Open project details: IGRIS Cinema",
    });
    const image = igris.locator("img");
    await expect
      .poll(() =>
        image.evaluate((node) => (node as HTMLImageElement).naturalWidth),
      )
      .toBeGreaterThan(0);
    await igris.tap();
    const detail = page.locator("#case-file-igris-cinema");
    await expect(detail).toHaveAttribute("open", "");
    await expect(
      page.locator("#case-file-portfolio-cloud-delivery"),
    ).not.toHaveAttribute("open", "");
    await expect(
      detail.getByRole("link", { name: /Read case study/ }),
    ).toBeVisible();
    await detail.locator(".case-file__technology").tap();
    await expect(detail).toHaveAttribute("open", "");
    const career = page.getByRole("button", {
      name: /Open project details: Portfolio Cloud Delivery/,
    });
    await expect(stage.locator(".project-folder")).toBeHidden();
    await expect(stage.locator(".project-folder")).toHaveAttribute("inert", "");
    await expect(items).toHaveCount(0);
    await page.getByLabel("Close project details: IGRIS Cinema").tap();
    await expect(igris).toHaveAttribute("aria-current", "true");
    await expect(igris).toBeFocused();
    await career.tap();
    await expect(
      page.locator("#case-file-portfolio-cloud-delivery"),
    ).toHaveAttribute("open", "");
    await expect(stage.locator(".project-folder")).toBeHidden();
    await stage.tap({ position: { x: 4, y: 4 } });
    await expect(stage.locator("details[open]")).toHaveCount(0);
    await expect(folder).toHaveAttribute("aria-expanded", "true");
    await expect(career).toHaveAttribute("aria-current", "true");
    expect((await stage.boundingBox())?.height).toBeLessThan(340);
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
  await expect(page.locator("#work article")).toHaveCount(
    featuredProjects.length,
  );
  const project = page.locator("#case-file-devsecops-reliability-lab");
  await project.locator("summary").click();
  await expect(project).toHaveAttribute("open", "");
  await expect(
    project.getByRole("link", {
      name: "Read case study: DevSecOps & Reliability Lab",
    }),
  ).toBeVisible();
  await expect(
    page.locator(".case-file").filter({ hasText: "IGRIS Cinema" }),
  ).toBeHidden();
  await project.locator("summary").click();
  await expect(project).not.toHaveAttribute("open", "");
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

test("profile and case studies share canonical entity identifiers", async ({
  page,
}) => {
  const origin = "https://jxcks.dev";
  const person = { "@id": `${origin}/#person` };
  const loadGraph = async () => {
    const json = await page
      .locator('script[type="application/ld+json"]')
      .textContent();
    return JSON.parse(json ?? "{}")["@graph"];
  };

  await page.goto("/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    `${origin}/`,
  );
  expect(await loadGraph()).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ "@type": "ProfilePage", mainEntity: person }),
      expect.objectContaining({
        "@type": "Person",
        ...person,
        alternateName: "JXCK",
      }),
    ]),
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    `${origin}/social-preview.png?v=2`,
  );
  const favicon = await page.locator('link[rel="icon"]').getAttribute("href");
  expect(favicon).toBe("/favicon.svg");
  expect((await page.request.get("/favicon.svg")).ok()).toBe(true);

  await page.goto("/work/forge-resume/");
  const canonical = `${origin}/work/forge-resume/`;
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    canonical,
  );
  expect(await loadGraph()).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        "@type": "CreativeWork",
        url: canonical,
        publisher: person,
      }),
      expect.objectContaining({
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumbs`,
      }),
    ]),
  );
  await expect(
    page.getByRole("link", { name: "JLPT Seat Watcher" }),
  ).toHaveAttribute("href", "/work/jlpt-seat-watcher/");
});

test("the minimal alert swarm preserves real 404 and one recovery link", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  const response = await page.goto("/missing-v27-route");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "404 Page not found.",
  );
  const swarm = page.locator(".error-swarm__art");
  await expect(swarm).toHaveAttribute("aria-hidden", "true");
  await expect(swarm).toHaveCSS("pointer-events", "none");
  await expect(swarm.locator(".error-swarm__window")).toHaveCount(8);
  await expect(swarm.locator(".error-swarm__window--lead")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex,nofollow",
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await expect(page.getByRole("button")).toHaveCount(0);
  const theme = page.getByRole("switch", { name: "Dark appearance" });
  const wasDark = (await theme.getAttribute("aria-checked")) === "true";
  await theme.click();
  await expect(theme).toHaveAttribute("aria-checked", String(!wasDark));
  await expect(page.getByRole("link")).toHaveCount(1);
  await expect(page.locator("body")).not.toContainText(
    /Route Relay|Selected work|Field notes/i,
  );
  await page.getByRole("link", { name: "Return home" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("contact details precede the form on phones and sit beside it on desktop", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [390, 846, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/#contact");
    const heading = await page.locator("#contact-title").boundingBox();
    const form = await page.locator("#contact-form").boundingBox();
    expect(heading).not.toBeNull();
    expect(form).not.toBeNull();
    if (!heading || !form) continue;
    if (width === 390)
      expect(form.y).toBeGreaterThan(heading.y + heading.height);
    else expect(form.x).toBeGreaterThan(heading.x + heading.width);
  }
});

test("backdrop is decorative and later content reveals only when scrolled into view", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#main");
  const grid = page.locator(".portfolio-grid");
  await expect(grid).toHaveCSS("pointer-events", "none");
  await expect(grid).toHaveAttribute("aria-hidden", "true");
  await expect(grid.locator("[data-grid-ready]")).toHaveCount(1);
  const contact = page
    .locator("[data-reveal]")
    .filter({ has: page.locator("#contact") });
  await expect(contact).not.toHaveAttribute("data-revealed", "");
  await contact.scrollIntoViewIfNeeded();
  await expect(contact).toHaveAttribute("data-revealed", "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(grid.locator("canvas")).toHaveCount(0);
  await expect(page.locator("#contact-form")).toBeVisible();
});

test("touch backdrop scrolls without WebGL and stays still for reduced motion", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  try {
    const page = await context.newPage();
    await page.goto("/#main");
    const grid = page.locator(".portfolio-grid");
    const translation = () =>
      grid.evaluate((e) => {
        const transform = getComputedStyle(e, "::before").transform;
        return transform === "none" ? 0 : new DOMMatrix(transform).m42;
      });
    await expect(grid).toHaveCSS("pointer-events", "none");
    await expect(grid.locator("canvas")).toHaveCount(0);
    await page.evaluate(() =>
      window.scrollTo({ top: 150, behavior: "instant" }),
    );
    await expect.poll(translation).toBeCloseTo(-16, 0);
    await page.evaluate(() =>
      window.scrollTo({ top: 230, behavior: "instant" }),
    );
    await expect.poll(translation).toBeCloseTo(-12.4, 0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(translation).toBe(0);
    await page.evaluate(() =>
      window.scrollTo({ top: 370, behavior: "instant" }),
    );
    await expect.poll(translation).toBe(0);
  } finally {
    await context.close();
  }
});

test("hero action is in the keyboard sequence without animation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const primary = page.getByRole("link", { name: "Explore work" });
  const headerLinks = await page
    .locator(".site-header")
    .getByRole("link")
    .count();
  // Header links plus Skip to content, theme switch, menu and hero action.
  for (let tab = 0; tab < headerLinks + 4; tab++) {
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

test("tablet project copy and critical links fit below the interactive folder", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");
  await page.getByRole("button", { name: "Project archive folder" }).click();
  await page
    .getByRole("button", {
      name: "Open project details: DevSecOps & Reliability Lab",
    })
    .click();
  const detail = page.locator("#case-file-devsecops-reliability-lab");
  await expect(detail).toHaveAttribute("open", "");
  const content = detail.locator(".case-file__copy");
  const [copy, stage] = await Promise.all([
    content.boundingBox(),
    page.locator(".case-files").boundingBox(),
  ]);
  expect(copy).not.toBeNull();
  expect(stage).not.toBeNull();
  expect((copy?.y ?? 0) + (copy?.height ?? 0)).toBeLessThanOrEqual(
    (stage?.y ?? 0) + (stage?.height ?? 0),
  );
  await expect(
    detail.getByRole("link", {
      name: "Read case study: DevSecOps & Reliability Lab",
    }),
  ).toBeVisible();
});
