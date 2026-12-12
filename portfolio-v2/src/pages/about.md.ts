import { articlePath, publishedArticles } from "../data/articles";
import { publishedProjects } from "../data/projects";
import {
  canonicalPageUrl,
  careerDirection,
  caseStudyPath,
  education,
  github,
  graduationYear,
  homeLabSummary,
  homeUrl,
  internshipSummary,
  linkedIn,
  name,
  professionalFocus,
} from "../data/seo";

export function GET() {
  const projects = publishedProjects.map(
    ({ slug, title, url, summary }) =>
      `- [${title}](${canonicalPageUrl(caseStudyPath(slug))}): ${summary} [Source repository](${url})`,
  );
  const articles = publishedArticles.map(
    ({ frontmatter: { slug, title, description } }) =>
      `- [${title}](${canonicalPageUrl(articlePath(slug))}): ${description}`,
  );
  const body = [
    `# ${name} (JXCK)`,
    `B.E. Computer Science and Engineering student at ${education}, Chennai. Expected graduation: ${graduationYear}.`,
    `My focus is ${professionalFocus}. I’m interested in how code gets deployed, how we know it’s healthy, and what happens when it fails.`,
    internshipSummary,
    `${homeLabSummary} ${careerDirection}`,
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
