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
  test(`Send lifts, cruises, banks and becomes a tick inside the button at ${viewport.width}px`, async ({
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
      const plane = button.querySelector(".contact-plane");
      const sent = button.querySelector(".contact-send__sent");
      const shape = button.querySelector(".plane-body");
      const checkPath = "M6 15 L9 18 L12 21 L24 9 L24 9";
      const planePath = "M3 12 L27 4 L20 25 L13 17 L3 12";
      if (!plane || !sent || !shape) throw new Error("Missing button layers");
      const { width, height } = button.getBoundingClientRect();
      const positions: Array<{ x: number; y: number }> = [];
      const stage: string[] = [];
      const morphPaths: Array<string | null> = [];
      let prematureSuccess = false;
      let outsideButton = false;
      let resized = false;
      let sentAfterCheck = false;
      let flightSince = 0;
      let flightHold = 0;
      let centeredCheckSince = 0;
      let sentSince = 0;
      let centeredCheckHold = 0;
      let sentHold = 0;
      let everOverlapped = false;
      const deadline = performance.now() + 9_000;
      const record = () => {
        const state = button.dataset.state ?? "";
        const buttonBox = button.getBoundingClientRect();
        const sentVisible = getComputedStyle(sent).display !== "none";
        const confirmed = document
          .querySelector("#contact-feedback")
          ?.textContent?.startsWith("Sent!");
        if (!stage.includes(state)) stage.push(state);
        prematureSuccess ||=
          state !== "success" &&
          state !== "idle" &&
          (sentVisible || Boolean(confirmed));
        resized ||=
          Math.abs(buttonBox.width - width) > 0.1 ||
          Math.abs(buttonBox.height - height) > 0.1;
        if (
          state === "flying" &&
          Number(getComputedStyle(plane).opacity) > 0.15
        ) {
          const box = plane.getBoundingClientRect();
          positions.push({
            x: box.left - buttonBox.left,
            y: (box.top + box.height / 2 - buttonBox.top) / buttonBox.height,
          });
          outsideButton ||=
            box.left < buttonBox.left - 1 ||
            box.right > buttonBox.right + 1 ||
            box.top < buttonBox.top - 1 ||
            box.bottom > buttonBox.bottom + 1;
        }
        const now = performance.now();
        if (state === "flying") {
          if (!flightSince) flightSince = now;
          flightHold = now - flightSince;
        }
        const iconVisible = getComputedStyle(plane).visibility === "visible";
        if (state === "checking") {
          const box = plane.getBoundingClientRect();
          morphPaths.push(shape.getAttribute("d"));
          const centerOffset = Math.abs(
            box.left + box.width / 2 - buttonBox.left - buttonBox.width / 2,
          );
          if (
            iconVisible &&
            centerOffset < 1 &&
            shape.getAttribute("d") === checkPath
          ) {
            if (!centeredCheckSince) centeredCheckSince = now;
            centeredCheckHold = now - centeredCheckSince;
          }
        }
        if (state === "success") {
          if (!sentSince) sentSince = now;
          sentHold = now - sentSince;
          sentAfterCheck ||=
            sentVisible && Boolean(confirmed) && centeredCheckSince > 0;
        }
        everOverlapped ||= sentVisible && iconVisible;
        return state;
      };
      button.click();
      button.click();
      record();
      await new Promise<void>((resolve) => {
        const frame = () => {
          if (
            (record() === "idle" && stage.includes("success")) ||
            performance.now() > deadline
          )
            resolve();
          else requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      });
      return {
        positions,
        stage,
        morphPaths,
        checkPath,
        planePath,
        prematureSuccess,
        outsideButton,
        resized,
        sentAfterCheck,
        centeredCheckHold,
        sentHold,
        flightHold,
        everOverlapped,
        width,
      };
    });
    expect(motion.stage).toEqual(
      expect.arrayContaining([
        "sending",
        "flying",
        "checking",
        "success",
        "idle",
      ]),
    );
    expect(motion.stage.indexOf("flying")).toBeLessThan(
      motion.stage.indexOf("checking"),
    );
    expect(motion.stage.indexOf("checking")).toBeLessThan(
      motion.stage.indexOf("success"),
    );
    const first = motion.positions[0];
    const middle = motion.positions.find(({ x }) => x > motion.width * 0.42);
    const last = motion.positions.at(-1);
    expect(first?.x).toBeLessThan(motion.width * 0.2);
    expect(first?.y).toBeGreaterThan(0.62);
    expect(middle?.y).toBeGreaterThan(0.44);
    expect(middle?.y).toBeLessThan(0.56);
    expect(last?.x).toBeGreaterThan(motion.width * 0.65);
    expect(last?.y).toBeLessThan(0.4);
    expect(
      motion.morphPaths.some(
        (path) =>
          path && path !== motion.checkPath && path !== motion.planePath,
      ),
    ).toBe(true);
    expect(motion.prematureSuccess).toBe(false);
    expect(motion.outsideButton).toBe(false);
    expect(motion.resized).toBe(false);
    expect(motion.sentAfterCheck).toBe(true);
    expect(motion.flightHold).toBeGreaterThan(1100);
    expect(motion.centeredCheckHold).toBeGreaterThan(1700);
    expect(motion.sentHold).toBeGreaterThan(1750);
    expect(motion.everOverlapped).toBe(false);
    await expect(send).toHaveAttribute("data-state", "idle");
    await expect(send.locator(".contact-send__label")).toBeVisible();
    await expect(send.locator(".contact-send__sent")).toBeHidden();
    await expect(status).toHaveAttribute("data-presentation", "sr");
    await expect(status).toHaveText(
      "Sent! Your message was accepted for delivery.",
    );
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
  await expect(send).toHaveAttribute("data-state", "invalid");
  await expect(send.locator(".contact-send__error-icon")).toBeVisible();
  expect(
    await send.evaluate((button) =>
      button
        .getAnimations()
        .some((animation) => animation.id === "contact-feedback-shake"),
    ),
  ).toBe(false);
  await expect(form.getByLabel("Email", { exact: true })).toBeFocused();
  await expect(form.getByLabel("Email", { exact: true })).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(form.locator("#contact-email-error")).toHaveText(
    "Use an email address like you@example.com.",
  );
  expect(requests).toBe(0);
  await form.getByLabel("Email").fill("test@example.com");
  await expect(form.getByLabel("Email")).not.toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(form.locator("#contact-email-error")).toBeHidden();
  await expect(send).toHaveAttribute("data-state", "idle");
  await send.click();
  await expect(send).toHaveAttribute("data-state", "error");
  await expect(send.locator(".contact-send__error-icon")).toBeVisible();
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

test("required fields get separate visible errors without sending", async ({
  page,
}) => {
  let requests = 0;
  await page.route(endpoint, async (route) => {
    requests++;
    await route.fulfill({ status: 200, json: { ok: true } });
  });
  await page.clock.install({ time: new Date("2026-12-09T10:00:00Z") });
  await page.clock.pauseAt(new Date("2026-12-09T10:05:00Z"));
  await page.goto("/#contact");
  const form = page.locator("#contact-form");
  const send = form.getByRole("button", { name: "Send message" });
  const result = await send.evaluate((element) => {
    const button = element as HTMLButtonElement;
    const form = button.form;
    if (!form) throw new Error("Missing contact form");
    const suppressed: boolean[] = [];
    const trackInvalid = (event: Event) =>
      suppressed.push(event.defaultPrevented);
    form.addEventListener("invalid", trackInvalid, true);
    button.click();
    form.removeEventListener("invalid", trackInvalid, true);
    const shakes = element
      .getAnimations()
      .filter((animation) => animation.id === "contact-feedback-shake").length;
    return { shakes, suppressed };
  });
  expect(result.shakes).toBe(1);
  expect(result.suppressed).toEqual([true, true, true]);
  await page.clock.runFor(1);
  await expect(form.getByLabel("Name", { exact: true })).toBeFocused();
  await expect(send.locator(".contact-send__error-icon")).toBeVisible();
  await expect(form.locator("#contact-name-error")).toHaveText(
    "Enter your name.",
  );
  await expect(form.locator("#contact-email-error")).toHaveText(
    "Enter your email address.",
  );
  await expect(form.locator("#contact-message-error")).toHaveText(
    "Write a message.",
  );
  await expect(form.locator(".contact-send__sent")).toBeHidden();
  await page.clock.runFor(1500);
  await expect(send.locator(".contact-send__error-icon")).toBeVisible();
  await page.clock.runFor(600);
  await expect(send.locator(".contact-send__error-icon")).toBeHidden();
  await expect(send.locator(".contact-plane")).toBeVisible();
  await expect(form.locator("#contact-email-error")).toBeVisible();
  expect(requests).toBe(0);
});

test("contact fields have accessible required labels and privacy follows the mobile form", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/#contact");
  const contact = page.locator("#contact");
  const form = contact.getByRole("form", { name: "Send a note" });
  const note = contact.locator("#contact-privacy-note");
  await expect(contact.locator(".contact__context")).toHaveText(
    "For collaborations or a good conversation.",
  );
  await expect(form.getByText("All fields are required.")).toHaveCount(0);
  for (const label of ["Name", "Email", "Message"]) {
    await expect(
      form.getByRole("textbox", { name: label, exact: true }),
    ).toHaveAttribute("required", "");
  }
  await expect(form.locator("label .contact-field__required")).toHaveCount(3);
  await expect(
    note.getByRole("link", { name: "Privacy notice" }),
  ).toBeVisible();
  const gap = await contact.evaluate((section) => {
    const form = section.querySelector("#contact-form");
    const note = section.querySelector("#contact-privacy-note");
    if (!form || !note) throw new Error("Missing contact layout");
    return (
      note.getBoundingClientRect().top - form.getBoundingClientRect().bottom
    );
  });
  expect(gap).toBeGreaterThan(16);
});

test("native constraints still block an incomplete form without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  const page = await context.newPage();
  try {
    let requests = 0;
    await page.route(endpoint, async (route) => {
      requests++;
      await route.fulfill({ status: 200, json: { ok: true } });
    });
    await page.goto("/#contact");
    const form = page.locator("#contact-form");
    await expect(form).not.toHaveAttribute("novalidate");
    await form.getByRole("button", { name: "Send message" }).click();
    await expect(form.getByLabel("Name", { exact: true })).toBeFocused();
    await expect(form.locator("#contact-name-error")).toBeHidden();
    expect(requests).toBe(0);
  } finally {
    await context.close();
  }
});
