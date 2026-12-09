import { expect, type Page, test } from "@playwright/test";

const endpoint = "https://formspree.io/f/xjyrkbzy";
const draft = "Automated mock to check safe and reliable contact requests.";

async function openContact(page: Page) {
  await page.goto("/#contact");
  const form = page.locator("#contact-form");
  await form.getByLabel("Name").fill("Portfolio check");
  await form.getByLabel("Email").fill("test@example.com");
  await form.getByLabel("Message", { exact: true }).fill(draft);
  return {
    form,
    send: form.getByRole("button", { name: "Send message" }),
    status: form.getByRole("status"),
    message: form.getByLabel("Message", { exact: true }),
  };
}

test("fast acceptance still folds, then flies, and never duplicates", async ({
  page,
}) => {
  let requests = 0;
  await page.route(endpoint, async (route) => {
    requests++;
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  const { form, send, status, message } = await openContact(page);
  await send.evaluate((button) => {
    (button as HTMLButtonElement).click();
    (button as HTMLButtonElement).click();
  });
  await expect(send).toHaveAttribute("data-state", "sending");
  await expect(form.locator(".plane-body")).toBeVisible();
  await expect(send).toHaveAttribute("data-state", "flying");
  await expect(status).toContainText("accepted for delivery");
  await expect(send).toHaveAttribute("data-state", "success");
  await expect(message).toHaveValue("");
  expect(requests).toBe(1);
});

test("pending motion waits for the provider and keeps new draft", async ({
  page,
}) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route(endpoint, async (route) => {
    await held;
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  try {
    const { send, status, message } = await openContact(page);
    await send.click();
    await expect(send).toHaveAttribute("data-state", "awaiting");
    await expect(status).toHaveText("Sending your message…");
    await message.fill(`${draft} A replacement draft is still being written.`);
    release();
    await expect(status).toContainText("accepted for delivery");
    await expect(message).not.toHaveValue("");
  } finally {
    release();
  }
});

test("invalid email does not send; 429 keeps the form retryable", async ({
  page,
}) => {
  let requests = 0;
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.route(endpoint, async (route) => {
    requests++;
    await route.fulfill({ status: 429, body: "Rate limited" });
  });
  const { form, send, status, message } = await openContact(page);
  await form.getByLabel("Email").fill("invalid");
  await send.click();
  await expect(send).toHaveAttribute("data-state", "idle");
  expect(requests).toBe(0);
  await form.getByLabel("Email").fill("test@example.com");
  await send.click();
  await expect(send).toHaveAttribute("data-state", "error");
  await expect(status).toContainText("Too many attempts");
  await expect(send).toBeEnabled();
  await expect(message).toHaveValue(draft);
  expect(requests).toBe(1);
});

test("Spotlight follows visible contact interactions without intercepting input", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#contact");
  const glow = page.locator(".contact-spotlight .spotlight-card__light");
  await expect(glow).toHaveCSS("pointer-events", "none");
  const input = page.getByRole("textbox", { name: "Email" });
  await input.scrollIntoViewIfNeeded();
  await expect(
    page.locator("astro-island:has(.contact-spotlight)"),
  ).not.toHaveAttribute("ssr", "");
  await input.hover();
  await expect
    .poll(async () =>
      Number(await glow.evaluate((el) => getComputedStyle(el).opacity)),
    )
    .toBeGreaterThan(0.025);
  await input.click();
  await expect(input).toBeFocused();
  await page.evaluate(() => {
    (document.activeElement as HTMLElement | null)?.blur();
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await expect(glow).toHaveCSS("opacity", "0");
});
