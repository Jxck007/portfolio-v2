import { expect, test } from "@playwright/test";

for (const appearance of [
  { width: 1280, height: 720, theme: "dark", motion: "no-preference" },
  { width: 390, height: 844, theme: "light", motion: "reduce" },
] as const) {
  test(`Footer signature adapts at ${appearance.width}px in ${appearance.theme}`, async ({
    page,
  }) => {
    await page.setViewportSize(appearance);
    await page.emulateMedia({
      colorScheme: appearance.theme,
      reducedMotion: appearance.motion,
    });
    await page.goto("/#contact");
    const footer = page.getByRole("contentinfo");
    const wordmark = footer.getByRole("img", { name: "JXCK" });
    await footer.scrollIntoViewIfNeeded();
    await expect(wordmark).toBeVisible();
    await expect(wordmark.locator("path")).toHaveCount(4);
    await expect(wordmark.locator("text")).toHaveCount(0);
    expect(
      await wordmark.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        return (
          rect.left >= 0 && rect.right <= document.documentElement.clientWidth
        );
      }),
    ).toBe(true);
    if (appearance.motion === "reduce") {
      await expect(wordmark).toHaveCSS("animation-name", "none");
    } else {
      await expect(footer.locator("[data-footer-signature]")).toHaveAttribute(
        "data-revealed",
        "",
      );
    }
    await expect(footer.getByRole("link", { name: "Writing" })).toHaveAttribute(
      "href",
      "/articles/",
    );
    await expect(footer.getByRole("link", { name: "Privacy" })).toHaveAttribute(
      "href",
      "/privacy/",
    );
    const toTop = footer.getByRole("link", { name: /Back to top/ });
    await toTop.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
}

test("The new wordmark is only on the portfolio homepage", async ({ page }) => {
  await page.goto("/privacy/");
  const footer = page.getByRole("contentinfo");
  await expect(footer.getByRole("img", { name: "JXCK" })).toHaveCount(0);
  await expect(footer.getByRole("link", { name: "Writing" })).toBeVisible();
});
