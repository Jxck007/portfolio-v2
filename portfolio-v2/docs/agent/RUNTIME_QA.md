# Runtime/browser QA — 2026-12-07

Scope: isolated `t3/runtime-browser-qa`, app baseline `d729d0f`; no source changes, pushes or deployment.

- Local Node 22.23.4 installed in ignored `.cache/runtime`; Bun 1.4.5 installed by the existing integrity-checked bootstrap. Frozen lock install passes; lock unchanged.
- `bun run check`, `lint`, `test` (1 unit), `build` pass. Build retains the existing large-chunk warning.
- Installed missing Linux browser libraries with authorized sudo apt permissions. `t3 browser setup` alone returned success without installing libraries; apt installation enabled T3 preview. T3 preview opened the local production build first; Playwright Chromium then ran the existing e2e suite and captured full-page evidence.
- E2E: 8 pass, 1 fails (`portfolio reading path 390`, horizontal overflow). Smoke across four viewports, axe, reduced motion, unavailable WebGL, desktop reading path and no-JavaScript content pass.
- Mobile diagnosis: viewport 390, document scrollWidth 414; `.orbit-static` right edge 413.72. Desktop 1440 has no overflow. No page errors during capture. Source owner must fix mobile overflow, then rerun QA before acceptance.
- Ignored evidence: `artifacts/screenshots/current-desktop-1440x900.png`, `artifacts/screenshots/current-mobile-390x844.png`; smoke captures alongside them. Logs and capture script: `artifacts/qa/`; failure trace/report: `artifacts/playwright-results/`, `artifacts/playwright-report/`.

## Deployment plumbing

Moved nested workflows to repository-root `.github/workflows/` for GitHub discovery, set run working directory to `portfolio-v2`, corrected uploaded artifact paths and aligned Node to the locally verified 22.23.4. YAML parsing/path assertions and `git diff --check` pass. Hosted Actions/security/Lighthouse were not executed locally.

GitHub repository metadata reports public `Jxck007/portfolio-v2`, default branch `main`, configured homepage `https://portfolio-beta-green-89.vercel.app` (HTTP 200). Pages API returns 404; deployments API returns an empty list. Existing Vercel host takes precedence: no Pages workflow, site/base edits, provider changes or remote writes. Vercel project Git integration/root directory and deployed revision remain unverified; configure app root `portfolio-v2` in that provider when integrating, preserving root `/` base. Do not treat the reachable homepage as verification of this local revision.

Integration: cherry-pick the plumbing commit onto the implementation branch. Coordinate the mobile source fix separately. No deployment until reviewed QA passes and the public-release checks in PREVIEW.md are satisfied.
