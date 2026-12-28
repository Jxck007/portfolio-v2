import { expect, test } from "@playwright/test";

const marker = "style[data-editorial-slice]";
const sliceName = "jxck-editorial-slices";

test("standard document links use the editorial slice", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript((name) => {
    window.addEventListener("pagereveal", (event) => {
      const transition = (event as Event & { viewTransition?: ViewTransition })
        .viewTransition;
      void transition?.ready.then(
        () => {
          const incoming = getComputedStyle(
            document.documentElement,
            "::view-transition-new(root)",
          );
          if (incoming.animationName === name) {
            document.documentElement.dataset.editorialSliceObserved = "true";
          }
        },
        () => {},
      );
    });
  }, sliceName);

  await page.goto("/work/");
  await expect(page.locator(marker)).toHaveCount(1);
  await page.locator('main a[href="/work/bill-ease/"]').click();
  await expect(page).toHaveURL(/\/work\/bill-ease\/$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-observed",
    "true",
  );

  await page.goto("/articles/");
  await expect(page.locator(marker)).toHaveCount(1);
  await page
    .locator('main a[href="/articles/verify-cloudflare-pages-release/"]')
    .click();
  await expect(page).toHaveURL(
    /\/articles\/verify-cloudflare-pages-release\/$/,
  );
  await expect(page.locator("html")).toHaveAttribute(
    "data-editorial-slice-observed",
    "true",
  );
});

test("reduced motion and unscoped routes still navigate normally", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    window.addEventListener("pagereveal", (event) => {
      document.documentElement.dataset.nativePageTransition = String(
        Boolean(
          (event as Event & { viewTransition?: ViewTransition }).viewTransition,
        ),
      );
    });
  });
  await page.goto("/work/");
  await page.locator('main a[href="/work/bill-ease/"]').click();
  await expect(page).toHaveURL(/\/work\/bill-ease\/$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-native-page-transition",
    "false",
  );
  await page.goto("/privacy/");
  await expect(page.locator(marker)).toHaveCount(0);
  const missing = await page.goto("/missing-for-slice-test/");
  expect(missing?.status()).toBe(404);
  await expect(page.locator(marker)).toHaveCount(0);
});
