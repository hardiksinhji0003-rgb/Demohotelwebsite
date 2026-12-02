import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/hotelData';
import { LuxuryImage } from './LuxuryImage';

type CategoryFilter = 'All' | GalleryPhoto['category'];

export function GallerySection() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filterOptions: { key: CategoryFilter; label: string }[] = [
    { key: 'All', label: t.gallery.categories.all },
    { key: 'Exterior & Reception', label: t.gallery.categories.exteriorReception },
    { key: 'Guest Rooms', label: t.gallery.categories.guestRooms },
    { key: 'Bath & Details', label: t.gallery.categories.bathDetails },
  ];

  const getCategoryLabel = (category: GalleryPhoto['category']) => {
    switch (category) {
      case 'Exterior & Reception':
        return t.gallery.categories.exteriorReception;
      case 'Guest Rooms':
        return t.gallery.categories.guestRooms;
      case 'Bath & Details':
        return t.gallery.categories.bathDetails;
    }
  };

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visiblePhotos.length) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visiblePhotos.length;
    });
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;
  const activePhotoCopy = activePhoto ? t.gallery.photos[activePhoto.id] : null;

  return (
    <section id="gallery" className="section-optimize relative bg-[#060913] py-20 text-[#F5F1E8] sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#D4AF6A]/20 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-[#D4AF6A]">
              {t.gallery.kicker}
            </p>
            <h2 className="mt-2 font-serif text-[clamp(1.9rem,3.4vw,2.95rem)] font-semibold leading-[1.18] text-[#F5F1E8] [text-wrap:balance]">
              {t.gallery.headline}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={t.gallery.kicker}
            className="flex flex-wrap items-center gap-1.5 border border-[#D4AF6A]/25 bg-[#0B1120] p-1"
          >
            {filterOptions.map((option) => {
              const isActive = activeCategory === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(option.key);
                    setSelectedIndex(null);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A] whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#D4AF6A] text-[#060913]'
                      : 'text-[#C9C3B8] hover:text-[#F5F1E8]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePhotos.map((photo, index) => {
            const copy = t.gallery.photos[photo.id];
            const photoTitle = copy?.title || photo.title;
            const photoCaption = copy?.caption || photo.caption;

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="group relative flex flex-col overflow-hidden border border-[#D4AF6A]/20 bg-[#0B1120] text-left transition-transform duration-200 hover:-translate-y-1 hover:border-[#D4AF6A]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111A2E]">
                  <LuxuryImage
                    src={photo.src}
                    alt={photo.alt}
                    title={photoTitle}
                    className={`h-full w-full object-cover ${
                      photo.objectPosition || 'object-center'
                    } ${
                      photo.scaleCrop
                        ? 'scale-[1.45] transition-transform duration-500 group-hover:scale-[1.52]'
                        : 'transition-transform duration-500 group-hover:scale-[1.04]'
                    }`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#060913]/85 via-transparent to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-95"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center border border-[#D4AF6A]/40 bg-[#060913]/75 text-[#E6C98F] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  >
                    <Expand className="h-4 w-4" />
                  </span>
                </div>

                <div className="p-5">
                  <p className="text-xs font-medium text-[#D4AF6A]">
                    {getCategoryLabel(photo.category)}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#F5F1E8]">
                    {photoTitle}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B8C0D0]">
                    {photoCaption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhotoCopy?.title || activePhoto.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#060913]/95 p-4 backdrop-blur-lg sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm text-[#D8D3C8]">
              <span className="font-mono tabular-nums text-[#D4AF6A]">
                {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                {String(visiblePhotos.length).padStart(2, '0')}
              </span>
              <span className="mx-2.5 text-[#D4AF6A]/50" aria-hidden="true">
                ·
              </span>
              <span>{getCategoryLabel(activePhoto.category)}</span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.gallery.closePreview}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/40 bg-[#0B1120] text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className="relative mx-auto my-4 flex max-h-[72vh] w-full max-w-5xl flex-1 items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label={t.gallery.prevPhoto}
              className="absolute left-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/40 bg-[#060913]/85 text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="flex max-h-[70vh] items-center justify-center overflow-hidden border border-[#D4AF6A]/25 bg-[#0B1120] shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                decoding="async"
                referrerPolicy="no-referrer"
                className={`max-h-[70vh] max-w-full object-contain ${
                  activePhoto.scaleCrop ? 'scale-[1.42]' : ''
                }`}
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label={t.gallery.nextPhoto}
              className="absolute right-2 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#D4AF6A]/40 bg-[#060913]/85 text-[#F5F1E8] transition-colors hover:border-[#D4AF6A] hover:text-[#E6C98F] sm:right-4"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          <div
            className="mx-auto w-full max-w-4xl border-t border-white/10 pt-4 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-serif text-2xl font-semibold text-[#F5F1E8]">
              {activePhotoCopy?.title || activePhoto.title}
            </h3>
            <p className="mt-1 text-sm text-[#C9C3B8]">
              {activePhotoCopy?.caption || activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
