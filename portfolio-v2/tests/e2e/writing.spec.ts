import { expect, test } from "@playwright/test";

const slugs = [
  "verify-cloudflare-pages-release",
  "pr-preview-database-cleanup",
  "cpu-only-llama-cpp-benchmark",
  "operating-an-arm64-android-home-lab",
  "idempotent-application-recovery",
  "privacy-first-inbox-sync",
];

test("homepage leads to all canonical articles and the lab", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const footer = page.getByRole("navigation", { name: "Footer navigation" });
  await footer.getByRole("link", { name: "Writing", exact: true }).click();
  await expect(page).toHaveURL(/\/articles\/$/);
  await expect(page.locator("main li")).toHaveCount(slugs.length);
  for (const slug of slugs) {
    const path = `/articles/${slug}/`;
    await page.locator(`main a[href="${path}"]`).click();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://jxcks.dev${path}`,
    );
    const schema = JSON.parse(
      (await page
        .locator('script[type="application/ld+json"]')
        .textContent()) || "{}",
    );
    expect(schema["@type"]).toBe("BlogPosting");
    expect(schema.author["@id"]).toBe("https://jxcks.dev/#person");
    await expect(page.locator("figure")).toBeVisible();
    await page.getByRole("link", { name: "All writing" }).click();
  }
  const lab = await request.get(
    "/downloads/writing/JXCK-Preview-Database-Demo.py",
  );
  expect(lab.ok()).toBe(true);
  expect(await lab.text()).toContain("sqlite3");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const slug of slugs) {
    expect(sitemap).toContain(`<loc>https://jxcks.dev/articles/${slug}/</loc>`);
  }
});
