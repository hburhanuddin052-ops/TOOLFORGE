import { useEffect, useMemo, useRef } from 'react';
import { Search } from 'lucide-react';
import {
  CATEGORIES,
  FILTERABLE_BRANDS,
  getCategoryById,
  productMatchesCategory,
  PRODUCTS,
  type BrandName,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

interface CataloguePageProps {
  searchQuery: string;
  selectedCategory: CategoryId | 'all';
  selectedBrand: BrandName | 'all';
  focusSearchToken: number;
  onNavigateHome: () => void;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: CategoryId | 'all') => void;
  onBrandChange: (value: BrandName | 'all') => void;
  onResetFilters: () => void;
  onViewProduct: (model: string) => void;
  onEnquireProduct: (product: Product) => void;
}

export function CataloguePage({
  searchQuery,
  selectedCategory,
  selectedBrand,
  focusSearchToken,
  onNavigateHome,
  onSearchChange,
  onCategoryChange,
  onBrandChange,
  onResetFilters,
  onViewProduct,
  onEnquireProduct,
}: CataloguePageProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);
  const activeCategoryInfo =
    selectedCategory !== 'all' ? getCategoryById(selectedCategory) : undefined;

  useEffect(() => {
    if (focusSearchToken > 0) {
      searchInputRef.current?.focus();
    }
  }, [focusSearchToken]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = productMatchesCategory(product, selectedCategory);
      const matchesBrand =
        selectedBrand === 'all' || product.brand === selectedBrand;
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.model.toLowerCase().includes(q) ||
        product.brand.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesBrand && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedBrand]);

  return (
    <div className="bg-light-surface-container-low flex-1">
      {/* Catalogue Header & Search */}
      <section className="bg-light-surface border-b border-light-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-gutter-xs font-body text-body-sm text-light-on-surface-variant mb-gutter-xs"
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
              {activeCategoryInfo ? (
                <>
                  <a
                    href="/products"
                    onClick={(e) => {
                      e.preventDefault();
                      onCategoryChange('all');
                    }}
                    className="hover:text-light-primary transition-colors duration-state-change"
                  >
                    Products
                  </a>
                  <span aria-hidden="true">/</span>
                  <span className="text-light-on-surface font-label">
                    {activeCategoryInfo.name}
                  </span>
                </>
              ) : (
                <span className="text-light-on-surface font-label">
                  Products
                </span>
              )}
            </nav>
            <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
              {activeCategoryInfo ? 'Equipment Category' : 'Industrial Equipment'}
            </p>
            <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              {activeCategoryInfo ? activeCategoryInfo.name : 'Products Catalogue'}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs max-w-prose">
              {activeCategoryInfo
                ? activeCategoryInfo.seoIntro
                : 'Search by product name or model number, or filter by equipment category and brand.'}
            </p>
          </div>

          <div className="w-full lg:w-96">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Search products
              </span>
              <div className="relative flex items-center">
                <Search
                  className="w-4 h-4 absolute left-3 text-light-on-surface-variant pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search name or model (e.g. PT-DRL)"
                  className="w-full rounded border border-light-outline-variant bg-light-surface pl-10 pr-gutter-md py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </label>
          </div>
        </div>
      </section>

      {/* Filters + Product Grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface uppercase">
                Filters
              </h2>
              <button
                type="button"
                onClick={onResetFilters}
                className="font-label text-label-md text-light-primary hover:underline cursor-pointer whitespace-nowrap"
              >
                Reset All
              </button>
            </div>

            {/* Category Filter */}
            <fieldset className="flex flex-col gap-gutter-sm">
              <legend className="font-label text-label-md text-light-on-surface-variant uppercase mb-gutter-xs">
                Category
              </legend>
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="radio"
                  name="category"
                  value="all"
                  checked={selectedCategory === 'all'}
                  onChange={() => onCategoryChange('all')}
                  className="accent-brand-orange w-4 h-4 cursor-pointer"
                />
                <span className="font-body text-body-sm text-light-on-surface">
                  All Categories
                </span>
              </label>
              {CATEGORIES.map((category) => (
                <label
                  key={category.id}
                  className="flex items-center gap-gutter-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name="category"
                    value={category.id}
                    checked={selectedCategory === category.id}
                    onChange={() => onCategoryChange(category.id)}
                    className="accent-brand-orange w-4 h-4 cursor-pointer"
                  />
                  <a
                    href={`/products/${category.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onCategoryChange(category.id);
                    }}
                    className="font-body text-body-sm text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
                  >
                    {category.name}
                  </a>
                </label>
              ))}
            </fieldset>

            {/* Brand Filter */}
            <fieldset className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
              <legend className="font-label text-label-md text-light-on-surface-variant uppercase mb-gutter-xs">
                Brand
              </legend>
              <label className="flex items-center gap-gutter-sm cursor-pointer">
                <input
                  type="radio"
                  name="brand"
                  value="all"
                  checked={selectedBrand === 'all'}
                  onChange={() => onBrandChange('all')}
                  className="accent-brand-orange w-4 h-4 cursor-pointer"
                />
                <span className="font-body text-body-sm text-light-on-surface">
                  All Brands
                </span>
              </label>
              {FILTERABLE_BRANDS.map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-gutter-sm cursor-pointer"
                >
                  <input
                    type="radio"
                    name="brand"
                    value={brand}
                    checked={selectedBrand === brand}
                    onChange={() => onBrandChange(brand)}
                    className="accent-brand-orange w-4 h-4 cursor-pointer"
                  />
                  <span className="font-body text-body-sm text-light-on-surface">
                    {brand}
                  </span>
                </label>
              ))}
            </fieldset>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9 flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-md bg-light-surface border border-light-outline-variant rounded px-gutter-lg py-3">
              <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                Showing {filteredProducts.length} product
                {filteredProducts.length === 1 ? '' : 's'}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Industrial Catalogue
              </span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-lg items-stretch">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.model}
                    product={product}
                    showBrand
                    showSpecs
                    onViewDetails={onViewProduct}
                    onEnquire={onEnquireProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-light-surface border border-light-outline-variant rounded-md p-12 text-center flex flex-col items-center gap-gutter-sm">
                <p className="font-headline text-title-md text-light-on-surface">
                  No matching equipment found
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Adjust your search term or reset the category and brand
                  filters.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="mt-2 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change font-label text-label-md cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {activeCategoryInfo && (
              <section
                aria-labelledby="category-guide-heading"
                className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm mt-2"
              >
                <h2
                  id="category-guide-heading"
                  className="font-headline text-title-lg text-light-on-surface"
                >
                  Selecting {activeCategoryInfo.name}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
                  {activeCategoryInfo.seoIntro}{' '}
                  {activeCategoryInfo.seoDescription} Before finalizing an order
                  for your workshop or jobsite crew, compare rated input power,
                  chuck or arbor compatibility, net weight, and voltage
                  specifications directly on each model detail page. Standardized
                  fittings let teams share drill bits, cutting discs, blades, and
                  chisels across compatible machines while keeping consumables
                  organized.
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-label text-label-md">
                  <a
                    href="/blog/industrial-power-tools-guide"
                    className="text-light-primary hover:underline"
                  >
                    Industrial Power Tools Guide
                  </a>
                  <a
                    href="/blog/power-tool-maintenance"
                    className="text-light-primary hover:underline"
                  >
                    Maintenance &amp; Care Guide
                  </a>
                  <a
                    href="/blog/power-tool-safety-tips"
                    className="text-light-primary hover:underline"
                  >
                    Workshop Safety Checklist
                  </a>
                  <a
                    href="/contact-us"
                    className="text-light-primary hover:underline"
                  >
                    Request Bulk Quote
                  </a>
                </div>
              </section>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
