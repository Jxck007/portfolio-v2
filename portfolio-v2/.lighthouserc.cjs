module.exports = {
  ci: {
    collect: {
      staticDistDir: "./dist",
      url: ["http://localhost/smoke/"],
      numberOfRuns: 1,
      settings: { chromeFlags: "--headless --disable-dev-shm-usage" },
    },
    assert: {
      assertions: {
        "categories:accessibility": ["error", { minScore: 0.95 }],
        "categories:performance": ["warn", { minScore: 0.75 }],
      },
    },
    upload: { target: "filesystem", outputDir: "./artifacts/lighthouse" },
  },
};
