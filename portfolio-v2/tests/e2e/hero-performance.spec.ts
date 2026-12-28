import { expect, test } from "@playwright/test";

test("reduced motion skips the opening without hiding hero content", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const hero = page.locator(".hero");
  await expect(hero.locator(".hero__wordmark")).toBeHidden();
  await expect(hero.locator("canvas")).toHaveCount(0);
  await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(hero.getByRole("link", { name: "Explore work" })).toBeVisible();
  await expect(
    hero.getByText("Jegadeesh Nandakumar (JXCK)", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page
      .locator("#about")
      .getByText("Jegadeesh Nandakumar (JXCK)", { exact: true }),
  ).toBeVisible();
});

test("the large wordmark leaves the page after the opening", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("[data-opening]")).toBeHidden();
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.locator(".hero__wordmark")).toBeHidden();
});

test("pointer theme wave starts at the switch and reaches the farthest corner", async ({
  page,
}) => {
  await page.emulateMedia({
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  await page.goto("/#about");
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  const root = page.locator("html");
  const toggle = page.getByRole("switch", { name: "Dark appearance" });
  await expect(toggle).toHaveAttribute("aria-checked", "true");
  const originPromise = page.evaluate(
    () =>
      new Promise<{
        x: number;
        y: number;
        radius: number;
        expectedX: number;
        expectedY: number;
        width: number;
        height: number;
        active: boolean;
      }>((resolve) => {
        // The CSS variables are deliberately cleared when the wave finishes.
        // Sample them in the same click, after the switch handler bubbles.
        window.addEventListener(
          "click",
          () => {
            const root = document.documentElement;
            const rect = document
              .querySelector("[data-theme-toggle]")
              ?.getBoundingClientRect();
            resolve({
              x: Number.parseFloat(root.style.getPropertyValue("--ripple-x")),
              y: Number.parseFloat(root.style.getPropertyValue("--ripple-y")),
              radius: Number.parseFloat(
                root.style.getPropertyValue("--ripple-radius"),
              ),
              expectedX: rect ? rect.x + rect.width / 2 : 0,
              expectedY: rect ? rect.y + rect.height / 2 : 0,
              width: innerWidth,
              height: innerHeight,
              active: root.classList.contains("theme-ripple"),
            });
          },
          { once: true },
        );
      }),
  );
  await toggle.click();
  const origin = await originPromise;
  expect(origin.active).toBe(true);
  expect(origin.x).toBeCloseTo(origin.expectedX);
  expect(origin.y).toBeCloseTo(origin.expectedY);
  expect(origin.radius).toBeGreaterThanOrEqual(
    Math.hypot(
      Math.max(origin.x, origin.width - origin.x),
      Math.max(origin.y, origin.height - origin.y),
    ),
  );
  await expect(root).not.toHaveClass(/theme-ripple/);
  await expect(root).toHaveAttribute("data-theme", "light");
});

test("light desktop hides facial details until pointer hover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({
    colorScheme: "light",
    reducedMotion: "no-preference",
  });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value(this: HTMLCanvasElement, kind: string, props?: object) {
        return Reflect.apply(getContext, this, [
          kind,
          kind === "webgl2" ? { ...props, preserveDrawingBuffer: true } : props,
        ]);
      },
    });
  });
  await page.goto("/#main");
  const art = page.locator(".hero-artwork");
  const dither = art.locator(".hero-artwork__veil[data-ready] canvas");
  await expect(art.locator(".hero-artwork__veil")).toHaveClass(/--tonal-paper/);
  await expect(dither).toBeVisible({ timeout: 10000 });
  const sample = () =>
    dither.evaluate((element) => {
      const canvas = element as HTMLCanvasElement;
      const gl = canvas.getContext("webgl2");
      if (!gl) throw new Error("Light portrait has no WebGL renderer");
      const width = Math.round(canvas.width * 0.32);
      const height = Math.round(canvas.height * 0.28);
      const bytes = new Uint8Array(width * height * 4);
      gl.readPixels(
        Math.round(canvas.width * 0.2),
        Math.round(canvas.height * 0.43),
        width,
        height,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        bytes,
      );
      let opaque = 0;
      let textured = 0;
      let rowSpan = 0;
      let maxRowSpan = 0;
      for (let i = 0; i < bytes.length; i += 4) {
        if (bytes[i + 3] > 220) opaque++;
        if ((i / 4) % width === 0) rowSpan = 0;
        if (bytes[i + 3] > 64 && bytes[i + 3] < 200) {
          textured++;
          maxRowSpan = Math.max(maxRowSpan, ++rowSpan);
        } else rowSpan = 0;
      }
      return { opaque, textured, maxRowSpan, pixels: width * height };
    });
  const base = await sample();
  expect(base.opaque).toBe(0);
  expect(base.textured).toBeGreaterThan(base.pixels * 0.035);
  expect(base.maxRowSpan).toBeLessThanOrEqual(2);
  expect(base.textured).toBeLessThan(base.pixels * 0.45);
  await art.hover({ position: { x: 185, y: 220 } });
  await expect.poll(async () => (await sample()).opaque).toBeGreaterThan(1400);
  await page.mouse.move(10, 10);
  await expect
    .poll(async () => (await sample()).opaque, { timeout: 8000 })
    .toBe(0);
  await expect(art.locator("picture")).toBeHidden();
  const [copy, image] = await Promise.all([
    page.locator(".hero__statement").boundingBox(),
    art.boundingBox(),
  ]);
  expect(image?.x ?? 0).toBeGreaterThanOrEqual(
    (copy?.x ?? 0) + (copy?.width ?? 0),
  );
  await page.locator("[data-theme-toggle]").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(art.locator(".hero-artwork__veil")).not.toHaveClass(
    /--tonal-paper/,
  );
  await expect.poll(async () => (await sample()).opaque).toBe(0);
  await expect
    .poll(async () => (await sample()).textured)
    .toBeGreaterThan(base.pixels * 0.035);
  await expect
    .poll(async () => (await sample()).maxRowSpan)
    .toBeLessThanOrEqual(2);
});

test("dark desktop conceals the photo with grain and reveals it under a real hover", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({
    colorScheme: "dark",
    reducedMotion: "no-preference",
  });
  await page.goto("/#main");
  const art = page.locator(".hero-artwork");
  const dither = art.locator(".hero-artwork__veil[data-ready] canvas");
  await expect(dither).toBeVisible({ timeout: 10000 });
  await expect(art.locator(".hero-artwork__base")).toBeHidden();
  const before = await dither.screenshot();
  await art.hover({ position: { x: 250, y: 205 } });
  await expect
    .poll(
      async () =>
        (await dither.screenshot()).toString("base64") !==
        before.toString("base64"),
      {
        timeout: 8000,
      },
    )
    .toBe(true);
  await expect(art.locator("picture")).toBeHidden();
  await expect(art).not.toHaveAttribute("data-art-hover", "active");
});

test("hero artwork is visible without WebGL", async ({ page }) => {
  await page.emulateMedia({
    reducedMotion: "no-preference",
    colorScheme: "light",
  });
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value(this: HTMLCanvasElement, kind: string, ...args: unknown[]) {
        if (kind.startsWith("webgl")) return null;
        return Reflect.apply(getContext, this, [kind, ...args]);
      },
    });
  });
  await page.goto("/#main");
  await expect(page.locator(".hero-artwork__mobile-light")).toBeVisible();
  await expect(page.locator(".hero-artwork__base")).toBeHidden();
  await expect(page.locator(".hero-artwork canvas")).toHaveCount(0);
});

test("refresh replays the slower intro and brings a scrolled page back to the hero", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const opening = page.locator("[data-opening]");
  await expect(opening).toBeHidden({ timeout: 8000 });
  await page.evaluate(() => window.scrollTo({ top: 800, behavior: "instant" }));
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(80);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Page.reload", { ignoreCache: true });
  await expect(opening).toBeVisible();
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(10);
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(opening).toBeHidden();
});

test("a fast Android-style swipe dismisses the intro and still scrolls", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
    colorScheme: "dark",
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const opening = page.locator("[data-opening]");
    await expect(opening).toBeVisible();
    await expect(page.locator("body > [data-opening]")).toHaveCount(1);
    const cdp = await context.newCDPSession(page);
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [{ x: 190, y: 680 }],
    });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 190, y: 525 }],
    });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: [{ x: 190, y: 205 }],
    });
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    });
    await expect(opening).toBeHidden({ timeout: 550 });
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(50);
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(
      page.locator("footer [data-footer-signature]"),
    ).toBeInViewport();
    await expect(opening).toBeHidden();
  } finally {
    await context.close();
  }
});

test("the mouse wheel dismisses the intro without blocking scroll", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const opening = page.locator("[data-opening]");
  await expect(opening).toBeVisible();
  await page.mouse.move(200, 350);
  await page.mouse.wheel(0, 700);
  await expect(opening).toBeHidden({ timeout: 550 });
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(50);
});

test("about has a visible heading and the editorial hero has heavy display weight", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/#about");
  await expect(page.getByRole("heading", { name: "About me." })).toBeVisible();
  await expect(page.locator("#hero-title")).toHaveCSS("font-weight", "900");
  await expect(page.locator(".hero-artwork__base")).toHaveAttribute(
    "src",
    /jxck-portrait/,
  );
  const gridDotColor = await page
    .locator(".portfolio-grid")
    .evaluate((grid) => getComputedStyle(grid, "::before").backgroundImage);
  expect(gridDotColor).toMatch(/0\.29|29%/);
});

test("desktop navigation underlines only on hover or keyboard focus", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1227, height: 637 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const about = page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "About", exact: true });
  const scale = () =>
    about.evaluate(
      (link) => new DOMMatrix(getComputedStyle(link, "::after").transform).a,
    );
  await expect.poll(scale).toBe(0);
  await about.hover();
  await expect.poll(scale).toBe(1);
  await page.mouse.move(2, 100);
  await expect.poll(scale).toBe(0);
  await page.keyboard.press("Tab");
  await about.focus();
  await expect.poll(scale).toBe(1);
});

test("404 alerts arrive with a slower stagger and leave navigation out", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const response = await page.goto("/not-an-existing-portfolio-page");
  expect(response?.status()).toBe(404);
  const lead = page.locator(".error-swarm__window--lead");
  await expect(lead).toHaveCSS("animation-duration", "0.62s");
  await expect(lead).toHaveCSS("animation-delay", "0.735s");
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Return home" })).toBeVisible();
  await expect(
    page.getByRole("switch", { name: "Dark appearance" }),
  ).toBeVisible();
});

test("intro spaces the visible JXCK glyphs evenly and lights them in order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 846, height: 591 });
  await page.emulateMedia({
    reducedMotion: "no-preference",
    colorScheme: "dark",
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("[data-opening]")).toBeVisible();
  const gaps = await page.locator(".hero__wordmark").evaluate(async (mark) => {
    await document.fonts.ready;
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return [];
    const style = getComputedStyle(mark);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const fontSize = Number.parseFloat(style.fontSize);
    const edges = Array.from(mark.querySelectorAll(".hero__glyph"), (glyph) => {
      const box = glyph.getBoundingClientRect();
      const metric = ctx.measureText(
        glyph.querySelector(".hero__glint")?.textContent?.trim() ?? "",
      );
      return [
        box.left - metric.actualBoundingBoxLeft,
        box.left + metric.actualBoundingBoxRight,
      ];
    });
    return edges.slice(1).map(([left], i) => (left - edges[i][1]) / fontSize);
  });
  expect(gaps).toHaveLength(3);
  for (const gap of gaps) expect(gap).toBeGreaterThan(0.038);
  expect(Math.max(...gaps) - Math.min(...gaps)).toBeLessThan(0.023);
  const glyphs = page.locator(".hero__glyph");
  await expect(glyphs.nth(2)).toHaveCSS("color", "rgb(255, 176, 145)");
  await expect(glyphs.nth(0)).toHaveCSS("color", "rgb(213, 210, 203)");
  await expect(glyphs.nth(3)).toHaveCSS("color", "rgb(213, 210, 203)");
  const cues = await page.locator(".hero__glint").evaluateAll((letters) =>
    letters.map((letter) => {
      const animation = letter.getAnimations()[0];
      const timing = animation?.effect?.getTiming();
      const clipped = getComputedStyle(letter).backgroundClip === "text";
      let hasTravel = false;
      if (animation && typeof timing?.delay === "number") {
        const originalTime = animation.currentTime;
        animation.pause();
        animation.currentTime = timing.delay + 50;
        const start = getComputedStyle(letter).backgroundPosition;
        animation.currentTime = timing.delay + 180;
        hasTravel = start !== getComputedStyle(letter).backgroundPosition;
        animation.currentTime = originalTime;
        animation.play();
      }
      return {
        letter: letter.textContent?.trim(),
        start: timing?.delay ?? -1,
        duration: Number(timing?.duration),
        clipped,
        hasTravel,
      };
    }),
  );
  expect(cues.map((cue) => cue.letter)).toEqual(["J", "X", "C", "K"]);
  for (const [index, cue] of cues.entries()) {
    expect(cue.start).toBeGreaterThanOrEqual(500);
    expect(cue.duration).toBeLessThan(275);
    expect(cue.duration).toBeGreaterThan(140);
    expect(cue.clipped).toBe(true);
    expect(cue.hasTravel).toBe(true);
    if (index > 0)
      expect(cue.start).toBeGreaterThan(
        cues[index - 1].start + cues[index - 1].duration,
      );
  }
  await expect(page.locator("[data-opening]")).toBeHidden();
});

test("real touch context runs the hero intro and tap reveal without a GPU", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    colorScheme: "light",
    reducedMotion: "no-preference",
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const opening = page.locator("[data-opening]");
    await expect(opening).toBeVisible();
    await page.getByRole("button", { name: "Skip intro" }).tap();
    await expect(opening).toBeHidden();
    const art = page.locator(".hero-artwork");
    await art.scrollIntoViewIfNeeded();
    await expect(art).not.toHaveAttribute("data-art-intro", "");
    const photoLayer = art.locator("picture");
    await expect(photoLayer).toHaveCSS("animation-name", "none");
    await expect(photoLayer).toHaveCSS("opacity", "0");
    await expect(art.locator("canvas")).toHaveCount(0);
    await art.tap({ position: { x: 136, y: 122 } });
    await expect(art).toHaveAttribute("data-art-touch", "active");
    await expect
      .poll(() =>
        art
          .locator("picture")
          .evaluate((p) => Number(getComputedStyle(p).opacity)),
      )
      .toBeGreaterThan(0.75);
    await expect(art).not.toHaveAttribute("data-art-touch", "active");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(art.locator("picture")).toBeHidden();
    await expect(art.locator(".hero-artwork__mobile-light")).toBeVisible();
  } finally {
    await context.close();
  }
});

test("a thumb can sweep colors across the portrait without locking normal page scroll", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await page.goto("/#main");
    const art = page.locator(".hero-artwork");
    await art.scrollIntoViewIfNeeded();
    await expect(art).not.toHaveAttribute("data-art-intro", "");
    const box = await art.boundingBox();
    if (!box) throw new Error("Portrait has no bounds");
    const x = Math.round(box.x + box.width * 0.35);
    const y = Math.round(box.y + box.height * 0.45);
    const dispatch = (
      type: "touchStart" | "touchMove" | "touchEnd",
      px?: number,
      py?: number,
    ) =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints:
          px === undefined || py === undefined ? [] : [{ x: px, y: py }],
      });
    const color = art.locator("picture");
    await dispatch("touchStart", x, y);
    await expect(art).toHaveAttribute("data-art-touch", "active");
    const initialY = await color.evaluate((node) =>
      parseFloat((node as HTMLElement).style.getPropertyValue("--reveal-y")),
    );
    await page.waitForTimeout(185);
    await dispatch("touchMove", x + 25, y + 65);
    await expect
      .poll(() =>
        color.evaluate((node) =>
          parseFloat(
            (node as HTMLElement).style.getPropertyValue("--reveal-y"),
          ),
        ),
      )
      .toBeGreaterThan(initialY + 45);
    await dispatch("touchEnd");
    await expect(art).not.toHaveAttribute("data-art-touch", "active");

    const startScroll = await page.evaluate(() => scrollY);
    await dispatch("touchStart", x, y);
    await dispatch("touchMove", x, y - 35);
    await dispatch("touchMove", x, y - 100);
    await dispatch("touchEnd");
    await expect
      .poll(() => page.evaluate(() => scrollY))
      .toBeGreaterThan(startScroll + 15);
  } finally {
    await context.close();
  }
});
