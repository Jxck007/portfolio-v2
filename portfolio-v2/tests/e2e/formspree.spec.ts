import { expect, test } from "@playwright/test";

const endpoint = "https://formspree.io/f/xjyrkbzy";
// Transport responses are simulated here: CI must never send real email.
for (const accepted of [true, false]) {
  test(`Formspree simulated ${accepted ? "acceptance" : "rejection"} has honest feedback`, async ({
    page,
  }) => {
    await page.route(endpoint, async (route) => {
      expect(route.request().method()).toBe("POST");
      const body = route.request().postData() || "";
      expect(body).toContain('name="_gotcha"');
      expect(body).toContain('name="email"');
      await route.fulfill({
        status: accepted ? 200 : 422,
        contentType: "application/json",
        body: JSON.stringify(
          accepted
            ? { ok: true }
            : { errors: [{ message: "Please complete the spam check." }] },
        ),
      });
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page
      .getByLabel("Name", { exact: true })
      .fill("Portfolio regression test");
    await page.getByLabel("Email", { exact: true }).fill("test@example.com");
    await page
      .getByLabel("Message", { exact: true })
      .fill(
        "Simulated request only. No email will be delivered by this regression test.",
      );
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page.locator("#contact-feedback")).toHaveText(
      accepted
        ? "Your message was accepted for delivery. Thank you."
        : "Please complete the spam check.",
    );
    await expect(
      page.getByRole("button", { name: "Send message" }),
    ).toBeEnabled();
    await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
      accepted
        ? ""
        : "Simulated request only. No email will be delivered by this regression test.",
    );
  });
}
test("Formspree simulated network failure preserves the inquiry", async ({
  page,
}) => {
  await page.route(endpoint, (route) => route.abort());
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page
    .getByLabel("Name", { exact: true })
    .fill("Portfolio regression test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page
    .getByLabel("Message", { exact: true })
    .fill("Simulated network failure; no email is sent.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.locator("#contact-feedback")).toContainText(
    "Connection failed",
  );
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
    "Simulated network failure; no email is sent.",
  );
});
