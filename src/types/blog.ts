import type { CategoryId } from '../data/catalog';

export type BlogCategory =
  | 'Power Tool Guides'
  | 'How-To Tutorials'
  | 'Maintenance & Safety'
  | 'Product Knowledge'
  | 'Industry Insights'
  | 'Professional Tips';

export type BlogPublicationStatus = 'published' | 'draft';

export interface BlogAuthor {
  name: string;
  role: string;
  bio: string;
}

export interface BlogInlineImage {
  src: string;
  alt: string;
  caption: string;
  isIsolated?: boolean;
  backdropClass?: string;
}

export interface BlogInternalLink {
  label: string;
  href: string;
  type: 'category' | 'product' | 'page' | 'article';
  targetId?: string;
}

export interface BlogTable {
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface BlogSubsection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subsections?: BlogSubsection[];
  image?: BlogInlineImage;
  table?: BlogTable;
  contextualLinks?: BlogInternalLink[];
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogExternalReference {
  title: string;
  publisher: string;
  url: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: BlogCategory;
  author: BlogAuthor;
  publishedAt: string; // ISO YYYY-MM-DD
  updatedAt?: string; // ISO YYYY-MM-DD
  status: BlogPublicationStatus;
  featured?: boolean;
  featuredImage: string;
  featuredImageAlt: string;
  featuredImageCaption?: string;
  featuredImageIsolated?: boolean;
  featuredImageBackdrop?: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  readingTimeMinutes: number;
  introduction: string[];
  sections: BlogSection[];
  conclusion: string[];
  faqs: BlogFaqItem[];
  references: BlogExternalReference[];
  relatedProductModels: string[];
  relatedCategories: CategoryId[];
  relatedArticleSlugs: string[];
}
