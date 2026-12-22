import { renderToString } from 'react-dom/server';
import { getPublishedArticles } from './data/blog';
import { CATEGORIES, PRODUCTS, type CategoryInfo, type Product } from './data/catalog';
import type { BlogArticle } from './types/blog';
import { buildSeoMeta, type SeoMeta } from './utils/seo';
import { Footer } from './components/Footer';
import { Header, type PageRoute } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogPage } from './pages/BlogPage';
import { BrandsPage } from './pages/BrandsPage';
import { CataloguePage } from './pages/CataloguePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';

export interface PrerenderRoute {
  path: string;
  page: PageRoute;
  category?: CategoryInfo;
  product?: Product;
  article?: BlogArticle;
}

export function getAllPrerenderRoutes(): PrerenderRoute[] {
  const routes: PrerenderRoute[] = [
    { path: '/', page: 'home' },
    { path: '/products', page: 'products' },
    ...CATEGORIES.map((category) => ({
      path: `/products/${category.slug}`,
      page: 'products' as const,
      category,
    })),
    ...PRODUCTS.map((product) => ({
      path: `/products/${product.model.toLowerCase()}`,
      page: 'product-details' as const,
      product,
    })),
    { path: '/brands', page: 'brands' },
    { path: '/about-us', page: 'about' },
    { path: '/blog', page: 'blog' },
    ...getPublishedArticles().map((article) => ({
      path: `/blog/${article.slug}`,
      page: 'blog-article' as const,
      article,
    })),
    { path: '/contact-us', page: 'contact' },
  ];

  return routes;
}

const noop = () => {};

export function renderRoute(
  route: PrerenderRoute,
  origin: string,
): { html: string; meta: SeoMeta } {
  const meta = buildSeoMeta(route.page, {
    category: route.category,
    product: route.product,
    article: route.article,
    originOverride: origin,
  });

  const mainContent = (() => {
    switch (route.page) {
      case 'home':
        return (
          <HomePage
            onExploreProducts={noop}
            onSelectCategory={noop}
            onSelectBrand={noop}
            onViewProduct={noop}
            onEnquireProduct={noop}
            onContact={noop}
          />
        );
      case 'products':
        return (
          <CataloguePage
            searchQuery=""
            selectedCategory={route.category?.id ?? 'all'}
            selectedBrand="all"
            focusSearchToken={0}
            onNavigateHome={noop}
            onSearchChange={noop}
            onCategoryChange={noop}
            onBrandChange={noop}
            onResetFilters={noop}
            onViewProduct={noop}
            onEnquireProduct={noop}
          />
        );
      case 'product-details':
        return (
          <ProductDetailsPage
            model={route.product?.model ?? PRODUCTS[0].model}
            onNavigateHome={noop}
            onNavigateCatalogue={noop}
            onSelectCategory={noop}
            onViewProduct={noop}
            onEnquireProduct={noop}
          />
        );
      case 'brands':
        return (
          <BrandsPage
            onFilterBrandInCatalogue={noop}
            onViewProduct={noop}
            onEnquireProduct={noop}
            onContact={noop}
          />
        );
      case 'about':
        return <AboutPage onExploreProducts={noop} onContact={noop} />;
      case 'blog':
        return (
          <BlogPage
            initialCategory="all"
            initialQuery=""
            onCategoryChange={noop}
            onQueryChange={noop}
            onReadArticle={noop}
            onNavigateHome={noop}
            onContact={noop}
          />
        );
      case 'blog-article':
        return (
          <BlogArticlePage
            slug={route.article?.slug ?? ''}
            onNavigateHome={noop}
            onNavigateBlog={noop}
            onReadArticle={noop}
            onNavigateCatalogue={noop}
            onSelectCategory={noop}
            onViewProduct={noop}
            onEnquireProduct={noop}
            onContact={noop}
          />
        );
      case 'contact':
        return (
          <ContactPage enquiryProduct={null} onClearEnquiryProduct={noop} />
        );
    }
  })();

  const html = renderToString(
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentPage={route.page}
        onNavigate={noop}
        onQuickSearch={noop}
        onEnquireNow={noop}
      />
      <main className="flex-1 flex flex-col">{mainContent}</main>
      <Footer
        onNavigate={noop}
        onNavigateCategories={noop}
        onNavigateBlogCategory={noop}
      />
    </div>,
  );

  return { html, meta };
}
