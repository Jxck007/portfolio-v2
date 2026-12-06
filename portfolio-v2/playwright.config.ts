import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  outputDir: "./artifacts/playwright-results",
  workers: 1,
  reporter: [
    ["list"],
    ["html", { outputFolder: "./artifacts/playwright-report", open: "never" }],
  ],
  use: {
    baseURL: "http://127.0.0.1:4321",
    headless: true,
    trace: "retain-on-failure",
    launchOptions: {
      ...(process.env.PORTFOLIO_CHROMIUM
        ? { executablePath: process.env.PORTFOLIO_CHROMIUM }
        : {}),
      args: [
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-unsafe-swiftshader",
      ],
    },
  },
  webServer: {
    command: "bun run preview",
    url: "http://127.0.0.1:4321/smoke/",
    reuseExistingServer: false,
    timeout: 45_000,
  },
});
