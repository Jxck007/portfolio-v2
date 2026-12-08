import { expect, test } from "@playwright/test";

test("owner-approved contact links, clipboard and resume download", async ({
  page,
}) => {
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const contact = page.locator("#contact");
  await expect(
    contact.getByRole("link", { name: "jdnk007@gmail.com" }),
  ).toHaveAttribute("href", "mailto:jdnk007@gmail.com");
  await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/jegadeesh-nandakumar/",
  );
  await contact.getByRole("button", { name: "Copy email" }).click();
  await expect(contact.locator(".copy-status")).toHaveText("Email copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    "jdnk007@gmail.com",
  );
  const resume = await page.request.get(
    "/documents/jegadeesh-nandakumar-resume.pdf",
  );
  expect(resume.ok()).toBe(true);
  expect((await resume.body()).subarray(0, 5).toString()).toBe("%PDF-");
  await expect(
    page.getByRole("link", { name: "Resume PDF", exact: true }),
  ).toHaveAttribute("download", "");
});
