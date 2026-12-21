import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { ToolForgeLogo } from './ToolForgeLogo';

export type PageRoute =
  | 'home'
  | 'products'
  | 'product-details'
  | 'brands'
  | 'about'
  | 'contact';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onNavigateCategories: () => void;
  onQuickSearch: () => void;
  onEnquireNow: () => void;
}

export function Header({
  currentPage,
  onNavigate,
  onNavigateCategories,
  onQuickSearch,
  onEnquireNow,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: Array<{
    label: string;
    href: string;
    active: boolean;
    onClick: () => void;
  }> = [
    {
      label: 'Home',
      href: '/',
      active: currentPage === 'home',
      onClick: () => onNavigate('home'),
    },
    {
      label: 'Products',
      href: '/products',
      active: currentPage === 'products' || currentPage === 'product-details',
      onClick: () => onNavigate('products'),
    },
    {
      label: 'Categories',
      href: '/#categories',
      active: false,
      onClick: onNavigateCategories,
    },
    {
      label: 'Brands',
      href: '/brands',
      active: currentPage === 'brands',
      onClick: () => onNavigate('brands'),
    },
    {
      label: 'About Us',
      href: '/about-us',
      active: currentPage === 'about',
      onClick: () => onNavigate('about'),
    },
    {
      label: 'Contact Us',
      href: '/contact-us',
      active: currentPage === 'contact',
      onClick: () => onNavigate('contact'),
    },
  ];

  const handleMobileAction = (action: () => void) => {
    setMenuOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-brand-black text-brand-white border-b border-neutral-20">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-20 flex items-center justify-between gap-gutter-sm lg:gap-gutter-lg">
        {/* Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleMobileAction(() => onNavigate('home'));
          }}
          className="flex items-center min-w-0 text-left focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm shrink-0"
        >
          <ToolForgeLogo variant="horizontal" theme="dark" showTagline />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-gutter-lg">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                item.onClick();
              }}
              aria-current={item.active ? 'page' : undefined}
              className={`font-label text-label-lg py-1 transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-brand-orange rounded-sm ${
                item.active
                  ? 'text-brand-white border-b-2 border-brand-orange'
                  : 'text-neutral-80 hover:text-brand-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => handleMobileAction(onQuickSearch)}
            aria-label="Search products"
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-neutral-20 bg-neutral-10 text-brand-white hover:border-brand-orange transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            <Search className="w-5 h-5" aria-hidden="true" />
          </button>
          <a
            href="/contact-us"
            onClick={(e) => {
              e.preventDefault();
              handleMobileAction(onEnquireNow);
            }}
            className="hidden sm:inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            <span className="font-label text-label-lg">Enquire Now</span>
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-neutral-20 bg-neutral-10 text-brand-white hover:border-brand-orange transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-orange"
          >
            {menuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-neutral-20 bg-neutral-10 px-gutter-lg py-gutter-md">
          <nav className="flex flex-col gap-gutter-sm" aria-label="Mobile Navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleMobileAction(item.onClick);
                }}
                aria-current={item.active ? 'page' : undefined}
                className={`text-left font-label text-label-lg py-2 transition-colors duration-state-change ${
                  item.active
                    ? 'text-brand-white'
                    : 'text-neutral-80 hover:text-brand-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact-us"
              onClick={(e) => {
                e.preventDefault();
                handleMobileAction(onEnquireNow);
              }}
              className="mt-2 inline-flex items-center justify-center px-gutter-lg py-2.5 rounded bg-light-primary-container text-light-on-primary-container hover:bg-brand-orange-hover font-label text-label-lg transition-colors duration-state-change"
            >
              Enquire Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
