import { useCallback, useEffect, useState } from 'react';
import {
  getArticleBySlug,
  getCategoryByQueryParam,
  getCategorySlugFromName,
} from './data/blog';
import {
  FILTERABLE_BRANDS,
  getCategoryById,
  getCategoryBySlug,
  getProductByModel,
  PRODUCTS,
  type BrandName,
  type CategoryId,
  type Product,
} from './data/catalog';
import type { BlogCategory } from './types/blog';
import { initAnalytics, trackPageView } from './utils/analytics';
import { applyPageSeo } from './utils/seo';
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

interface RouteState {
  page: PageRoute;
  model: string;
  category: CategoryId | 'all';
  brand: BrandName | 'all';
  query: string;
  blogSlug: string;
  blogCategory: BlogCategory | 'all';
  blogQuery: string;
  legacyRedirect?: string;
}

function parseSearchParams(search: string): {
  query: string;
  brand: BrandName | 'all';
} {
  const params = new URLSearchParams(search);
  const query = params.get('q')?.trim() ?? '';
  const rawBrand = params.get('brand')?.trim().toUpperCase() ?? '';
  const brand: BrandName | 'all' = FILTERABLE_BRANDS.includes(
    rawBrand as BrandName,
  )
    ? (rawBrand as BrandName)
    : 'all';
  return { query, brand };
}

function parseBlogSearchParams(search: string): {
  blogQuery: string;
  blogCategory: BlogCategory | 'all';
} {
  const params = new URLSearchParams(search);
  return {
    blogQuery: params.get('q')?.trim() ?? '',
    blogCategory: getCategoryByQueryParam(params.get('category')),
  };
}

function parseRouteFromPath(rawPath: string, rawSearch = ''): RouteState {
  const cleaned = rawPath.replace(/^\/+|\/+$/g, '').toLowerCase();
  const { query, brand } = parseSearchParams(rawSearch);
  const { blogQuery, blogCategory } = parseBlogSearchParams(rawSearch);
  const emptyBlog = { blogSlug: '', blogCategory: 'all' as const, blogQuery: '' };

  if (!cleaned || cleaned === 'home' || cleaned === 'categories') {
    return {
      page: 'home',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
      ...emptyBlog,
    };
  }
  if (cleaned === 'blog') {
    return {
      page: 'blog',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
      blogSlug: '',
      blogCategory,
      blogQuery,
    };
  }
  if (cleaned.startsWith('blog/')) {
    const slug = decodeURIComponent(cleaned.slice('blog/'.length)).toLowerCase();
    return {
      page: 'blog-article',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
      blogSlug: slug,
      blogCategory: 'all',
      blogQuery: '',
    };
  }
  if (cleaned === 'products') {
    return {
      page: 'products',
      model: 'PT-DRL-850X',
      category: 'all',
      brand,
      query,
      ...emptyBlog,
    };
  }
  if (cleaned.startsWith('products/')) {
    const segment = decodeURIComponent(cleaned.slice('products/'.length));
    const matchedCategory = getCategoryBySlug(segment);
    if (matchedCategory) {
      return {
        page: 'products',
        model: 'PT-DRL-850X',
        category: matchedCategory.id,
        brand,
        query,
        ...emptyBlog,
      };
    }
    const matchedProduct = PRODUCTS.find(
      (item) => item.model.toLowerCase() === segment.toLowerCase(),
    );
    return {
      page: 'product-details',
      model: matchedProduct?.model ?? (segment.toUpperCase() || 'PT-DRL-850X'),
      category: matchedProduct?.category ?? 'all',
      brand: 'all',
      query: '',
      ...emptyBlog,
    };
  }
  if (cleaned === 'brands') {
    return {
      page: 'brands',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
      ...emptyBlog,
    };
  }
  if (cleaned === 'about-us' || cleaned === 'about') {
    return {
      page: 'about',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
      ...emptyBlog,
      legacyRedirect: cleaned === 'about' ? '/about-us' : undefined,
    };
  }
  if (cleaned === 'contact-us' || cleaned === 'contact') {
    return {
      page: 'contact',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
      ...emptyBlog,
      legacyRedirect: cleaned === 'contact' ? '/contact-us' : undefined,
    };
  }
  return {
    page: 'home',
    model: 'PT-DRL-850X',
    category: 'all',
    brand: 'all',
    query: '',
    ...emptyBlog,
  };
}

function parseCurrentRoute(): RouteState {
  if (window.location.hash.startsWith('#/')) {
    const [hashPath, hashSearch = ''] = window.location.hash.slice(2).split('?');
    return parseRouteFromPath(hashPath, hashSearch ? `?${hashSearch}` : '');
  }
  return parseRouteFromPath(window.location.pathname, window.location.search);
}

function toPath(
  page: PageRoute,
  options?: {
    model?: string;
    category?: CategoryId | 'all';
    brand?: BrandName | 'all';
    query?: string;
    blogSlug?: string;
    blogCategory?: BlogCategory | 'all';
    blogQuery?: string;
  },
): string {
  switch (page) {
    case 'home':
      return '/';
    case 'products': {
      const cat =
        options?.category && options.category !== 'all'
          ? getCategoryById(options.category)
          : undefined;
      const base = cat ? `/products/${cat.slug}` : '/products';
      const params = new URLSearchParams();
      if (options?.query?.trim()) {
        params.set('q', options.query.trim());
      }
      if (options?.brand && options.brand !== 'all') {
        params.set('brand', options.brand);
      }
      const qs = params.toString();
      return qs ? `${base}?${qs}` : base;
    }
    case 'product-details':
      return `/products/${encodeURIComponent(
        (options?.model || 'PT-DRL-850X').toLowerCase(),
      )}`;
    case 'brands':
      return '/brands';
    case 'about':
      return '/about-us';
    case 'blog': {
      const params = new URLSearchParams();
      if (options?.blogCategory && options.blogCategory !== 'all') {
        params.set('category', getCategorySlugFromName(options.blogCategory));
      }
      if (options?.blogQuery?.trim()) {
        params.set('q', options.blogQuery.trim());
      }
      const qs = params.toString();
      return qs ? `/blog?${qs}` : '/blog';
    }
    case 'blog-article':
      return `/blog/${encodeURIComponent(options?.blogSlug || '')}`;
    case 'contact':
      return '/contact-us';
  }
}

export default function App() {
  const initialRoute = parseCurrentRoute();
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedModel, setSelectedModel] = useState<string>(initialRoute.model);

  const [searchQuery, setSearchQuery] = useState(initialRoute.query);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialRoute.category,
  );
  const [selectedBrand, setSelectedBrand] = useState<BrandName | 'all'>(
    initialRoute.brand,
  );
  const [blogSlug, setBlogSlug] = useState(initialRoute.blogSlug);
  const [blogCategory, setBlogCategory] = useState<BlogCategory | 'all'>(
    initialRoute.blogCategory,
  );
  const [blogQuery, setBlogQuery] = useState(initialRoute.blogQuery);
  const [focusSearchToken, setFocusSearchToken] = useState(0);
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null);

  const syncUrl = useCallback(
    (
      page: PageRoute,
      options?: {
        model?: string;
        category?: CategoryId | 'all';
        brand?: BrandName | 'all';
        query?: string;
        blogSlug?: string;
        blogCategory?: BlogCategory | 'all';
        blogQuery?: string;
        hashAnchor?: string;
        replace?: boolean;
      },
    ) => {
      const nextPath =
        toPath(page, options) + (options?.hashAnchor ? `#${options.hashAnchor}` : '');
      const currentFull =
        window.location.pathname + window.location.search + window.location.hash;
      if (currentFull !== nextPath) {
        if (options?.replace) {
          window.history.replaceState(null, '', nextPath);
        } else {
          window.history.pushState(null, '', nextPath);
        }
      }
    },
    [],
  );

  useEffect(() => {
    initAnalytics();

    // Normalize legacy hash routes or old /about, /contact paths cleanly
    if (window.location.hash.startsWith('#/')) {
      const parsed = parseCurrentRoute();
      window.history.replaceState(
        null,
        '',
        toPath(parsed.page, {
          model: parsed.model,
          category: parsed.category,
          brand: parsed.brand,
          query: parsed.query,
          blogSlug: parsed.blogSlug,
          blogCategory: parsed.blogCategory,
          blogQuery: parsed.blogQuery,
        }),
      );
    } else if (initialRoute.legacyRedirect) {
      window.history.replaceState(null, '', initialRoute.legacyRedirect);
    }

    const handlePopState = () => {
      const next = parseCurrentRoute();
      setCurrentPage(next.page);
      setSelectedModel(next.model);
      setSelectedCategory(next.category);
      setSelectedBrand(next.brand);
      setSearchQuery(next.query);
      setBlogSlug(next.blogSlug);
      setBlogCategory(next.blogCategory);
      setBlogQuery(next.blogQuery);
      if (!window.location.hash) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    const activeProduct =
      currentPage === 'product-details'
        ? getProductByModel(selectedModel)
        : undefined;
    const activeCategory =
      currentPage === 'products' && selectedCategory !== 'all'
        ? getCategoryById(selectedCategory)
        : undefined;
    const activeArticle =
      currentPage === 'blog-article' ? getArticleBySlug(blogSlug) : undefined;
    const hasFilterParams =
      (currentPage === 'products' &&
        (Boolean(searchQuery.trim()) || selectedBrand !== 'all')) ||
      (currentPage === 'blog' &&
        (Boolean(blogQuery.trim()) || blogCategory !== 'all'));

    const { title, path } = applyPageSeo(currentPage, {
      product: activeProduct,
      category: activeCategory,
      article: activeArticle,
      hasFilterParams,
    });
    trackPageView(path, title);
  }, [
    currentPage,
    selectedModel,
    selectedCategory,
    selectedBrand,
    searchQuery,
    blogSlug,
    blogCategory,
    blogQuery,
  ]);

  const navigate = useCallback(
    (
      page: PageRoute,
      options?: {
        model?: string;
        category?: CategoryId | 'all';
        brand?: BrandName | 'all';
        query?: string;
        blogSlug?: string;
        blogCategory?: BlogCategory | 'all';
        blogQuery?: string;
      },
    ) => {
      setCurrentPage(page);
      if (options?.model) {
        setSelectedModel(options.model);
      }
      if (options?.blogSlug !== undefined) {
        setBlogSlug(options.blogSlug);
      }
      if (page === 'products') {
        syncUrl(page, {
          category: options?.category ?? selectedCategory,
          brand: options?.brand ?? selectedBrand,
          query: options?.query ?? searchQuery,
        });
      } else if (page === 'blog') {
        syncUrl(page, {
          blogCategory: options?.blogCategory ?? blogCategory,
          blogQuery: options?.blogQuery ?? blogQuery,
        });
      } else if (page === 'blog-article') {
        syncUrl(page, { blogSlug: options?.blogSlug ?? blogSlug });
      } else {
        syncUrl(page, { model: options?.model });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [
      syncUrl,
      selectedCategory,
      selectedBrand,
      searchQuery,
      blogSlug,
      blogCategory,
      blogQuery,
    ],
  );

  const handleNavigateCategories = useCallback(() => {
    setCurrentPage('home');
    syncUrl('home', { hashAnchor: 'categories' });
    window.setTimeout(() => {
      const section = document.getElementById('categories');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  }, [syncUrl]);

  const handleQuickSearch = useCallback(() => {
    setCurrentPage('products');
    syncUrl('products', {
      category: selectedCategory,
      brand: selectedBrand,
      query: searchQuery,
    });
    setFocusSearchToken((token) => token + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [syncUrl, selectedCategory, selectedBrand, searchQuery]);

  const handleSelectCategory = useCallback(
    (category: CategoryId) => {
      setSearchQuery('');
      setSelectedBrand('all');
      setSelectedCategory(category);
      navigate('products', { category, brand: 'all', query: '' });
    },
    [navigate],
  );

  const handleCategoryChange = useCallback(
    (category: CategoryId | 'all') => {
      setSelectedCategory(category);
      syncUrl('products', {
        category,
        brand: selectedBrand,
        query: searchQuery,
        replace: false,
      });
    },
    [syncUrl, selectedBrand, searchQuery],
  );

  const handleBrandChange = useCallback(
    (brand: BrandName | 'all') => {
      setSelectedBrand(brand);
      syncUrl('products', {
        category: selectedCategory,
        brand,
        query: searchQuery,
        replace: true,
      });
    },
    [syncUrl, selectedCategory, searchQuery],
  );

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearchQuery(value);
      syncUrl('products', {
        category: selectedCategory,
        brand: selectedBrand,
        query: value,
        replace: true,
      });
    },
    [syncUrl, selectedCategory, selectedBrand],
  );

  const handleFilterBrandInCatalogue = useCallback(
    (brand: BrandName) => {
      setSearchQuery('');
      setSelectedCategory('all');
      setSelectedBrand(brand);
      navigate('products', { category: 'all', brand, query: '' });
    },
    [navigate],
  );

  const handleSelectBrandFromHome = useCallback(
    (brand?: BrandName) => {
      if (brand && FILTERABLE_BRANDS.includes(brand)) {
        handleFilterBrandInCatalogue(brand);
      } else {
        navigate('brands');
      }
    },
    [handleFilterBrandInCatalogue, navigate],
  );

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    syncUrl('products', { category: 'all', brand: 'all', query: '' });
  }, [syncUrl]);

  const handleViewProduct = useCallback(
    (model: string) => {
      navigate('product-details', { model });
    },
    [navigate],
  );

  const handleEnquireProduct = useCallback(
    (product: Product) => {
      setEnquiryProduct(product);
      navigate('contact');
    },
    [navigate],
  );

  const handleGeneralEnquiry = useCallback(() => {
    setEnquiryProduct(null);
    navigate('contact');
  }, [navigate]);

  const handleExploreAllProducts = useCallback(() => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
    navigate('products', { category: 'all', brand: 'all', query: '' });
  }, [navigate]);

  const handleNavigateBlog = useCallback(
    (category: BlogCategory | 'all' = 'all') => {
      setBlogQuery('');
      setBlogCategory(category);
      navigate('blog', { blogCategory: category, blogQuery: '' });
    },
    [navigate],
  );

  const handleBlogCategoryChange = useCallback(
    (category: BlogCategory | 'all') => {
      setBlogCategory(category);
      syncUrl('blog', { blogCategory: category, blogQuery, replace: false });
    },
    [syncUrl, blogQuery],
  );

  const handleBlogQueryChange = useCallback(
    (query: string) => {
      setBlogQuery(query);
      syncUrl('blog', { blogCategory, blogQuery: query, replace: true });
    },
    [syncUrl, blogCategory],
  );

  const handleReadArticle = useCallback(
    (slug: string) => {
      setBlogSlug(slug);
      navigate('blog-article', { blogSlug: slug });
    },
    [navigate],
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentPage={currentPage}
        onNavigate={(page) => {
          if (page === 'products') handleExploreAllProducts();
          else if (page === 'blog') handleNavigateBlog('all');
          else navigate(page);
        }}
        onQuickSearch={handleQuickSearch}
        onEnquireNow={handleGeneralEnquiry}
      />

      <main className="flex-1 flex flex-col">
        {currentPage === 'home' && (
          <HomePage
            onExploreProducts={handleExploreAllProducts}
            onSelectCategory={handleSelectCategory}
            onSelectBrand={handleSelectBrandFromHome}
            onViewProduct={handleViewProduct}
            onEnquireProduct={handleEnquireProduct}
            onContact={handleGeneralEnquiry}
          />
        )}

        {currentPage === 'products' && (
          <CataloguePage
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            focusSearchToken={focusSearchToken}
            onNavigateHome={() => navigate('home')}
            onSearchChange={handleSearchChange}
            onCategoryChange={handleCategoryChange}
            onBrandChange={handleBrandChange}
            onResetFilters={handleResetFilters}
            onViewProduct={handleViewProduct}
            onEnquireProduct={handleEnquireProduct}
          />
        )}

        {currentPage === 'product-details' && (
          <ProductDetailsPage
            model={selectedModel}
            onNavigateHome={() => navigate('home')}
            onNavigateCatalogue={handleExploreAllProducts}
            onSelectCategory={handleSelectCategory}
            onViewProduct={handleViewProduct}
            onEnquireProduct={handleEnquireProduct}
          />
        )}

        {currentPage === 'brands' && (
          <BrandsPage
            onFilterBrandInCatalogue={handleFilterBrandInCatalogue}
            onViewProduct={handleViewProduct}
            onEnquireProduct={handleEnquireProduct}
            onContact={handleGeneralEnquiry}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onExploreProducts={handleExploreAllProducts}
            onContact={handleGeneralEnquiry}
          />
        )}

        {currentPage === 'blog' && (
          <BlogPage
            initialCategory={blogCategory}
            initialQuery={blogQuery}
            onCategoryChange={handleBlogCategoryChange}
            onQueryChange={handleBlogQueryChange}
            onReadArticle={handleReadArticle}
            onNavigateHome={() => navigate('home')}
            onContact={handleGeneralEnquiry}
          />
        )}

        {currentPage === 'blog-article' && (
          <BlogArticlePage
            slug={blogSlug}
            onNavigateHome={() => navigate('home')}
            onNavigateBlog={handleNavigateBlog}
            onReadArticle={handleReadArticle}
            onNavigateCatalogue={handleExploreAllProducts}
            onSelectCategory={handleSelectCategory}
            onViewProduct={handleViewProduct}
            onEnquireProduct={handleEnquireProduct}
            onContact={handleGeneralEnquiry}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            enquiryProduct={enquiryProduct}
            onClearEnquiryProduct={() => setEnquiryProduct(null)}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) => {
          if (page === 'products') handleExploreAllProducts();
          else if (page === 'blog') handleNavigateBlog('all');
          else navigate(page);
        }}
        onNavigateCategories={handleNavigateCategories}
        onNavigateBlogCategory={handleNavigateBlog}
      />
    </div>
  );
}
