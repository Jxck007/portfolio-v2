# V2.2 Systems in Motion — implementation record

## Scope shipped on `upgrade/v2.2-systems-in-motion`

- Reworked the homepage into a compact hero, about and technology matrix, three selected projects, contact form, and animated JXCK footer.
- Added a first-visit GSAP architectural intro with skip, reduced-motion and low-power paths. Skip completes the timeline before dismissing the mask.
- Kept a visible Three.js sculpture in the hero on capable clients. The scene uses shared geometry, capped DPR and 30fps rendering; it suspends offscreen and restores the static artwork on context loss. Chromium verified nonzero canvas pixels and fallback recovery.
- Integrated the React Bits JavaScript/CSS FlexCarousel source using OGL. The three semantic project links remain in static HTML; named controls select and retain the correct card, including after viewport leave. Keyboard events on the buttons keep native activation.
- Added an Aceternity-derived SVG stroke/radial JXCK wordmark with unique IDs, pointer values, warm palette and reduced-motion behavior.
- Added technology evidence labels, animated Formspree submission states, static branded 404, privacy page and redirects for three previous project routes. Sitemap excludes the noindex privacy page.
- Recorded selected reference sources and license notes in `REFERENCES.md` and `THIRD_PARTY_NOTICES.md`; updated `MOTION.md` with choreography and fallback behavior.

## Validation

Completed 2026-12-07 against the production build:

- Astro check: 0 errors, 0 warnings, 0 hints.
- Biome lint: passed.
- Unit: 6 passed.
- Playwright Chromium: 43 passed, including nine viewport widths, both palettes, axe checks, contact success/rejection/network-failure mocks, intro skip, carousel navigation, actual WebGL pixel render/context-loss fallback, JavaScript-disabled project links, sitemap/robots rules and real 404 response.
- Formspree delivery was tested previously using the configured public endpoint; owner confirmed the labeled test arrived in the inbox. This build changes the sending presentation while retaining the same endpoint. The mocked tests cover accepted, rejected and network-error responses.
- Gitleaks: no leaks. OSV Scanner: no issues found. Trivy filesystem scan did not complete because its vulnerability database download exhausted the available disk cache.
- Lighthouse CI (three desktop runs): median performance **67**, accessibility **100**, best practices **96**, SEO **100**; median LCP **0.9 s**, median TBT **3.65 s**. The >=90 performance target is not met; main-thread work remains high. ScrollTrigger is now dynamically loaded after initial render, while the actual 3D hero hydrates on idle; retesting did not materially improve the score.

The E2E test verifies a real Chromium WebGL canvas and context-loss recovery. Emulated viewport tests are not physical-device tests. Firefox, WebKit and Lighthouse results are not yet established.

## Rendered captures

Saved via the T3 collaborative browser on the local production preview. These captures and recording are in the thread's browser-artifacts/attachments storage rather than tracked repository assets.

- Desktop 1440×900, light and dark.
- Tablet 768×1024, light and dark.
- Mobile 390×844, light and dark.
- Intro recording: `05b49b63-3562-4385-9c7c-dd4af1db27eb-b0e3c821-9db5-4f64-8106-660c8b860150-mp4.mp4`.

## Delegation and limits

- A scoped Codex review agent independently audited the in-progress implementation and found seven defects; all were addressed and the relevant regression tests pass. No non-Codex CLI provider successfully executed a task: the IGRIS task was rejected because this checkout is outside its trusted project roots, while other providers were not enabled/authenticated in the session.
- Build still emits Vite's >500 kB chunk warning.
- Lighthouse performance remains a release limitation. Recheck on representative hosted hardware; local measurements are affected by shared VM CPU contention, but the result is reported as measured rather than treated as passing.
- This record describes local verification only; branch preview deployment and its deployed revision must be verified before release.
