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
