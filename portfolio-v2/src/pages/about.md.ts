import { articlePath, publishedArticles } from "../data/articles";
import { publishedProjects } from "../data/projects";
import {
  canonicalPageUrl,
  caseStudyPath,
  education,
  github,
  graduationYear,
  homeUrl,
  internshipSummary,
  linkedIn,
  name,
  professionalFocus,
} from "../data/seo";

export function GET() {
  const projects = publishedProjects.map(
    ({ slug, title, url, summary }) =>
      `- [${title}](${canonicalPageUrl(caseStudyPath(slug))}): ${summary}${url ? ` [Source repository](${url})` : ""}`,
  );
  const articles = publishedArticles.map(
    ({ frontmatter: { slug, title, description } }) =>
      `- [${title}](${canonicalPageUrl(articlePath(slug))}): ${description}`,
  );
  const body = [
    `# ${name} (JXCK)`,
    `B.E. Computer Science and Engineering student at ${education}, Chennai. Expected graduation: ${graduationYear}.`,
    `Focused on ${professionalFocus}, and working toward DevSecOps.`,
    internshipSummary,
    "My selected engineering work focuses on container reliability, a self-hosted Linux home lab on ARM64 Android, and reproducible Cloudflare Pages delivery. CPU inference remains a learning experiment; Career OS is an archived private prototype, not a deployed product.",
    `## Official links\n\n- [Canonical HTML portfolio](${homeUrl})\n- [GitHub](${github})\n- [LinkedIn](${linkedIn})`,
    ...(articles.length
      ? [
          `## [Technical articles](${canonicalPageUrl("/articles/")})\n\n${articles.join("\n")}`,
        ]
      : []),
    `## Published project case studies\n\n${projects.join("\n")}`,
  ].join("\n\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
