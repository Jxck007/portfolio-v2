import { expect as baseExpect, test } from "@playwright/test";

const expect = baseExpect.configure({ timeout: 15_000 });

const marker = "style[data-editorial-slice]";
const sliceLink = "a[data-editorial-slice-link]";
const sliceName = "jxck-editorial-slices";
const sliceDuration = "0.64s";
// Some checks intentionally traverse multiple full documents.
test.describe.configure({ timeout: 75_000 });

test.beforeEach(async ({ page, baseURL }) => {
  const origin = new URL(baseURL ?? "http://127.0.0.1:4321").origin;
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort(),
  );
  await page.addInitScript((name) => {
    sessionStorage.setItem("jxck-intro-v25", "seen");
    window.addEventListener("pagereveal", (event) => {
      const root = document.documentElement;
      const transition = (event as Event & { viewTransition?: ViewTransition })
        .viewTransition;
      root.dataset.editorialSliceResult = transition ? "waiting" : "none";
      void transition?.ready.then(
        () => {
          const incoming = getComputedStyle(
            root,
            "::view-transition-new(root)",
          );
          root.dataset.editorialSliceResult =
            incoming.animationName === name ? "slice" : "other";
          root.dataset.editorialSliceDuration = incoming.animationDuration;
        },
        () => {
          root.dataset.editorialSliceResult = "skipped";
        },
      );
    });
  }, sliceName);
});

test("the two homepage archive paths animate in both directions", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#work");
  await expect(page.locator(sliceLink)).toHaveCount(2);

  for (const [name, route] of [
    [/^All case studies/, /\/work\/$/],
    [/^Writing & research/, /\/articles\/$/],
  ] as const) {
    const link = page.getByRole("link", { name });
    await link.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(route);
    await expect(page.locator("html")).toHaveAttribute(
      "data-editorial-slice-result",
      "slice",
    );
    await expect(page.locator("html")).toHaveAttribute(
      "data-editorial-slice-duration",
      sliceDuration,
    );

    const back = page.getByRole("link", { name: "Portfolio", exact: true });
    const home = await back.getAttribute("href");
    if (!home) throw new Error("Missing Portfolio return URL");
    await back.click();
    await expect(page).toHaveURL(new URL(home, page.url()).href);
    await expect(page.locator("html")).toHaveAttribute(
      "data-editorial-slice-result",
      "slice",
    );
    await expect(page.locator("html")).toHaveAttribute(
      "data-editorial-slice-duration",
      sliceDuration,
    );
  }
});

test("duplicate links and browser history do not trigger the slice", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Footer navigation" })
    .getByRole("link", { name: "Writing", exact: true })
    .click();
  await expect(page).toHaveURL(/\/articles\/$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );

  await page.goto("/#work");
  await page.evaluate(() => {
    const link = document.createElement("a");
    link.href = "/work/";
    link.textContent = "Unmarked duplicate";
    document.body.prepend(link);
  });
  await page.getByRole("link", { name: "Unmarked duplicate" }).click();
  await expect(page).toHaveURL(/\/work\/$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );

  await page.goto("/#work");
  await page.getByRole("link", { name: /^All case studies/ }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    "slice",
  );
  await page.goBack();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );
  await page.goForward();
  await expect(page).toHaveURL(/\/work\/$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );
});

test("detail routes, direct loads, and reduced motion stay unanimated", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/work/");
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );
  await page.locator('main a[href="/work/bill-ease/"]').click();
  await expect(page).toHaveURL(/\/work\/bill-ease\/$/);
  await expect(page.locator(marker)).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );

  await page.goto("/articles/");
  await page
    .locator('main a[href="/articles/verify-cloudflare-pages-release/"]')
    .click();
  await expect(page).toHaveURL(
    /\/articles\/verify-cloudflare-pages-release\/$/,
  );
  await expect(page.locator(marker)).toHaveCount(0);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    /^(none|skipped)$/,
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#work");
  await page.getByRole("link", { name: /^Writing & research/ }).click();
  await expect(page).toHaveURL(/\/articles\/$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-result",
    "none",
  );
});
