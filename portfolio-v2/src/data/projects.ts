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
}

export const projects: Project[] = [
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
    kind: "08 / Self-hosted infrastructure",
    summary: "A Jellyfin home lab running on a repurposed Android phone.",
    problem:
      "Can a spare Android phone run a media service while making its limited storage and thermal headroom visible?",
    choice:
      "Repurposed the phone as a Linux service host for Jellyfin. Automated service startup and tracked free disk space and device temperature to make the system easier to operate.",
    risk: "A phone has tight storage and thermal limits. Automatic startup does not guarantee recovery after every interruption, and monitoring does not establish uptime.",
    verification:
      "Personal lab case study, paired with an architecture diagram. No public demo, benchmark, or uptime claim is presented.",
    url: null,
    sources: [],
    tags: "Jellyfin · Android · Linux · Monitoring",
    image: "/project-visuals/igris-cinema.svg",
    imageAlt:
      "Startup automation runs the lab on a Realme 6 with Android and Termux. Jellyfin streams the local library to playback clients. Seerr handles requests; the Control Center displays storage, temperature and battery readings. Tailscale provides private remote access.",
    visualCaption:
      "Home lab architecture: service startup, playback, private access and device monitoring.",
    visualKind: "architecture",
    status: "private home lab",
    liveUrl: null,
    evidenceCommit: null,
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
];

/** Keep the homepage lineup intentional without removing published case-study URLs. */
const featuredSlugs = ["igris-cinema", "bill-ease", "forge-resume"];
export const featuredProjects = featuredSlugs.flatMap((slug) =>
  projects.filter((project) => project.slug === slug),
);

export const publishedProjects = projects.filter(
  (project) =>
    featuredSlugs.includes(project.slug) ||
    project.slug === "jlpt-seat-watcher" ||
    project.slug === "bloom-with-me",
);
