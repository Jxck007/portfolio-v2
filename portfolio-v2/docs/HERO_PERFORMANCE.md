# Hero performance patch — 2026-12-07

Scope: `Centerpiece.tsx`, `OrbitalScene.tsx`, and browser regression coverage. Baseline commit: `9525501`. No dependencies, page structure, theme logic, CSS or content changed.

## Diagnosis and implementation

Used the web-perf skill and T3 preview first (opened and inspected the home accessibility tree). The supplied independent Lighthouse report scored 77 with 1,050 ms TBT; its bootup audit attributed 1,053 ms CPU to scheduler and 583 ms to R3F. This six-mesh sculpture does not require a separate React reconciler.

Replaced the hero's R3F wrapper with a Three WebGLRenderer inside a React effect. Selective imports from the pinned Three package avoid pulling the namespace used by the separate smoke fixture into home. Shared slab/rod buffers and materials replace duplicate allocations. The same geometry, camera, standard materials, lights, ACES tone mapping, DPR cap and transparent canvas remain. The sculpture still loads automatically, without an interaction gate or timer.

Removed the throwaway WebGL probe: renderer creation now checks support once and catches failure. Rendering is capped at 30 fps with time-based interpolation. Offscreen and hidden-document rendering stops; reduced motion renders on resize/theme changes only. Pointer, scroll and theme updates remain. Context loss stops drawing, removes the canvas and releases buffers/materials/renderer/listeners, exposing the existing static artwork.

## Measurements

Production preview, Lighthouse 13.6.0, bundled Chromium 159, mobile 412×823 / DPR 1.75, default simulated mobile throttling (4× CPU). Chromium uses SwiftShader in this VM; these are lab measurements, not physical-device claims. Audits ran serially without concurrent browser tests. Local missing Pango dependencies were extracted into `/tmp/hero-browser-libs`; no project dependency changes were needed.

- Same-machine baseline: performance **71**, LCP **910 ms**, TBT **1,523 ms**, JS execution **2,768 ms**.
- Final run 1: performance **82**, LCP **910 ms**, TBT **624 ms**, JS execution **1,314 ms**.
- Final run 2: performance **90**, LCP **909 ms**, TBT **337 ms**, JS execution **1,133 ms**.
- Final run 3: performance **89**, LCP **1,612 ms**, TBT **328 ms**, JS execution **1,522 ms**.
- Final median performance **89**, median TBT **337 ms** (78% below local baseline). Accessibility, SEO and best practices **100** in every final run. Consistent 90+ is **not achieved**.
- Hero renderer: **917,508 → 541,761 bytes** minified (41% smaller); gzip **238,354 → 137,098 bytes** (42% smaller). The old number is the shared R3F chunk; the new number includes the direct hero component and renderer. Small wrapper chunks are excluded from this comparison.
- Total home script resource bytes from Lighthouse: **1,259,684 → 881,685**; transferred script bytes **362,002 → 258,261** in the baseline and final run 2.

An intermediate audit run overlapped browser tests and scored 67; it is excluded from the serial comparison. An earlier serial implementation scored 88. Raw local reports: `artifacts/performance/before.json`, `final-{1,2,3}.json`. Build still warns about chunks over 500 KB. Remaining long tasks include ScrollTrigger and unattributed browser/renderer startup; modifying the page animation system is outside this patch. Selective `three/src` paths are valid for the pinned version and must be revalidated when upgrading Three.

## Validation

- Astro check: zero errors/warnings/hints. Biome lint passed. Vitest: six tests passed. Production build passed.
- Six targeted browser tests passed: light/dark mobile home, theme persistence/system changes/keyboard, visible WebGL pixels and pointer response, context loss, unavailable WebGL, and the new GPU draw test.
- The new test counts actual WebGL draws, verifies the animation budget, zero offscreen draws, resume on return, zero idle reduced-motion draws, and a theme-triggered redraw.
- Full browser suite: **37 passed** (the original 36 plus the new draw test), including the **96-case** study/viewport/theme matrix. The existing pixel test now samples up to ten display frames because the drawing buffer is transient and rendering is capped at 30 fps; its >100 nontransparent-pixel assertion is unchanged.

Reproduction (with the provided local runtime on PATH and browser libraries available):

```sh
bun run check
bun run lint
bun run test
bun run build
INSTABOX_HEADLESS=1 PLAYWRIGHT_BROWSERS_PATH="$PWD/.cache/playwright" bun run test:e2e
bun run preview --port 4450
# In a separate shell, with preview running:
CHROME_PATH="$PWD/.cache/playwright/chromium-1255/chrome-linux64/chrome" \
  node_modules/.bin/lighthouse http://127.0.0.1:4450/ \
  --chrome-flags='--headless --no-sandbox --disable-dev-shm-usage --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader' \
  --output=json --output-path=artifacts/performance/recheck.json --quiet
```
