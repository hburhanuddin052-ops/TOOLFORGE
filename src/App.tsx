import { useCallback, useEffect, useState } from 'react';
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
import { initAnalytics, trackPageView } from './utils/analytics';
import { applyPageSeo } from './utils/seo';
import { Footer } from './components/Footer';
import { Header, type PageRoute } from './components/Header';
import { AboutPage } from './pages/AboutPage';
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

function parseRouteFromPath(rawPath: string, rawSearch = ''): RouteState {
  const cleaned = rawPath.replace(/^\/+|\/+$/g, '').toLowerCase();
  const { query, brand } = parseSearchParams(rawSearch);

  if (!cleaned || cleaned === 'home' || cleaned === 'categories') {
    return {
      page: 'home',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
    };
  }
  if (cleaned === 'products') {
    return {
      page: 'products',
      model: 'PT-DRL-850X',
      category: 'all',
      brand,
      query,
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
    };
  }
  if (cleaned === 'brands') {
    return {
      page: 'brands',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
    };
  }
  if (cleaned === 'about-us' || cleaned === 'about') {
    return {
      page: 'about',
      model: 'PT-DRL-850X',
      category: 'all',
      brand: 'all',
      query: '',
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
      legacyRedirect: cleaned === 'contact' ? '/contact-us' : undefined,
    };
  }
  return {
    page: 'home',
    model: 'PT-DRL-850X',
    category: 'all',
    brand: 'all',
    query: '',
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
    const hasFilterParams =
      currentPage === 'products' &&
      (Boolean(searchQuery.trim()) || selectedBrand !== 'all');

    const { title, path } = applyPageSeo(currentPage, {
      product: activeProduct,
      category: activeCategory,
      hasFilterParams,
    });
    trackPageView(path, title);
  }, [currentPage, selectedModel, selectedCategory, selectedBrand, searchQuery]);

  const navigate = useCallback(
    (
      page: PageRoute,
      options?: {
        model?: string;
        category?: CategoryId | 'all';
        brand?: BrandName | 'all';
        query?: string;
      },
    ) => {
      setCurrentPage(page);
      if (options?.model) {
        setSelectedModel(options.model);
      }
      if (page === 'products') {
        syncUrl(page, {
          category: options?.category ?? selectedCategory,
          brand: options?.brand ?? selectedBrand,
          query: options?.query ?? searchQuery,
        });
      } else {
        syncUrl(page, { model: options?.model });
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncUrl, selectedCategory, selectedBrand, searchQuery],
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

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        currentPage={currentPage}
        onNavigate={(page) =>
          page === 'products' ? handleExploreAllProducts() : navigate(page)
        }
        onNavigateCategories={handleNavigateCategories}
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

        {currentPage === 'contact' && (
          <ContactPage
            enquiryProduct={enquiryProduct}
            onClearEnquiryProduct={() => setEnquiryProduct(null)}
          />
        )}
      </main>

      <Footer
        onNavigate={(page) =>
          page === 'products' ? handleExploreAllProducts() : navigate(page)
        }
        onNavigateCategories={handleNavigateCategories}
      />
    </div>
  );
}
