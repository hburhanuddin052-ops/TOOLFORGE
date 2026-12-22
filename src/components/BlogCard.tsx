import { ArrowRight } from 'lucide-react';
import { formatBlogDate } from '../data/blog';
import type { BlogArticle } from '../types/blog';
import { SafeImage } from './SafeImage';

interface BlogCardProps {
  article: BlogArticle;
  onReadArticle: (slug: string) => void;
  onSelectCategory?: (category: BlogArticle['category']) => void;
}

export function BlogCard({
  article,
  onReadArticle,
  onSelectCategory,
}: BlogCardProps) {
  const href = `/blog/${article.slug}`;
  const containerBg = article.featuredImageIsolated
    ? article.featuredImageBackdrop ?? 'bg-[#D7D9DC]'
    : 'bg-brand-black';

  return (
    <article className="bg-light-surface border border-light-outline-variant hover:border-light-secondary rounded-md overflow-hidden flex flex-col h-full transition-colors duration-state-change">
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          onReadArticle(article.slug);
        }}
        className={`${containerBg} aspect-[4/3] w-full overflow-hidden border-b border-light-outline-variant block focus-visible:outline-2 focus-visible:outline-brand-orange focus-visible:outline-offset-[-2px]`}
        aria-label={`Read article: ${article.title}`}
      >
        <SafeImage
          src={article.featuredImage}
          alt={article.featuredImageAlt}
          fit={article.featuredImageIsolated ? 'contain' : 'cover'}
          className={`w-full h-full ${
            article.featuredImageIsolated ? 'p-3' : ''
          } hover:scale-[1.03] transition-transform duration-surface-enter`}
        />
      </a>

      <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-sm text-light-primary">
          {onSelectCategory ? (
            <button
              type="button"
              onClick={() => onSelectCategory(article.category)}
              className="hover:underline text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
            >
              {article.category}
            </button>
          ) : (
            <span>{article.category}</span>
          )}
          <span aria-hidden="true" className="text-light-on-surface-variant">
            ·
          </span>
          <span className="text-light-on-surface-variant font-body tabular-nums">
            {article.readingTimeMinutes} min read
          </span>
        </div>

        <h3 className="font-headline text-title-lg text-light-on-surface leading-snug">
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onReadArticle(article.slug);
            }}
            className="hover:text-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
          >
            {article.title}
          </a>
        </h3>

        <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
          {article.excerpt}
        </p>

        <footer className="pt-gutter-md mt-auto flex flex-col gap-gutter-sm border-t border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-body text-[12px] leading-4 text-light-on-surface-variant">
            <span>{article.author.name}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt} className="tabular-nums">
              {formatBlogDate(article.publishedAt)}
            </time>
          </div>
          <a
            href={href}
            onClick={(e) => {
              e.preventDefault();
              onReadArticle(article.slug);
            }}
            className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:text-brand-black transition-colors duration-state-change self-start focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
          >
            <span>Read More</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </footer>
      </div>
    </article>
  );
}
