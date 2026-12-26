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
    updatedOn: "2026-12-25",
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
  for (const title of ["CPU Inference Lab", "Career OS", "IGRIS Cinema"])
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
  for (const { project, article, text, updatedOn } of entries) {
    const casePath = `/work/${project}/`;
    const notePath = `/articles/${article}/`;
    expect(sitemap).toContain(`<loc>https://jxcks.dev${casePath}</loc>`);
    expect(sitemap).toContain(
      `<loc>https://jxcks.dev${notePath}</loc><lastmod>${updatedOn || "2026-12-24"}</lastmod>`,
    );
    const result = await page.goto(casePath);
    expect(result?.status()).toBe(200);
    await expect(page.locator("main")).toContainText(text);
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
