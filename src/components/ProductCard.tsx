import type { Product } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  showBrand?: boolean;
  showDescription?: boolean;
  showSpecs?: boolean;
  onViewDetails: (model: string) => void;
  onEnquire: (product: Product) => void;
}

export function ProductCard({
  product,
  showBrand = false,
  showDescription = false,
  showSpecs = false,
  onViewDetails,
  onEnquire,
}: ProductCardProps) {
  const containerBg = product.isIsolated
    ? product.backdropClass ?? 'bg-[#D7D9DC]'
    : 'bg-brand-black';
  const detailHref = `/products/${product.model.toLowerCase()}`;

  return (
    <article className="bg-light-surface border border-light-outline-variant hover:border-light-secondary rounded-md overflow-hidden flex flex-col h-full transition-colors duration-state-change">
      <a
        href={detailHref}
        onClick={(e) => {
          e.preventDefault();
          onViewDetails(product.model);
        }}
        className={`${containerBg} aspect-[4/3] w-full overflow-hidden border-b border-light-outline-variant block focus-visible:outline-2 focus-visible:outline-brand-orange focus-visible:outline-offset-[-2px]`}
        aria-label={`View details for ${product.name} ${product.model}`}
      >
        <SafeImage
          src={product.image}
          alt={product.imageAlt}
          fit={product.isIsolated ? 'contain' : 'cover'}
          className={`w-full h-full ${
            product.isIsolated ? 'p-3' : ''
          } hover:scale-[1.03] transition-transform duration-surface-enter`}
        />
      </a>

      <div className="p-gutter-lg flex flex-col flex-1 gap-gutter-sm">
        <header className="flex flex-col gap-gutter-xs">
          {showBrand ? (
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-mono text-mono-md text-light-primary tabular-nums">
                {product.model}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                {product.brand}
              </span>
            </div>
          ) : (
            <span className="font-mono text-mono-md text-light-primary tabular-nums">
              {product.model}
            </span>
          )}
          <h3 className="font-headline text-title-lg text-light-on-surface">
            <a
              href={detailHref}
              onClick={(e) => {
                e.preventDefault();
                onViewDetails(product.model);
              }}
              className="text-left hover:text-light-primary transition-colors duration-state-change focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
            >
              {product.name}
            </a>
          </h3>
        </header>

        {showSpecs && (
          <p className="font-mono text-[12px] leading-4 text-light-on-surface-variant tabular-nums">
            {product.keySpecSummary}
          </p>
        )}

        {showDescription && (
          <p className="font-body text-body-sm text-light-on-surface-variant flex-1">
            {product.shortDescription}
          </p>
        )}

        <footer className="pt-gutter-md mt-auto grid grid-cols-2 gap-gutter-sm border-t border-light-outline-variant">
          <a
            href={detailHref}
            onClick={(e) => {
              e.preventDefault();
              onViewDetails(product.model);
            }}
            className="inline-flex items-center justify-center px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-secondary transition-colors duration-state-change whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            <span className="font-label text-label-md">View Details</span>
          </a>
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="inline-flex items-center justify-center px-3 py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            <span className="font-label text-label-md">Enquire Now</span>
          </button>
        </footer>
      </div>
    </article>
  );
}
