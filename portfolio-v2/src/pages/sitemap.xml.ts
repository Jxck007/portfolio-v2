import { articlePath, publishedArticles } from "../data/articles";
import { publishedProjects } from "../data/projects";
import { canonicalPageUrl, caseStudyPath } from "../data/seo";

export const prerender = true;

export function GET() {
  const paths = [
    "/",
    ...publishedProjects.map((project) => caseStudyPath(project.slug)),
    ...(publishedArticles.length ? ["/articles/"] : []),
    ...publishedArticles.map(({ frontmatter }) =>
      articlePath(frontmatter.slug),
    ),
  ];
  const entries = paths
    .map((path) => `  <url><loc>${canonicalPageUrl(path)}</loc></url>`)
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
