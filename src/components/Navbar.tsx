import React, { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  activeSection: string;
  onOrderNow: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onOrderNow }) => {
  const { totalItems, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F8F3EA]/95 backdrop-blur-md border-b border-[#593B2C]/10 shadow-[0_12px_32px_-20px_rgba(33,26,22,0.25)] py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: CAFEX Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#593B2C] text-[#F8F3EA] shadow-sm transition-transform duration-300 group-hover:scale-105">
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
                <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
                <path d="M6 2c0 1.5 1.5 1.5 1.5 3" />
                <path d="M10 2c0 1.5 1.5 1.5 1.5 3" />
                <path d="M14 2c0 1.5 1.5 1.5 1.5 3" />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl font-bold tracking-[0.08em] text-[#211A16]">
                CAFEX
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#593B2C]/80">
                Specialty Café
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 rounded-full bg-[#FFFDF9]/75 px-2 py-1.5 backdrop-blur-sm border border-[#593B2C]/10"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#593B2C] text-[#FFFDF9] shadow-sm'
                      : 'text-[#282421] hover:text-[#593B2C] hover:bg-[#F8F3EA]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Cart Icon + Order Now CTA */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping cart with ${totalItems} items`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#593B2C]/15 bg-[#FFFDF9]/90 text-[#211A16] transition hover:border-[#C88A4A] hover:text-[#593B2C]"
            >
              <ShoppingBag className="h-4.5 w-4.5" />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C88A4A] px-1 text-[11px] font-semibold text-[#FFFDF9] shadow-sm">
                  {totalItems}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOrderNow}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#593B2C] px-5 py-2.5 text-sm font-semibold text-[#FFFDF9] shadow-sm transition hover:bg-[#211A16] focus:outline-none focus:ring-2 focus:ring-[#C88A4A]"
            >
              Order Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#593B2C]/15 bg-[#FFFDF9]/90 text-[#211A16] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 md:hidden ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#211A16]/45 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-76 max-w-[85vw] flex-col justify-between bg-[#F8F3EA] p-6 shadow-2xl transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#593B2C]/15 pb-4">
              <span className="font-serif text-xl font-bold tracking-[0.08em] text-[#211A16]">
                CAFEX
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9] text-[#211A16]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`rounded-2xl px-4 py-3 text-base font-medium transition ${
                      isActive
                        ? 'bg-[#593B2C] text-[#FFFDF9]'
                        : 'text-[#282421] hover:bg-[#FFFDF9]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3 border-t border-[#593B2C]/15 pt-5">
            <p className="text-xs tracking-wide text-[#593B2C]">
              Good Food. Great Coffee. Better Moments.
            </p>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOrderNow();
              }}
              className="w-full rounded-full bg-[#593B2C] py-3 text-sm font-semibold text-[#FFFDF9] transition hover:bg-[#211A16]"
            >
              Order Now
            </button>
          </div>
        </aside>
      </div>
    </>
  );
};
