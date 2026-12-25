'use client';

import { useMemo, useState, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCards, EffectCoverflow, FreeMode, Keyboard, Thumbs } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import GalleryLightbox, { type LightboxSlide } from '@/components/gallery/GalleryLightbox';
import type { GalleryCategory } from '@/types';
import type { PagesConfig } from '@/types';

interface GalleryShowcaseProps {
  categories: GalleryCategory[];
  copy: PagesConfig['gallery'];
}

export default function GalleryShowcase({ categories, copy }: GalleryShowcaseProps) {
  const validCategories = useMemo(
    () => categories.filter((c) => c.items && c.items.length > 0),
    [categories],
  );

  const [activeCatId, setActiveCatId] = useState<string>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperInstance | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const mainSwiperRef = useRef<SwiperInstance | null>(null);
  const isDesktop = useMediaQuery('(min-width: 768px)');

  const slides: LightboxSlide[] = useMemo(() => {
    const source =
      activeCatId === 'all'
        ? validCategories
        : validCategories.filter((c) => c.id === activeCatId);
    return source.flatMap((c) =>
      c.items
        .filter((item) => item.type === 'image')
        .map((item) => ({ ...item, categoryLabel: c.label })),
    );
  }, [activeCatId, validCategories]);

  const handleCategoryChange = (id: string) => {
    setActiveCatId(id);
    setActiveIndex(0);
    setThumbsSwiper(null);
    mainSwiperRef.current?.slideTo(0);
  };

  const togglePlay = () => {
    const s = mainSwiperRef.current;
    if (!s?.autoplay) return;
    if (isPlaying) {
      s.autoplay.stop();
      setIsPlaying(false);
    } else {
      s.autoplay.start();
      setIsPlaying(true);
    }
  };

  const tabs = [
    { id: 'all', label: copy.allTabLabel, count: validCategories.reduce((a, c) => a + c.items.length, 0) },
    ...validCategories.map((c) => ({ id: c.id, label: c.label, count: c.items.length })),
  ];

  const activeSlide = slides[activeIndex % Math.max(slides.length, 1)];

  return (
    <>
      {/* ── Page Header (Warm Museum Stone canvas) ── */}
      <section className="bg-[#f1ece3] px-4 pt-14 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#97702e]">
                {copy.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-light text-[#1b1511] sm:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
                {copy.description}
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#3f5224]/25 bg-[#f6f1e8] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#3f5224]">
              <span className="tabular-nums text-[#97702e]">{slides.length}</span>
              <span>{copy.framesSuffix}</span>
            </div>
          </div>

          {/* Animated underline category tabs (NO "Instagram" category!) */}
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="scrollbar-hide mt-10 flex gap-6 overflow-x-auto border-b border-[rgba(27,21,17,0.12)]"
          >
            {tabs.map((tab) => {
              const selected = tab.id === activeCatId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(tab.id)}
                  className={`relative flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap pb-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors sm:text-sm ${
                    selected ? 'text-[#1b1511]' : 'text-[#5d5146] hover:text-[#3f5224]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="text-[11px] tabular-nums text-[#97702e]">{tab.count}</span>
                  {selected && (
                    <motion.span
                      layoutId="gallery-tab-underline"
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#3f5224]"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Centerpiece 3D Swiper Stage ── */}
      <section className="overflow-hidden bg-[#18120e] px-4 py-12 text-[#f4efe6] sm:px-6 sm:py-16 lg:px-8">
        {slides.length === 0 ? (
          <p className="py-20 text-center text-sm text-[#c2b7a8]">{copy.emptyLabel}</p>
        ) : (
          <div className="mx-auto max-w-[1380px]">
            {/* Stage controls bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0be7c]">
                  {activeSlide?.categoryLabel}
                </p>
                <p className="mt-1 truncate font-display text-lg text-[#f4efe6] sm:text-2xl">
                  {activeSlide?.caption || activeSlide?.alt}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 font-sans text-xs tabular-nums tracking-[0.2em] text-[#c2b7a8]">
                  {String((activeIndex % slides.length) + 1).padStart(2, '0')} /{' '}
                  {String(slides.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c59b52]/35 text-[#e0be7c] transition-colors hover:bg-[#c59b52] hover:text-[#18120e]"
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  type="button"
                  onClick={() => mainSwiperRef.current?.slidePrev()}
                  aria-label="Previous slide"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c59b52]/35 text-[#f4efe6] transition-colors hover:bg-[#c59b52] hover:text-[#18120e]"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => mainSwiperRef.current?.slideNext()}
                  aria-label="Next slide"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#c59b52]/35 text-[#f4efe6] transition-colors hover:bg-[#c59b52] hover:text-[#18120e]"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            {/* Desktop: 3D Coverflow Stage | Mobile: Tactile Stacked Cards Deck */}
            <Swiper
              key={`${activeCatId}-${isDesktop ? 'desktop' : 'mobile'}`}
              onSwiper={(s) => {
                mainSwiperRef.current = s;
              }}
              onSlideChange={(s) => setActiveIndex(s.realIndex)}
              modules={[EffectCoverflow, EffectCards, Thumbs, Keyboard, Autoplay, FreeMode]}
              effect={isDesktop ? 'coverflow' : 'cards'}
              centeredSlides
              grabCursor
              keyboard={{ enabled: true }}
              autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
              slidesPerView={isDesktop ? 'auto' : 1}
              coverflowEffect={
                isDesktop
                  ? { rotate: 18, stretch: 0, depth: 180, modifier: 1.15, slideShadows: true }
                  : undefined
              }
              cardsEffect={!isDesktop ? { perSlideOffset: 8, perSlideRotate: 2, slideShadows: true } : undefined}
              thumbs={{ swiper: isDesktop && thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
              className="!overflow-visible py-4"
            >
              {slides.map((slide, idx) => (
                <SwiperSlide
                  key={slide.id}
                  className={isDesktop ? '!w-[min(64vw,680px)]' : 'w-full'}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${slide.caption || slide.alt}`}
                    className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[rgba(197,155,82,0.28)] bg-[#231a14] sm:aspect-[16/11]"
                  >
                    {/* Subtle blurred ambient fill only for portrait photos so NOTHING is ever cropped! */}
                    {slide.orientation === 'portrait' && (
                      <Image
                        src={slide.src}
                        alt=""
                        fill
                        aria-hidden="true"
                        className="scale-110 object-cover opacity-30 blur-2xl"
                        sizes="300px"
                      />
                    )}
                    <Image
                      src={slide.src}
                      alt={slide.alt}
                      fill
                      sizes="(max-width: 768px) 92vw, 680px"
                      className={`relative z-10 transition-transform duration-700 group-hover:scale-[1.03] ${
                        slide.orientation === 'portrait' ? 'object-contain py-3' : 'object-cover'
                      }`}
                    />
                    <span className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#18120e]/75 text-[#e0be7c] opacity-90 backdrop-blur-sm transition-transform group-hover:scale-105">
                      <Maximize2 size={16} aria-hidden="true" />
                    </span>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>

            {/* Synced Thumbnail Filmstrip (desktop / tablet) */}
            {isDesktop && slides.length > 1 && (
              <div className="mt-8">
                <Swiper
                  key={`thumbs-${activeCatId}`}
                  onSwiper={setThumbsSwiper}
                  modules={[FreeMode, Thumbs]}
                  spaceBetween={12}
                  slidesPerView="auto"
                  freeMode
                  watchSlidesProgress
                  className="gallery-thumbs"
                >
                  {slides.map((slide) => (
                    <SwiperSlide key={`thumb-${slide.id}`} className="!h-16 !w-24 cursor-pointer overflow-hidden rounded-lg bg-[#2a2019]">
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        width={160}
                        height={110}
                        className="h-full w-full object-cover"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            )}
          </div>
        )}
      </section>

      {/* ── Curated Alternating Editorial Index (NO Classic Masonry!) ── */}
      {slides.length > 0 && (
        <section className="bg-[#f6f1e8] px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="mx-auto max-w-[1380px]">
            <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[rgba(27,21,17,0.12)] pb-6 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-display text-3xl font-light text-[#1b1511] sm:text-4xl">
                  {copy.editorialHeading}
                </h2>
                <p className="mt-2 text-sm text-[#5d5146]">{copy.editorialSubtitle}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-12 lg:gap-7">
              {slides.map((slide, idx) => {
                // Rhythmic editorial span cycle (wide 7 / narrow 5 / narrow 5 / wide 7)
                const mod = idx % 4;
                const spanClass =
                  mod === 0 || mod === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
                const aspectClass =
                  slide.orientation === 'portrait'
                    ? 'aspect-[4/5]'
                    : mod === 0 || mod === 3
                      ? 'aspect-[4/3]'
                      : 'aspect-[4/3] sm:aspect-[5/4]';

                return (
                  <button
                    key={`idx-${slide.id}`}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`group hover-lift flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[rgba(27,21,17,0.08)] bg-[#ede6d9] text-left ${spanClass}`}
                  >
                    <div className={`relative w-full overflow-hidden bg-[#231a14] ${aspectClass}`}>
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 60vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-4 px-5 py-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#97702e]">
                          {slide.categoryLabel}
                        </p>
                        <p className="mt-0.5 truncate font-display text-lg text-[#1b1511]">
                          {slide.caption || slide.alt}
                        </p>
                      </div>
                      <span className="font-sans text-xs tabular-nums text-[#5d5146]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <GalleryLightbox
        key={`lb-${activeCatId}-${lightboxIndex ?? 'closed'}`}
        slides={slides}
        startIndex={lightboxIndex ?? 0}
        isOpen={lightboxIndex !== null}
        onClose={() => setLightboxIndex(null)}
      />
    </>
  );
}
