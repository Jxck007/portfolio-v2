/** Public-source case studies. See docs/references/V21-EVIDENCE.md for pins and limits. */
export interface Project {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  problem: string;
  choice: string;
  risk: string;
  verification: string;
  url: string | null;
  sources: string[];
  tags: string;
  image: string;
  imageSize?: { width: number; height: number };
  imageAlt: string;
  visualCaption?: string;
  visualKind: "screenshot" | "architecture";
  status: string;
  liveUrl: string | null;
  evidenceCommit: string | null;
  updatedOn?: string;
}

export const projects: Project[] = [
  {
    slug: "devsecops-reliability-lab",
    title: "DevSecOps & Reliability Lab",
    kind: "12 / Container operations & security",
    summary:
      "A 13-service Docker Compose testbed with CI security gates, observability, incident recovery and measured API latency.",
    problem:
      "A queued workload needs predictable admission latency, observable failures, safe retries and reproducible deployment. A healthy API alone does not prove that the browser can reach it.",
    choice:
      "Nginx fronts FastAPI, PostgreSQL and Redis/RQ workers on separate Compose networks. Prometheus, Grafana, Alertmanager and a synthetic probe provide operational visibility. GitHub Actions gates changes with Gitleaks, pip-audit, Bandit, Trivy, configuration checks and integration tests. Guarded deploy and rollback scripts verify frontend-to-API readiness.",
    risk: "This is an AI-assisted local engineering lab using synthetic data and simulated rendering, not a production video service. HTTP submit latency is distinct from end-to-end job duration. High availability, live payments, GPU rendering and database restore were not verified.",
    verification:
      "A reproduced frontend misconfiguration triggered an alert in 3 min 14 s, followed by verified rollback. For the final independent performance follow-up, two fresh four-minute k6 runs with 50 virtual users and 20 workers recorded POST p95 of 405.544 ms and 358.276 ms against a same-runner baseline of 1073.457 ms (62.2% and 66.6% lower), with zero HTTP failures and comparable accepted work. Earlier misses are retained. Connection prewarming, smaller background pools, preloaded worker modules, fewer SQL round trips and two API processes retained a shared 30-connection API budget. Six CI jobs passed; 14 of 15 security findings were fixed and one partly fixed.",
    url: "https://github.com/Jxck007/ai-studio-devsecops-assignment",
    sources: [
      "README.md",
      "docker-compose.yml",
      ".github/workflows/ci.yml",
      "docs/postmortem.md",
      "docs/post-submission-performance-review.md",
      "docs/security/findings-register.md",
      "AI_DISCLOSURE.md",
    ],
    tags: "Docker Compose · Nginx · GitHub Actions · Prometheus · Grafana · k6",
    image: "/project-visuals/devsecops-reliability-lab.png",
    imageSize: { width: 2708, height: 1340 },
    imageAlt:
      "Source architecture showing Nginx, FastAPI, Redis/RQ, PostgreSQL, synthetic probes and Prometheus/Grafana/Alertmanager on separate networks.",
    visualCaption:
      "Architecture diagram from the published lab repository. The renderer is simulated.",
    visualKind: "architecture",
    status: "tested reliability lab",
    liveUrl: null,
    evidenceCommit: "3b8cd60fec83ba12a4a4db2541fb8f3dface1f20",
    updatedOn: "2027-01-01",
  },
  {
    slug: "portfolio-cloud-delivery",
    title: "Portfolio Cloud Delivery",
    kind: "13 / Cloud delivery & CI/CD",
    summary:
      "A published static site with Git-connected Cloudflare Pages delivery, automated quality checks, HTTPS, cache policies and release verification.",
    problem:
      "Green CI does not mean a production release is live. Static builds need reproducible dependencies, safe routing, correct public metadata and appropriate caching.",
    choice:
      "Astro builds from a pinned Bun lockfile. GitHub Actions runs quality and security checks; Cloudflare Pages builds the main branch separately and serves the custom domain. Hashed assets receive long-lived immutable caching; HTML, résumé, security headers and redirects use distinct policies. Release verification matches the tested commit, production deployment and public HTTP response.",
    risk: "A successful build does not establish indexing, worldwide availability or cache behavior for every visitor. Static delivery is not a container-orchestration deployment. Private mail configuration and credentials are excluded.",
    verification:
      "The 27 December release passed 100 Playwright tests and its security job; the merged main quality run passed. The live release returned HTTP 200 for eight case studies, produced a 17-URL sitemap and served the approved résumé bytes. Later cache inspection recorded MISS then HIT on a hashed asset, while HTML was dynamic. These are point-in-time checks, not a traffic or uptime claim.",
    url: "https://github.com/Jxck007/portfolio-v2",
    sources: [
      "portfolio-v2/docs/setup/cloudflare-pages.md",
      ".github/workflows/quality.yml",
      "portfolio-v2/public/_headers",
      "portfolio-v2/src/content/articles/verify-cloudflare-pages-release.md",
    ],
    tags: "Cloudflare Pages · GitHub Actions · Astro · HTTPS · Caching",
    image: "/project-visuals/portfolio-cloud-delivery.png",
    imageSize: { width: 1500, height: 800 },
    imageAlt:
      "Published portfolio homepage preview with the Building systems that ship headline.",
    visualCaption:
      "Public repository homepage capture; deployment evidence is linked below.",
    visualKind: "screenshot",
    status: "live, delivery verified",
    liveUrl: "https://jxcks.dev/",
    evidenceCommit: "618f5e26a017e6bd12a7441d9eac03714975ae26",
    updatedOn: "2027-01-01",
  },
  {
    slug: "release-desk",
    title: "Release Desk",
    kind: "14 / Local-first application delivery",
    summary:
      "A responsive release tracker for independent music and short films with calendar planning, status insights and schedule alerts.",
    problem:
      "A small studio needs to see upcoming releases and overdue tasks without a dense spreadsheet or paid analytics service.",
    choice:
      "React, TypeScript and Vite provide a local-first UI with editable release records, coss UI forms and date picker, Bklit charts, search and filters. GitHub Pages serves a static build. Data and appearance preferences live in the browser.",
    risk: "Fictional example data and manually entered campaign metrics are not live analytics. Browser storage is not encrypted or backed up, and alerts are in-app only. AI-assisted development is documented; no hosted multi-user backend is claimed.",
    verification:
      "The form and date-picker refinement uses real reusable components. Calendar stacking was corrected so month controls do not overlap the editor header while scrolling. A later release added a reduced-motion-aware theme transition; all 18 browser tests passed in the documented release and deployment was verified.",
    url: "https://github.com/Jxck007/release-desk",
    sources: ["README.md", "DESIGN.md", "package.json", "playwright.config.ts"],
    tags: "React · TypeScript · Vite · coss UI · GitHub Pages · Playwright",
    image: "/project-visuals/release-desk.png",
    imageSize: { width: 1440, height: 900 },
    imageAlt:
      "Release Desk dashboard showing fictional releases, upcoming dates, search, filters and a release status ring chart.",
    visualCaption:
      "Actual screenshot captured from the pinned public source with fictional sample data.",
    visualKind: "screenshot",
    status: "public demo, tested prototype",
    liveUrl: "https://jxck007.github.io/release-desk/",
    evidenceCommit: "1f210d7a2159bb379ef252c176d6081ebcea4a7e",
    updatedOn: "2027-01-01",
  },
  {
    slug: "jlpt-seat-watcher",
    title: "JLPT Seat Watcher",
    kind: "01 / Scheduled automation",
    summary: "Turning repeated seat checks into a stateful delivery pipeline.",
    problem:
      "Seat availability changes between visits; alerts need to survive scheduled runner restarts.",
    choice:
      "A 15-minute GitHub Actions schedule restores cached state, prevents overlapping runs and writes read-only dashboard data. CI configures Python 3.12–3.14 tests and a Docker build without publishing.",
    risk: "Runner delays and notification failures remain possible. A reachable dashboard does not prove current alert delivery.",
    verification:
      "Public dashboard loaded showing Failed and a last check dated 31 August 2026; workflow configuration was inspected. No notification was sent and no uptime claim is made.",
    url: "https://github.com/Jxck007/JLPT-Seat-Watcher",
    sources: [
      "README.md",
      ".github/workflows/ci.yml",
      ".github/workflows/monitor.yml",
      "Dockerfile",
    ],
    tags: "Python · GitHub Actions · Docker",
    image: "/project-visuals/jlpt-seat-watcher.png",
    imageAlt:
      "Actual dashboard showing Failed and an August 2026 last-check date.",
    visualKind: "screenshot",
    status: "configured automation",
    liveUrl: null,
    evidenceCommit: "9ed66575ad9c999fb056f87e5cb9069ad5f30815",
  },
  {
    slug: "predictive-system-load-balancing",
    title: "Predictive System Load Balancing",
    kind: "02 / Infrastructure learning prototype",
    summary:
      "Exploring load-aware server selection across an API and database.",
    problem:
      "A routing experiment needs an explicit rule for choosing an active server from recorded load.",
    choice:
      "Express exposes API routes and Socket.IO connections; PostgreSQL selection orders active servers by weight divided by one plus recent average CPU load. Compose defines database and backend services.",
    risk: "Prediction returns Math.random values. The selection query is not proof of a trained model, traffic proxy, fair round-robin rotation or production performance.",
    verification:
      "README, routing/prediction source, Compose and Render configuration inspected. No public live URL was declared in repository metadata; deployment was not inferred.",
    url: "https://github.com/Jxck007/Predictive-System-Load-Balancing",
    sources: [
      "README.md",
      "backend/src/services/roundRobinService.js",
      "backend/src/services/predictionService.js",
      "backend/src/index.js",
      "docker-compose.yml",
      "render.yaml",
    ],
    tags: "Node.js · PostgreSQL · Docker Compose · Learning",
    image: "/project-visuals/predictive-system-load-balancing.svg",
    imageAlt:
      "Original source-derived architecture diagram; mock prediction explicitly labeled.",
    visualKind: "architecture",
    status: "learning prototype",
    liveUrl: null,
    evidenceCommit: "9cf1be509d84e40eaa3efaeeae9b81162840ec7e",
  },
  {
    slug: "forge-resume",
    title: "Forge Resume",
    kind: "03 / Serverless application",
    summary: "Separating resume editing, ownership and optional AI assistance.",
    problem:
      "Personal resume data and paid AI requests require different access boundaries.",
    choice:
      "React editing and PDF export sit alongside owner-scoped Firestore rules and server-side AI routes with Redis-backed quotas. Guest work is documented as local-only.",
    risk: "Ownership checks and quota limits are separate controls. AI output needs human review; ATS scoring is paused.",
    verification:
      "The public builder opened in guest mode with a synthetic local draft. README, rules, quota source and security notes were inspected; authenticated persistence and AI delivery were not exercised.",
    url: "https://github.com/Jxck007/Forge-Resume",
    sources: [
      "README.md",
      "firestore.rules",
      "api/ai/quota.ts",
      "docs/SECURITY.md",
    ],
    tags: "React · TypeScript · Firestore · Redis · Vercel",
    image: "/project-visuals/forge-resume-guest.webp",
    imageSize: { width: 1280, height: 570 },
    imageAlt:
      "Forge Resume guest editor fields and template selection with fictional sample data.",
    visualKind: "screenshot",
    status: "beta",
    liveUrl: "https://forge-resume-six.vercel.app/",
    evidenceCommit: "bb5e0e2a7c05b8f15b217023f54aa0b3aa6d89fd",
  },
  {
    slug: "bill-ease",
    title: "BillEase",
    kind: "04 / Business application",
    summary: "Connecting invoice workflows with explicit server authorization.",
    problem:
      "Invoice export and document delivery cross browser, data and server trust boundaries.",
    choice:
      "React/Vite handles the application; Firebase supports identity and data. Server request verification checks a Firebase ID token plus an active admin record before protected delivery. README documents browser-side PDF/PNG export.",
    risk: "An offline sample invoice does not validate invoice calculations, email delivery or deployed database rules.",
    verification:
      "The public deployment requires sign-in. The document preview was captured from the real invoice template using fictional data, without signing in or connecting to Firebase. No email or payment actions were performed.",
    url: "https://github.com/Jxck007/BillEase",
    sources: [
      "README.md",
      "package.json",
      "firestore.rules",
      "server/auth/verifyAdminRequest.ts",
      "src/components/invoices/TraditionalTaxInvoice.tsx",
      "api/email/send-document.ts",
    ],
    tags: "React · Firebase · Vercel functions · PDF export",
    image: "/project-visuals/bill-ease-sample-invoice.webp",
    imageSize: { width: 1280, height: 680 },
    imageAlt:
      "BillEase invoice template rendered with sample stationery items, totals and fictional customer details.",
    visualCaption:
      "Actual invoice template rendered offline with fictional sample data.",
    visualKind: "screenshot",
    status: "public login reachable",
    liveUrl: "https://bill-ease-gamma.vercel.app/login",
    evidenceCommit: "f7f164a388c054851ae1d0f3ab95fe2c6558a953",
  },
  {
    slug: "igris-cinema",
    title: "IGRIS Cinema",
    kind: "08 / ARM64 infrastructure & reliability lab",
    summary:
      "I repurposed an older Android phone as a private ARM64 home server, monitored 11 services and measured recovery after controlled process failures.",
    problem:
      "An SSH port accepted TCP connections while the daemon could fail to respond. On resource-constrained hardware, process liveness, actual application health and network reachability needed separate checks.",
    choice:
      "Termux and Termux:Boot run the phone-hosted Linux services; runit supervises processes. Guardian uses an SSH banner probe and service-specific health checks, while a lightweight Python control center records bounded device and service telemetry in SQLite. Tailscale MagicDNS and a phone-hosted proxy expose nine private web interfaces to authorized clients without a laptop tunnel. An optional laptop watchdog recovers legacy SSH tunnels.",
    risk: "Android power management, Wi-Fi loss, first unlock and constrained storage can still interrupt the host. The package updater can defer when another process holds the package-manager lock; a version check is not a successful install. Cold-boot recovery, long-term availability and unattended rollback are not established. Some optional integrations still require the laptop.",
    verification:
      "Controlled SIGTERM tests produced a median SSH recovery of 1.83 seconds across three trials. Seven other service restarts took 1.36–21.74 seconds, including a 1.52-second Control Center recovery. Nine private web entry points loaded; reachability is not proof of authenticated transactions. Twelve isolated smart updater tests passed; these were not a full-device update or restore test. Separate redacted interface captures recorded 11/11 supervised services at one moment and an unavailable service in another view; they are observations, not a continuous availability record.",
    url: "https://github.com/Jxck007/igris-cinema",
    sources: [
      "README.md",
      "docs/architecture.svg",
      "docs/SCREENSHOT-EVIDENCE.md",
      "docs/RECOVERY-AND-TESTING.md",
      "docs/OPERATIONS.md",
    ],
    tags: "ARM64 · Android · Termux · runit · Tailscale · Python · SQLite",
    image: "/project-visuals/igris-cinema.svg",
    imageAlt:
      "Architecture diagram: authorized clients reach a private Tailscale network and phone-hosted proxy. Termux:Boot and runit start and supervise ARM64 services; Guardian probes application health and writes SQLite telemetry for the Control Center. An optional laptop watchdog maintains legacy SSH tunnels.",
    visualCaption:
      "Sanitized architecture: private access, supervision and observability have separate responsibilities.",
    visualKind: "architecture",
    status: "private, measured reliability lab",
    liveUrl: null,
    evidenceCommit: "577a1b1c5686df03dbadbfb4cc71abf37fd53403",
    updatedOn: "2026-12-27",
  },
  {
    slug: "bloom-with-me",
    title: "Bloom With Me",
    kind: "07 / Interactive web game",
    summary: "A storybook garden game playable by touch, gesture, or voice.",
    problem:
      "A camera- and microphone-enabled game should remain playable when those devices are unavailable or the player declines access.",
    choice:
      "The touch path covers the entire seed-to-flower loop. MediaPipe hand tracking and English or Tamil growth words are optional inputs; sustained sound and a tap offer alternative ways to grow a flower.",
    risk: "Hand tracking varies by device and lighting. Browser speech recognition may be unavailable or handled by the browser vendor. Sound-level input does not recognize words.",
    verification:
      "The game was built from the pinned public source and its touch controls were used for the capture. Camera and microphone inputs were not tested.",
    url: "https://github.com/Jxck007/Bloom-With-Me",
    sources: ["README.md", "package.json", "vercel.json"],
    tags: "React · TypeScript · Vite · MediaPipe",
    image: "/project-visuals/bloom-with-me-play.webp",
    imageAlt:
      "Bloom With Me seed selection in an illustrated garden, with rose, sunflower, and lavender packets and a touch instruction.",
    imageSize: { width: 1280, height: 800 },
    visualCaption:
      "Seed selection captured locally from the official source in touch-only mode.",
    visualKind: "screenshot",
    status: "public demo reachable",
    liveUrl: "https://bloom-with-me.vercel.app/",
    evidenceCommit: "bfcdfe6ac33663740927978c7b688358a64cdd8d",
  },
  {
    slug: "mystery-box",
    title: "Mystery Box",
    kind: "05 / Event application",
    summary: "Coordinating team rounds, timers and scoring state.",
    problem:
      "An event workflow needs consistent team identities, round state and submission review.",
    choice:
      "Next.js/React uses Supabase clients with distinct browser, server-auth and admin roles. SQL adds uniqueness constraints and indexes for teams, rounds and event queries; README supplies an event smoke checklist.",
    risk: "Service-role access needs server boundaries. An access-lock screen and a checklist do not prove concurrency safety or successful event operations.",
    verification:
      "Public access-lock screen loaded. README, dependencies, Supabase client source and setup SQL inspected; team/admin actions were not run.",
    url: "https://github.com/Jxck007/Mystery-Box",
    sources: [
      "README.md",
      "package.json",
      "src/lib/supabase-server.ts",
      "src/lib/supabase-admin.ts",
      "SUPABASE_SETUP.sql",
    ],
    tags: "Next.js · TypeScript · Supabase · PostgreSQL",
    image: "/project-visuals/mystery-box.png",
    imageAlt:
      "Actual public access-lock screen; event UI requires authorization.",
    visualKind: "screenshot",
    status: "public access gate reachable",
    liveUrl: "https://mystery-box-seven.vercel.app/",
    evidenceCommit: "4aee8fc7f8ead74d3a3eb5a12f7a622d825317b2",
  },
  {
    slug: "rit-grubpoint",
    title: "RIT GrubPoint",
    kind: "06 / Mobile application learning",
    summary: "Building food-ordering state around a mobile client.",
    problem:
      "Menus, carts, orders and reservations need state shared between screens and a backend.",
    choice:
      "Flutter/Dart providers model orders, while a Firebase service wraps authentication and Firestore access. The README documents student ordering, wallet and reservation flows.",
    risk: "Source code and payment screens do not establish payment settlement, campus adoption or production reliability.",
    verification:
      "README, pubspec and order/Firebase source inspected. No live URL is declared in repository metadata; mobile build and authenticated flows were not run.",
    url: "https://github.com/Jxck007/RIT_GrubPoint",
    sources: [
      "README.md",
      "pubspec.yaml",
      "lib/providers/order_provider.dart",
      "lib/services/firebase_service.dart",
    ],
    tags: "Flutter · Dart · Firebase · Learning",
    image: "/project-visuals/rit-grubpoint.svg",
    imageAlt:
      "Original source-derived architecture diagram; no mobile UI implied.",
    visualKind: "architecture",
    status: "application learning",
    liveUrl: null,
    evidenceCommit: "835c8f81389141237188149ad55ff868ea75e5bf",
  },
  {
    slug: "cpu-inference-lab",
    title: "CPU Inference Lab",
    kind: "09 / Local AI systems",
    summary:
      "Running and measuring three quantized language models on an 8 GB CPU-only laptop with llama.cpp.",
    problem:
      "Can small specialist models run on ordinary laptop hardware without a discrete GPU, and what do generation speed and memory measurements actually establish?",
    choice:
      "Used CPU-only llama.cpp with quantized GGUF models and separate coding, reasoning and GUI-oriented specialists. The lab separates prompt processing, generation and memory measurements, and experiments with guarded context sizing instead of allocating an untested maximum context.",
    risk: "Generation throughput is not complete task latency. Large prompts and repeated tool calls can stall a workflow even when generation is responsive. The GUI-oriented benchmark was text-only; it does not establish visual control accuracy. These baseline measurements used pre-trained quantized models, not fine-tuning. Later model comparison work is tracked separately; raw logs and exact checkpoint provenance are required before reporting a new benchmark or promoting a candidate.",
    verification:
      "On an AMD Ryzen 3 7320U laptop with roughly 8 GB RAM, recorded generation rates were 18.14 tokens/s for Qwen Coder 1.5B, 12.92 for LFM3 1.7B and 16.74 for GUI-Owl 2B in local runs. Measured peak process RSS was roughly 1.66–1.78 GiB. These are observed lab runs, not a universal benchmark. Later comparison work distinguished CPU and Vulkan performance, context retrieval, functional task accuracy and memory. No candidate promotion or live desktop action reliability is claimed; the original measurements above remain the published baseline.",
    url: null,
    sources: [],
    tags: "llama.cpp · Linux · GGUF · CPU benchmarking",
    image: "/project-visuals/cpu-inference-lab.svg",
    imageSize: { width: 1280, height: 720 },
    imageAlt:
      "Technical illustration of three quantized models running on the same CPU-only laptop, with measured generation rates and a separate memory and latency check.",
    visualCaption:
      "Recorded generation measurements from the personal lab; no GPU training or GUI accuracy claim.",
    visualKind: "architecture",
    status: "archived learning experiment",
    liveUrl: null,
    evidenceCommit: null,
    updatedOn: "2026-12-27",
  },
  {
    slug: "career-os",
    title: "Career OS",
    kind: "10 / Workflow infrastructure",
    summary:
      "A private career workflow prototype for verified job discovery, eligibility, tailored documents and receipt tracking.",
    problem:
      "An application workflow needs to distinguish the employer's role from repeated listings, store the exact document version, and recover interrupted actions without sending the same application twice.",
    choice:
      "A typed owner/worker architecture uses SQLite for opportunities, provenance, versioned documents and reviewed receipt reconciliation. Deterministic eligibility precedes ranking. The private owner console supports reviewed source discovery, packet preparation, explicit approval, receipt recording, historical-review previews, and evidence-based learning and interview practice.",
    risk: "Automated submission, live mailbox ingestion, actual owner-data migration and private hosting are not established. Model-backed evaluation remains gated by factual validation and authorized provider access. No personal records or private repository access are published.",
    verification:
      "Verified one-page browser PDF export, duplicate prevention, private HTTPS owner login, restart persistence, deterministic eligibility and encrypted fixture recovery. The consolidated private main CI on 27 December completed 184 tests: 183 passed and one optional parser-only environment test was skipped. The dependency audit reported no known core vulnerabilities. This is a fixture-based prototype checkpoint, not a hosted or real-data rollout.",
    url: null,
    sources: [],
    tags: "Python · SQLite · Docker Compose · PDF validation",
    image: "/project-visuals/career-os.svg",
    imageSize: { width: 1280, height: 720 },
    imageAlt:
      "A conceptual pipeline linking employer evidence, deterministic eligibility, versioned documents, simulated intent and reconciliation, with a separate backup and restore boundary.",
    visualCaption:
      "Conceptual architecture of the isolated workflow; no live applicant data or deployed hiring service.",
    visualKind: "architecture",
    status: "private prototype, rollout pending",
    liveUrl: null,
    evidenceCommit: null,
    updatedOn: "2026-12-27",
  },
  {
    slug: "inbox-monitor",
    title: "Private Inbox Monitor",
    kind: "11 / Serverless automation",
    summary:
      "A scheduled, read-only important-mail workflow with a private dashboard and normalized delivery state.",
    problem:
      "Reading several inboxes manually creates repeated work. An inbox monitor needs to collect relevant messages while avoiding broad access, unnecessary copies and misleading refresh indicators.",
    choice:
      "Separate scheduled Google Apps Script jobs read each configured account. Scoped write-only HTTPS endpoints accept selected messages into a Cloudflare D1 database. Cloudflare Access and an additional owner identity check protect the dashboard. The refresh control fetches the most recent synchronized dashboard state, not a direct Gmail fetch.",
    risk: "A successful dashboard response does not prove a new mailbox read occurred. Sync timestamps distinguish fresh from stale data. Later direct third-account access and the scoped metadata transport must be reverified before relying on them. Credentials, mailbox identifiers, original message content and private links are not part of the public case study.",
    verification:
      "All three configured account jobs were verified running independently on a 15-minute schedule, including autonomous runs after setup. The dashboard's security and refresh states were tested with synthetic data, and direct unauthenticated access was rejected or redirected. A later reviewed export adapter passed fictional three-account cursor, replay and ambiguity-rejection tests. It does not establish live Career OS ingestion. No public inbox demo or mail data is published.",
    url: null,
    sources: [],
    tags: "Google Apps Script · Cloudflare Workers · D1 · Access",
    image: "/project-visuals/inbox-monitor.svg",
    imageSize: { width: 1280, height: 720 },
    imageAlt:
      "Architecture showing isolated account scripts writing selected messages to a private store with an authenticated dashboard reader and per-account sync status.",
    visualCaption:
      "Privacy-preserving architecture illustration. No actual mailbox contents or account identifiers.",
    visualKind: "architecture",
    status: "private monitor, integration pending",
    liveUrl: null,
    evidenceCommit: null,
    updatedOn: "2026-12-27",
  },
];

/** Keep the homepage lineup intentional without removing published case-study URLs. */
const featuredSlugs = [
  "igris-cinema",
  "devsecops-reliability-lab",
  "portfolio-cloud-delivery",
];
export const featuredProjects = featuredSlugs.flatMap((slug) =>
  projects.filter((project) => project.slug === slug),
);

export const publishedProjects = projects.filter(
  (project) =>
    featuredSlugs.includes(project.slug) ||
    project.slug === "release-desk" ||
    project.slug === "bill-ease" ||
    project.slug === "forge-resume" ||
    project.slug === "jlpt-seat-watcher" ||
    project.slug === "bloom-with-me" ||
    project.slug === "cpu-inference-lab" ||
    project.slug === "career-os" ||
    project.slug === "inbox-monitor",
);
