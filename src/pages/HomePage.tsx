import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  ACCESSORY_SHOWCASE,
  BRANDS,
  CATEGORIES,
  getCategorySlug,
  IMAGES,
  PRODUCTS,
  type BrandName,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { FAQS } from '../data/faq';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onExploreProducts: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onSelectBrand: (brand?: BrandName) => void;
  onViewProduct: (model: string) => void;
  onEnquireProduct: (product: Product) => void;
  onContact: () => void;
}

const VALUE_PILLARS = [
  {
    title: 'Product Quality',
    description:
      'Industrial-grade machinery and hardware inspected for demanding site conditions.',
    image: IMAGES.qualityWorkshop,
    imageAlt: 'Engineer inspecting machined metal power tool housing tolerances',
  },
  {
    title: 'Precision Engineering',
    description:
      'Calibrated cutting blades, reinforced gearboxes, and exact model tolerances.',
    image: IMAGES.accessoriesFlatlay,
    imageAlt: 'Precision carbide saw blades, cutting discs, and drill bits flat-lay',
  },
  {
    title: 'Reliable Performance',
    description:
      'Consistent power output built for contractors, workshops, and fabrication teams.',
    image: IMAGES.heroAction,
    imageAlt: 'Fabricator operating heavy-duty angle grinder on structural steel',
  },
  {
    title: 'Customer Support',
    description:
      'Responsive technical guidance and direct product enquiry assistance for every order.',
    image: IMAGES.aboutWorkshop,
    imageAlt: 'Organized industrial workshop showroom with stocked power tools',
  },
];

export function HomePage({
  onExploreProducts,
  onSelectCategory,
  onSelectBrand,
  onViewProduct,
  onEnquireProduct,
  onContact,
}: HomePageProps) {
  const featuredProducts = PRODUCTS.filter((product) => product.featured);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0]?.id ?? '');

  return (
    <div className="bg-light-surface">
      {/* Hero Section */}
      <section className="relative bg-brand-black text-brand-white overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGES.heroAction}
            alt="Industrial fabricator operating a heavy-duty angle grinder with sparks in a workshop"
            fit="cover"
            priority
            className="w-full h-full object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black/90 via-brand-black/70 to-brand-black/35" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-lg py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start bg-neutral-10/90 border border-neutral-20 px-3 py-1.5 rounded-sm">
              <span
                className="w-1 h-3.5 bg-brand-orange rounded-[1px]"
                aria-hidden="true"
              />
              <span className="font-label text-label-md text-brand-white uppercase">
                Industrial Power Tools &amp; Hardware
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-brand-white uppercase text-balance">
              POWER TOOLS BUILT FOR PERFORMANCE
            </h1>

            <p className="font-body text-body-lg text-neutral-90 max-w-prose text-pretty">
              Explore reliable industrial power tools, welding equipment, and
              workshop accessories built for demanding commercial projects.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onExploreProducts();
                }}
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <span className="font-label text-label-lg">
                  Explore Products
                </span>
              </a>
              <a
                href="/contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  onContact();
                }}
                className="inline-flex items-center justify-center px-gutter-xl py-3.5 rounded border border-neutral-70 bg-brand-black/60 text-brand-white hover:border-brand-white hover:bg-neutral-10 transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <span className="font-label text-label-lg">Contact Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section
        id="categories"
        className="bg-light-surface py-section border-b border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
                Equipment Divisions
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Product Categories
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onExploreProducts();
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change self-start md:self-auto whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-lg items-stretch">
            {CATEGORIES.map((category) => {
              const containerBg = category.isIsolated
                ? category.backdropClass ?? 'bg-[#D7D9DC]'
                : 'bg-brand-black';

              return (
                <a
                  key={category.id}
                  href={`/products/${category.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory(category.id);
                  }}
                  className="group bg-light-surface border border-light-outline-variant hover:border-brand-orange rounded-md overflow-hidden flex flex-col h-full text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange"
                >
                  <div
                    className={`${containerBg} aspect-[4/3] w-full overflow-hidden border-b border-light-outline-variant`}
                  >
                    <SafeImage
                      src={category.image}
                      alt={category.imageAlt}
                      fit={category.isIsolated ? 'contain' : 'cover'}
                      className={`w-full h-full ${
                        category.isIsolated ? 'p-2.5' : ''
                      } group-hover:scale-105 transition-transform duration-surface-enter`}
                    />
                  </div>
                  <div className="p-gutter-md flex items-center justify-between gap-gutter-sm w-full flex-1">
                    <div className="min-w-0">
                      <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change leading-snug">
                        {category.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant mt-0.5 line-clamp-2">
                        {category.subtitle}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section
        id="featured-products"
        className="bg-light-surface-container-low py-section border-b border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
                Catalogue Highlights
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Featured Products
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onExploreProducts();
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change self-start md:self-auto whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
            >
              <span>Browse All Models</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.model}
                product={product}
                showSpecs
                showDescription
                onViewDetails={onViewProduct}
                onEnquire={onEnquireProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Power Tool Accessories Showcase */}
      <section
        id="accessories"
        className="bg-light-surface py-section border-b border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
            <div>
              <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
                Consumables &amp; Attachments
              </p>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Power Tool Accessories
              </h2>
            </div>
            <a
              href="/products/cutting-machines"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('blades-discs');
              }}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change self-start md:self-auto whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
            >
              <span>View Accessories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            {ACCESSORY_SHOWCASE.map((item) => (
              <a
                key={item.id}
                href={`/products/${getCategorySlug(item.categoryTarget)}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(item.categoryTarget);
                }}
                className="group bg-light-surface-container-low border border-light-outline-variant hover:border-brand-orange rounded-md overflow-hidden flex flex-col text-left transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <div className="aspect-[16/9] w-full overflow-hidden bg-brand-black border-b border-light-outline-variant">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fit="cover"
                    className="w-full h-full group-hover:scale-[1.03] transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-gutter-lg flex items-center justify-between gap-gutter-md">
                  <div>
                    <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
                      {item.name}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-5 h-5 shrink-0 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="bg-light-surface-container-low py-12 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md mb-gutter-lg">
            <h2 className="font-label text-label-md text-light-on-surface-variant uppercase">
              Trusted Industrial Brands
            </h2>
            <a
              href="/brands"
              onClick={(e) => {
                e.preventDefault();
                onSelectBrand();
              }}
              className="font-label text-label-lg text-light-primary hover:underline self-start sm:self-auto whitespace-nowrap"
            >
              Explore All Brands
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-gutter-md items-stretch">
            {BRANDS.map((brand) => (
              <a
                key={brand.name}
                href={
                  brand.hasCatalogueFilter
                    ? `/products?brand=${encodeURIComponent(brand.name)}`
                    : '/brands'
                }
                onClick={(e) => {
                  e.preventDefault();
                  onSelectBrand(brand.name);
                }}
                className="border border-light-outline-variant hover:border-light-secondary rounded bg-light-surface px-gutter-md py-5 flex items-center justify-center transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <span className="font-headline text-title-md text-light-on-surface tracking-wider uppercase whitespace-nowrap">
                  {brand.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        id="why-choose-us"
        className="bg-brand-black text-brand-white py-section scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="max-w-2xl mb-gutter-xl">
            <p className="font-label text-label-md text-dark-primary uppercase mb-gutter-xs">
              The ToolForge Standard
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-brand-white">
              Why Choose Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
            {VALUE_PILLARS.map(({ title, description, image, imageAlt }) => (
              <article
                key={title}
                className="bg-neutral-10 border border-neutral-20 rounded-md overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-neutral-20 bg-brand-black">
                  <SafeImage
                    src={image}
                    alt={imageAlt}
                    fit="cover"
                    className="w-full h-full"
                  />
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm flex-1">
                  <h3 className="font-headline text-title-lg text-brand-white">
                    {title}
                  </h3>
                  <p className="font-body text-body-sm text-neutral-80">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section
        id="faq"
        className="bg-light-surface py-section border-t border-light-outline-variant scroll-mt-20"
      >
        <div className="max-w-4xl mx-auto px-gutter-lg">
          <div className="mb-gutter-xl">
            <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
              Buyer Information
            </p>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="border border-light-outline-variant rounded-md divide-y divide-light-outline-variant bg-light-surface">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
                    >
                      <span className="font-headline text-title-md text-light-on-surface">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-light-on-surface-variant transition-transform duration-state-change ${
                          isOpen ? 'rotate-180 text-light-primary' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`faq-panel-${faq.id}`}
                      className="px-gutter-lg pb-gutter-lg pt-1 font-body text-body-md text-light-on-surface-variant"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
