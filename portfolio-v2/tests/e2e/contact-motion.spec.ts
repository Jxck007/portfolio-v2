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

for (const viewport of [
  { width: 1280, height: 720 },
  { width: 390, height: 844 },
]) {
  test(`fast acceptance crosses the contact section before Sent at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    let requests = 0;
    await page.route(endpoint, async (route) => {
      requests++;
      await route.fulfill({ status: 200, json: { ok: true } });
    });
    const { send, status, message } = await openContact(page);
    await send.scrollIntoViewIfNeeded();
    const motion = await send.evaluate(async (element) => {
      const button = element as HTMLButtonElement;
      const contact = button.closest(".contact-composition");
      if (!contact) throw new Error("Missing contact composition");
      const { left, width } = contact.getBoundingClientRect();
      const positions: number[] = [];
      const stage: string[] = [];
      let prematureSuccess = false;
      const deadline = performance.now() + 4_000;
      const record = () => {
        const state = button.dataset.state ?? "";
        if (!stage.includes(state)) stage.push(state);
        const plane = document.querySelector(".contact-flight-plane");
        if (plane) {
          positions.push(plane.getBoundingClientRect().x);
          prematureSuccess ||= Boolean(
            document
              .querySelector("#contact-feedback")
              ?.textContent?.startsWith("Sent!"),
          );
        }
        return state;
      };
      button.click();
      button.click();
      record();
      await new Promise<void>((resolve) => {
        const frame = () => {
          if (record() === "success" || performance.now() > deadline) resolve();
          else requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      });
      return { positions, stage, prematureSuccess, left, width };
    });
    expect(motion.stage).toContain("sending");
    expect(motion.stage).toContain("flying");
    expect(motion.positions[0]).toBeLessThan(motion.left + motion.width * 0.2);
    expect(motion.positions.at(-1)).toBeGreaterThan(
      motion.left + motion.width * 0.8,
    );
    expect(motion.prematureSuccess).toBe(false);
    await expect(send).toHaveAttribute("data-state", "success");
    await expect(status).toHaveText(
      "Sent! Your message was accepted for delivery.",
    );
    await expect(page.locator(".contact-flight-plane")).toHaveCount(0);
    await expect(message).toHaveValue("");
    expect(requests).toBe(1);
  });
}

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
