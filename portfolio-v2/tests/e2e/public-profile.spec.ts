import { expect, test } from "@playwright/test";

test("public Markdown shares verified identity without creating a second indexed page", async ({
  request,
}) => {
  const homeResponse = await request.get("/");
  expect(homeResponse.ok()).toBe(true);
  expect(homeResponse.headers()["content-type"]).toContain("text/html");
  const home = await homeResponse.text();
  expect(home).toContain(
    '<link rel="alternate" type="text/markdown" href="/about.md"',
  );

  const response = await request.get("/about.md");
  expect(response.ok()).toBe(true);
  const summary = await response.text();
  for (const fact of [
    "Jegadeesh Nandakumar",
    "Rajalakshmi Institute of Technology",
    "2028",
    "DevOps, cloud infrastructure, and automation",
    "https://github.com/Jxck007",
    "https://www.linkedin.com/in/jegadeesh-nandakumar/",
  ]) {
    expect(summary).toContain(fact);
    expect(home).toContain(fact);
  }
  for (const detail of [
    "production cloud infrastructure",
    "pull request previews with isolated databases",
    "self-hosted Linux home lab",
    "Embryo One",
  ])
    expect(summary).toContain(detail);
  expect(summary).toContain("/articles/pr-preview-database-cleanup/");
  expect(summary).toContain("/articles/verify-cloudflare-pages-release/");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/about.md");
  expect(sitemap).toContain("<loc>https://jxcks.dev/work/</loc>");
  expect(sitemap.match(/<loc>/g)).toHaveLength(20);
  expect((await request.get("/missing-profile.md")).status()).toBe(404);
});

test("About displays one professional introduction", async ({ page }) => {
  await page.goto("/#about");
  const copy = page.locator("#about .about__lead");
  await expect(copy).toHaveCount(1);
  await expect(copy).toHaveText(
    "I’m Jegadeesh Nandakumar (JXCK), a computer science student at RIT Chennai. I’m drawn to what happens after code is written: how it gets shipped, secured, and kept online. I’m learning DevOps and cloud infrastructure so I can build systems that are easy to deploy and recover when things go wrong.",
  );
  await expect(
    page
      .locator("#about")
      .getByRole("link", { name: "IGRIS homelab case study" }),
  ).toHaveAttribute("href", "/work/igris-cinema/");
  await expect(page.locator("#experience")).toContainText("Embryo One");
});

test("IGRIS Cinema is featured while Bloom With Me keeps its direct case-study route", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  const projects = page.locator("#work .case-file");
  await expect(projects.first()).toContainText("IGRIS Cinema");
  await expect(projects.filter({ hasText: "Bloom With Me" })).toHaveCount(0);
  await page.goto("/work/igris-cinema/");
  await expect(
    page.getByRole("heading", { name: "IGRIS Cinema" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Public repository" }),
  ).toHaveAttribute("href", "https://github.com/Jxck007/igris-cinema");
  expect((await request.get("/work/bloom-with-me/")).ok()).toBe(true);
});
