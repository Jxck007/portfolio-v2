/** Evidence categories, deliberately ordered around infrastructure and delivery. */
export interface TechnologyCategory {
  id: string;
  title: string;
  emphasis: "primary" | "supporting" | "learning";
  description: string;
  technologies: string[];
  projectSlugs: string[];
}

export const technologyCategories: TechnologyCategory[] = [
  {
    id: "infrastructure-cloud",
    title: "Infrastructure & cloud",
    emphasis: "primary",
    description:
      "Internship exposure and skills listed in my owner-provided resume; individual proficiency is not scored. Public project evidence follows below.",
    technologies: [
      "Linux",
      "AWS",
      "Cloudflare",
      "VPS",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Helm",
      "OpenTofu",
      "SSH",
      "DNS",
      "HTTP/HTTPS",
    ],
    projectSlugs: ["predictive-system-load-balancing", "jlpt-seat-watcher"],
  },
  {
    id: "observability-security",
    title: "GitOps, observability & security",
    emphasis: "primary",
    description:
      "Owner-reported internship practice: Argo CD delivery, metrics/logs with Grafana, Prometheus, Loki and Alloy, and k6 load testing. Resume also lists Snyk and Trivy; this portfolio runs automated dependency and secret scans.",
    technologies: [
      "Argo CD",
      "Grafana",
      "Prometheus",
      "Loki",
      "Grafana Alloy",
      "k6",
      "Trivy",
      "Snyk",
      "Git",
      "Bash",
    ],
    projectSlugs: ["jlpt-seat-watcher", "forge-resume"],
  },
  {
    id: "automation-delivery",
    title: "Automation & delivery",
    emphasis: "primary",
    description: "Configured practice; not a certification or uptime claim.",
    technologies: [
      "GitHub Actions",
      "Docker",
      "Docker Compose",
      "GitHub Pages",
    ],
    projectSlugs: ["jlpt-seat-watcher", "predictive-system-load-balancing"],
  },
  {
    id: "runtime-data",
    title: "Backend & data",
    emphasis: "supporting",
    description: "Source-backed application and prototype experience.",
    technologies: [
      "Python",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Firestore",
      "Redis",
      "Supabase",
    ],
    projectSlugs: [
      "jlpt-seat-watcher",
      "predictive-system-load-balancing",
      "forge-resume",
      "mystery-box",
    ],
  },
  {
    id: "app-engineering",
    title: "Application engineering",
    emphasis: "supporting",
    description:
      "Public application source; live entry screens only were checked.",
    technologies: [
      "TypeScript",
      "React",
      "Next.js",
      "Vite",
      "Firebase Auth",
      "PDF export",
    ],
    projectSlugs: ["forge-resume", "bill-ease", "mystery-box"],
  },
  {
    id: "learning",
    title: "Learning & direction",
    emphasis: "learning",
    description:
      "Mock prediction and mobile application practice are learning evidence. SecOps/DevSecOps is a future direction, not a credential.",
    technologies: [
      "Load-aware routing experiments",
      "Flutter",
      "Dart",
      "Security boundary review",
    ],
    projectSlugs: ["predictive-system-load-balancing", "rit-grubpoint"],
  },
];
