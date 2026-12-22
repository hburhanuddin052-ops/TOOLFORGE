import {
  BLOG_HERO_ALT,
  BLOG_HERO_IMAGE,
  getCategorySlugFromName,
  getPublishedArticles,
} from '../data/blog';
import {
  BRANDS,
  IMAGES,
  PRODUCTS,
  getCategoryById,
  productMatchesCategory,
  type CategoryInfo,
  type Product,
} from '../data/catalog';
import type { BlogArticle } from '../types/blog';
import type { PageRoute } from '../components/Header';

export interface SeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'product' | 'article';
  ogImage: string;
  ogImageAlt: string;
  robots: string;
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd: Record<string, unknown>;
}

const FALLBACK_PUBLIC_ORIGIN = 'https://yourdomain.com';

function normalizeOrigin(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (
    !trimmed ||
    trimmed === 'MY_APP_URL' ||
    trimmed.includes('localhost') ||
    trimmed.includes('127.0.0.1') ||
    trimmed.includes('[::1]')
  ) {
    return null;
  }
  try {
    return new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`).origin;
  } catch {
    return null;
  }
}

export function getCanonicalOrigin(): string {
  const envOrigin = normalizeOrigin(
    import.meta.env.VITE_SITE_URL as string | undefined,
  );
  if (envOrigin) return envOrigin;

  if (typeof window !== 'undefined') {
    const runtimeOrigin = normalizeOrigin(window.location?.origin);
    if (runtimeOrigin) return runtimeOrigin;
  }
  return FALLBACK_PUBLIC_ORIGIN;
}

function toAbsoluteUrl(pathOrUrl: string, origin: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${normalizedPath}`;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setDynamicJsonLd(payload: Record<string, unknown>) {
  const id = 'dynamic-page-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

function buildWebsiteSchema(origin: string) {
  return {
    '@type': 'WebSite',
    '@id': `${origin}/#website`,
    name: 'ToolForge',
    url: `${origin}/`,
    description:
      'Industrial power tools catalogue featuring drilling machines, angle grinders, rotary hammers, demolition breakers, welding equipment, and workshop accessories.',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}/products?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

function buildOrganizationSchema(origin: string) {
  return {
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: 'ToolForge',
    slogan: 'Power. Precision. Performance.',
    url: `${origin}/`,
    image: `${origin}${IMAGES.heroAction}`,
    logo: {
      '@type': 'ImageObject',
      url: `${origin}/brand/toolforge-icon-512.png`,
      width: 512,
      height: 512,
      caption: 'ToolForge',
    },
    knowsAbout: [
      'Industrial Power Tools',
      'Drilling Machines',
      'Angle Grinders',
      'Rotary Hammers',
      'Demolition Hammers',
      'Circular Saws',
      'Cutting Machines',
      'Welding Machines',
    ],
    description:
      'Industrial power tools, hardware, and workshop equipment supplier for professional trades, fabrication facilities, and maintenance teams.',
  };
}

export function buildSeoMeta(
  page: PageRoute,
  options?: {
    product?: Product;
    category?: CategoryInfo;
    article?: BlogArticle;
    hasFilterParams?: boolean;
    originOverride?: string;
  },
): SeoMeta {
  const origin = normalizeOrigin(options?.originOverride) ?? getCanonicalOrigin();
  const defaultImage = toAbsoluteUrl(IMAGES.heroAction, origin);
  const defaultImageAlt =
    'Industrial fabricator operating a heavy-duty angle grinder in a workshop';
  const robots = options?.hasFilterParams ? 'noindex, follow' : 'index, follow';

  switch (page) {
    case 'home':
      return {
        title: 'ToolForge — Industrial Power Tools Catalogue',
        description:
          'Browse industrial drilling machines, angle grinders, rotary hammers, demolition breakers, welding units, and power tool accessories for professional workshops.',
        canonicalPath: '/',
        ogType: 'website',
        ogImage: defaultImage,
        ogImageAlt: defaultImageAlt,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            buildWebsiteSchema(origin),
          ],
        },
      };

    case 'products': {
      const activeCategory = options?.category;
      if (activeCategory) {
        const categoryUrl = `${origin}/products/${activeCategory.slug}`;
        const matchingProducts = PRODUCTS.filter((item) =>
          productMatchesCategory(item, activeCategory.id),
        );
        return {
          title: activeCategory.seoTitle,
          description: activeCategory.seoDescription,
          canonicalPath: `/products/${activeCategory.slug}`,
          ogType: 'website',
          ogImage: toAbsoluteUrl(activeCategory.image, origin),
          ogImageAlt: activeCategory.imageAlt,
          robots,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              buildOrganizationSchema(origin),
              {
                '@type': 'CollectionPage',
                '@id': `${categoryUrl}#collection`,
                name: `${activeCategory.name} — ToolForge`,
                description: activeCategory.seoDescription,
                url: categoryUrl,
                mainEntity: {
                  '@id': `${categoryUrl}#itemlist`,
                },
              },
              {
                '@type': 'ItemList',
                '@id': `${categoryUrl}#itemlist`,
                name: activeCategory.name,
                numberOfItems: matchingProducts.length,
                itemListElement: matchingProducts.map((item, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  name: `${item.name} (${item.model})`,
                  url: `${origin}/products/${item.model.toLowerCase()}`,
                })),
              },
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: `${origin}/`,
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Products',
                    item: `${origin}/products`,
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: activeCategory.name,
                    item: categoryUrl,
                  },
                ],
              },
            ],
          },
        };
      }

      return {
        title: 'Power Tools Catalogue — ToolForge Industrial Gear',
        description:
          'Search and filter industrial drilling machines, angle grinders, rotary hammers, circular saws, impact wrenches, welders, and carbide accessories.',
        canonicalPath: '/products',
        ogType: 'website',
        ogImage: defaultImage,
        ogImageAlt: defaultImageAlt,
        robots,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            {
              '@type': 'CollectionPage',
              '@id': `${origin}/products#collection`,
              name: 'ToolForge Power Tools Catalogue',
              description:
                'Complete catalogue of industrial power tools, welding equipment, and precision consumables.',
              url: `${origin}/products`,
              mainEntity: {
                '@id': `${origin}/products#itemlist`,
              },
            },
            {
              '@type': 'ItemList',
              '@id': `${origin}/products#itemlist`,
              name: 'ToolForge Power Tools Catalogue',
              numberOfItems: PRODUCTS.length,
              itemListElement: PRODUCTS.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: `${item.name} (${item.model})`,
                url: `${origin}/products/${item.model.toLowerCase()}`,
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Products',
                  item: `${origin}/products`,
                },
              ],
            },
          ],
        },
      };
    }

    case 'product-details': {
      const target = options?.product ?? PRODUCTS[0];
      const category = getCategoryById(target.category);
      const path = `/products/${target.model.toLowerCase()}`;
      const imageUrl = toAbsoluteUrl(target.image, origin);
      const rawDescription = `${target.brand} ${target.name} (${target.model}): ${target.keySpecSummary}. ${target.shortDescription}`;
      const compactDescription = `${target.name} (${target.model}) — ${target.keySpecSummary}. ${target.shortDescription}`;
      const description =
        rawDescription.length <= 160
          ? rawDescription
          : compactDescription.length <= 160
            ? compactDescription
            : `${compactDescription
                .slice(0, 157)
                .replace(/[\s,.;:—-]+[^\s,.;:—-]*$/, '')
                .replace(/[\s,.;:—-]+$/, '')}…`;

      return {
        title: `${target.name} ${target.model} — ToolForge`,
        description,
        canonicalPath: path,
        ogType: 'product',
        ogImage: imageUrl,
        ogImageAlt: target.imageAlt,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            {
              '@type': 'ItemPage',
              '@id': `${origin}${path}#webpage`,
              name: `${target.name} (${target.model})`,
              description: target.detailDescription,
              url: `${origin}${path}`,
              image: [imageUrl],
              primaryImageOfPage: {
                '@type': 'ImageObject',
                url: imageUrl,
                caption: target.imageAlt,
              },
              publisher: {
                '@id': `${origin}/#organization`,
              },
              inLanguage: 'en',
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Products',
                  item: `${origin}/products`,
                },
                ...(category
                  ? [
                      {
                        '@type': 'ListItem',
                        position: 3,
                        name: category.name,
                        item: `${origin}/products/${category.slug}`,
                      },
                      {
                        '@type': 'ListItem',
                        position: 4,
                        name: target.model,
                        item: `${origin}${path}`,
                      },
                    ]
                  : [
                      {
                        '@type': 'ListItem',
                        position: 3,
                        name: target.model,
                        item: `${origin}${path}`,
                      },
                    ]),
              ],
            },
          ],
        },
      };
    }

    case 'brands':
      return {
        title: 'Industrial Power Tool Brands — ToolForge',
        description:
          'Explore industrial tool brands at ToolForge including KRONOS, FORGEWORK, VOLTARC, TITANBLADE, STEELCORE, and APEXWELD equipment lines.',
        canonicalPath: '/brands',
        ogType: 'website',
        ogImage: defaultImage,
        ogImageAlt: defaultImageAlt,
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            {
              '@type': 'WebPage',
              '@id': `${origin}/brands#webpage`,
              name: 'Industrial Brands — ToolForge',
              description:
                'Industrial power tool and accessory brands supplied by ToolForge.',
              url: `${origin}/brands`,
              mainEntity: {
                '@id': `${origin}/brands#itemlist`,
              },
            },
            {
              '@type': 'ItemList',
              '@id': `${origin}/brands#itemlist`,
              name: 'Industrial Power Tool Brands',
              numberOfItems: BRANDS.length,
              itemListElement: BRANDS.map((brand, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: brand.fullName,
                url: brand.hasCatalogueFilter
                  ? `${origin}/products?brand=${brand.name}`
                  : `${origin}/brands`,
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Brands',
                  item: `${origin}/brands`,
                },
              ],
            },
          ],
        },
      };

    case 'about':
      return {
        title: 'About ToolForge — Power. Precision. Performance.',
        description:
          'Learn how ToolForge supplies industrial power tools, hardware, and workshop equipment for contractors, fabrication floors, and maintenance teams.',
        canonicalPath: '/about-us',
        ogType: 'website',
        ogImage: toAbsoluteUrl(IMAGES.aboutWorkshop, origin),
        ogImageAlt:
          'Precision industrial power tools organized on steel shelving',
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            {
              '@type': 'AboutPage',
              name: 'About ToolForge',
              description:
                'Industrial power tool supplier focused on power, precision, performance, and direct technical accountability.',
              url: `${origin}/about-us`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'About Us',
                  item: `${origin}/about-us`,
                },
              ],
            },
          ],
        },
      };

    case 'blog': {
      const publishedArticles = getPublishedArticles();
      return {
        title: 'ToolForge Knowledge Hub — Power Tool Guides & Tips',
        description:
          'Read practical industrial power tool guides, how-to tutorials, safety checklists, maintenance advice, and buying comparisons from the ToolForge Knowledge Hub.',
        canonicalPath: '/blog',
        ogType: 'website',
        ogImage: toAbsoluteUrl(BLOG_HERO_IMAGE, origin),
        ogImageAlt: BLOG_HERO_ALT,
        robots,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            {
              '@type': 'Blog',
              '@id': `${origin}/blog#blog`,
              name: 'ToolForge Knowledge Hub',
              description:
                'Expert guides, practical tips and insights about professional power tools.',
              url: `${origin}/blog`,
              publisher: {
                '@id': `${origin}/#organization`,
              },
              mainEntity: {
                '@id': `${origin}/blog#itemlist`,
              },
              blogPost: publishedArticles.map((item) => ({
                '@type': 'BlogPosting',
                headline: item.title,
                url: `${origin}/blog/${item.slug}`,
                datePublished: item.publishedAt,
                dateModified: item.updatedAt ?? item.publishedAt,
                image: toAbsoluteUrl(item.featuredImage, origin),
              })),
            },
            {
              '@type': 'ItemList',
              '@id': `${origin}/blog#itemlist`,
              name: 'ToolForge Knowledge Hub Articles',
              numberOfItems: publishedArticles.length,
              itemListElement: publishedArticles.map((item, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: item.title,
                url: `${origin}/blog/${item.slug}`,
              })),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Blog',
                  item: `${origin}/blog`,
                },
              ],
            },
          ],
        },
      };
    }

    case 'blog-article': {
      const article = options?.article;
      if (!article) {
        return {
          title: 'Article Not Found — ToolForge Knowledge Hub',
          description:
            'The requested article could not be found. Browse all published power tool guides in the ToolForge Knowledge Hub.',
          canonicalPath: '/blog',
          ogType: 'website',
          ogImage: toAbsoluteUrl(BLOG_HERO_IMAGE, origin),
          ogImageAlt: BLOG_HERO_ALT,
          robots: 'noindex, follow',
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [buildOrganizationSchema(origin)],
          },
        };
      }

      const articlePath = `/blog/${article.slug}`;
      const articleUrl = `${origin}${articlePath}`;
      const imageUrl = toAbsoluteUrl(article.featuredImage, origin);

      return {
        title: article.seoTitle,
        description: article.metaDescription,
        canonicalPath: articlePath,
        ogType: 'article',
        ogImage: imageUrl,
        ogImageAlt: article.featuredImageAlt,
        robots: article.status === 'published' ? 'index, follow' : 'noindex, nofollow',
        publishedTime: article.publishedAt,
        modifiedTime: article.updatedAt ?? article.publishedAt,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            buildOrganizationSchema(origin),
            {
              '@type': 'BlogPosting',
              '@id': `${articleUrl}#article`,
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': articleUrl,
              },
              headline: article.title,
              description: article.metaDescription,
              image: [imageUrl],
              datePublished: article.publishedAt,
              dateModified: article.updatedAt ?? article.publishedAt,
              author: {
                '@type': 'Organization',
                name: article.author.name,
                url: `${origin}/about-us`,
              },
              publisher: {
                '@id': `${origin}/#organization`,
              },
              articleSection: article.category,
              keywords: [article.primaryKeyword, ...article.secondaryKeywords].join(', '),
              url: articleUrl,
              isAccessibleForFree: true,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Blog',
                  item: `${origin}/blog`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: article.category,
                  item: `${origin}/blog?category=${getCategorySlugFromName(article.category)}`,
                },
                {
                  '@type': 'ListItem',
                  position: 4,
                  name: article.title,
                  item: articleUrl,
                },
              ],
            },
          ],
        },
      };
    }

    case 'contact':
      return {
        title: 'Contact Us & Tool Enquiries — ToolForge',
        description:
          'Request industrial power tool quotes, bulk pricing, technical specifications, or spare-parts support directly from the ToolForge sales desk.',
        canonicalPath: '/contact-us',
        ogType: 'website',
        ogImage: toAbsoluteUrl(IMAGES.workbenchTools, origin),
        ogImageAlt:
          'ToolForge industrial equipment desk and brushed-steel workbench',
        robots: 'index, follow',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              name: 'Contact ToolForge',
              url: `${origin}/contact-us`,
              mainEntity: buildOrganizationSchema(origin),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${origin}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Contact Us',
                  item: `${origin}/contact-us`,
                },
              ],
            },
          ],
        },
      };
  }
}

function removeMetaTag(attr: 'name' | 'property', key: string) {
  const existing = document.head.querySelector<HTMLMetaElement>(
    `meta[${attr}="${key}"]`,
  );
  if (existing) {
    existing.remove();
  }
}

export function applyPageSeo(
  page: PageRoute,
  options?: {
    product?: Product;
    category?: CategoryInfo;
    article?: BlogArticle;
    hasFilterParams?: boolean;
  },
): { title: string; path: string } {
  const meta = buildSeoMeta(page, options);
  const fullUrl = `${getCanonicalOrigin()}${meta.canonicalPath}`;

  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'robots', meta.robots);
  setMetaTag('property', 'og:type', meta.ogType);
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', fullUrl);
  setMetaTag('property', 'og:image', meta.ogImage);
  setMetaTag('property', 'og:image:alt', meta.ogImageAlt);
  if (meta.publishedTime) {
    setMetaTag('property', 'article:published_time', meta.publishedTime);
  } else {
    removeMetaTag('property', 'article:published_time');
  }
  if (meta.modifiedTime) {
    setMetaTag('property', 'article:modified_time', meta.modifiedTime);
  } else {
    removeMetaTag('property', 'article:modified_time');
  }
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', meta.ogImage);
  setMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);
  setCanonical(fullUrl);
  setDynamicJsonLd(meta.jsonLd);

  return { title: meta.title, path: meta.canonicalPath };
}
