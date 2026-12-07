# V21 — theme fallback

2026-12-07. Direct implementation following the reported Kilo timeout and Antigravity no-changes failures. No workers, push or deployment.

## Direction and effect

Read `AGENTS.md`, `DESIGN.md`, `REFERENCES.md`, `tasks/design.md`, current state and the local `cinematic-editorial-director/SKILL.md`. Read upstream [Impeccable SKILL](https://raw.githubusercontent.com/pbakaus/impeccable/33b3a1724d2b6af8bb89c3a26058d36129cb0583/.agents/skills/impeccable/SKILL.md) and its `reference/craft-floor.md` at the pinned revision. These were reachable; no upstream runtime was installed or executed. Applied refinement, warm surfaces, native controls, focus/contrast and rendered review guidance. The user's scope and existing editorial contract take precedence over upstream aesthetic prescriptions.

Purpose: let the same editorial work read comfortably in different ambient light, without changing its hierarchy. Kept Geist/Georgia, existing composition, section sequence, and the exact headline “Thinking in systems. Building forward.” Source edits are limited to Layout, portfolio CSS and this record; index, Centerpiece, OrbitalScene and motion CSS are untouched.

- Light canvas `#F4F0E7`, ink `#191916`, decorative/action accent `#F15B2A`; small accent links `#A3320C` (6.12:1 on paper).
- Dark canvas `#191916`, warm type `#F4F0E7`, raised surface `#25231E`, recessed ecosystem `#12120F`; accent text `#FF9A73` (8.49:1 on canvas). Case studies inherit the palette, including source links and secondary labels.
- Native labeled select: System / Light / Dark. Inline head initialization resolves `jxck-theme` before body parsing. Invalid/missing values use System. Media changes update System live; explicit choices remain fixed. Storage events synchronize tabs. Storage errors preserve in-page control. Without JS, CSS follows the device and the disabled selector is explained by a noscript note.
- Native mobile details menu works with keyboard and without JS. Controls are at least 44px tall; focus is visible. Removed the unsupported registered trademark mark.
- Added `.technology-grid` / `.tech-grid` and `.contact-form` CSS contracts for parent-owned markup, with responsive columns, themed fields, placeholders, invalid/disabled states and clear boundaries. No new contact destination, submission logic or form claims. Use `.full-width`, `.form-message`, `.form-status` for spanning rows. Boundary contrast is 3.77:1 light and 5.07:1 dark raised; ink on accent button is 5.26:1.
- Scoped rotated artwork overflow to `.orb`; at ≤360px section headings use 40px to fit “Understanding” without clipping. Hero wording is unchanged.
- Added title/description social metadata and original inline SVG favicon. Canonical and og:url are emitted only when `Astro.site` is configured; current config has no verified public site. No fabricated social image or destination. Production should configure `site` in the parent-owned Astro config.

## Verification

Used the supplied prior worker `.cache` (Node 22.23.4 / Bun 1.4.5 / Chromium) and existing installed dependencies via temporary local symlinks; no lockfile changes. Check: 0 errors/warnings/hints. Biome: pass. Vitest: 1/1 pass. Static build: 5 routes pass; existing >500kB bundle warning remains.

Port 4321 belonged to another process; did not stop it. Ran this build's preview on 4322 and the existing Playwright suite with a temporary config overriding baseURL and disabling its server startup: **9/9 pass**. Repository Playwright config and tests are unchanged.

Temporary targeted Playwright assertions (`/tmp/v21-theme-test.mjs`) passed: dark system initial state, explicit light persistence/reload, native keyboard selection, live light/dark system changes, cross-tab updates, blocked localStorage, JS-disabled system palette/menu, case-study persistence, and technology-grid/form CSS via browser-only fixture markup. Checked no horizontal overflow at 320/390/768/1440 in both palettes. Full-page captures `/tmp/v21-{width}-{light|dark}.png`; reviewed 390 dark and 1440 light for hierarchy and reading path. Additional case/form dark capture: `/tmp/v21-case-form-dark.png`. Screenshots are local QA artifacts, not tracked source.

Regression procedure: choose Light with a dark device preference, reload and follow a case-study link (stays light); choose System and change device appearance (updates live); change another same-origin tab (synchronizes); disable storage (choice still works); disable JS (device palette and native Menu still work). Test keyboard Tab/arrow/Enter and inspect 320px layout after expanding ecosystem details. No physical assistive-technology or browser UI zoom audit is claimed.

Axe WCAG 2 A/AA and 2.1 A/AA scans on home and JLPT case study at 390px, both light/dark: **0 violations across all four scans**. This supplements the existing smoke accessibility test; it is not a full accessibility certification.
