import { expect, test } from "@playwright/test";
import { ASK_PROMPT } from "../../src/data/ask-about";

test("Ask AI is accessible, encodes the prompt, and does not contact providers until chosen", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  const requests: string[] = [];
  page.on("request", (request) => {
    if (
      /chatgpt\.com|perplexity\.ai|gemini\.google\.com|claude\.ai/.test(
        request.url(),
      )
    ) {
      requests.push(request.url());
    }
  });
  await page.goto("/");
  const details = page.locator("#ask-ai");
  const trigger = details.locator("summary");
  await expect(details.getByRole("link", { name: /^ChatGPT/ })).toBeHidden();
  await trigger.focus();
  await trigger.press("Enter");
  const actions = details.locator("ul a, button[data-copy-only]");
  const labels = [
    "ChatGPT Open with prompt",
    "Perplexity Open with prompt",
    "Claude Open with prompt",
    "Gemini Copy & open",
    "Copy AI prompt",
  ];
  await expect(actions).toHaveCount(labels.length);
  for (const [index, label] of labels.entries()) {
    await expect(actions.nth(index)).toHaveAccessibleName(label);
  }
  const destinations = [
    ["ChatGPT", "https://chatgpt.com/", true],
    ["Perplexity", "https://www.perplexity.ai/search", true],
    ["Claude", "https://claude.ai/new", true],
    ["Gemini", "https://gemini.google.com/app", false],
  ] as const;
  for (const [name, target, encoded] of destinations) {
    const link = details.getByRole("link", { name: new RegExp(`^${name}`) });
    const href = new URL((await link.getAttribute("href")) ?? "");
    expect(href.origin + href.pathname).toBe(target);
    expect(href.searchParams.get("q")).toBe(encoded ? ASK_PROMPT : null);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  }
  await expect(
    details.getByRole("link", { name: "Claude Open with prompt" }),
  ).not.toHaveAttribute("data-ask-copy");
  await expect(
    details.getByRole("link", { name: "Gemini Copy & open" }),
  ).toHaveAttribute("data-ask-copy", "");
  await details.getByRole("button", { name: "Copy AI prompt" }).click();
  await expect(details.getByRole("status")).toHaveText("Prompt copied.");
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    ASK_PROMPT,
  );
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await expect(details.locator("summary + div")).toBeHidden();
  expect(requests).toEqual([]);
});

for (const colorScheme of ["dark", "light"] as const) {
  test(`Ask AI opens and dismisses by touch in ${colorScheme}`, async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 320, height: 568 },
      isMobile: true,
      hasTouch: true,
      colorScheme,
      reducedMotion: "reduce",
    });
    try {
      const page = await context.newPage();
      await page.goto("http://127.0.0.1:4321/#contact");
      const menu = page.locator("#ask-ai");
      const trigger = menu.locator("summary");
      await trigger.tap();
      const panel = menu.locator("summary + div");
      await expect(panel).toBeVisible();
      const rect = await panel.boundingBox();
      if (!rect) throw new Error("Menu panel is missing");
      expect(rect.x).toBeGreaterThanOrEqual(0);
      expect(rect.x + rect.width).toBeLessThanOrEqual(320);
      expect(
        await panel.evaluate((e) => getComputedStyle(e).animationName),
      ).toBe("none");
      await page
        .getByRole("textbox", { name: "Name", exact: true })
        .tap({ timeout: 4500 });
      await expect(panel).toBeHidden();
    } finally {
      await context.close();
    }
  });
}
