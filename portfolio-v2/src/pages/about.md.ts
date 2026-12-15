import { articlePath, publishedArticles } from "../data/articles";
import { publishedProjects } from "../data/projects";
import {
  aboutFocus,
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
    `I’m studying for a B.E. in Computer Science and Engineering at ${education} in Chennai. I expect to graduate in ${graduationYear}.`,
    aboutFocus,
    `My focus is ${professionalFocus}. I want to move toward DevSecOps.`,
    internshipSummary,
    "Outside work, I use a self-hosted Linux home lab to practice running services.",
    `## Links\n\n- [Portfolio](${homeUrl})\n- [GitHub](${github})\n- [LinkedIn](${linkedIn})`,
    ...(articles.length
      ? [
          `## [Technical articles](${canonicalPageUrl("/articles/")})\n\n${articles.join("\n")}`,
        ]
      : []),
    `## Project case studies\n\n${projects.join("\n")}`,
  ].join("\n\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
