import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  ImageOff,
} from 'lucide-react';
import {
  DANCE_HIGHLIGHTS,
  DANCE_TIMELINE,
  ARANGETRAM_GALLERY,
  DANCE_MASONRY_GALLERY,
  type DancePhoto,
  type DancePhotoCategory,
} from '../data/portfolioData';

type FilterOption = 'All' | DancePhotoCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'Arangetram',
  'Dance Performance',
  'Traditional Costume',
  'Stage Highlights',
];

/* Custom Bharatanatyam Lotus & Temple Mandala SVG Ornament */
function LotusMandalaOrnament({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 22H42M78 22H112"
        stroke="#2DD4BF"
        strokeWidth="1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M60 6C56 13 56 20 60 27C64 20 64 13 60 6Z"
        stroke="#2DD4BF"
        strokeWidth="1.25"
      />
      <path
        d="M60 27C53 23 47 17 47 11C53 12 57 17 60 27Z"
        stroke="#2DD4BF"
        strokeWidth="1.1"
        strokeOpacity="0.85"
      />
      <path
        d="M60 27C67 23 73 17 73 11C67 12 63 17 60 27Z"
        stroke="#2DD4BF"
        strokeWidth="1.1"
        strokeOpacity="0.85"
      />
      <path
        d="M60 29C52 29 45 25 42 19C49 19 55 22 60 29Z"
        stroke="#2DD4BF"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path
        d="M60 29C68 29 75 25 78 19C71 19 65 22 60 29Z"
        stroke="#2DD4BF"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <circle cx="60" cy="34" r="2.2" fill="#2DD4BF" />
      <circle cx="48" cy="33" r="1.3" fill="#2DD4BF" fillOpacity="0.7" />
      <circle cx="72" cy="33" r="1.3" fill="#2DD4BF" fillOpacity="0.7" />
    </svg>
  );
}

function CornerTempleMotif({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 76V20C4 11.1634 11.1634 4 20 4H76"
        stroke="#2DD4BF"
        strokeWidth="1"
        strokeOpacity="0.35"
      />
      <path
        d="M14 76V24C14 18.4772 18.4772 14 24 14H76"
        stroke="#2DD4BF"
        strokeWidth="1"
        strokeOpacity="0.2"
      />
      <circle cx="24" cy="24" r="3" stroke="#2DD4BF" strokeOpacity="0.5" />
    </svg>
  );
}

function PhotoFrame({
  photo,
  onClick,
  aspectClass = '',
}: {
  photo: DancePhoto;
  onClick: () => void;
  aspectClass?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative w-full text-left rounded-2xl overflow-hidden bg-[#122626] border border-[#2DD4BF]/25 hover:border-[#2DD4BF]/75 transition-all duration-300 shadow-[0_14px_34px_-14px_rgba(0,0,0,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF]"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        {!failed ? (
          <img
            src={photo.src}
            alt={`${photo.title} — ${photo.category}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full min-h-[260px] flex flex-col items-center justify-center p-6 text-center bg-[#102121] text-[#D7E5E3]">
            <ImageOff className="w-8 h-8 text-[#2DD4BF] mb-2" />
            <span className="font-serif text-lg font-semibold">{photo.title}</span>
            <span className="text-xs text-[#D7E5E3]/75 mt-1">{photo.category}</span>
          </div>
        )}

        {/* Measured Gradient Scrim for Legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#060D0E]/90 via-[#060D0E]/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200"
        />

        {/* Top-right expand affordance */}
        <span
          aria-hidden="true"
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0A1718]/75 backdrop-blur-sm border border-[#2DD4BF]/35 text-[#2DD4BF] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </span>

        {/* Bottom Editorial Caption (No Pills) */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#2DD4BF]">
            <span>{photo.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{photo.year}</span>
          </div>
          <h4 className="mt-1 font-serif text-lg sm:text-xl font-semibold text-white leading-snug">
            {photo.title}
          </h4>
        </div>
      </div>
    </button>
  );
}

export default function BharatanatyamSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [lightboxList, setLightboxList] = useState<DancePhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredPhotos =
    activeFilter === 'All'
      ? DANCE_MASONRY_GALLERY
      : DANCE_MASONRY_GALLERY.filter((p) => p.category === activeFilter);

  const openLightbox = (list: DancePhoto[], index: number) => {
    setLightboxList(list);
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || lightboxList.length === 0) return null;
      return (prev - 1 + lightboxList.length) % lightboxList.length;
    });
  }, [lightboxList.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || lightboxList.length === 0) return null;
      return (prev + 1) % lightboxList.length;
    });
  }, [lightboxList.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentPhoto =
    lightboxIndex !== null && lightboxList[lightboxIndex]
      ? lightboxList[lightboxIndex]
      : null;

  return (
    <section
      id="dance"
      className="relative overflow-hidden py-20 sm:py-28 bg-[#091314] text-white"
    >
      {/* Subtle Imperial Purple & Sea Glass Ambient Glow + Corner Motifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.11),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(20,184,166,0.28),transparent_60%)]"
      />
      <CornerTempleMotif className="pointer-events-none absolute top-6 left-6 w-16 h-16 hidden sm:block" />
      <CornerTempleMotif className="pointer-events-none absolute top-6 right-6 w-16 h-16 rotate-90 hidden sm:block" />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Section Header + Highlights */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex justify-center mb-4"
          >
            <LotusMandalaOrnament className="w-32 h-11" />
          </motion.div>

          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#2DD4BF] mb-2">
            08. Classical Arts &amp; Cultural Heritage
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white text-balance">
            Bharatanatyam Journey
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#D7E5E3] tracking-[0.01em]">
            Rooted in South Indian classical tradition, Bharatanatyam shaped my discipline,
            poise, and creative storytelling—culminating in my solo Arangetram in 2018
            and continuing across cultural stages.
          </p>
        </div>

        {/* 4 Core Achievement Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {DANCE_HIGHLIGHTS.map((highlight, idx) => (
            <motion.div
              key={highlight}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-[#2DD4BF]/25 hover:border-[#2DD4BF]/60 p-6 flex flex-col justify-between transition-colors"
            >
              <div className="flex items-center justify-between text-xs font-medium text-[#2DD4BF] mb-3">
                <span className="tabular-nums">0{idx + 1}</span>
                <Sparkles className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </div>
              <p className="font-serif text-lg sm:text-xl font-semibold leading-snug text-white">
                {highlight}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Special Classical Dance Timeline */}
        <div className="pt-4 border-t border-[#2DD4BF]/20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#2DD4BF] mb-1">
                Artistic Progression
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Milestones on Stage
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#BBD0CD]">
              From foundational adavus to Arangetram 2018 and ongoing recitals
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DANCE_TIMELINE.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-2xl bg-[#112222]/80 backdrop-blur-md border border-[#2DD4BF]/20 p-6 hover:border-[#2DD4BF]/60 transition-colors"
              >
                <div className="flex items-center justify-between text-xs font-medium text-[#2DD4BF]">
                  <span className="tabular-nums">Stage {stage.step}</span>
                  <span>{stage.period}</span>
                </div>
                <h4 className="mt-3 font-serif text-xl sm:text-2xl font-bold text-white">
                  {stage.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D7E5E3]/90">
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Separate Dedicated Gallery for Arangetram 2018 */}
        <div className="pt-6 border-t border-[#2DD4BF]/20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#2DD4BF] mb-1">
                Dedicated Showcase · 2018
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Arangetram 2018 Gallery
              </h3>
            </div>
            <p className="text-sm text-[#BBD0CD] max-w-md">
              Ceremonial solo debut moments—featuring guru felicitation, temple silk
              costumes, and expressive classical postures.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ARANGETRAM_GALLERY.map((photo, index) => (
              <PhotoFrame
                key={photo.id}
                photo={photo}
                aspectClass="aspect-[3/4]"
                onClick={() => openLightbox(ARANGETRAM_GALLERY, index)}
              />
            ))}
          </div>
        </div>

        {/* Full Performance & Costume Masonry Gallery with Filter & Lightbox */}
        <div className="pt-6 border-t border-[#2DD4BF]/20">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold text-[#2DD4BF] mb-1">
                Curated Visual Archive
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Stage, Costume &amp; Performance Gallery
              </h3>
            </div>

            {/* Interactive Category Filter Segmented Control */}
            <div
              role="tablist"
              aria-label="Filter Bharatanatyam photographs"
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white/[0.06] border border-[#2DD4BF]/20"
            >
              {FILTER_OPTIONS.map((category) => {
                const isActive = activeFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(category)}
                    className={`relative z-10 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] ${
                      isActive
                        ? 'text-[#091314]'
                        : 'text-[#D7E5E3] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dance-filter-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-[#2DD4BF] shadow-sm"
                      />
                    )}
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Masonry Layout */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filteredPhotos.map((photo, index) => (
              <div key={photo.id} className="break-inside-avoid">
                <PhotoFrame
                  photo={photo}
                  onClick={() => openLightbox(filteredPhotos, index)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fullscreen High-Contrast Lightbox Modal */}
      <AnimatePresence>
        {currentPhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#060D0E]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={currentPhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl flex flex-col items-center"
            >
              {/* Top Controls Bar */}
              <div className="w-full flex items-center justify-between gap-4 mb-4 text-white">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#2DD4BF] font-medium">
                  <span className="tabular-nums">
                    {lightboxIndex + 1} / {lightboxList.length}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{currentPhoto.category}</span>
                </div>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox preview"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-[#2DD4BF] text-white hover:text-[#091314] text-xs font-semibold transition-colors"
                >
                  <span>Close</span>
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Image Viewport + Prev / Next Controls */}
              <div className="relative w-full flex items-center justify-center">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-[#091314]/80 border border-[#2DD4BF]/40 text-white hover:bg-[#2DD4BF] hover:text-[#091314] flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="max-h-[72vh] w-auto rounded-2xl overflow-hidden border border-[#2DD4BF]/30 bg-[#081213] shadow-2xl">
                  <img
                    src={currentPhoto.src}
                    alt={currentPhoto.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[72vh] w-auto object-contain mx-auto"
                  />
                </div>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-[#091314]/80 border border-[#2DD4BF]/40 text-white hover:bg-[#2DD4BF] hover:text-[#091314] flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Caption */}
              <div className="mt-4 text-center max-w-2xl">
                <h4 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  {currentPhoto.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-[#D7E5E3]/85 leading-relaxed">
                  {currentPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
