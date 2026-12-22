import { BLOG_CATEGORIES, getCategorySlugFromName } from '../data/blog';
import { CONTACT_DETAILS } from '../data/catalog';
import type { BlogCategory } from '../types/blog';
import { ToolForgeLogo } from './ToolForgeLogo';
import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onNavigateCategories: () => void;
  onNavigateBlogCategory: (category: BlogCategory | 'all') => void;
}

export function Footer({
  onNavigate,
  onNavigateCategories,
  onNavigateBlogCategory,
}: FooterProps) {
  return (
    <footer className="bg-brand-black text-brand-white border-t border-neutral-20">
      <div className="max-w-7xl mx-auto px-gutter-lg py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-xl">
        {/* Company Info */}
        <div className="flex flex-col gap-gutter-sm lg:col-span-1">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="self-start focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm"
          >
            <ToolForgeLogo variant="horizontal" theme="dark" showTagline />
          </a>
          <p className="font-body text-body-sm text-neutral-80 mt-1">
            Industrial power tools, hardware, and workshop equipment supplier for
            professional trades and engineering teams.
          </p>
        </div>

        {/* Useful Links */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-md text-brand-white uppercase">
            Useful Links
          </h2>
          <ul className="flex flex-col gap-gutter-xs">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('products');
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="/#categories"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateCategories();
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                Categories
              </a>
            </li>
            <li>
              <a
                href="/brands"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('brands');
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                Brands
              </a>
            </li>
            <li>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateBlogCategory('all');
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                Blog
              </a>
            </li>
            <li>
              <a
                href="/about-us"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                About Us
              </a>
            </li>
            <li>
              <a
                href="/contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
              >
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Blog Categories */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-md text-brand-white uppercase">
            Blog Categories
          </h2>
          <ul className="flex flex-col gap-gutter-xs">
            {BLOG_CATEGORIES.map((category) => (
              <li key={category}>
                <a
                  href={`/blog?category=${getCategorySlugFromName(category)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateBlogCategory(category);
                  }}
                  className="font-body text-body-sm text-neutral-80 hover:text-brand-white transition-colors duration-state-change"
                >
                  {category}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Details */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-md text-brand-white uppercase">
            Contact Details
          </h2>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-neutral-80">
            <li>
              Phone:{' '}
              <a
                href={`tel:${CONTACT_DETAILS.phone.replace(/[^\d+]/g, '')}`}
                className="hover:text-brand-white transition-colors duration-state-change tabular-nums"
              >
                {CONTACT_DETAILS.phone}
              </a>
            </li>
            <li>
              Email:{' '}
              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                className="hover:text-brand-white transition-colors duration-state-change"
              >
                {CONTACT_DETAILS.email}
              </a>
            </li>
            <li>Address: {CONTACT_DETAILS.address}</li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-md text-brand-white uppercase">
            Connect
          </h2>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {['LinkedIn', 'Instagram', 'YouTube'].map((network) => (
              <a
                key={network}
                href="/contact-us"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                aria-label={`${network} — contact ToolForge`}
                className="px-3 py-2 rounded border border-neutral-20 bg-neutral-10 font-label text-label-md text-neutral-80 hover:text-brand-white hover:border-brand-orange transition-colors duration-state-change whitespace-nowrap"
              >
                {network}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-20 py-gutter-md">
        <div className="max-w-7xl mx-auto px-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm font-body text-body-sm text-neutral-70">
          <span>ToolForge — Power. Precision. Performance.</span>
          <span>Industrial Power Tools &amp; Equipment Catalogue</span>
        </div>
      </div>
    </footer>
  );
}
