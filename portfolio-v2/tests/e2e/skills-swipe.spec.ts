import { expect, type Locator, type Page, test } from "@playwright/test";

const rowNames = [
  "Infrastructure and cloud technologies",
  "Automation, delivery and supporting technologies",
];

async function offset(row: Locator) {
  return row.locator(".logoloop__track").evaluate((track) => ({
    x: new DOMMatrix(getComputedStyle(track).transform).m41,
    period: track.firstElementChild?.getBoundingClientRect().width ?? 0,
  }));
}

async function shifted(row: Locator, from: Awaited<ReturnType<typeof offset>>) {
  const { x, period } = await offset(row);
  const delta = x - from.x;
  return delta - Math.round(delta / period) * period;
}

async function pauseTracks(page: Page) {
  await page.goto("/#stack");
  await page.getByRole("button", { name: "Pause logo motion" }).click();
  await expect(
    page.getByRole("button", { name: "Resume logo motion" }),
  ).toBeVisible();
}

test("skills rows follow mouse drags and horizontal trackpad input in both directions", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await pauseTracks(page);
  for (const name of rowNames) {
    const row = page.getByRole("region", { name });
    await row.scrollIntoViewIfNeeded();
    const box = await row.boundingBox();
    if (!box) throw new Error("Missing logo row");
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    await page.mouse.move(x, y);
    const start = await offset(row);
    await page.mouse.down();
    await page.mouse.move(x + 155, y, { steps: 8 });
    await expect.poll(() => shifted(row, start)).toBeGreaterThan(140);
    const right = await offset(row);
    await page.mouse.move(x - 40, y, { steps: 8 });
    await expect.poll(() => shifted(row, right)).toBeLessThan(-175);
    await page.waitForTimeout(140);
    await page.mouse.up();

    const beforeWheel = await offset(row);
    await page.mouse.wheel(175, 0);
    await expect.poll(() => shifted(row, beforeWheel)).toBeLessThan(-150);
    const afterWheel = await offset(row);
    await page.mouse.wheel(-175, 0);
    await expect.poll(() => shifted(row, afterWheel)).toBeGreaterThan(150);
    await expect(page.locator(".stack-marquee__caption")).toBeEmpty();
  }
  await page.getByRole("button", { name: "Resume logo motion" }).click();
  await page.mouse.move(3, 100);
  const row = page.getByRole("region", { name: rowNames[0] });
  const start = await offset(row);
  await expect.poll(() => shifted(row, start)).toBeLessThan(-8);
});

test.describe("touch skills loop", () => {
  test.use({
    viewport: { width: 393, height: 852 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
  });

  test("swipe either way, keep tap selection and vertical page scrolling", async ({
    page,
  }, testInfo) => {
    await pauseTracks(page);
    const cdp = await page.context().newCDPSession(page);
    const swipe = async (x: number, y: number, dx: number, dy: number) => {
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
      for (let i = 1; i <= 8; i++) {
        await cdp.send("Input.dispatchTouchEvent", {
          type: "touchMove",
          touchPoints: [{ x: x + (dx * i) / 8, y: y + (dy * i) / 8 }],
        });
      }
      await cdp.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
    };

    for (const name of rowNames) {
      const row = page.getByRole("region", { name });
      await row.scrollIntoViewIfNeeded();
      const box = await row.boundingBox();
      if (!box) throw new Error("Missing logo row");
      const x = box.x + box.width / 2;
      const y = box.y + box.height / 2;
      const start = await offset(row);
      await swipe(x, y, -106, 0);
      await expect.poll(() => shifted(row, start)).toBeLessThan(-105);
      await page.waitForTimeout(400);
      const left = await offset(row);
      await swipe(x, y, 106, 0);
      await expect.poll(() => shifted(row, left)).toBeGreaterThan(105);
      await expect(page.locator(".stack-marquee__caption")).toBeEmpty();
    }

    const row = page.getByRole("region", { name: rowNames[1] });
    const box = await row.boundingBox();
    if (!box) throw new Error("Missing logo row");
    await page.waitForTimeout(600);
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    const beforeScroll = await page.evaluate(() => scrollY);
    await swipe(x, y, 0, -120);
    await expect
      .poll(() => page.evaluate(() => scrollY))
      .toBeGreaterThan(beforeScroll + 30);
    await row.scrollIntoViewIfNeeded();
    const visibleButton = await row
      .locator("[data-logo-name]")
      .evaluateAll((buttons) =>
        buttons.findIndex((button) => {
          const b = button.getBoundingClientRect();
          const r = button.closest(".logoloop")?.getBoundingClientRect();
          return r && b.left > r.left + 25 && b.right < r.right - 25;
        }),
      );
    expect(visibleButton).toBeGreaterThanOrEqual(0);
    const button = row.locator("[data-logo-name]").nth(visibleButton);
    const title = await button.getAttribute("data-logo-name");
    await button.tap();
    await expect(page.locator(".stack-marquee__caption")).toHaveText(
      title ?? "",
    );
    await page.screenshot({ path: testInfo.outputPath("skills-mobile.png") });
  });
});
