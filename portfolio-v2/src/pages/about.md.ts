import { publishedProjects } from "../data/projects";
import {
  canonicalPageUrl,
  caseStudyPath,
  education,
  github,
  graduationYear,
  homeUrl,
  linkedIn,
  name,
  professionalFocus,
} from "../data/seo";

export function GET() {
  const projects = publishedProjects.map(
    ({ slug, title, url, summary }) =>
      `- [${title}](${canonicalPageUrl(caseStudyPath(slug))}): ${summary} [Source repository](${url})`,
  );
  const body = [
    `# ${name} (JXCK)`,
    `B.E. Computer Science and Engineering student at ${education}, Chennai. Expected graduation: ${graduationYear}.`,
    `Focused on ${professionalFocus}, and working toward DevSecOps.`,
    `## Official links\n\n- [Canonical HTML portfolio](${homeUrl})\n- [GitHub](${github})\n- [LinkedIn](${linkedIn})`,
    `## Published project case studies\n\n${projects.join("\n")}`,
  ].join("\n\n");
  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
