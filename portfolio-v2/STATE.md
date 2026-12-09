# Portfolio state · V2.4

- Baseline: GitHub main at `6e811377807009bc7513ce8510932b9d465e7312`; the earlier portfolio is out of scope.
- Release architecture: Astro static output with React islands, pinned Bun lockfile and current Vercel project. No new runtime dependencies, external backend, provider accounts or paid usage added.
- Ownership: separate worktrees for contact/SpotlightCard, technology/LogoLoop, gallery, and independent QA. The orchestrator owns editorial composition, integration, deployment, and verification.
- Read `DESIGN.md`, `MOTION.md` and `LESSONS.md` before altering the homepage. `THIRD_PARTY_NOTICES.md` and adjacent vendor notices govern imported code.
- Release gate: build and type check, interaction suite in Chromium, rendered review at mobile/tablet/desktop, dependency and secret scans, then exact GitHub tree, commit checks and live Vercel checks. Distinguish an accepted Formspree request from inbox delivery.
