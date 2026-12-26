import { articlePath, publishedArticles } from "../data/articles";
import { publishedProjects } from "../data/projects";
import { canonicalPageUrl, caseStudyPath } from "../data/seo";

export const prerender = true;

export function GET() {
  const pages: { path: string; lastmod?: string }[] = [
    { path: "/" },
    { path: "/work/" },
    ...publishedProjects.map((project) => ({
      path: caseStudyPath(project.slug),
      lastmod: project.updatedOn,
    })),
    ...(publishedArticles.length ? [{ path: "/articles/" }] : []),
    ...publishedArticles.map(({ frontmatter }) => ({
      path: articlePath(frontmatter.slug),
      lastmod: frontmatter.updatedOn || frontmatter.publishedOn || undefined,
    })),
  ];
  const entries = pages
    .map(
      ({ path, lastmod }) =>
        `  <url><loc>${canonicalPageUrl(path)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
