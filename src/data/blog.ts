import type { BlogArticle, BlogCategory } from '../types/blog';
import { BLOG_ARTICLES_PART_1 } from './blogArticlesPart1';
import { BLOG_ARTICLES_PART_2 } from './blogArticlesPart2';

export const BLOG_HERO_IMAGE = '/images/blog-hero.jpg';
export const BLOG_HERO_ALT =
  'Dark brushed-steel industrial workbench with matte black power tools, calipers, drill bits, and technical drawings';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Power Tool Guides',
  'How-To Tutorials',
  'Maintenance & Safety',
  'Product Knowledge',
  'Industry Insights',
  'Professional Tips',
];

/**
 * Master article registry.
 * To add a new article: append a BlogArticle object here or in a split data file.
 * Articles with status: 'draft' are automatically excluded from routes, search, and sitemap indexing.
 */
export const ALL_BLOG_ARTICLES: BlogArticle[] = [
  ...BLOG_ARTICLES_PART_1,
  ...BLOG_ARTICLES_PART_2,
];

export function getPublishedArticles(): BlogArticle[] {
  return ALL_BLOG_ARTICLES.filter((article) => article.status === 'published').sort(
    (a, b) => b.publishedAt.localeCompare(a.publishedAt),
  );
}

export function getFeaturedArticle(): BlogArticle | undefined {
  const published = getPublishedArticles();
  return published.find((article) => article.featured) ?? published[0];
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  const normalized = slug.trim().toLowerCase();
  return getPublishedArticles().find(
    (article) => article.slug.toLowerCase() === normalized,
  );
}

export function getRelatedArticles(
  article: BlogArticle,
  limit = 3,
): BlogArticle[] {
  const published = getPublishedArticles().filter(
    (item) => item.slug !== article.slug,
  );
  const explicit = article.relatedArticleSlugs
    .map((slug) => published.find((item) => item.slug === slug))
    .filter((item): item is BlogArticle => Boolean(item));

  const seen = new Set(explicit.map((item) => item.slug));
  const fallback = published.filter(
    (item) => !seen.has(item.slug) && item.category === article.category,
  );
  const rest = published.filter(
    (item) => !seen.has(item.slug) && item.category !== article.category,
  );

  return [...explicit, ...fallback, ...rest].slice(0, limit);
}

export function formatBlogDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function getCategorySlugFromName(category: BlogCategory): string {
  return category
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getCategoryByQueryParam(
  raw?: string | null,
): BlogCategory | 'all' {
  if (!raw) return 'all';
  const normalized = raw.trim().toLowerCase();
  const match = BLOG_CATEGORIES.find(
    (cat) =>
      cat.toLowerCase() === normalized ||
      getCategorySlugFromName(cat) === normalized,
  );
  return match ?? 'all';
}
