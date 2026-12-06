export const projects = [
  {
    slug: "jlpt-seat-watcher",
    title: "JLPT Seat Watcher",
    kind: "01 / Scheduled automation",
    summary: "Turning a repeated check into a repeatable workflow.",
    problem:
      "Seat availability is a changing signal. Repeated manual checks are an opportunity to explore scheduled automation.",
    choice:
      "The repository configures a scheduled monitor with concurrency controls, cached state and dashboard data. A separate CI workflow tests Python 3.12–3.14 and builds a test image.",
    risk: "A schedule is not an uptime guarantee. Cached state and concurrent runs need deliberate handling; an image build does not prove a published deployment.",
    verification:
      "Repository configuration is the evidence here. Current alert delivery, successful production runs and service uptime have not been independently verified.",
    url: "https://github.com/Jxck007/JLPT-Seat-Watcher",
    sources: [".github/workflows/ci.yml", ".github/workflows/monitor.yml"],
    tags: "Python · GitHub Actions · Containers",
  },
  {
    slug: "forge-resume",
    title: "Forge Resume",
    kind: "02 / Serverless application",
    summary: "Exploring the boundaries around personal data and AI APIs.",
    problem:
      "Resume data belongs to its owner. An AI-backed application also needs boundaries around access and request volume.",
    choice:
      "The beta project includes owner-scoped Firestore rules and documented Redis quota controls, with Vercel-backed AI APIs.",
    risk: "Database ownership rules and API quota controls protect different boundaries. Neither alone establishes the security of an entire application.",
    verification:
      "The rules and security documentation support these design choices. Current deployment behavior is unverified; paused ATS scoring is not presented as an available feature.",
    url: "https://github.com/Jxck007/Forge-Resume",
    sources: ["firestore.rules", "docs/SECURITY.md"],
    tags: "Firestore · Redis · Serverless",
  },
  {
    slug: "rit-grubpoint",
    title: "RIT GrubPoint",
    kind: "03 / Application foundations",
    summary: "An application project in a growing engineering practice.",
    problem:
      "Application work provides a practical starting point for thinking about how software is delivered and maintained.",
    choice:
      "RIT GrubPoint is a supporting project in the public repository collection. Its role here is to show the application side of the learning journey.",
    risk: "A repository alone does not establish production adoption, reliability or a particular infrastructure architecture.",
    verification:
      "The public repository is available for inspection. No deployment metrics or infrastructure outcomes are claimed.",
    url: "https://github.com/Jxck007/RIT_GrubPoint",
    sources: [],
    tags: "Application development · Learning",
  },
];
