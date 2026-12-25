'use client';

import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, BedDouble, Leaf, MapPin, Phone, Star, Users } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import SectionEyebrow from '@/components/shared/SectionEyebrow';
import GalleryPanels, { type PanelItem } from '@/components/home/GalleryPanels';
import NearbyLocations from '@/components/shared/NearbyLocations';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import EnquiryAction from '@/components/shared/EnquiryAction';
import { formatPrice, formatReviewDate, getInitials } from '@/lib/utils';
import { getCallablePhones, siteConfig } from '@/lib/site';
import { EASE_LUXE, fadeUpVariants, staggerContainerVariants, staggerItemVariants } from '@/lib/motion';
import type { HallOption, PagesConfig, RoomOption, Testimonial } from '@/types';

const MapEmbed = dynamic(() => import('@/components/contact/MapEmbed'), {
  ssr: false,
  loading: () => (
    <div className="flex h-[320px] items-center justify-center rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#1c1511] text-sm text-[#c2b7a8] sm:h-[400px]">
      Loading map…
    </div>
  ),
});

interface HomeClientProps {
  home: PagesConfig['home'];
  rooms: RoomOption[];
  halls: HallOption[];
  panels: PanelItem[];
  testimonials: Testimonial[];
}

export default function HomeClient({ home, rooms, halls, panels, testimonials }: HomeClientProps) {
  const shouldReduce = useReducedMotion();
  const { hero, sections } = home;
  const hasPhones = getCallablePhones().length > 0;
  const topReviews = [...testimonials]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, 3);
  const hasSamples = topReviews.some((r) => r.isSample);

  return (
    <>
      {/* ══ 00. ESPRESSO CINEMATIC HERO ════════════════════════════════════ */}
      <section className="grain-overlay relative flex min-h-svh flex-col justify-end overflow-hidden bg-[#18120e] pt-24 pb-10 text-[#f4efe6] lg:pt-28 lg:pb-12">
        {/* Background suite photography with smooth de-zoom entry */}
        <motion.div
          className="absolute inset-0 z-0"
          initial={shouldReduce ? { scale: 1 } : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: EASE_LUXE }}
        >
          <Image
            src={hero.primaryImage}
            alt={hero.primaryImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(105deg, rgba(24,18,14,0.92) 0%, rgba(24,18,14,0.68) 48%, rgba(24,18,14,0.42) 100%), linear-gradient(to top, rgba(24,18,14,0.92) 0%, transparent 45%)',
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1380px] grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Hero typography */}
          <div className="lg:col-span-8">
            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_LUXE }}
              className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#e0be7c]"
            >
              <span className="h-px w-8 bg-[#c59b52]" aria-hidden="true" />
              {hero.eyebrow}
            </motion.p>

            <h1 className="font-display text-[clamp(3.1rem,9.2vw,7.6rem)] font-light leading-[0.94] tracking-[0.04em] text-[#f4efe6]">
              {hero.words.map((word, idx) => (
                <motion.span
                  key={word}
                  initial={shouldReduce ? undefined : { opacity: 0, y: 36 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 + idx * 0.12, ease: EASE_LUXE }}
                  className={`block ${
                    word === hero.accentWord ? 'italic text-[#c59b52]' : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EASE_LUXE }}
              className="mt-6 max-w-xl text-sm leading-relaxed text-[#e5ddd0]/88 sm:text-base lg:text-lg"
            >
              {hero.subtitle}
            </motion.p>

            <motion.div
              initial={shouldReduce ? undefined : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EASE_LUXE }}
              className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <Link
                href={hero.primaryCtaHref}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#c59b52] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#18120e] transition-all hover:bg-[#dfba74]"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href={hero.secondaryCtaHref}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#f4efe6]/35 bg-white/5 px-7 text-xs font-semibold uppercase tracking-[0.16em] text-[#f4efe6] backdrop-blur-sm transition-all hover:border-[#c59b52] hover:bg-[#c59b52]/15"
              >
                {hero.secondaryCtaLabel}
              </Link>
            </motion.div>
          </div>

          {/* Right floating architectural portrait inset (desktop) */}
          <motion.div
            initial={shouldReduce ? undefined : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: EASE_LUXE }}
            className="hidden lg:col-span-4 lg:flex lg:justify-end"
          >
            <div className="relative aspect-[3/4] w-72 overflow-hidden rounded-[1.5rem] border border-[#c59b52]/40 bg-[#231a14] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.65)] xl:w-80">
              <Image
                src={hero.secondaryImage}
                alt={hero.secondaryImageAlt}
                fill
                priority
                sizes="320px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18120e]/85 to-transparent p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e0be7c]">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Stats Bar */}
        <div className="relative z-10 mx-auto mt-12 w-full max-w-[1380px] border-t border-[rgba(244,239,230,0.16)] px-4 pt-6 sm:px-6 lg:mt-16 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {hero.stats.map((st) => (
              <div key={st.label}>
                <p className="font-display text-3xl font-light text-[#e0be7c] tabular-nums sm:text-4xl">
                  {st.value}
                </p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#c2b7a8]">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 01. TRAVERTINE IVORY — HERITAGE ════════════════════════════════ */}
      <section className="bg-[#f6f1e8] py-20 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <motion.div
            variants={shouldReduce ? undefined : fadeUpVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="lg:col-span-5"
          >
            <SectionEyebrow index={sections.heritage.index} label={sections.heritage.label} className="mb-5" />
            <h2 className="font-display text-3xl font-light text-[#1b1511] sm:text-4xl lg:text-5xl">
              {sections.heritage.heading}
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
              {sections.heritage.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link
              href={sections.heritage.linkHref}
              className="mt-8 inline-flex min-h-[44px] items-center gap-2 border-b border-[#3f5224] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#3f5224] transition-all hover:gap-3"
            >
              <span>{sections.heritage.linkText}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>

          {/* Layered editorial photo pair */}
          <div className="relative lg:col-span-7">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[1.5rem] border border-[rgba(27,21,17,0.1)] bg-[#1c1511] shadow-[0_24px_60px_-28px_rgba(24,18,14,0.3)] sm:mr-8 lg:mr-0">
              <Image
                src={sections.heritage.image}
                alt={sections.heritage.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover"
              />
            </div>
            <div className="relative -mt-16 aspect-[4/3] w-[62%] max-w-[320px] overflow-hidden rounded-2xl border-4 border-[#f6f1e8] bg-[#1c1511] shadow-2xl sm:w-[52%] lg:absolute lg:bottom-8 lg:left-0 lg:mt-0">
              <Image
                src={sections.heritage.insetImage}
                alt={sections.heritage.insetImageAlt}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ══ 02. WARM SAND — 26 ROOMS CAROUSEL ══════════════════════════════ */}
      <section className="overflow-hidden bg-[#e8dfd0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow index={sections.rooms.index} label={sections.rooms.label} className="mb-4" />
              <h2 className="font-display text-3xl font-light text-[#1b1511] sm:text-4xl lg:text-5xl">
                {sections.rooms.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
                {sections.rooms.description}
              </p>
            </div>
            <Link
              href={sections.rooms.linkHref}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3f5224] hover:gap-3"
            >
              <span>{sections.rooms.linkText}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <Swiper
            modules={[Pagination]}
            spaceBetween={20}
            slidesPerView={1.12}
            breakpoints={{
              640: { slidesPerView: 2.05 },
              1024: { slidesPerView: 3.1 },
              1280: { slidesPerView: 4 },
            }}
            pagination={{ clickable: true }}
            className="!pb-12"
          >
            {rooms.map((room) => {
              const price = formatPrice(room.pricePerNight);
              return (
                <SwiperSlide key={room.id} className="!h-auto">
                  <article className="hover-lift flex h-full flex-col overflow-hidden rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#f6f1e8]">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#18120e]">
                      {room.images[0] && (
                        <Image
                          src={room.images[0]}
                          alt={room.name}
                          fill
                          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 46vw, 25vw"
                          className="object-cover"
                        />
                      )}
                      {room.roomCount !== null && (
                        <span className="absolute right-3 top-3 rounded-full bg-[#18120e]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] tabular-nums text-[#e0be7c] backdrop-blur-sm">
                          {room.roomCount} Rooms
                        </span>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-2xl font-normal text-[#1b1511]">
                        {room.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#5d5146]">{room.tagline}</p>
                      <div className="mt-4 flex items-baseline gap-1.5">
                        {price ? (
                          <>
                            <span className="font-display text-2xl font-medium tabular-nums text-[#3f5224]">
                              {price}
                            </span>
                            <span className="text-[11px] uppercase tracking-wider text-[#5d5146]">
                              / {room.priceUnit}
                            </span>
                          </>
                        ) : (
                          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#3f5224]">
                            {siteConfig.ui.priceOnRequestLabel}
                          </span>
                        )}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs text-[#5d5146]">
                        {room.maxGuests !== null && (
                          <span className="inline-flex items-center gap-1">
                            <Users size={13} /> {room.maxGuests}
                          </span>
                        )}
                        {room.beds && (
                          <span className="inline-flex items-center gap-1">
                            <BedDouble size={13} /> {room.beds}
                          </span>
                        )}
                      </div>
                      <Link
                        href="/rooms"
                        className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#16263b] hover:text-[#3f5224]"
                      >
                        <span>{siteConfig.ui.viewDetailsLabel}</span>
                        <ArrowRight size={14} />
                      </Link>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </section>

      {/* ══ 03. ESPRESSO MARBLE & TERRACOTTA — DINING THEATRE ══════════════ */}
      <section className="grain-overlay relative overflow-hidden bg-[#18120e] py-20 text-[#f4efe6] sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 50% 45% at 82% 20%, rgba(181,90,46,0.22) 0%, transparent 65%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow
                index={sections.dining.index}
                label={sections.dining.label}
                tone="dark"
                className="mb-4"
              />
              <h2 className="font-display text-3xl font-light text-[#f4efe6] sm:text-4xl lg:text-5xl">
                {sections.dining.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#c2b7a8] sm:text-base">
                {sections.dining.description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {siteConfig.isPureVeg && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#7d963a]/50 bg-[#3f5224]/35 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#d5e3a8]">
                  <Leaf size={13} /> {siteConfig.pureVegLabel}
                </span>
              )}
              <Link
                href={sections.dining.linkHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#b55a2e] px-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#f4efe6] transition-colors hover:bg-[#9c4b24]"
              >
                <span>{sections.dining.linkText}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {sections.dining.images.map((img) => (
              <Link
                key={img.src}
                href="/dining"
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#c59b52]/25 bg-[#231a14]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#18120e]/85 via-transparent to-transparent"
                />
                <span className="absolute inset-x-0 bottom-0 p-5 font-display text-xl text-[#f4efe6]">
                  {img.caption}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 04. DEEP BOTANICAL OLIVE & BRASS — 3 BANQUET HALLS ═════════════ */}
      <section className="grain-overlay relative bg-[#1f2814] py-20 text-[#f4efe6] sm:py-28">
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow
                index={sections.halls.index}
                label={sections.halls.label}
                tone="dark"
                className="mb-4"
              />
              <h2 className="font-display text-3xl font-light text-[#f4efe6] sm:text-4xl lg:text-5xl">
                {sections.halls.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#d7d0c3] sm:text-base">
                {sections.halls.description}
              </p>
            </div>
            <Link
              href={sections.halls.linkHref}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e0be7c] hover:gap-3"
            >
              <span>{sections.halls.linkText}</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
            variants={shouldReduce ? undefined : staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {halls.map((hall) => (
              <motion.div
                key={hall.id}
                variants={shouldReduce ? undefined : staggerItemVariants}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#c59b52]/28 bg-[#29351b]"
              >
                {hall.images[0] && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={hall.images[0]}
                      alt={hall.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-3xl font-medium italic text-[#e0be7c] tabular-nums">
                    {hall.capacity ?? '—'}{' '}
                    <span className="font-sans text-xs font-semibold not-italic uppercase tracking-[0.18em] text-[#d7d0c3]">
                      Guests
                    </span>
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-normal text-[#f4efe6]">
                    {hall.name}
                  </h3>
                  {hall.tagline && (
                    <p className="mt-2 text-sm text-[#d7d0c3]">{hall.tagline}</p>
                  )}
                  <Link
                    href="/halls"
                    className="mt-auto inline-flex min-h-[44px] items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#e0be7c]"
                  >
                    <span>Explore Venue</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ══ 05. MUSEUM STONE — EXPANDING PANEL GALLERY ═════════════════════ */}
      <section className="bg-[#f1ece3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <SectionEyebrow index={sections.gallery.index} label={sections.gallery.label} className="mb-4" />
              <h2 className="font-display text-3xl font-light text-[#1b1511] sm:text-4xl lg:text-5xl">
                {sections.gallery.heading}
              </h2>
              <p className="mt-3 text-sm text-[#5d5146] sm:text-base">{sections.gallery.description}</p>
            </div>
            <Link
              href={sections.gallery.linkHref}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3f5224] hover:gap-3"
            >
              <span>{sections.gallery.linkText}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
          <GalleryPanels panels={panels} />
        </div>
      </section>

      {/* ══ 06. IVORY — GUEST NOTES ════════════════════════════════════════ */}
      <section className="bg-[#f6f1e8] py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <SectionEyebrow
                index={sections.testimonials.index}
                label={sections.testimonials.label}
                className="mb-4"
              />
              <h2 className="font-display text-3xl font-light text-[#1b1511] sm:text-4xl lg:text-5xl">
                {sections.testimonials.heading}
              </h2>
              {hasSamples && (
                <p className="mt-2 text-xs text-[#97702e]">{sections.testimonials.sampleNotice}</p>
              )}
            </div>
            <Link
              href={sections.testimonials.linkHref}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3f5224] hover:gap-3"
            >
              <span>{sections.testimonials.linkText}</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {topReviews.map((t) => (
              <article
                key={t.id}
                className="flex flex-col rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#ede6d9] p-6"
              >
                {t.rating !== null && (
                  <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        fill={i < (t.rating ?? 0) ? '#c59b52' : 'none'}
                        stroke="#c59b52"
                      />
                    ))}
                  </div>
                )}
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#1b1511]/85">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-3 border-t border-[rgba(27,21,17,0.08)] pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#3f5224] text-xs font-semibold text-[#f6f1e8]">
                    {getInitials(t.authorName)}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#1b1511]">{t.authorName}</p>
                    <p className="truncate text-xs text-[#5d5146]">
                      {t.stayType ?? t.authorRole ?? formatReviewDate(t.date)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 07. CONNECTIVITY ═══════════════════════════════════════════════ */}
      <NearbyLocations />

      {/* ══ 08. LOCATION & INTERACTIVE MAP ═════════════════════════════════ */}
      <section className="bg-[#f6f1e8] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <SectionEyebrow
              index={sections.location.index}
              label={sections.location.label}
              className="mb-5"
            />
            <h2 className="font-display text-3xl font-light text-[#1b1511] sm:text-4xl lg:text-5xl">
              {sections.location.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
              {sections.location.description}
            </p>
            <div className="mt-6 flex items-start gap-3">
              <MapPin size={18} className="mt-1 shrink-0 text-[#3f5224]" aria-hidden="true" />
              <address className="text-sm not-italic leading-relaxed text-[#1b1511]">
                {siteConfig.address}
              </address>
            </div>
            {hasPhones && (
              <div className="mt-5 flex items-start gap-3">
                <Phone size={18} className="mt-2.5 shrink-0 text-[#3f5224]" aria-hidden="true" />
                <PhoneNumbersList tone="light" />
              </div>
            )}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <EnquiryAction
                label={siteConfig.ui.whatsappCtaLabel}
                fallbackLabel={siteConfig.ui.enquireLabel}
                message={siteConfig.whatsappDefaultMessage}
                modalTitle={siteConfig.ui.whatsappPickerTitle}
                fallbackHref="/contact"
                variant="olive"
              />
              <Link
                href={sections.location.linkHref}
                className="inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#97702e]"
              >
                <span>{sections.location.linkText}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}
