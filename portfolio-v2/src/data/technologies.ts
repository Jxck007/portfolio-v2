export type TechnologyBasis =
  | "resume"
  | "repository"
  | "portfolio-ci"
  | "learning";

export interface Technology {
  name: string;
  note: string;
  basis: TechnologyBasis;
  projectSlug?: string;
}

export interface TechnologyCategory {
  id: string;
  index: string;
  title: string;
  note: string;
  technologies: Technology[];
}

// Every label keeps its evidence class; these are not proficiency ratings.
export const technologyCategories: TechnologyCategory[] = [
  {
    id: "infrastructure-cloud",
    index: "01",
    title: "Infrastructure & cloud",
    note: "Production EC2 work is distinguished from hands-on learning and resume-listed tools.",
    technologies: [
      {
        name: "Linux",
        note: "Linux system work listed in the resume.",
        basis: "resume",
      },
      {
        name: "Docker",
        note: "Container build configured in JLPT Seat Watcher.",
        basis: "repository",
        projectSlug: "jlpt-seat-watcher",
      },
      {
        name: "Docker Compose",
        note: "Service setup present in the load-balancing prototype.",
        basis: "learning",
        projectSlug: "predictive-system-load-balancing",
      },
      {
        name: "Kubernetes",
        note: "Learned during the internship; not used for production deployments.",
        basis: "learning",
      },
      { name: "Helm", note: "Listed in the supplied resume.", basis: "resume" },
      {
        name: "AWS",
        note: "Worked with Amazon EC2 in production during the internship.",
        basis: "resume",
      },
      {
        name: "Cloudflare",
        note: "Listed in the supplied resume.",
        basis: "resume",
      },
      {
        name: "OpenTofu",
        note: "Listed in the supplied resume.",
        basis: "resume",
      },
      {
        name: "VPS",
        note: "Virtual server practice listed in the supplied resume.",
        basis: "resume",
      },
    ],
  },
  {
    id: "delivery-automation",
    index: "02",
    title: "CI/CD & automation",
    note: "Workflow evidence is linked where a public repository shows the configuration.",
    technologies: [
      {
        name: "Git",
        note: "Versioned source across the public projects.",
        basis: "repository",
        projectSlug: "jlpt-seat-watcher",
      },
      {
        name: "GitHub Actions",
        note: "CI and scheduled monitoring are configured in JLPT Seat Watcher.",
        basis: "repository",
        projectSlug: "jlpt-seat-watcher",
      },
      {
        name: "Argo CD",
        note: "Explored as part of learning GitOps.",
        basis: "learning",
      },
      {
        name: "Bash",
        note: "Listed in the supplied resume and repository workflows.",
        basis: "resume",
      },
      {
        name: "Python",
        note: "Automation and CI configuration in JLPT Seat Watcher.",
        basis: "repository",
        projectSlug: "jlpt-seat-watcher",
      },
      {
        name: "GitHub Pages",
        note: "Public dashboard deployment target configured for JLPT Seat Watcher.",
        basis: "repository",
        projectSlug: "jlpt-seat-watcher",
      },
    ],
  },
  {
    id: "security-observability",
    index: "03",
    title: "Security & signals",
    note: "Resume-listed tools are separated from checks configured in this portfolio repository.",
    technologies: [
      {
        name: "Trivy",
        note: "Listed in the supplied resume; use is not presented as an audit credential.",
        basis: "resume",
      },
      { name: "Snyk", note: "Listed in the supplied resume.", basis: "resume" },
      {
        name: "Gitleaks",
        note: "Secret scanning runs in this portfolio's release workflow.",
        basis: "portfolio-ci",
      },
      {
        name: "OSV Scanner",
        note: "Dependency scanning runs in this portfolio's release workflow.",
        basis: "portfolio-ci",
      },
      {
        name: "Grafana",
        note: "Used for production monitoring during the internship.",
        basis: "resume",
      },
      {
        name: "Prometheus",
        note: "Used for production monitoring during the internship.",
        basis: "resume",
      },
      {
        name: "Loki",
        note: "Used for production log monitoring during the internship.",
        basis: "resume",
      },
      {
        name: "k6",
        note: "Owner-reported load-testing exposure.",
        basis: "resume",
      },
    ],
  },
  {
    id: "application-engineering",
    index: "04",
    title: "Backend & application engineering",
    note: "Source-backed projects include application work as well as infrastructure experiments.",
    technologies: [
      {
        name: "TypeScript",
        note: "Application code in Forge Resume and BillEase.",
        basis: "repository",
        projectSlug: "forge-resume",
      },
      {
        name: "React",
        note: "Resume editing and PDF export application.",
        basis: "repository",
        projectSlug: "forge-resume",
      },
      {
        name: "Firebase",
        note: "Identity and data components in BillEase.",
        basis: "repository",
        projectSlug: "bill-ease",
      },
      {
        name: "Firestore",
        note: "Owner-scoped data rules in Forge Resume.",
        basis: "repository",
        projectSlug: "forge-resume",
      },
      {
        name: "Node.js",
        note: "Backend runtime in the load-balancing prototype.",
        basis: "learning",
        projectSlug: "predictive-system-load-balancing",
      },
      {
        name: "Express",
        note: "API routes in the load-balancing prototype.",
        basis: "learning",
        projectSlug: "predictive-system-load-balancing",
      },
      {
        name: "PostgreSQL",
        note: "Database configuration in the load-balancing prototype.",
        basis: "learning",
        projectSlug: "predictive-system-load-balancing",
      },
      {
        name: "Redis",
        note: "Quota implementation in Forge Resume.",
        basis: "repository",
        projectSlug: "forge-resume",
      },
    ],
  },
];
