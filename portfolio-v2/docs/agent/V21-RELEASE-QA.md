# Independent V2.1 release audit — 2026-12-07

Audited integrated commit `2de69a4`; preserved its editorial direction. No push, deployment, external messages, worker launches or new agents. Read project AGENTS, current/V21 state, theme and evidence records, DESIGN and PERFORMANCE. Prior Kilo timeout and Antigravity no-change attempts remain historical failures, not successful independent reviews.

## Release decision

**Not ready to claim full release acceptance.** Contact delivery is unconfigured; performance is below the project's 90 target; a moderate development dependency advisory remains; Trivy is incomplete. Browser acceptance and a narrowly scoped case-study overflow repair are recorded below. Parent should review the repair and remaining findings before release.

## Verified defect and repair

Case-study images declared width 1440 without responsive containment. At 1440 the JLPT case screenshot expanded the captured document to 1552px; at 320 the new regression failed immediately (`jlpt-seat-watcher: 320 light`). Axe did not identify this layout defect.

Scoped repair in `src/pages/work/[slug].astro`: remove case-figure inline margins and constrain its image to available width with natural aspect ratio. No page composition, content or theme redesign. The regression checks every one of six cases at all eight sizes in both palettes (96 route/viewport/palette combinations). Before/after logs: `artifacts/qa/case-before.log`, `case-after.log`.

## Browser and build evidence

T3 preview first: status unavailable, open succeeded, navigated this checkout's production build on port 4448, inspected snapshot and actual hero image (1280×800). The rendered sculpture was visible. Then used repository Playwright, existing ignored runtime/browser cache and installed dependencies from the worktree-list-resolved sibling:

`/data/home/.t3-instabox/22293aa3f9a8b04697861ef7f2e76381/worktrees/validation.1zGkeR/t3-8131f2a1/portfolio-v2/`

Node 22.23.4 / Bun 1.4.5; cached Playwright headless shell. Full Chrome initially failed `libpango-1.0.so.0`; headless shell worked. Local QA wrapper uses port 4448 and disables Playwright server startup to avoid occupied 4321. No dependency or lock changes.

- Astro check: 0 errors/warnings/hints. Biome passes. Vitest 1/1 passes. Production build: 8 pages; existing >500kB chunk warning.
- Home matrix: 320×568, 360×800, 390×844, 768×1024, 1024×768, 1366×768, 1440×900, 1920×1080, each light/dark. Expanded technology details, six projects, decoded images, no horizontal overflow or page errors.
- Axe WCAG 2 A/AA + 2.1 A/AA: home and JLPT case at 390px, both palettes, zero violations. This is automated coverage, not accessibility certification.
- System initial theme, live system change, explicit preference across reload/case navigation, keyboard skip link, entry skip and session suppression pass.
- Home WebGL: actual nontransparent pixel readback >100 pixels, screenshot changed after pointer movement; context-loss removes canvas and exposes original SVG. Unavailable WebGL retains original SVG. Pointer observation includes ambient animation, so it does not isolate pointer sensitivity numerically.
- Reduced-motion matrix: entry hidden; settled hero renders. No-JS both palettes: six projects/headline, entry hidden, native mobile menu opens, theme control disabled, no overflow, contact submit disabled. CSS 200% zoom at desktop: no overflow in both palettes; not browser UI zoom or assistive-technology testing.
- Unconfigured contact handler called locally with configuration removed only from that child process: 503, explicit not-configured message, no provider request. **No delivered message, spam protection, rate-limit service or provider acceptance tested.** Static Astro preview does not execute Vercel functions.

Final combined result: **36/36 passed (1.1 minutes)**, including the 96-combination case regression; recorded in `artifacts/qa/e2e-verified.log`. An earlier final attempt lost its preview process and produced connection-refused failures (`e2e-final.log`); restarted the server and reran, rather than treating those infrastructure failures as product failures or passes.

## Visual review

Applied local `.agents/skills/visual-quality-auditor/SKILL.md`. Read upstream Hallmark SKILL and audit/redesign guidance at pinned `04977e15f3dfd6ee4b74c887dac3eb52665d6c92`, fetched from Nutlope/hallmark. Consultation and screenshot review only: no Hallmark installation/sloplint/full automated certification or fresh agent review claimed. Locked DESIGN and explicit preservation brief take precedence over Hallmark's conflicting stylistic rules (italic headings, eyebrows, arrows). No redesign requested or performed.

Inspected actual local screenshots: desktop light, tablet light, mobile dark, light/dark full-page contact sheet and dark JLPT case. Replaced early full-page captures that showed lazy images/compositor repetition with decoded-image, scrolled viewport tiles assembled into stable full-page evidence. A blank early mobile frame resolved after scene initialization; settled capture shows sculpture, so it is not reported as a verified missing-artwork defect.

Observed P2 visual finding for parent: at 768×1024, in both palettes, the sculpture occupies the same area as the “Explore the work” action (see `audited-hero-768-light.png`). The action remains legible but lacks clear separation from the artwork. Smallest candidate correction: separate the artwork and action at the tablet breakpoint. Left unchanged because it is a composition decision owned by parent.

The six project captures/diagrams, technical grid, mobile wrapping, content sequence and palette contrast remain coherent. Screenshot review does not establish a formal design score. Evidence screenshots continue to show public entry states; they do not prove the featured applications' authenticated flows or current reliability.

## Performance and security

Home Lighthouse, mobile simulation, one local run with cached headless shell: performance **77**, accessibility **100**, best practices **100**, SEO **100**; LCP 1.0s, TBT 1050ms. JSON/HTML: `artifacts/qa/lighthouse-home.report.{json,html}`. Home URL was `/`, not `/smoke/`. Below PERFORMANCE's 90 target; no real-device or repeat-run performance pass claimed. Parent should investigate main-thread work/automatic 3D before accepting the target.

Gitleaks directory scan of app, redacted output: no leaks found (~583KB scanned). Scope is current app files, not all Git history or credentials outside the app. No tokens printed.

Bun audit and OSV both report `GHSA-c6wh-w8c3-cv3g` / `CVE-2026-144291`, moderate (OSV 6.3), for locked `glob@7.2.3` under `rimraf@3.0.2`. Top-level glob is 14.0.7; the nested version remains. This is a dependency finding, not proof of exploitation or a production browser vulnerability. Parent owns dependency remediation; no unreviewed major override applied. Raw results: `dependency-audit.json`, `osv.json` under artifacts/qa.

Trivy has no usable local DB. Offline attempt fails: “The first run cannot skip downloading DB.” Prior DB-storage failure is not a pass; no complete Trivy result claimed. Disk had about 1.6GB free, so did not repeat the large DB download. OSV is now available in the shared cache and ran successfully to findings; prior “OSV missing” is superseded.

## Artifacts and reproduction

All captures/logs/video are ignored, not committed. Main evidence:

- `artifacts/screenshots/audited-{1440,768,390}-{light,dark}.png` — full-page tiled captures.
- `artifacts/screenshots/audited-hero-{1440,768,390}-{light,dark}.png` — settled viewport captures.
- `artifacts/screenshots/audited-review.jpg` — six-view visual overview.
- `artifacts/screenshots/case-{light,dark}.png` — repaired case captures.
- `artifacts/videos/page@8f3831acf92780a8047af9940d5252f7.webm` — short desktop entry, sculpture/pointer, palette, work/tech/contact recording.
- `artifacts/qa/` — build/check/lint/unit/browser logs, Lighthouse, security results and local capture scripts.

From app root with runtime PATH and PLAYWRIGHT_BROWSERS_PATH set to the shared cache: build, start preview on a free port, run `playwright test` with baseURL/server override. Standard committed configuration still runs the built site on 4321. Tests are in `tests/e2e/release.spec.ts`; no permanent port override introduced.
