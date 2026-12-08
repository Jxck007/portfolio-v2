import { publishedProjects } from "../data/projects";
export const prerender = true;
export function GET() {
  const origin = "https://portfolio-beta-green-89.vercel.app";
  const paths = [
    "/",
    ...publishedProjects.map((project) => `/work/${project.slug}/`),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("")}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
}
