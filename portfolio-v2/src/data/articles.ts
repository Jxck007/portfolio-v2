import type { MarkdownInstance } from "astro";

export type ArticleFrontmatter = {
  title: string;
  slug: string;
  description: string;
  theme: string;
  tags: string[];
  diagram: string[][];
  laneLabels: string[];
  caption: string;
  relatedCase?: string;
  coverPath?: string;
  publishedOn: string | null;
  updatedOn?: string;
};

const sources = import.meta.glob<MarkdownInstance<ArticleFrontmatter>>(
  "../content/articles/*.md",
  { eager: true },
);

export const articlePreview =
  process.env.JXCK_ARTICLE_PREVIEW === "1" &&
  process.env.SEO_PREVIEW === "1" &&
  process.env.CF_PAGES !== "1";

export function isPublished(date: string | null): date is string {
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return (
    Number.isFinite(parsed.valueOf()) &&
    parsed.toISOString().slice(0, 10) === date &&
    date <= new Date().toISOString().slice(0, 10)
  );
}

export const publishedArticles = Object.values(sources).filter(
  ({ frontmatter }) => isPublished(frontmatter.publishedOn),
);
export const visibleArticles = articlePreview
  ? Object.values(sources)
  : publishedArticles;
export const articlePath = (slug: string) => `/articles/${slug}/`;
