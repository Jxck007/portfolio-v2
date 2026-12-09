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
  await expect(experience.getByRole("listitem")).toHaveText([
    "Supported production services on Amazon EC2 and monitored metrics and logs with Grafana, Prometheus, and Loki.",
    "Supported preview deployments for every pull request, with an isolated database for each preview.",
  ]);
  await expect(
    experience.getByText("Also studied Kubernetes and GitOps."),
  ).toBeVisible();
  const education = page.getByRole("region", { name: "Education." });
  await expect(education).toContainText("Rajalakshmi Institute of Technology");
  await expect(education).toContainText("Expected graduation 2028");
  const certs = page.getByRole("region", { name: "Certifications." });
  await expect(certs.getByRole("link")).toHaveCount(2);
  await expect(
    certs.getByRole("link", { name: "Student Automation Developer Associate" }),
  ).toHaveAttribute("href", /^https:\/\/credentials\.uipath\.com\//);
  await expect(
    certs.getByRole("link", { name: "Python 101 for Data Science" }),
  ).toHaveAttribute("href", /^https:\/\/courses\.cognitiveclass\.ai\//);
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
