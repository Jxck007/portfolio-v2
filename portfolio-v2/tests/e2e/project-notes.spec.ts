import { expect, test } from "@playwright/test";

const entries = [
  {
    project: "cpu-inference-lab",
    article: "cpu-only-llama-cpp-benchmark",
    text: "18.14 tokens/s",
  },
  {
    project: "igris-cinema",
    article: "operating-an-arm64-android-home-lab",
    text: "Termux:Boot",
  },
  {
    project: "career-os",
    article: "idempotent-application-recovery",
    text: "private prototype, rollout pending",
  },
  {
    project: "inbox-monitor",
    article: "privacy-first-inbox-sync",
    text: "15-minute schedule",
  },
];

test("engineering notes and case studies are mutually discoverable", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/#work");
  const home = await page.locator("#work").textContent();
  for (const title of [
    "DevSecOps & Reliability Lab",
    "Portfolio Cloud Delivery",
    "IGRIS Cinema",
  ])
    expect(home).toContain(title);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const archive = page.getByRole("navigation", { name: "Explore the archive" });
  await expect(archive.getByRole("link")).toHaveCount(2);
  await expect(
    archive.getByRole("link", { name: /All case studies/ }),
  ).toHaveAttribute("href", "/work/");
  await expect(
    archive.getByRole("link", { name: /Writing & research/ }),
  ).toHaveAttribute("href", "/articles/");
  await archive.getByRole("link", { name: /All case studies/ }).click();
  await expect(page).toHaveURL(/\/work\/$/);
  for (const title of [
    "DevSecOps & Reliability Lab",
    "Portfolio Cloud Delivery",
    "Release Desk",
    "CPU Inference Lab",
    "Career OS",
    "Private Inbox Monitor",
    "BillEase",
    "Forge Resume",
    "Bloom With Me",
  ]) {
    await expect(
      page.getByRole("link", { name: new RegExp(title) }),
    ).toBeVisible();
  }
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://jxcks.dev/work/",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const { project, article, text } of entries) {
    const casePath = `/work/${project}/`;
    const notePath = `/articles/${article}/`;
    expect(sitemap).toContain(
      `<loc>https://jxcks.dev${casePath}</loc><lastmod>2026-12-27</lastmod>`,
    );
    expect(sitemap).toContain(
      `<loc>https://jxcks.dev${notePath}</loc><lastmod>2026-12-27</lastmod>`,
    );
    const result = await page.goto(casePath);
    expect(result?.status()).toBe(200);
    await expect(page.locator("main")).toContainText(text);
    await expect(page.locator(".evidence-date time")).toHaveAttribute(
      "datetime",
      "2026-12-27",
    );
    const caseSchema = JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .textContent()) || "{}",
    );
    expect(caseSchema["@graph"]).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          "@type": "CreativeWork",
          dateModified: "2026-12-27",
        }),
      ]),
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://jxcks.dev${casePath}`,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      "index,follow",
    );
    await expect(page.locator("h1")).toHaveCount(1);
    for (const image of await page.locator("main img").all()) {
      await expect(image).toHaveAttribute("alt", /.+/);
      const src = await image.getAttribute("src");
      expect(src && (await request.get(src)).ok()).toBe(true);
    }
    const note = page.locator(`main a[href="${notePath}"]`);
    await expect(note).toBeVisible();
    await note.click();
    await expect(
      page.locator('article header time[datetime="2026-12-27"]'),
    ).toBeVisible();
    const articleSchema = JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .textContent()) || "{}",
    );
    expect(articleSchema.datePublished).toBe("2026-12-24");
    expect(articleSchema.dateModified).toBe("2026-12-27");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://jxcks.dev${notePath}`,
    );
    await expect(
      page.locator(`main a[href="${casePath}"]`).last(),
    ).toBeVisible();
    if (project === "cpu-inference-lab") {
      await expect(
        page.locator("main h2").filter({
          hasText: "Reproducing a CPU-only measurement",
        }),
      ).toBeVisible();
      await expect(page.locator("main pre")).toContainText("llama-bench");
      await expect(page.locator("main")).toContainText(
        "not a reconstruction of the original run",
      );
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("private and unfinished projects are not advertised as live services", async ({
  request,
}) => {
  const paths = [
    "/work/career-os/",
    "/work/inbox-monitor/",
    "/articles/idempotent-application-recovery/",
    "/articles/privacy-first-inbox-sync/",
    "/about.md",
  ];
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    const body = await response.text();
    expect(body).not.toContain("mail.jxcks.dev");
    expect(body).not.toContain("career.jxcks.dev");
    expect(body).not.toContain("github.com/Jxck007/career-os");
  }
});

test("December checkpoints describe verified evidence and known limits", async ({
  request,
}) => {
  const career = await (await request.get("/work/career-os/")).text();
  expect(career).toContain("183 passed");
  expect(career).toContain("one optional parser-only");
  expect(career).not.toContain("github.com/Jxck007/career-os");
  const cpu = await (
    await request.get("/articles/cpu-only-llama-cpp-benchmark/")
  ).text();
  expect(cpu).toContain("not a fine-tuning result");
  expect(cpu).toContain("originals rather than chase");
  const inbox = await (
    await request.get("/articles/privacy-first-inbox-sync/")
  ).text();
  expect(inbox).toContain("not yet a live Career OS inbox integration");
  const release = await (
    await request.get("/articles/verify-cloudflare-pages-release/")
  ).text();
  expect(release).toContain("100 Playwright tests");
  expect(release).toContain("17 URLs");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(
    "<loc>https://jxcks.dev/articles/verify-cloudflare-pages-release/</loc><lastmod>2026-12-27</lastmod>",
  );
  expect(sitemap).toContain(
    "<loc>https://jxcks.dev/articles/pr-preview-database-cleanup/</loc><lastmod>2026-12-24</lastmod>",
  );
});

test("recent projects publish evidence and preserve archived routes", async ({
  page,
  request,
}) => {
  await page.goto("/work/");
  await expect(
    page.getByRole("heading", { name: "Recent & selected work" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Earlier projects & experiments" }),
  ).toBeVisible();
  for (const slug of [
    "devsecops-reliability-lab",
    "portfolio-cloud-delivery",
    "release-desk",
  ]) {
    const path = `/work/${slug}/`;
    await expect(page.locator(`a[href="${path}"]`)).toBeVisible();
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(await response.text()).toContain(`https://jxcks.dev${path}`);
  }
  await page.goto("/work/devsecops-reliability-lab/");
  await expect(page.getByRole("table", { name: /HTTP POST/ })).toContainText(
    "358.276",
  );
  await expect(page.locator("main")).toContainText(
    "not a measurement of completed video generation",
  );
  for (const url of [
    "/project-visuals/devsecops-reliability-lab.png",
    "/project-visuals/devsecops-incident-grafana.png",
    "/project-visuals/portfolio-cloud-delivery.png",
    "/project-visuals/release-desk.png",
  ]) {
    expect((await request.get(url)).ok()).toBe(true);
  }
});
