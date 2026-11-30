import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhoto,
} from '../data/restaurant';
import type { Language, SiteCopy } from '../utils/i18n';
import { EditorialImage } from './EditorialImage';

interface GallerySectionProps {
  lang: Language;
  copy: SiteCopy['gallery'];
}

export const GallerySection: React.FC<GallerySectionProps> = ({ lang, copy }) => {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredPhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex, filteredPhotos.length]);

  const filterOptions: { key: GalleryCategory; label: string }[] = [
    { key: 'all', label: copy.filters.all },
    { key: 'ambiance', label: copy.filters.ambiance },
    { key: 'cuisine', label: copy.filters.cuisine },
    { key: 'table', label: copy.filters.table },
  ];

  const getGridSpanClasses = (span: GalleryPhoto['span']) => {
    switch (span) {
      case 'large':
        return 'lg:col-span-2 lg:row-span-2';
      case 'wide':
        return 'lg:col-span-2';
      case 'tall':
        return 'lg:row-span-2';
      default:
        return '';
    }
  };

  return (
    <section
      id="galerie"
      className="relative border-t border-[#F3EEE7]/8 bg-[#141313] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-[1px] w-10 bg-[#B83A2B]" />
              <span className="text-xs font-medium tracking-[0.16em] text-[#B69A70]">
                {copy.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-medium text-[#F3EEE7]">
              {copy.title}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[#A5A19B]">
              {copy.subtitle}
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label={copy.title}
            className="flex flex-wrap items-center gap-1.5 border border-[#F3EEE7]/12 bg-[#101010] p-1 rounded-sm"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(opt.key);
                    setSelectedIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 rounded-sm ${
                    active
                      ? 'bg-[#B83A2B] text-[#F3EEE7]'
                      : 'text-[#A5A19B] hover:text-[#F3EEE7]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-12 grid grid-flow-dense grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[250px]">
          {filteredPhotos.map((photo, index) => {
            const altText = lang === 'ar' ? photo.altAr : photo.altFr;
            const captionText = lang === 'ar' ? photo.captionAr : photo.captionFr;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={altText}
                className={`group relative overflow-hidden border border-[#F3EEE7]/10 bg-[#171717] text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83A2B] ${getGridSpanClasses(
                  photo.span
                )}`}
              >
                <EditorialImage
                  src={photo.src}
                  alt={altText}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101010]/92 via-[#101010]/38 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="font-display text-base sm:text-lg text-[#F3EEE7] transition-transform duration-300 group-hover:translate-y-[-2px]">
                    {captionText}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {selectedPhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'ar' ? selectedPhoto.altAr : selectedPhoto.altFr}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#101010]/94 p-4 sm:p-8 backdrop-blur-md"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label={copy.lightboxClose}
            className="absolute end-5 top-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F3EEE7]/20 bg-[#171717]/80 text-[#F3EEE7] transition-colors hover:border-[#B83A2B] hover:bg-[#B83A2B]"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length
              );
            }}
            aria-label={copy.lightboxPrev}
            className="absolute start-4 sm:start-8 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F3EEE7]/20 bg-[#171717]/80 text-[#F3EEE7] transition-colors hover:border-[#B69A70]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((selectedIndex + 1) % filteredPhotos.length);
            }}
            aria-label={copy.lightboxNext}
            className="absolute end-4 sm:end-8 top-1/2 z-20 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F3EEE7]/20 bg-[#171717]/80 text-[#F3EEE7] transition-colors hover:border-[#B69A70]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-in relative flex max-h-[85vh] max-w-4xl flex-col items-center"
          >
            <img
              src={selectedPhoto.src}
              alt={lang === 'ar' ? selectedPhoto.altAr : selectedPhoto.altFr}
              referrerPolicy="no-referrer"
              className="max-h-[72vh] w-auto max-w-full border border-[#F3EEE7]/15 object-contain shadow-2xl"
            />
            <div className="mt-4 flex w-full items-center justify-between gap-4 text-sm text-[#F3EEE7]">
              <p className="font-display text-lg sm:text-xl">
                {lang === 'ar'
                  ? selectedPhoto.captionAr
                  : selectedPhoto.captionFr}
              </p>
              <span className="tabular-nums text-xs text-[#A5A19B] shrink-0">
                {selectedIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
