import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/catalog';
import { Reveal } from './Reveal';

const GALLERY_FILTERS: Array<'All' | GalleryItem['category']> = [
  'All',
  'Coffee Preparation',
  'Momos',
  'Sandwiches',
  'Café Interiors',
  'Food Photography',
  'Customer Atmosphere',
];

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) => (idx === null ? null : (idx + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-[#F8F3EA] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#C88A4A]">
                <Sparkles className="h-3.5 w-3.5" />
                Visual Moments
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#211A16] sm:text-4xl lg:text-5xl">
                Inside the CAFEX Experience
              </h2>
              <p className="text-sm leading-relaxed text-[#282421]/80 sm:text-base">
                From morning espresso pours and steaming platters to sunlit corners built for
                conversation.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Filter Chips */}
        <div className="mt-8 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#593B2C] text-[#FFFDF9]'
                    : 'border border-[#593B2C]/15 bg-[#FFFDF9] text-[#282421] hover:border-[#C88A4A]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Masonry Columns */}
        <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
          {visibleItems.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-3xl border border-[#593B2C]/10 bg-[#FFFDF9] shadow-sm"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className={`w-full object-cover transition duration-500 group-hover:scale-105 ${
                  item.span === 'tall'
                    ? 'aspect-[3/4]'
                    : item.span === 'wide'
                    ? 'aspect-[16/10]'
                    : 'aspect-square'
                }`}
              />

              <figcaption className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#211A16]/85 via-[#211A16]/15 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex justify-end">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFDF9]/90 text-[#211A16]">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#C88A4A]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-lg font-bold text-[#FFFDF9]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#F8F3EA]/85">{item.caption}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#211A16]/90 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery lightbox"
            onClick={() => setLightboxIndex(null)}
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFDF9]/15 text-[#FFFDF9] hover:bg-[#FFFDF9]/25"
          >
            <X className="h-5 w-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex - 1 + visibleItems.length) % visibleItems.length);
                }}
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFDF9]/15 text-[#FFFDF9] hover:bg-[#FFFDF9]/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % visibleItems.length);
                }}
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFFDF9]/15 text-[#FFFDF9] hover:bg-[#FFFDF9]/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl overflow-hidden rounded-3xl bg-[#282421] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxItem.image}
              alt={activeLightboxItem.title}
              className="max-h-[75vh] w-full object-contain bg-[#1a1411]"
            />
            <div className="flex flex-col justify-between gap-2 px-6 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#C88A4A]">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-serif text-xl font-bold text-[#FFFDF9]">
                  {activeLightboxItem.title}
                </h3>
                <p className="text-sm text-[#F8F3EA]/75">{activeLightboxItem.caption}</p>
              </div>
              <span className="text-xs font-medium text-[#F8F3EA]/60">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
