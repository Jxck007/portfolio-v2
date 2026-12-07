# V21 public project evidence

Verified 2026-12-07 UTC using authenticated `gh` as Jxck007. Only repositories with `private: false` were selected. No private/client project material was used. Six projects retain every field consumed by `work/[slug].astro`; new metadata does not change the page layout.

## Reproducible source checks

`gh repo list Jxck007 --visibility public --limit 100 --json name,description,url,homepageUrl`; for each selected repo: `gh api repos/Jxck007/REPO`, commit at default branch, recursive Git tree, and raw contents at the resulting SHA. README and source/configuration were read, not treated as proof of deployment. No project execution or upstream CI success is claimed. All six default branches were main; existing detail-page links remain compatible.

## JLPT Seat Watcher

Public repository: [JLPT-Seat-Watcher](https://github.com/Jxck007/JLPT-Seat-Watcher); inspected commit `9ed66575ad9c999fb056f87e5cb9069ad5f30815`.

A 15-minute GitHub Actions schedule restores cached state, prevents overlapping runs and writes read-only dashboard data. CI configures Python 3.12–3.14 tests and a Docker build without publishing.

Runner delays and notification failures remain possible. A reachable dashboard does not prove current alert delivery.

Public dashboard loaded showing Failed and a last check dated 31 August 2026; workflow configuration was inspected. No notification was sent and no uptime claim is made.

Files actually read:
- [README.md](https://github.com/Jxck007/JLPT-Seat-Watcher/blob/9ed66575ad9c999fb056f87e5cb9069ad5f30815/README.md)
- [.github/workflows/ci.yml](https://github.com/Jxck007/JLPT-Seat-Watcher/blob/9ed66575ad9c999fb056f87e5cb9069ad5f30815/.github/workflows/ci.yml)
- [.github/workflows/monitor.yml](https://github.com/Jxck007/JLPT-Seat-Watcher/blob/9ed66575ad9c999fb056f87e5cb9069ad5f30815/.github/workflows/monitor.yml)
- [Dockerfile](https://github.com/Jxck007/JLPT-Seat-Watcher/blob/9ed66575ad9c999fb056f87e5cb9069ad5f30815/Dockerfile)

Live check: https://jxck007.github.io/JLPT-Seat-Watcher/
Visual: `/project-visuals/jlpt-seat-watcher.png` — Actual dashboard showing Failed and an August 2026 last-check date.
License metadata: MIT

## Predictive System Load Balancing

Public repository: [Predictive-System-Load-Balancing](https://github.com/Jxck007/Predictive-System-Load-Balancing); inspected commit `9cf1be509d84e40eaa3efaeeae9b81162840ec7e`.

Express exposes API routes and Socket.IO connections; PostgreSQL selection orders active servers by weight divided by one plus recent average CPU load. Compose defines database and backend services.

Prediction returns Math.random values. The selection query is not proof of a trained model, traffic proxy, fair round-robin rotation or production performance.

README, routing/prediction source, Compose and Render configuration inspected. No public live URL was declared in repository metadata; deployment was not inferred.

Files actually read:
- [README.md](https://github.com/Jxck007/Predictive-System-Load-Balancing/blob/9cf1be509d84e40eaa3efaeeae9b81162840ec7e/README.md)
- [backend/src/services/roundRobinService.js](https://github.com/Jxck007/Predictive-System-Load-Balancing/blob/9cf1be509d84e40eaa3efaeeae9b81162840ec7e/backend/src/services/roundRobinService.js)
- [backend/src/services/predictionService.js](https://github.com/Jxck007/Predictive-System-Load-Balancing/blob/9cf1be509d84e40eaa3efaeeae9b81162840ec7e/backend/src/services/predictionService.js)
- [backend/src/index.js](https://github.com/Jxck007/Predictive-System-Load-Balancing/blob/9cf1be509d84e40eaa3efaeeae9b81162840ec7e/backend/src/index.js)
- [docker-compose.yml](https://github.com/Jxck007/Predictive-System-Load-Balancing/blob/9cf1be509d84e40eaa3efaeeae9b81162840ec7e/docker-compose.yml)
- [render.yaml](https://github.com/Jxck007/Predictive-System-Load-Balancing/blob/9cf1be509d84e40eaa3efaeeae9b81162840ec7e/render.yaml)

Live check: No live URL in repository homepage metadata or inspected README; no guessed deployment link.
Visual: `/project-visuals/predictive-system-load-balancing.svg` — Original source-derived architecture diagram; mock prediction explicitly labeled.
License metadata: No license detected by GitHub API; README license assertions alone are not verified grants.

## Forge Resume

Public repository: [Forge-Resume](https://github.com/Jxck007/Forge-Resume); inspected commit `bb5e0e2a7c05b8f15b217023f54aa0b3aa6d89fd`.

React editing and PDF export sit alongside owner-scoped Firestore rules and server-side AI routes with Redis-backed quotas. Guest work is documented as local-only.

Ownership checks and quota limits are separate controls. AI output needs human review; ATS scoring is paused.

Public entry page loaded. README, rules, quota source and security notes inspected; authenticated persistence and AI delivery were not exercised.

Files actually read:
- [README.md](https://github.com/Jxck007/Forge-Resume/blob/bb5e0e2a7c05b8f15b217023f54aa0b3aa6d89fd/README.md)
- [firestore.rules](https://github.com/Jxck007/Forge-Resume/blob/bb5e0e2a7c05b8f15b217023f54aa0b3aa6d89fd/firestore.rules)
- [api/ai/quota.ts](https://github.com/Jxck007/Forge-Resume/blob/bb5e0e2a7c05b8f15b217023f54aa0b3aa6d89fd/api/ai/quota.ts)
- [docs/SECURITY.md](https://github.com/Jxck007/Forge-Resume/blob/bb5e0e2a7c05b8f15b217023f54aa0b3aa6d89fd/docs/SECURITY.md)

Live check: https://forge-resume-six.vercel.app/
Visual: `/project-visuals/forge-resume.png` — Public entry screen only; no private resume data.
License metadata: No license detected by GitHub API; README license assertions alone are not verified grants.

## BillEase

Public repository: [BillEase](https://github.com/Jxck007/BillEase); inspected commit `f7f164a388c054851ae1d0f3ab95fe2c6558a953`.

React/Vite handles the application; Firebase supports identity and data. Server request verification checks a Firebase ID token plus an active admin record before protected delivery. README documents browser-side PDF/PNG export.

A public login screen does not validate invoice calculations, email delivery or deployed database rules. README security adjectives are not audit results.

Live URL redirected to /login. README, package scripts, Firestore rules and server authorization source inspected; no login, email or invoice action performed.

Files actually read:
- [README.md](https://github.com/Jxck007/BillEase/blob/f7f164a388c054851ae1d0f3ab95fe2c6558a953/README.md)
- [package.json](https://github.com/Jxck007/BillEase/blob/f7f164a388c054851ae1d0f3ab95fe2c6558a953/package.json)
- [firestore.rules](https://github.com/Jxck007/BillEase/blob/f7f164a388c054851ae1d0f3ab95fe2c6558a953/firestore.rules)
- [server/auth/verifyAdminRequest.ts](https://github.com/Jxck007/BillEase/blob/f7f164a388c054851ae1d0f3ab95fe2c6558a953/server/auth/verifyAdminRequest.ts)
- [api/email/send-document.ts](https://github.com/Jxck007/BillEase/blob/f7f164a388c054851ae1d0f3ab95fe2c6558a953/api/email/send-document.ts)

Live check: https://bill-ease-gamma.vercel.app/login
Visual: `/project-visuals/bill-ease.png` — Actual public login screen; authenticated billing UI not captured.
License metadata: No license detected by GitHub API; README license assertions alone are not verified grants.

## Mystery Box

Public repository: [Mystery-Box](https://github.com/Jxck007/Mystery-Box); inspected commit `4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2`.

Next.js/React uses Supabase clients with distinct browser, server-auth and admin roles. SQL adds uniqueness constraints and indexes for teams, rounds and event queries; README supplies an event smoke checklist.

Service-role access needs server boundaries. An access-lock screen and a checklist do not prove concurrency safety or successful event operations.

Public access-lock screen loaded. README, dependencies, Supabase client source and setup SQL inspected; team/admin actions were not run.

Files actually read:
- [README.md](https://github.com/Jxck007/Mystery-Box/blob/4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2/README.md)
- [package.json](https://github.com/Jxck007/Mystery-Box/blob/4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2/package.json)
- [src/lib/supabase-server.ts](https://github.com/Jxck007/Mystery-Box/blob/4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2/src/lib/supabase-server.ts)
- [src/lib/supabase-admin.ts](https://github.com/Jxck007/Mystery-Box/blob/4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2/src/lib/supabase-admin.ts)
- [SUPABASE_SETUP.sql](https://github.com/Jxck007/Mystery-Box/blob/4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2/SUPABASE_SETUP.sql)

Live check: https://mystery-box-seven.vercel.app/
Visual: `/project-visuals/mystery-box.png` — Actual public access-lock screen; event UI requires authorization.
License metadata: No license detected by GitHub API; README license assertions alone are not verified grants.

## RIT GrubPoint

Public repository: [RIT_GrubPoint](https://github.com/Jxck007/RIT_GrubPoint); inspected commit `835c8f81389141237188149ad55ff868ea75e5bf`.

Flutter/Dart providers model orders, while a Firebase service wraps authentication and Firestore access. The README documents student ordering, wallet and reservation flows.

Source code and payment screens do not establish payment settlement, campus adoption or production reliability.

README, pubspec and order/Firebase source inspected. No live URL is declared in repository metadata; mobile build and authenticated flows were not run.

Files actually read:
- [README.md](https://github.com/Jxck007/RIT_GrubPoint/blob/835c8f81389141237188149ad55ff868ea75e5bf/README.md)
- [pubspec.yaml](https://github.com/Jxck007/RIT_GrubPoint/blob/835c8f81389141237188149ad55ff868ea75e5bf/pubspec.yaml)
- [lib/providers/order_provider.dart](https://github.com/Jxck007/RIT_GrubPoint/blob/835c8f81389141237188149ad55ff868ea75e5bf/lib/providers/order_provider.dart)
- [lib/services/firebase_service.dart](https://github.com/Jxck007/RIT_GrubPoint/blob/835c8f81389141237188149ad55ff868ea75e5bf/lib/services/firebase_service.dart)

Live check: No live URL in repository homepage metadata or inspected README; no guessed deployment link.
Visual: `/project-visuals/rit-grubpoint.svg` — Original source-derived architecture diagram; no mobile UI implied.
License metadata: No license detected by GitHub API; README license assertions alone are not verified grants.

## Skills and resources actually read

- Local `.agents/skills/infrastructure-portfolio-curator/SKILL.md` and `docs/references/project-evidence.md`: retained question/design/failure/verification structure, separated configured behavior from observed entry screens, and pinned source claims. No performance numbers, adoption, or security audit claims.
- `docs/agent/STATE.md`, `docs/agent/RESOURCE_MAP.md` (scoped Plane Engineering Resource Library selection), and `docs/setup/skill-sources.tsv` read. This task consulted the distilled Plane map, not a fresh Plane session or client pages. Used its SVG/static-first guidance and Impeccable selection; no bulk resource imports.
- [Impeccable SKILL.md, pinned](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/.agents/skills/impeccable/SKILL.md) actually fetched/read through gh. [License](https://github.com/pbakaus/impeccable/blob/33b3a1724d2b6af8bb89c3a26058d36129cb0583/LICENSE): Apache-2.0 confirmed by API. Applied brief precedence, scope preservation and artifact-led portfolio guidance: real captures, precise captions, no fabricated UI. Consultation only; no launcher installation, UI redesign, code/assets copied or claim of a full Impeccable audit. Hallmark was not used.

## Capture provenance and limits

T3 collaborative browser: status initially unavailable, preview_open succeeded. Navigated the four declared public URLs; captured actual 1280×800 PNG viewports without credentials or mutations. BillEase redirected to /login. Browser titles: BillEase - Invoice & Billing; Mystery Box Innovation; Forge Resume; JLPT N4 Seat Monitor. Screenshots are point-in-time entry views, not functional acceptance tests. Visual review confirmed JLPT displays Failed with a last-check date of 31 August 2026, and Mystery Box displays ACCESS LOCK; neither is evidence of current functioning operations. Original SVGs summarize inspected source, never pretend to be product screens. No legacy screenshots or upstream asset bundles copied.

## Validation

See final validation entry below. No deployment, remote repository writes, layout, index or CSS changes.

Validation completed: Astro check 0 errors/warnings/hints; Biome lint passed; Vitest 1/1 passed; static build generated all six case-study routes (8 pages total), with the existing >500 kB chunk warning. `git diff --check` passed. Captured PNGs were visually inspected.

Playwright: 7/9 passed using an uncommitted `/tmp/v21-playwright.config.ts` wrapper on port 4437 because 4321 was occupied. Failures: 390px reading-path horizontal overflow; no-JavaScript test hardcodes 3 projects and observed the requested 6. Layout/CSS and tests are outside this writer's scope, so neither was edited. Integration owner must resolve overflow and update the count assertion before full acceptance. Shared prior worker node_modules/runtime/browser cache used locally; no dependency or lockfile changes.

## Owner-provided resume — approved 2026-12-07
Owner supplied resume (2).pdf for contact/public links and current positioning. Confirmed complete email jdnk007@gmail.com, LinkedIn https://www.linkedin.com/in/jegadeesh-nandakumar/, and GitHub Jxck007. Original resume published as documents/jegadeesh-nandakumar-resume.pdf for download; no standalone phone/WhatsApp link added.
Resume supplies Sep–Dec2026 DevOps internship at ISMO Bio-Photonics (Embryo One), Kubernetes/AWS support, GitHub Actions/Argo CD, Grafana/Prometheus/Loki/Alloy, k6, and the listed infrastructure/security skills. These are owner-provided experience statements, not independent employer verification or inferred expertise from installed tools. Public repository evidence remains separately pinned above. No client architecture, customer data, IPs or private deployment information is published.
