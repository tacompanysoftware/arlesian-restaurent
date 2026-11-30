import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurant';
import type { Language, SiteCopy } from '../utils/i18n';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  copy: SiteCopy['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, copy }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks = [
    { href: '#accueil', label: copy.home },
    { href: '#univers', label: copy.univers },
    { href: '#cuisine', label: copy.cuisine },
    { href: '#galerie', label: copy.gallery },
    { href: '#contact', label: copy.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#101010]/92 backdrop-blur-md border-b border-[#F3EEE7]/10 py-3'
          : 'bg-gradient-to-b from-[#101010]/75 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#accueil"
          className="font-display italic text-2xl sm:text-[1.65rem] tracking-wide text-[#F3EEE7] hover:text-[#B69A70] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83A2B]"
        >
          Arlésien
        </a>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7 text-[13px] tracking-wide text-[#F3EEE7]/85"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 whitespace-nowrap shrink-0 hover:text-[#F3EEE7] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83A2B]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1px] origin-left scale-x-0 bg-[#B83A2B] transition-transform duration-300 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switch + Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="flex items-center rounded-md border border-[#F3EEE7]/15 bg-[#171717]/75 p-0.5 text-xs"
          >
            <button
              type="button"
              onClick={() => onToggleLang('fr')}
              aria-pressed={lang === 'fr'}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                lang === 'fr'
                  ? 'bg-[#B83A2B] text-[#F3EEE7] font-medium'
                  : 'text-[#A5A19B] hover:text-[#F3EEE7]'
              }`}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('ar')}
              aria-pressed={lang === 'ar'}
              className={`px-2.5 py-1 rounded transition-colors whitespace-nowrap shrink-0 ${
                lang === 'ar'
                  ? 'bg-[#B83A2B] text-[#F3EEE7] font-medium'
                  : 'text-[#A5A19B] hover:text-[#F3EEE7]'
              }`}
            >
              العربية
            </button>
          </div>

          <a
            href={RESTAURANT_INFO.phoneHref}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#B83A2B] px-4 py-2 text-xs font-medium tracking-wide text-[#F3EEE7] transition-colors duration-200 hover:bg-[#9D3023] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F3EEE7]"
          >
            {copy.callCta}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? copy.closeMenuAria : copy.openMenuAria}
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F3EEE7]/15 text-[#F3EEE7] transition-colors hover:border-[#B69A70] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigation mobile"
          className="animate-modal-in border-t border-[#F3EEE7]/10 bg-[#101010]/98 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="border-b border-[#F3EEE7]/8 py-3 font-display text-xl text-[#F3EEE7] transition-colors hover:text-[#B69A70]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={RESTAURANT_INFO.phoneHref}
              onClick={handleNavClick}
              className="mt-4 inline-flex items-center justify-center rounded-sm bg-[#B83A2B] px-5 py-3 text-sm font-medium text-[#F3EEE7] transition-colors hover:bg-[#9D3023]"
            >
              {copy.callCta}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};
