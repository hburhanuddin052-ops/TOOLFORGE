import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
} from 'lucide-react';
import {
  formatBlogDate,
  getArticleBySlug,
  getCategorySlugFromName,
  getRelatedArticles,
} from '../data/blog';
import {
  PRODUCTS,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { getCanonicalOrigin } from '../utils/seo';
import type { BlogCategory, BlogInternalLink } from '../types/blog';
import { BlogCard } from '../components/BlogCard';
import { NewsletterSection } from '../components/NewsletterSection';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface BlogArticlePageProps {
  slug: string;
  onNavigateHome: () => void;
  onNavigateBlog: (category?: BlogCategory | 'all') => void;
  onReadArticle: (slug: string) => void;
  onNavigateCatalogue: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onViewProduct: (model: string) => void;
  onEnquireProduct: (product: Product) => void;
  onContact: () => void;
}

export function BlogArticlePage({
  slug,
  onNavigateHome,
  onNavigateBlog,
  onReadArticle,
  onNavigateCatalogue,
  onSelectCategory,
  onViewProduct,
  onEnquireProduct,
  onContact,
}: BlogArticlePageProps) {
  const article = getArticleBySlug(slug);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOpenFaqIndex(0);
    setCopied(false);
  }, [slug]);

  if (!article) {
    return (
      <div className="bg-light-surface-container-low flex-1 py-20">
        <div className="max-w-3xl mx-auto px-gutter-lg text-center flex flex-col items-center gap-gutter-md">
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Article Not Found
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            This guide may have been moved or is not currently published.
            Explore all published articles in the ToolForge Knowledge Hub.
          </p>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigateBlog('all');
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover font-label text-label-lg transition-colors duration-state-change"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Knowledge Hub</span>
          </a>
        </div>
      </div>
    );
  }

  const relatedArticles = getRelatedArticles(article, 3);
  const relatedProducts = article.relatedProductModels
    .map((model) => PRODUCTS.find((p) => p.model === model))
    .filter((p): p is Product => Boolean(p));

  const canonicalUrl = `${getCanonicalOrigin()}/blog/${article.slug}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(article.title);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleInternalLink = (link: BlogInternalLink) => {
    if (link.type === 'category' && link.targetId) {
      onSelectCategory(link.targetId as CategoryId);
    } else if (link.type === 'product' && link.targetId) {
      onViewProduct(link.targetId);
    } else if (link.type === 'article') {
      const targetSlug = link.href.replace(/^\/blog\//, '');
      onReadArticle(targetSlug);
    } else if (link.href === '/products') {
      onNavigateCatalogue();
    } else if (link.href === '/contact-us') {
      onContact();
    } else if (link.href === '/blog') {
      onNavigateBlog('all');
    } else {
      onNavigateHome();
    }
  };

  const heroImageBg = article.featuredImageIsolated
    ? article.featuredImageBackdrop ?? 'bg-[#D7D9DC]'
    : 'bg-brand-black';

  return (
    <div className="bg-light-surface flex-1 flex flex-col">
      {/* Breadcrumb */}
      <div className="bg-light-surface-container-low border-b border-light-outline-variant py-3">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto px-gutter-lg flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant"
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
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigateBlog('all');
            }}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Blog
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={`/blog?category=${getCategorySlugFromName(article.category)}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigateBlog(article.category);
            }}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            {article.category}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface font-label truncate max-w-xs sm:max-w-md">
            {article.title}
          </span>
        </nav>
      </div>

      <article className="max-w-7xl w-full mx-auto px-gutter-lg py-10 sm:py-12">
        {/* Article Header */}
        <header className="max-w-4xl flex flex-col gap-gutter-md mb-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-label-md text-light-primary">
            <a
              href={`/blog?category=${getCategorySlugFromName(article.category)}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigateBlog(article.category);
              }}
              className="hover:underline"
            >
              {article.category}
            </a>
            <span aria-hidden="true" className="text-light-on-surface-variant">
              ·
            </span>
            <span className="font-body text-light-on-surface-variant tabular-nums">
              {article.readingTimeMinutes} min read
            </span>
          </div>

          <h1 className="font-display text-headline-lg-mobile sm:text-headline-lg lg:text-[44px] lg:leading-[52px] text-light-on-surface text-balance">
            {article.title}
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-3xl">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 border-t border-light-outline-variant font-body text-body-sm text-light-on-surface-variant">
            <span className="font-label text-light-on-surface">
              {article.author.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Published{' '}
              <time dateTime={article.publishedAt} className="tabular-nums">
                {formatBlogDate(article.publishedAt)}
              </time>
            </span>
            {article.updatedAt && article.updatedAt !== article.publishedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  Updated{' '}
                  <time dateTime={article.updatedAt} className="tabular-nums">
                    {formatBlogDate(article.updatedAt)}
                  </time>
                </span>
              </>
            )}
          </div>
        </header>

        {/* Featured Photograph */}
        <figure className="mb-10 max-w-5xl">
          <div
            className={`${heroImageBg} border border-light-outline-variant rounded-md overflow-hidden aspect-[16/9] w-full`}
          >
            <SafeImage
              src={article.featuredImage}
              alt={article.featuredImageAlt}
              fit={article.featuredImageIsolated ? 'contain' : 'cover'}
              priority
              className={`w-full h-full ${article.featuredImageIsolated ? 'p-6' : ''}`}
            />
          </div>
          {article.featuredImageCaption && (
            <figcaption className="mt-2 font-body text-body-sm text-light-on-surface-variant">
              {article.featuredImageCaption}
            </figcaption>
          )}
        </figure>

        {/* Content + Sticky Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Table of Contents Sidebar */}
          <aside className="lg:col-span-4 lg:order-2 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            <nav
              aria-label="Table of contents"
              className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg"
            >
              <h2 className="font-label text-label-md text-light-on-surface uppercase mb-gutter-sm">
                On This Page
              </h2>
              <ol className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="hover:text-light-primary transition-colors duration-state-change block py-0.5"
                    >
                      <span className="tabular-nums text-light-on-surface-variant mr-1.5">
                        {idx + 1}.
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
                {article.faqs.length > 0 && (
                  <li>
                    <a
                      href="#article-faqs"
                      className="hover:text-light-primary transition-colors duration-state-change block py-0.5"
                    >
                      <span className="tabular-nums text-light-on-surface-variant mr-1.5">
                        {article.sections.length + 1}.
                      </span>
                      Frequently Asked Questions
                    </a>
                  </li>
                )}
              </ol>
            </nav>

            {/* Quick Catalogue Enquiry Callout */}
            <div className="bg-brand-black text-brand-white border border-neutral-20 rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-brand-white">
                Need Help Choosing Equipment?
              </h2>
              <p className="font-body text-body-sm text-neutral-80">
                Compare industrial specs or request a quote directly from the
                ToolForge sales desk.
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateCatalogue();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover font-label text-label-md transition-colors duration-state-change"
                >
                  <span>Browse Catalogue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/contact-us"
                  onClick={(e) => {
                    e.preventDefault();
                    onContact();
                  }}
                  className="inline-flex items-center justify-center px-4 py-2.5 rounded border border-neutral-40 text-brand-white hover:border-brand-orange font-label text-label-md transition-colors duration-state-change"
                >
                  Request a Quote
                </a>
              </div>
            </div>
          </aside>

          {/* Main Prose Column */}
          <div className="lg:col-span-8 lg:order-1 flex flex-col gap-10 max-w-3xl">
            {/* Introduction */}
            <section className="flex flex-col gap-4">
              {article.introduction.map((para, idx) => (
                <p
                  key={`intro-${idx}`}
                  className="font-body text-body-lg text-light-on-surface leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </section>

            {/* Body Sections */}
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 flex flex-col gap-4"
              >
                <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {section.heading}
                </h2>

                {section.paragraphs.map((para, pIdx) => (
                  <p
                    key={`${section.id}-p-${pIdx}`}
                    className="font-body text-body-md text-light-on-surface-variant leading-relaxed"
                  >
                    {para}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                    {section.bullets.map((item, bIdx) => (
                      <li key={`${section.id}-b-${bIdx}`}>{item}</li>
                    ))}
                  </ul>
                )}

                {section.subsections?.map((sub, sIdx) => (
                  <div
                    key={`${section.id}-sub-${sIdx}`}
                    className="flex flex-col gap-2 pt-2"
                  >
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {sub.heading}
                    </h3>
                    {sub.paragraphs.map((para, spIdx) => (
                      <p
                        key={`${section.id}-sub-${sIdx}-p-${spIdx}`}
                        className="font-body text-body-md text-light-on-surface-variant leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                  </div>
                ))}

                {section.table && (
                  <div className="overflow-x-auto border border-light-outline-variant rounded-md my-2">
                    <table className="w-full text-left border-collapse">
                      {section.table.caption && (
                        <caption className="px-4 py-2.5 text-left font-label text-label-sm text-light-on-surface-variant bg-light-surface-container-low border-b border-light-outline-variant">
                          {section.table.caption}
                        </caption>
                      )}
                      <thead className="bg-brand-black text-brand-white">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th
                              key={header}
                              scope="col"
                              className="px-4 py-3 font-label text-label-sm whitespace-nowrap"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-light-outline-variant bg-light-surface">
                        {section.table.rows.map((row, rIdx) => (
                          <tr key={`${section.id}-row-${rIdx}`}>
                            {row.map((cell, cIdx) => (
                              <td
                                key={`${section.id}-row-${rIdx}-c-${cIdx}`}
                                className={`px-4 py-3 font-body text-body-sm align-top ${
                                  cIdx === 0
                                    ? 'font-label text-light-on-surface'
                                    : 'text-light-on-surface-variant tabular-nums'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {section.image && (
                  <figure className="my-2">
                    <div
                      className={`${
                        section.image.isIsolated
                          ? section.image.backdropClass ?? 'bg-[#D7D9DC]'
                          : 'bg-brand-black'
                      } border border-light-outline-variant rounded-md overflow-hidden aspect-[16/10] w-full`}
                    >
                      <SafeImage
                        src={section.image.src}
                        alt={section.image.alt}
                        fit={section.image.isIsolated ? 'contain' : 'cover'}
                        className={`w-full h-full ${
                          section.image.isIsolated ? 'p-4' : ''
                        }`}
                      />
                    </div>
                    <figcaption className="mt-2 font-body text-body-sm text-light-on-surface-variant">
                      {section.image.caption}
                    </figcaption>
                  </figure>
                )}

                {section.contextualLinks && section.contextualLinks.length > 0 && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                    {section.contextualLinks.map((link) => (
                      <a
                        key={`${section.id}-${link.href}`}
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleInternalLink(link);
                        }}
                        className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Conclusion */}
            <section className="pt-6 border-t border-light-outline-variant flex flex-col gap-3">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Key Takeaways
              </h2>
              {article.conclusion.map((para, idx) => (
                <p
                  key={`conc-${idx}`}
                  className="font-body text-body-md text-light-on-surface-variant leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </section>

            {/* FAQs */}
            {article.faqs.length > 0 && (
              <section
                id="article-faqs"
                className="scroll-mt-28 pt-6 border-t border-light-outline-variant flex flex-col gap-gutter-md"
              >
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Frequently Asked Questions
                </h2>
                <div className="flex flex-col border border-light-outline-variant rounded-md divide-y divide-light-outline-variant overflow-hidden">
                  {article.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question} className="bg-light-surface">
                        <h3>
                          <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-headline text-title-md text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange focus-visible:outline-offset-[-2px]"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-5 h-5 text-light-primary shrink-0 transition-transform duration-state-change ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </h3>
                        {isOpen && (
                          <div className="px-5 pb-4 font-body text-body-md text-light-on-surface-variant leading-relaxed">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* External References */}
            {article.references.length > 0 && (
              <section className="pt-6 border-t border-light-outline-variant flex flex-col gap-3">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Further Reading &amp; Standards References
                </h2>
                <ul className="flex flex-col gap-2 font-body text-body-sm text-light-on-surface-variant">
                  {article.references.map((ref) => (
                    <li key={ref.url}>
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-light-primary hover:underline"
                      >
                        <span>
                          {ref.title} — {ref.publisher}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Author Bio & Social Sharing */}
            <footer className="pt-6 border-t border-light-outline-variant flex flex-col gap-6">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-1">
                <p className="font-label text-label-sm text-light-primary">
                  Written by
                </p>
                <p className="font-headline text-title-md text-light-on-surface">
                  {article.author.name}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {article.author.role} — {article.author.bio}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="font-label text-label-md text-light-on-surface mr-1">
                  Share this guide:
                </span>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-secondary font-label text-label-sm whitespace-nowrap transition-colors duration-state-change"
                >
                  LinkedIn
                </a>
                <a
                  href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-secondary font-label text-label-sm whitespace-nowrap transition-colors duration-state-change"
                >
                  X
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-secondary font-label text-label-sm whitespace-nowrap transition-colors duration-state-change"
                >
                  Facebook
                </a>
                <a
                  href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
                  className="px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-secondary font-label text-label-sm whitespace-nowrap transition-colors duration-state-change"
                >
                  Email
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-secondary font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors duration-state-change"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-light-primary" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </footer>
          </div>
        </div>
      </article>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section
          aria-labelledby="related-products-heading"
          className="bg-light-surface-container-low border-t border-light-outline-variant py-12"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
              <div>
                <h2
                  id="related-products-heading"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  Related Industrial Tools
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                  Explore catalogue equipment referenced in this guide.
                </p>
              </div>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCatalogue();
                }}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
              >
                <span>View Full Catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {relatedProducts.map((product) => (
                <ProductCard
                  key={product.model}
                  product={product}
                  showBrand
                  showSpecs
                  showDescription
                  onViewDetails={onViewProduct}
                  onEnquire={onEnquireProduct}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="bg-light-surface border-t border-light-outline-variant py-12"
        >
          <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-sm">
              <h2
                id="related-articles-heading"
                className="font-headline text-headline-md text-light-on-surface"
              >
                Related Articles
              </h2>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateBlog('all');
                }}
                className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:underline whitespace-nowrap"
              >
                <span>All Knowledge Hub Guides</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
              {relatedArticles.map((related) => (
                <BlogCard
                  key={related.slug}
                  article={related}
                  onReadArticle={onReadArticle}
                  onSelectCategory={(cat) => onNavigateBlog(cat)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterSection onContact={onContact} />
    </div>
  );
}
