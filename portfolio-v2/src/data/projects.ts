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
    summary:
      "A scheduled script that checks JLPT seat availability and remembers the previous result.",
    problem:
      "I wanted to catch seat openings between visits. Each scheduled run still needed to know what the last one found.",
    choice:
      "GitHub Actions checks every 15 minutes. Each run restores the saved state, avoids overlapping with another run, and updates a read-only dashboard. CI tests Python 3.12–3.14 and builds the Docker image without publishing it.",
    risk: "Checks can run late and notifications can fail. The dashboard can load even when alerts aren’t getting through.",
    verification:
      "The public dashboard loaded and showed Failed, with a last check dated 31 August 2026. The review covered the workflow configuration. It didn’t send a notification or measure uptime.",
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
    summary: "A résumé builder with PDF export and optional AI writing help.",
    problem:
      "Editing a résumé and spending the app’s AI quota are different things. I wanted separate controls for each.",
    choice:
      "The editor and PDF export use React. Firestore rules restrict drafts to their owners, and the server uses Redis to limit AI requests. Guest drafts stay in the browser, as documented.",
    risk: "Draft permissions don’t enforce AI quotas. Review any AI suggestions before using them. ATS scoring is paused.",
    verification:
      "The public editor opened a fictional draft in guest mode. The review covered the README, Firestore rules, quota code, and security notes. Signed-in storage and AI responses weren’t tested.",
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
    summary:
      "A Tamil–English invoicing app with PDF and PNG export and admin-only document delivery.",
    problem:
      "I wanted the browser to handle invoice exports, while the server decided who could send a document.",
    choice:
      "The app uses React and Vite, with Firebase for sign-in and data. Before sending a document, the server checks the Firebase ID token and verifies that the user is an active admin. The README describes how the browser exports a PDF or PNG.",
    risk: "The offline sample shows what an invoice looks like. It doesn’t test the calculations, email delivery, or the deployed database rules.",
    verification:
      "The public app asks you to sign in. This preview uses the real invoice template with fictional data. It was generated without signing in, connecting to Firebase, sending an email, or making a payment.",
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
      "The invoice template with fictional data, rendered offline.",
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
      "I had a spare Android phone and wanted to see if it could run Jellyfin. I also wanted to know when storage was getting tight or the phone was running hot.",
    choice:
      "I run Jellyfin on the phone and automated service startup. I track free disk space and device temperature so I know when storage is getting tight or the phone is running hot.",
    risk: "A phone can run out of storage or overheat. Automatic startup helps, but it won’t fix every interruption. Tracking the phone’s health doesn’t tell me how often the service was up.",
    verification:
      "This is my private home lab. The diagram shows how the pieces fit together. There’s no public demo or benchmark, and I’m not claiming an uptime figure.",
    url: null,
    sources: [],
    tags: "Jellyfin · Android · Linux · Monitoring",
    image: "/project-visuals/igris-cinema.svg",
    imageAlt:
      "Startup automation runs the lab on a Realme 6 with Android and Termux. Jellyfin streams the local library to playback clients. Seerr handles requests; the Control Center displays storage, temperature and battery readings. Tailscale provides private remote access.",
    visualCaption:
      "How the lab starts its services, streams media, and lets me connect privately and check the phone’s health.",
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
      "I wanted kids to be able to grow a flower even if they didn’t grant camera or microphone access.",
    choice:
      "You can play from seed to flower with taps alone. You can also try MediaPipe hand tracking, say a growth word in English or Tamil, or make a sustained sound.",
    risk: "Hand tracking depends on the device and lighting. Some browsers don’t support speech recognition, and some handle it through the browser vendor. Sound-level input reacts to volume without recognizing words.",
    verification:
      "The screenshot came from a local build of the pinned public source using touch controls. The camera and microphone weren’t tested.",
    url: "https://github.com/Jxck007/Bloom-With-Me",
    sources: ["README.md", "package.json", "vercel.json"],
    tags: "React · TypeScript · Vite · MediaPipe",
    image: "/project-visuals/bloom-with-me-play.webp",
    imageAlt:
      "Bloom With Me seed selection in an illustrated garden, with rose, sunflower, and lavender packets and a touch instruction.",
    imageSize: { width: 1280, height: 800 },
    visualCaption: "Picking a seed using touch controls in a local build.",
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
