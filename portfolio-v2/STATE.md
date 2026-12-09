# Portfolio state · V2.4

- Baseline: GitHub main at `6e811377807009bc7513ce8510932b9d465e7312`; the earlier portfolio is out of scope.
- Release architecture: Astro static output with React islands, pinned Bun lockfile and current Vercel project. No new runtime dependencies, external backend, provider accounts or paid usage added.
- Ownership: separate worktrees for contact/SpotlightCard, technology/LogoLoop, gallery, and independent QA. The orchestrator owns editorial composition, integration, deployment, and verification.
- Read `DESIGN.md`, `MOTION.md` and `LESSONS.md` before altering the homepage. `THIRD_PARTY_NOTICES.md` and adjacent vendor notices govern imported code.
- Release gate: build and type check, interaction suite in Chromium, rendered review at mobile/tablet/desktop, dependency and secret scans, then exact GitHub tree, commit checks and live Vercel checks. Distinguish an accepted Formspree request from inbox delivery.

## V2.8 visual refinement

The original, decorative hero bust is a local generated cutout, not a photo of
Jegadeesh or the React Bits demo asset. DitherVeil preserves its alpha so the
DotGrid remains visible around and through idle dots; local 1-bit WebP fallbacks
cover reduced motion, no JS and no WebGL. The light grid has stronger contrast,
the hero uses a heavier display weight, and the summary has an “About me” title.
Direct homepage reloads replay the roughly two-second opening, while deep links
and reduced motion still skip it. The true 404 now includes the shared appearance
switch and slower one-shot dialog arrivals without restoring navigation or a game.

## V2.9 interaction refinements

The project artwork now grows from the tapped folder tile into the expanded
layout; the background folder softens and becomes inactive, and native disclosure
still covers reduced motion and no JavaScript. The contact button contains its
own fold, flight, checkmark and temporary Sent state. Provider acceptance still
gates success. The opening uses measured Geist side bearings for JXCK and four
non-overlapping letter glows.

## V2.9.1 interaction polish

A quick neutral highlight now sweeps across J, X, C and K individually. The
opening retains the even letter spacing and still honors Skip and reduced motion.
Project rows are full tap targets. The open folder fans its outer tiles into an
arc, continues to accept project selection with details displayed, and remembers
the last choice when an outside click or Escape closes the detail.

The send icon lifts from inside the lower-left corner, flies through the button
and banks up into the checkmark; the server must accept before “Sent!” appears.
Native validation also has inline field-specific messages. React Bits TechText
enhances just the homepage nav mark on hover-capable devices, with no idle sweep
and a plain wordmark for reduced motion, touch, no script or unavailable canvas.
