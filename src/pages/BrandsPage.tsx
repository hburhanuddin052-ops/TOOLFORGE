import {
  BRANDS,
  PRODUCTS,
  type BrandName,
  type Product,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

interface BrandsPageProps {
  onFilterBrandInCatalogue: (brand: BrandName) => void;
  onViewProduct: (model: string) => void;
  onEnquireProduct: (product: Product) => void;
  onContact: () => void;
}

export function BrandsPage({
  onFilterBrandInCatalogue,
  onViewProduct,
  onEnquireProduct,
  onContact,
}: BrandsPageProps) {
  const kronos = BRANDS.find((b) => b.name === 'KRONOS')!;
  const forgework = BRANDS.find((b) => b.name === 'FORGEWORK')!;
  const voltarc = BRANDS.find((b) => b.name === 'VOLTARC')!;
  const titanblade = BRANDS.find((b) => b.name === 'TITANBLADE')!;
  const steelcore = BRANDS.find((b) => b.name === 'STEELCORE')!;
  const apexweld = BRANDS.find((b) => b.name === 'APEXWELD')!;

  const kronosProducts = PRODUCTS.filter((p) => p.brand === 'KRONOS');
  const forgeworkProducts = PRODUCTS.filter((p) => p.brand === 'FORGEWORK');
  const voltarcProducts = PRODUCTS.filter((p) => p.brand === 'VOLTARC');
  const titanbladeProducts = PRODUCTS.filter((p) => p.brand === 'TITANBLADE');
  const steelcoreProducts = PRODUCTS.filter((p) => p.brand === 'STEELCORE');

  return (
    <div className="bg-light-surface-container-low flex-1">
      {/* Page Header */}
      <section className="bg-light-surface border-b border-light-outline-variant py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg">
          <p className="font-label text-label-md text-light-primary uppercase mb-gutter-xs">
            Authorized Lines
          </p>
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Industrial Brands
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose mt-gutter-xs">
            Explore the industrial tool brands available through ToolForge
            and their associated equipment lines.
          </p>
        </div>
      </section>

      {/* Brands Directory & Associated Products */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col gap-12">
          {/* Brand 1: KRONOS */}
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
                <div className="bg-brand-black text-brand-white px-6 py-4 rounded border border-neutral-20 flex items-center justify-center min-w-40 self-start">
                  <span className="font-headline text-headline-md tracking-wider uppercase">
                    {kronos.name}
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {kronos.fullName}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {kronos.tagline}
                  </p>
                </div>
              </div>
              <a
                href="/products?brand=KRONOS"
                onClick={(e) => {
                  e.preventDefault();
                  onFilterBrandInCatalogue('KRONOS');
                }}
                className="font-label text-label-lg text-light-primary hover:underline self-start md:self-auto whitespace-nowrap"
              >
                Filter KRONOS in Catalogue
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {kronosProducts.map((product) => (
                <ProductCard
                  key={product.model}
                  product={product}
                  showSpecs
                  onViewDetails={onViewProduct}
                  onEnquire={onEnquireProduct}
                />
              ))}
            </div>
          </div>

          {/* Brand 2: FORGEWORK */}
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
                <div className="bg-brand-black text-brand-white px-6 py-4 rounded border border-neutral-20 flex items-center justify-center min-w-40 self-start">
                  <span className="font-headline text-headline-md tracking-wider uppercase">
                    {forgework.name}
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {forgework.fullName}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {forgework.tagline}
                  </p>
                </div>
              </div>
              <a
                href="/products?brand=FORGEWORK"
                onClick={(e) => {
                  e.preventDefault();
                  onFilterBrandInCatalogue('FORGEWORK');
                }}
                className="font-label text-label-lg text-light-primary hover:underline self-start md:self-auto whitespace-nowrap"
              >
                Filter FORGEWORK in Catalogue
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {forgeworkProducts.map((product) => (
                <ProductCard
                  key={product.model}
                  product={product}
                  showSpecs
                  onViewDetails={onViewProduct}
                  onEnquire={onEnquireProduct}
                />
              ))}
            </div>
          </div>

          {/* Brand 3: TITANBLADE */}
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
                <div className="bg-brand-black text-brand-white px-6 py-4 rounded border border-neutral-20 flex items-center justify-center min-w-40 self-start">
                  <span className="font-headline text-headline-md tracking-wider uppercase">
                    {titanblade.name}
                  </span>
                </div>
                <div>
                  <h2 className="font-headline text-title-lg text-light-on-surface">
                    {titanblade.fullName}
                  </h2>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {titanblade.tagline}
                  </p>
                </div>
              </div>
              <a
                href="/products?brand=TITANBLADE"
                onClick={(e) => {
                  e.preventDefault();
                  onFilterBrandInCatalogue('TITANBLADE');
                }}
                className="font-label text-label-lg text-light-primary hover:underline self-start md:self-auto whitespace-nowrap"
              >
                Filter TITANBLADE in Catalogue
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {titanbladeProducts.map((product) => (
                <ProductCard
                  key={product.model}
                  product={product}
                  showSpecs
                  onViewDetails={onViewProduct}
                  onEnquire={onEnquireProduct}
                />
              ))}
            </div>
          </div>

          {/* Brands 4 & 5: VOLTARC & STEELCORE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="bg-brand-black text-brand-white px-5 py-3 rounded border border-neutral-20 shrink-0">
                    <span className="font-headline text-title-lg tracking-wider uppercase">
                      {voltarc.name}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {voltarc.fullName}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {voltarc.tagline}
                    </p>
                  </div>
                </div>
                <a
                  href="/products?brand=VOLTARC"
                  onClick={(e) => {
                    e.preventDefault();
                    onFilterBrandInCatalogue('VOLTARC');
                  }}
                  className="font-label text-label-md text-light-primary hover:underline self-start sm:self-auto whitespace-nowrap"
                >
                  Filter
                </a>
              </div>
              {voltarcProducts[0] && (
                <ProductCard
                  product={voltarcProducts[0]}
                  showSpecs
                  onViewDetails={onViewProduct}
                  onEnquire={onEnquireProduct}
                />
              )}
            </div>

            <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div className="flex items-center gap-gutter-md">
                  <div className="bg-brand-black text-brand-white px-5 py-3 rounded border border-neutral-20 shrink-0">
                    <span className="font-headline text-title-lg tracking-wider uppercase">
                      {steelcore.name}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {steelcore.fullName}
                    </h2>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {steelcore.tagline}
                    </p>
                  </div>
                </div>
                <a
                  href="/products?brand=STEELCORE"
                  onClick={(e) => {
                    e.preventDefault();
                    onFilterBrandInCatalogue('STEELCORE');
                  }}
                  className="font-label text-label-md text-light-primary hover:underline self-start sm:self-auto whitespace-nowrap"
                >
                  Filter
                </a>
              </div>
              {steelcoreProducts[0] && (
                <ProductCard
                  product={steelcoreProducts[0]}
                  showSpecs
                  onViewDetails={onViewProduct}
                  onEnquire={onEnquireProduct}
                />
              )}
            </div>
          </div>

          {/* Partner Supply Line: APEXWELD */}
          <div className="bg-light-surface border border-light-outline-variant rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="bg-brand-black text-brand-white px-5 py-3 rounded border border-neutral-20 shrink-0">
                <span className="font-headline text-title-md tracking-wider uppercase">
                  {apexweld.name}
                </span>
              </div>
              <div>
                <h2 className="font-headline text-title-md text-light-on-surface">
                  {apexweld.fullName}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {apexweld.tagline}
                </p>
              </div>
            </div>
            <a
              href="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                onContact();
              }}
              className="font-label text-label-md text-light-primary hover:underline self-start sm:self-auto whitespace-nowrap"
            >
              Request Supply
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
