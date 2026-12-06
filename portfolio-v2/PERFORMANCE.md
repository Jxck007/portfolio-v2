# Performance budget

These are design-phase targets, not measurements of a website that has not been built.

- Static HTML serves the initial content. Keep route-entry JavaScript and CSS lean; measure first-load bytes with a real build before approving an effect.
- Keep heavy 3D off the homepage critical path. Start no persistent animation when out of view or reduced motion is enabled. Cap DPR and test low-power devices before merging.
- Prefer a compressed GLB with texture compression or procedural geometry. Ship AVIF/WebP variants; no raw reference models, image dumps, or autoplay backgrounds in production.
- Self-host only necessary variable font files and load through CSS. Test with network throttling and responsive viewport sizes rather than caching assumptions.
- During design, target accessible baseline layout and Lighthouse performance ≥0.90 on repeat runs; measure on mobile hardware before claiming real-world quality.

## Verified baseline

The temporary fixture uses one lazy, demand-rendered React Three Fiber mesh and a static fallback. Vite emits a warning for the optional Three bundle that exceeds 500 KiB minified; it is separate from the main Astro shell, and needs an explicit design-phase size budget. The fixture reports no user performance claim. Lighthouse CI stores reports locally under `artifacts/lighthouse/` without uploading to a reporting service. SEO is intentionally low because the fixture requests no indexing.

`artifacts/screenshots/` contains the requested browser captures. Playwright checks real hydration, loaded WOFF2 font, compiled Tailwind spacing, GSAP split/timeline/scroll state, and WebGL/canvas, with reduced-motion and unavailable-WebGL paths verified separately.
