import { expect, test } from "@playwright/test";

for (const width of [320, 390, 1440]) {
  test(`IGRIS recovery evidence, architecture and repository at ${width}px`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/work/igris-cinema/");
    await expect(
      page.getByRole("heading", { name: "IGRIS Cinema" }),
    ).toBeVisible();
    await expect(page.getByRole("table")).toBeVisible();
    await expect(page.getByRole("row")).toHaveCount(10);
    await expect(
      page.getByRole("row", { name: /SSH 1.83 Median/ }),
    ).toContainText("1.88, 1.83, 1.76");
    await expect(
      page.getByRole("row", { name: /Legacy SSH tunnel/ }),
    ).toContainText("3.28");
    await expect(
      page.getByRole("link", { name: "Public repository" }),
    ).toHaveAttribute("href", "https://github.com/Jxck007/igris-cinema");
    const image = page.locator("main .case-architecture img");
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element) => {
          const img = element as HTMLImageElement;
          return img.complete && img.naturalWidth > 0;
        }),
      )
      .toBe(true);
    const source = await image.evaluate(
      (element) => new URL((element as HTMLImageElement).currentSrc).pathname,
    );
    expect(source).toBe(
      width <= 640
        ? "/project-visuals/igris-cinema-mobile.svg"
        : "/project-visuals/igris-cinema.svg",
    );
    expect((await request.get(source)).ok()).toBe(true);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await expect(page.locator("main")).toContainText("Cold-boot recovery");
    const gallery = page.getByRole("region", {
      name: "Inside the running Control Center.",
    });
    await expect(gallery.getByRole("img")).toHaveCount(3);
    await expect(gallery).toContainText("11/11");
    await expect(gallery).toContainText("6d 3h");
    await expect(gallery).toContainText("qBittorrent unavailable");
    await expect(gallery).toContainText("87.39%");
    for (const screenshot of await gallery.getByRole("img").all()) {
      await screenshot.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          screenshot.evaluate((element) => {
            const img = element as HTMLImageElement;
            return img.complete && img.naturalWidth > 0;
          }),
        )
        .toBe(true);
    }
    for (const link of await gallery.getByRole("link").all()) {
      const href = await link.getAttribute("href");
      expect(href).toMatch(/^\/project-visuals\/igris-cinema-evidence\//);
      if (!href) throw new Error("Missing larger screenshot link");
      expect((await request.get(href)).ok()).toBe(true);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}
