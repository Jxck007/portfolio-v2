import { expect, test } from "@playwright/test";

test("the career profile shows verified experience, education and credential links", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#about");
  const experience = page.getByRole("region", { name: "Experience." });
  await expect(experience).toContainText("Embryo One");
  await expect(experience).toContainText("DevOps Intern");
  await expect(experience).toContainText("Dec 2026");
  await expect(experience.locator(".career-profile__summary")).toHaveText(
    "Supported production cloud infrastructure, service monitoring, and preview deployments.",
  );
  await expect(experience).not.toContainText(
    /Amazon EC2|Grafana|isolated database|Kubernetes/,
  );
  const education = page.getByRole("region", { name: "Education." });
  await expect(education).toContainText("Rajalakshmi Institute of Technology");
  await expect(education).toContainText("Expected graduation 2028");
  const certs = page.getByRole("region", { name: "Certifications." });
  await expect(certs.getByRole("link")).toHaveCount(3);
  await expect(
    certs.getByRole("link", { name: "Student Automation Developer Associate" }),
  ).toHaveAttribute("href", /^https:\/\/credentials\.uipath\.com\//);
  await expect(
    certs.getByRole("link", { name: "Claude Code in Action" }),
  ).toHaveAttribute(
    "href",
    "https://academy.claude.com/verify/b9d39eb5ee0d5b6b3eb2a209dccf0bd1",
  );
  await expect(
    certs.getByRole("link", { name: "Build an MCP Server" }),
  ).toHaveAttribute(
    "href",
    "https://academy.claude.com/verify/d4cbab16d4b9be7dc7f453a3a14b4a44",
  );
});

test("the expanded tool tracks remain readable on mobile with motion reduced", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#stack");
  const stack = page.locator("#stack");
  await expect(stack.locator(".stack-marquee__static li")).toHaveCount(24);
  for (const name of [
    "Grafana",
    "Prometheus",
    "k6",
    "TypeScript",
    "Firebase",
    "Node.js",
  ]) {
    await expect(stack.getByText(name, { exact: true })).toBeVisible();
  }
});
