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
