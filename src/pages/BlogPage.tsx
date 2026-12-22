import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  BLOG_CATEGORIES,
  BLOG_HERO_ALT,
  BLOG_HERO_IMAGE,
  formatBlogDate,
  getFeaturedArticle,
  getPublishedArticles,
} from '../data/blog';
import type { BlogCategory } from '../types/blog';
import { BlogCard } from '../components/BlogCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { SafeImage } from '../components/SafeImage';

type SortOption = 'newest' | 'oldest' | 'shortest';

const ARTICLES_PER_PAGE = 12;

interface BlogPageProps {
  initialCategory: BlogCategory | 'all';
  initialQuery: string;
  onCategoryChange: (category: BlogCategory | 'all') => void;
  onQueryChange: (query: string) => void;
  onReadArticle: (slug: string) => void;
  onNavigateHome: () => void;
  onContact: () => void;
}

export function BlogPage({
  initialCategory,
  initialQuery,
  onCategoryChange,
  onQueryChange,
  onReadArticle,
  onNavigateHome,
  onContact,
}: BlogPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [visibleCount, setVisibleCount] = useState(ARTICLES_PER_PAGE);

  const publishedArticles = useMemo(() => getPublishedArticles(), []);
  const featuredArticle = useMemo(() => getFeaturedArticle(), []);

  useEffect(() => {
    setVisibleCount(ARTICLES_PER_PAGE);
  }, [initialCategory, initialQuery, sortBy]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: publishedArticles.length };
    for (const cat of BLOG_CATEGORIES) {
      counts[cat] = publishedArticles.filter((a) => a.category === cat).length;
    }
    return counts;
  }, [publishedArticles]);

  const filteredArticles = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    const matches = publishedArticles.filter((article) => {
      if (initialCategory !== 'all' && article.category !== initialCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.primaryKeyword,
        ...article.secondaryKeywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...matches];
    if (sortBy === 'oldest') {
      sorted.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
    } else if (sortBy === 'shortest') {
      sorted.sort((a, b) => a.readingTimeMinutes - b.readingTimeMinutes);
    } else {
      sorted.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
    return sorted;
  }, [publishedArticles, initialCategory, initialQuery, sortBy]);

  const showFeaturedSpotlight =
    Boolean(featuredArticle) &&
    initialCategory === 'all' &&
    !initialQuery.trim() &&
    sortBy === 'newest';

  const gridArticles = showFeaturedSpotlight
    ? filteredArticles.filter((item) => item.slug !== featuredArticle?.slug)
    : filteredArticles;

  const visibleArticles = gridArticles.slice(0, visibleCount);
  const remainingCount = Math.max(0, gridArticles.length - visibleArticles.length);

  const handleResetFilters = () => {
    onCategoryChange('all');
    onQueryChange('');
    setSortBy('newest');
  };

  return (
    <div className="bg-light-surface-container-low flex-1 flex flex-col">
      {/* Breadcrumb */}
      <div className="bg-light-surface border-b border-light-outline-variant py-3">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto px-gutter-lg flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface font-label">Blog</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative bg-brand-black text-brand-white overflow-hidden border-b border-neutral-20">
        <div className="absolute inset-0">
          <SafeImage
            src={BLOG_HERO_IMAGE}
            alt={BLOG_HERO_ALT}
            priority
            className="w-full h-full object-cover opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/80 to-brand-black/45"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg py-16 sm:py-20 flex flex-col gap-gutter-md">
          <p className="font-label text-label-md text-dark-primary">
            ToolForge Editorial
          </p>
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-brand-white max-w-3xl text-balance">
            ToolForge Knowledge Hub
          </h1>
          <p className="font-body text-body-lg text-neutral-80 max-w-2xl">
            Expert guides, practical tips and insights about professional power
            tools.
          </p>

          {/* Search Bar */}
          <form
            role="search"
            aria-label="Search blog articles"
            onSubmit={(e) => e.preventDefault()}
            className="mt-2 max-w-xl flex items-center gap-2 bg-brand-black/90 border border-neutral-40 focus-within:border-brand-orange rounded-md px-3 py-2"
          >
            <Search
              className="w-5 h-5 text-neutral-70 shrink-0"
              aria-hidden="true"
            />
            <label htmlFor="blog-search-input" className="sr-only">
              Search guides and articles
            </label>
            <input
              id="blog-search-input"
              type="search"
              value={initialQuery}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search drills, grinders, safety, maintenance..."
              className="flex-1 min-w-0 bg-transparent text-brand-white placeholder:text-neutral-70 font-body text-body-md focus:outline-none"
            />
            {initialQuery && (
              <button
                type="button"
                onClick={() => onQueryChange('')}
                aria-label="Clear article search"
                className="p-1 text-neutral-70 hover:text-brand-white cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>
      </section>

      {/* Featured Article Spotlight */}
      {showFeaturedSpotlight && featuredArticle && (
        <section
          aria-labelledby="featured-article-heading"
          className="bg-light-surface border-b border-light-outline-variant py-12"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg">
            <h2
              id="featured-article-heading"
              className="font-headline text-headline-md text-light-on-surface mb-gutter-lg"
            >
              Featured Guide
            </h2>
            <article className="grid grid-cols-1 lg:grid-cols-12 bg-light-surface-container-low border border-light-outline-variant rounded-md overflow-hidden items-stretch">
              <a
                href={`/blog/${featuredArticle.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onReadArticle(featuredArticle.slug);
                }}
                className="lg:col-span-7 bg-brand-black block aspect-[16/10] lg:aspect-auto lg:h-full overflow-hidden focus-visible:outline-2 focus-visible:outline-brand-orange focus-visible:outline-offset-[-2px]"
                aria-label={`Read featured article: ${featuredArticle.title}`}
              >
                <SafeImage
                  src={featuredArticle.featuredImage}
                  alt={featuredArticle.featuredImageAlt}
                  className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-surface-enter"
                />
              </a>

              <div className="lg:col-span-5 p-gutter-xl flex flex-col justify-center gap-gutter-md">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-md text-light-primary">
                  <span>{featuredArticle.category}</span>
                  <span aria-hidden="true" className="text-light-on-surface-variant">
                    ·
                  </span>
                  <span className="text-light-on-surface-variant font-body tabular-nums">
                    {featuredArticle.readingTimeMinutes} min read
                  </span>
                </div>

                <h3 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface text-balance">
                  <a
                    href={`/blog/${featuredArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onReadArticle(featuredArticle.slug);
                    }}
                    className="hover:text-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
                  >
                    {featuredArticle.title}
                  </a>
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {featuredArticle.excerpt}
                </p>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-body-sm text-light-on-surface-variant">
                  <span>{featuredArticle.author.name}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={featuredArticle.publishedAt} className="tabular-nums">
                    {formatBlogDate(featuredArticle.publishedAt)}
                  </time>
                </div>

                <div className="pt-1">
                  <a
                    href={`/blog/${featuredArticle.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onReadArticle(featuredArticle.slug);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover font-label text-label-lg transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Categories Filter Bar & Latest Articles */}
      <section
        aria-labelledby="latest-articles-heading"
        className="max-w-7xl w-full mx-auto px-gutter-lg py-12 flex flex-col gap-gutter-xl"
      >
        <div className="flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
            <div>
              <h2
                id="latest-articles-heading"
                className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface"
              >
                {initialCategory === 'all' ? 'Latest Articles' : initialCategory}
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1 tabular-nums">
                Showing {visibleArticles.length} of {gridArticles.length} article
                {gridArticles.length === 1 ? '' : 's'}
                {initialQuery.trim() ? ` matching “${initialQuery.trim()}”` : ''}
              </p>
            </div>

            <div className="flex items-center gap-gutter-sm">
              <label
                htmlFor="blog-sort-select"
                className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap"
              >
                Sort by
              </label>
              <select
                id="blog-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface font-body text-body-sm focus:outline-none focus:border-brand-orange cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="shortest">Shortest Read</option>
              </select>
            </div>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="group"
            aria-label="Filter articles by category"
            className="flex flex-wrap items-center gap-2 border-b border-light-outline-variant pb-gutter-md"
          >
            <button
              type="button"
              onClick={() => onCategoryChange('all')}
              aria-pressed={initialCategory === 'all'}
              className={`px-4 py-2 rounded font-label text-label-md whitespace-nowrap transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange ${
                initialCategory === 'all'
                  ? 'bg-brand-black text-brand-white'
                  : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-light-secondary'
              }`}
            >
              All Topics ({categoryCounts.all})
            </button>
            {BLOG_CATEGORIES.map((category) => {
              const isActive = initialCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  aria-pressed={isActive}
                  className={`px-4 py-2 rounded font-label text-label-md whitespace-nowrap transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange ${
                    isActive
                      ? 'bg-brand-black text-brand-white'
                      : 'bg-light-surface border border-light-outline-variant text-light-on-surface hover:border-light-secondary'
                  }`}
                >
                  {category} ({categoryCounts[category]})
                </button>
              );
            })}
          </div>
        </div>

        {/* Articles Grid or Honest Empty State */}
        {visibleArticles.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {visibleArticles.map((article) => (
                <BlogCard
                  key={article.slug}
                  article={article}
                  onReadArticle={onReadArticle}
                  onSelectCategory={(cat) => onCategoryChange(cat)}
                />
              ))}
            </div>

            {remainingCount > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => prev + ARTICLES_PER_PAGE)
                  }
                  className="inline-flex items-center justify-center px-6 py-3 rounded border border-light-secondary bg-light-surface text-light-on-surface hover:bg-brand-black hover:text-brand-white font-label text-label-lg transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
                  Load More Articles ({remainingCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-gutter-sm">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              No published articles match this filter yet
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              {initialCategory === 'Industry Insights' && !initialQuery.trim()
                ? 'New articles for Industry Insights are coming soon. Browse all published guides in the meantime.'
                : 'Try adjusting your search keywords or selecting another category to explore our published guides.'}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-2 px-5 py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover font-label text-label-md transition-colors duration-state-change cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        )}
      </section>

      <NewsletterSection onContact={onContact} />
    </div>
  );
}
