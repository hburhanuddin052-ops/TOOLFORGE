import { useEffect, useState } from 'react';
import { CheckCircle2, ChevronDown, Mail } from 'lucide-react';
import {
  getCategoryById,
  getProductByModel,
  getRelatedProducts,
  type CategoryId,
  type Product,
} from '../data/catalog';
import { getProductFaqs } from '../data/faq';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

interface ProductDetailsPageProps {
  model: string;
  onNavigateHome: () => void;
  onNavigateCatalogue: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onViewProduct: (model: string) => void;
  onEnquireProduct: (product: Product) => void;
}

export function ProductDetailsPage({
  model,
  onNavigateHome,
  onNavigateCatalogue,
  onSelectCategory,
  onViewProduct,
  onEnquireProduct,
}: ProductDetailsPageProps) {
  const product = getProductByModel(model);
  const category = getCategoryById(product.category);
  const relatedProducts = getRelatedProducts(product.model);
  const productFaqs = getProductFaqs(product);
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(productFaqs[0]?.id ?? '');

  useEffect(() => {
    setActiveIndex(0);
    setOpenFaqId(`${product.model}-application`);
  }, [product.model]);

  const activeImage = product.gallery[activeIndex] ?? {
    src: product.image,
    alt: product.imageAlt,
    caption: 'Product View',
    isIsolated: product.isIsolated,
    backdropClass: product.backdropClass,
  };

  const mainBackdrop = activeImage.isIsolated
    ? activeImage.backdropClass ?? 'bg-[#D7D9DC]'
    : 'bg-brand-black';

  return (
    <div className="bg-light-surface flex-1">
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
            href="/products"
            onClick={(e) => {
              e.preventDefault();
              onNavigateCatalogue();
            }}
            className="hover:text-light-primary transition-colors duration-state-change"
          >
            Products
          </a>
          {category && (
            <>
              <span aria-hidden="true">/</span>
              <a
                href={`/products/${category.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCategory(category.id);
                }}
                className="hover:text-light-primary transition-colors duration-state-change"
              >
                {category.name}
              </a>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface font-label tabular-nums">
            {product.model}
          </span>
        </nav>
      </div>

      {/* Product Hero & Details */}
      <section className="py-12 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Product Gallery */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <div
              className={`${mainBackdrop} border border-light-outline-variant rounded-md aspect-[4/3] w-full overflow-hidden`}
            >
              <SafeImage
                src={activeImage.src}
                alt={activeImage.alt}
                fit={activeImage.isIsolated ? 'contain' : 'cover'}
                priority
                className={`w-full h-full ${activeImage.isIsolated ? 'p-4' : ''}`}
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
              {product.gallery.map((item, index) => {
                const isActive = index === activeIndex;
                const thumbBg = item.isIsolated
                  ? item.backdropClass ?? 'bg-[#D7D9DC]'
                  : 'bg-brand-black';

                return (
                  <button
                    key={`${product.model}-${index}`}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`View image ${index + 1}: ${item.caption}`}
                    aria-pressed={isActive}
                    className={`rounded overflow-hidden flex flex-col text-left transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange ${
                      isActive
                        ? 'border-2 border-brand-orange'
                        : 'border border-light-outline-variant hover:border-light-secondary'
                    }`}
                  >
                    <div className={`${thumbBg} aspect-[4/3] w-full overflow-hidden`}>
                      <SafeImage
                        src={item.src}
                        alt={item.alt}
                        fit={item.isIsolated ? 'contain' : 'cover'}
                        className={`w-full h-full ${item.isIsolated ? 'p-1.5' : ''}`}
                      />
                    </div>
                    <span className="px-2 py-1.5 font-label text-[11px] leading-tight text-light-on-surface bg-light-surface border-t border-light-outline-variant truncate">
                      {item.caption}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Information */}
          <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-lg">
              <div className="flex flex-wrap items-center gap-gutter-md">
                <span className="font-label text-label-md bg-brand-black text-brand-white px-2.5 py-1 rounded-sm uppercase">
                  Brand: {product.brand}
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  Model: {product.model}
                </span>
              </div>
              <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-gutter-xs">
                {product.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                {product.detailDescription}
              </p>
            </div>

            {/* Key Features */}
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-title-md text-light-on-surface uppercase">
                Key Features
              </h2>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-gutter-sm">
                    <CheckCircle2
                      className="w-4 h-4 text-light-primary shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary CTA */}
            <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onEnquireProduct(product)}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span className="font-label text-label-lg">
                  Enquire About This Product
                </span>
              </button>
              {product.category !== 'accessories' && (
                <a
                  href="/products/accessories"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectCategory('accessories');
                  }}
                  className="font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
                >
                  Compatible Accessories
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="bg-light-surface-container-low py-12 border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <div className="mb-gutter-lg">
            <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
              Engineering Data
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Technical Specifications
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant mt-gutter-xs">
              Reference operating parameters for model {product.model}. Contact
              our desk for bulk procurement sheets.
            </p>
          </div>

          <div className="border border-light-outline-variant rounded-md overflow-hidden bg-light-surface">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                <tr>
                  <th scope="col" className="px-gutter-lg py-3 w-1/2">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      Parameter
                    </span>
                  </th>
                  <th scope="col" className="px-gutter-lg py-3 w-1/2">
                    <span className="font-label text-label-md text-light-on-surface-variant uppercase">
                      Specification
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {product.specs.map((spec, index) => (
                  <tr
                    key={spec.label}
                    className={
                      index % 2 === 1 ? 'bg-light-surface-container-low' : ''
                    }
                  >
                    <td className="px-gutter-lg py-3.5">
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {spec.label}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-3.5">
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {spec.value}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Industrial Application Photograph */}
      <section className="bg-brand-black text-brand-white py-12 border-b border-neutral-20">
        <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full rounded-md overflow-hidden border border-neutral-20 bg-neutral-10">
              <SafeImage
                src={product.applicationImage}
                alt={product.applicationAlt}
                fit="cover"
                className="w-full h-full"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <p className="font-label text-label-md text-dark-primary uppercase">
              Field &amp; Workshop Application
            </p>
            <h2 className="font-headline text-headline-md text-brand-white">
              {product.applicationTitle}
            </h2>
            <p className="font-body text-body-md text-neutral-80 max-w-prose">
              {product.applicationNote}
            </p>
            <p className="font-mono text-mono-md text-neutral-70 tabular-nums">
              Model {product.model} · {product.keySpecSummary}
            </p>
          </div>
        </div>
      </section>

      {/* Product Frequently Asked Questions */}
      <section className="bg-light-surface-container-low py-12 border-b border-light-outline-variant">
        <div className="max-w-4xl mx-auto px-gutter-lg">
          <div className="mb-gutter-lg">
            <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
              Model Guidance
            </p>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="border border-light-outline-variant rounded-md divide-y divide-light-outline-variant bg-light-surface">
            {productFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`product-faq-${faq.id}`}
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
                      id={`product-faq-${faq.id}`}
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

      {/* Related Products */}
      <section className="bg-light-surface py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-on-surface mb-gutter-lg">
            Related Products
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {relatedProducts.map((related) => (
              <ProductCard
                key={related.model}
                product={related}
                showSpecs
                onViewDetails={onViewProduct}
                onEnquire={onEnquireProduct}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
