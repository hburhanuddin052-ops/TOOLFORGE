import {
  IMAGES,
  PRODUCTS,
  getCategoryById,
  productMatchesCategory,
  type CategoryInfo,
  type Product,
} from '../data/catalog';
import type { PageRoute } from '../components/Header';

interface SeoMeta {
  title: string;
  description: string;
  canonicalPath: string;
  ogType: 'website' | 'product';
  ogImage: string;
  ogImageAlt: string;
  robots: string;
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
    logo: `${origin}/brand/toolforge-icon-512.png`,
    description:
      'Industrial power tools, hardware, and workshop equipment supplier for professional trades, fabrication facilities, and maintenance teams.',
  };
}

function buildSeoMeta(
  page: PageRoute,
  options?: {
    product?: Product;
    category?: CategoryInfo;
    hasFilterParams?: boolean;
  },
): SeoMeta {
  const origin = getCanonicalOrigin();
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
                name: `${activeCategory.name} — ToolForge`,
                description: activeCategory.seoDescription,
                url: categoryUrl,
                mainEntity: {
                  '@type': 'ItemList',
                  numberOfItems: matchingProducts.length,
                  itemListElement: matchingProducts.map((item, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 1,
                    name: `${item.name} (${item.model})`,
                    url: `${origin}/products/${item.model.toLowerCase()}`,
                  })),
                },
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
              name: 'ToolForge Power Tools Catalogue',
              description:
                'Complete catalogue of industrial power tools, welding equipment, and precision consumables.',
              url: `${origin}/products`,
              mainEntity: {
                '@type': 'ItemList',
                numberOfItems: PRODUCTS.length,
                itemListElement: PRODUCTS.map((item, idx) => ({
                  '@type': 'ListItem',
                  position: idx + 1,
                  name: `${item.name} (${item.model})`,
                  url: `${origin}/products/${item.model.toLowerCase()}`,
                })),
              },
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
            {
              '@type': 'Product',
              name: target.name,
              sku: target.model,
              mpn: target.model,
              category: category?.name ?? target.category,
              brand: {
                '@type': 'Brand',
                name: target.brand,
              },
              description: target.detailDescription,
              image: [imageUrl],
              url: `${origin}${path}`,
              additionalProperty: target.specs.map((spec) => ({
                '@type': 'PropertyValue',
                name: spec.label,
                value: spec.value,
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
              name: 'Industrial Brands — ToolForge',
              description:
                'Industrial power tool and accessory brands supplied by ToolForge.',
              url: `${origin}/brands`,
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

export function applyPageSeo(
  page: PageRoute,
  options?: {
    product?: Product;
    category?: CategoryInfo;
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
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  setMetaTag('name', 'twitter:image', meta.ogImage);
  setMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);
  setCanonical(fullUrl);
  setDynamicJsonLd(meta.jsonLd);

  return { title: meta.title, path: meta.canonicalPath };
}
