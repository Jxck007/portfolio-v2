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
        ? "Sent! Your message was accepted for delivery."
        : "Please complete the spam check.",
    );
    const button = page.getByRole("button", { name: "Send message" });
    await expect(page.locator("#contact-feedback")).toHaveAttribute(
      "data-presentation",
      accepted ? "sr" : "visible",
    );
    if (accepted) {
      await expect(button.locator(".contact-send__sent")).toBeVisible();
      await expect(button.locator(".plane-body")).toHaveAttribute(
        "d",
        "M6 15 L9 18 L12 21 L24 9 L24 9",
      );
      await expect(button.locator(".contact-plane")).toBeHidden();
    } else {
      await expect(button.locator(".contact-send__error-icon")).toBeVisible();
    }
    await expect(button).toBeEnabled();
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
  await page.goto("/");
  await page
    .getByLabel("Name", { exact: true })
    .fill("Portfolio regression test");
  await page.getByLabel("Email", { exact: true }).fill("test@example.com");
  await page
    .getByLabel("Message", { exact: true })
    .fill("Simulated network failure; no email is sent.");
  const send = page.getByRole("button", { name: "Send message" });
  const shakes = await send.evaluate((element) => {
    const button = element as HTMLButtonElement;
    return new Promise<number>((resolve) => {
      const observer = new MutationObserver(() => {
        if (button.dataset.state !== "error") return;
        observer.disconnect();
        window.clearTimeout(timer);
        resolve(
          button
            .getAnimations()
            .filter((animation) => animation.id === "contact-feedback-shake")
            .length,
        );
      });
      const timer = window.setTimeout(() => {
        observer.disconnect();
        resolve(0);
      }, 3000);
      observer.observe(button, {
        attributes: true,
        attributeFilter: ["data-state"],
      });
      button.click();
    });
  });
  expect(shakes).toBe(1);
  await expect(send.locator(".contact-send__error-icon")).toBeVisible();
  await expect(page.locator("#contact-feedback")).toContainText(
    "Connection failed",
  );
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(
    "Simulated network failure; no email is sent.",
  );
});

test("Formspree timeout is explicit and keeps the draft", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  let routeSeen = () => {};
  const request = new Promise<void>((resolve) => {
    routeSeen = resolve;
  });
  await page.route(endpoint, async (route) => {
    routeSeen();
    await held;
    await route.abort().catch(() => {});
  });
  try {
    await page.goto("/#contact");
    const form = page.locator("#contact-form");
    const draft = "Simulated timeout; this draft should stay intact.";
    await form.getByLabel("Name", { exact: true }).fill("Portfolio check");
    await form.getByLabel("Email", { exact: true }).fill("test@example.com");
    await form.getByLabel("Message", { exact: true }).fill(draft);
    const send = form.getByRole("button", { name: "Send message" });
    await send.click();
    await request;
    await page.clock.fastForward(12_100);
    await expect(form.getByRole("status")).toContainText(
      "No confirmation arrived in time",
    );
    await expect(send).toHaveAttribute("data-state", "error");
    await expect(send).toBeEnabled();
    await expect(form.getByLabel("Message", { exact: true })).toHaveValue(
      draft,
    );
    await expect(send.locator(".contact-send__sent")).toBeHidden();
  } finally {
    release();
  }
});
