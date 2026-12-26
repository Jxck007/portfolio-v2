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
    "Outside work, I use a self-hosted Linux home lab on an Android phone to practice running services, and a separate CPU-only laptop inference lab to measure local language-model execution. Career OS is a tested private workflow prototype with owner-reviewed documents and receipts; no hosted rollout, actual-data import or public deployment is claimed.",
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
