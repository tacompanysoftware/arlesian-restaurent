import React, { useEffect, useState } from 'react';
import { Phone, X } from 'lucide-react';
import { CUISINE_IMAGES, RESTAURANT_INFO } from '../data/restaurant';
import type { SiteCopy } from '../utils/i18n';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface CuisineAndMenuSectionProps {
  cuisineCopy: SiteCopy['cuisine'];
  menuCopy: SiteCopy['menu'];
}

export const CuisineAndMenuSection: React.FC<CuisineAndMenuSectionProps> = ({
  cuisineCopy,
  menuCopy,
}) => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    menuCopy.categories[0].id
  );
  const [menuModalOpen, setMenuModalOpen] = useState(false);

  const imageMap: Record<string, string> = {
    traditional: CUISINE_IMAGES.traditional,
    refined: CUISINE_IMAGES.refined,
    presentation: CUISINE_IMAGES.presentation,
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuModalOpen(false);
      }
    };
    if (menuModalOpen) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [menuModalOpen]);

  const activeCategory =
    menuCopy.categories.find((c) => c.id === activeCategoryId) ??
    menuCopy.categories[0];

  return (
    <>
      {/* SECTION 7: L'ART DE LA CUISINE */}
      <section
        id="cuisine"
        className="relative border-t border-[#F3EEE7]/8 bg-[#141313] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[1px] w-10 bg-[#B83A2B]" />
                <span className="text-xs font-medium tracking-[0.16em] text-[#B69A70]">
                  {cuisineCopy.eyebrow}
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium leading-[1.12] text-[#F3EEE7]">
                {cuisineCopy.title}
              </h2>
              <p className="mt-3 font-display italic text-xl text-[#B69A70]">
                {cuisineCopy.subtitle}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#A5A19B]">
                {cuisineCopy.intro}
              </p>
            </div>

            <div className="shrink-0">
              <a
                href="#menu-preview"
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#B69A70]/50 px-6 py-3 text-sm font-medium text-[#F3EEE7] transition-colors hover:border-[#B83A2B] hover:bg-[#B83A2B] whitespace-nowrap shrink-0"
              >
                {cuisineCopy.cta}
              </a>
            </div>
          </div>

          {/* 3 Culinary Identity Visual Categories */}
          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
            {cuisineCopy.categories.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 90}>
                <article className="group flex flex-col">
                  <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#F3EEE7]/10">
                    <EditorialImage
                      src={imageMap[cat.id]}
                      alt={cat.title}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#101010]/70 via-transparent to-transparent"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-sm tabular-nums text-[#B83A2B]">
                      {cat.index}.
                    </span>
                    <h3 className="font-display text-2xl font-medium text-[#F3EEE7]">
                      {cat.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A5A19B]">
                    {cat.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: MENU PREVIEW */}
      <section
        id="menu-preview"
        className="relative border-t border-[#F3EEE7]/8 bg-[#171717] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="text-center">
            <span className="text-xs font-medium tracking-[0.18em] text-[#B69A70]">
              {menuCopy.eyebrow}
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#F3EEE7]">
              {menuCopy.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#A5A19B]">
              {menuCopy.subtitle}
            </p>
          </div>

          {/* Interactive Menu Category Tabs */}
          <div
            role="tablist"
            aria-label={menuCopy.title}
            className="mt-12 flex flex-wrap items-center justify-center gap-2 border-b border-[#F3EEE7]/12 pb-4"
          >
            {menuCopy.categories.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 rounded-sm ${
                    isSelected
                      ? 'bg-[#B83A2B] text-[#F3EEE7]'
                      : 'text-[#A5A19B] hover:text-[#F3EEE7] hover:bg-[#F3EEE7]/5'
                  }`}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          {/* Luxury Editorial Menu Sheet */}
          <div
            role="tabpanel"
            className="mt-10 border border-[#B69A70]/25 bg-[#101010] p-7 sm:p-12"
          >
            <div className="flex flex-col items-center border-b border-[#F3EEE7]/10 pb-7 text-center">
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#F3EEE7]">
                {activeCategory.title}
              </h3>
              <p className="mt-2 font-display italic text-lg text-[#B69A70]">
                {activeCategory.subtitle}
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#A5A19B]">
                {activeCategory.description}
              </p>
            </div>

            {/* Clean Editable Editorial Lines (no fabricated items or prices) */}
            <ul className="mt-8 divide-y divide-[#F3EEE7]/10">
              {activeCategory.placeholderLines.map((line, index) => (
                <li
                  key={line}
                  className="flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-sm tabular-nums text-[#B83A2B]">
                      0{index + 1}
                    </span>
                    <span className="font-display text-xl text-[#F3EEE7]">{line}</span>
                  </div>
                  <span className="text-xs text-[#A5A19B] sm:text-end">
                    Arlésien · Jijel
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-8 border-t border-[#F3EEE7]/10 pt-6 text-center text-xs text-[#A5A19B]">
              {menuCopy.editableNotice}
            </p>

            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => setMenuModalOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#B83A2B] px-7 py-3 text-sm font-medium text-[#F3EEE7] transition-colors hover:bg-[#9D3023] whitespace-nowrap shrink-0"
              >
                {menuCopy.cta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Consultation Modal */}
      {menuModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/85 p-4 backdrop-blur-sm"
          onClick={() => setMenuModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#B69A70]/30 bg-[#171717] p-7 sm:p-10 text-[#F3EEE7]"
          >
            <button
              type="button"
              onClick={() => setMenuModalOpen(false)}
              aria-label={menuCopy.closeLabel}
              className="absolute end-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#F3EEE7]/15 text-[#A5A19B] transition-colors hover:border-[#B69A70] hover:text-[#F3EEE7]"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="text-xs tracking-[0.18em] text-[#B69A70]">
              {menuCopy.eyebrow}
            </span>
            <h3
              id="menu-modal-title"
              className="mt-3 font-display text-3xl font-medium text-[#F3EEE7]"
            >
              {menuCopy.modalTitle}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#A5A19B]">
              {menuCopy.modalLead}
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#F3EEE7]/10 py-6 sm:grid-cols-2">
              {menuCopy.categories.map((cat) => (
                <div key={cat.id} className="bg-[#101010] p-4 border border-[#F3EEE7]/8">
                  <h4 className="font-display text-xl text-[#F3EEE7]">{cat.title}</h4>
                  <p className="mt-1 text-xs text-[#B69A70]">{cat.subtitle}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[#A5A19B]">
                    {cat.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-[#F3EEE7]/85">{menuCopy.modalContactNote}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B83A2B] px-6 py-2.5 text-sm font-medium text-[#F3EEE7] transition-colors hover:bg-[#9D3023]"
              >
                <Phone className="h-4 w-4" />
                <span>{menuCopy.callForMenu}</span>
              </a>
              <button
                type="button"
                onClick={() => setMenuModalOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#F3EEE7]/20 px-5 py-2.5 text-sm text-[#F3EEE7] transition-colors hover:border-[#B69A70]"
              >
                {menuCopy.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
