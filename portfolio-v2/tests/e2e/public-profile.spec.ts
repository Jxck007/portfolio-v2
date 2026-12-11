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
  expect(summary).not.toContain("Embryo One");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("/about.md");
  expect(sitemap.match(/<loc>/g)).toHaveLength(5);
  expect((await request.get("/missing-profile.md")).status()).toBe(404);
});
