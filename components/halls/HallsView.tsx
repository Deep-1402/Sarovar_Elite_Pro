'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Sparkles, Users } from 'lucide-react';
import EnquiryAction from '@/components/shared/EnquiryAction';
import { formatPrice } from '@/lib/utils';
import { siteConfig } from '@/lib/site';
import { fadeUpVariants, staggerContainerVariants, staggerItemVariants } from '@/lib/motion';
import type { HallOption, PagesConfig } from '@/types';

/**
 * Banquet Halls page — Deep Botanical Olive & Champagne Brass palette
 * designed specifically to sell weddings, engagements & conferences (300 / 100 / 50 pax).
 */
export default function HallsView({
  halls,
  copy,
}: {
  halls: HallOption[];
  copy: PagesConfig['halls'];
}) {
  const shouldReduce = useReducedMotion();
  const maxCap = Math.max(...halls.map((h) => h.capacity ?? 0), 1);

  return (
    <div className="bg-[#1f2814] text-[#f4efe6]">
      {/* Grand Olive Hero */}
      <section className="grain-overlay relative overflow-hidden border-b border-[#c59b52]/20 px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-20 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 75% 25%, rgba(197,155,82,0.16) 0%, transparent 60%), radial-gradient(ellipse 50% 50% at 15% 80%, rgba(115,35,48,0.16) 0%, transparent 60%)',
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1380px]">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#e0be7c]">
                {copy.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-light text-[#f4efe6] sm:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#d7d0c3] sm:text-base">
                {copy.description}
              </p>
            </div>

            {/* Interactive scale comparison bars */}
            <div className="rounded-2xl border border-[#c59b52]/25 bg-[#18200f]/80 p-6 backdrop-blur-sm lg:col-span-5">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0be7c]">
                {copy.comparisonHeading}
              </p>
              <div className="flex flex-col gap-4">
                {halls.map((hall) => {
                  const pct = hall.capacity ? Math.round((hall.capacity / maxCap) * 100) : 0;
                  return (
                    <div key={`bar-${hall.id}`}>
                      <div className="mb-1.5 flex items-baseline justify-between text-xs">
                        <span className="font-medium text-[#f4efe6]">{hall.name}</span>
                        <span className="font-display text-base italic text-[#e0be7c] tabular-nums">
                          {hall.capacity ?? '—'} pax
                        </span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-[#f4efe6]/10">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#c59b52] to-[#e0be7c]"
                          initial={shouldReduce ? { width: `${pct}%` } : { width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Real Banquet Photography Duo */}
      {copy.galleryStrip.length > 0 && (
        <section className="px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 md:grid-cols-2">
            {copy.galleryStrip.map((img) => (
              <figure
                key={img.src}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#c59b52]/28 bg-[#18120e]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141a0d]/85 via-transparent to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 font-display text-xl text-[#f4efe6]">
                  {img.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Three Hall Architectural Dossiers */}
      <section className="px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <motion.div
          className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 lg:grid-cols-3"
          variants={shouldReduce ? undefined : staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
        >
          {halls.map((hall, idx) => {
            const price = formatPrice(hall.pricePerEvent);
            const isFlagship = idx === 0;

            return (
              <motion.article
                key={hall.id}
                variants={shouldReduce ? undefined : staggerItemVariants}
                className={`flex flex-col rounded-[1.5rem] border p-6 sm:p-8 ${
                  isFlagship
                    ? 'border-[#c59b52]/55 bg-[#29351b] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.6)]'
                    : 'border-[#c59b52]/22 bg-[#232e17]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e0be7c]">
                    Venue 0{idx + 1}
                    {hall.floor ? ` · ${hall.floor}` : ''}
                  </span>
                  {isFlagship && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#732330] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#f4efe6]">
                      <Sparkles size={11} /> Flagship
                    </span>
                  )}
                </div>

                <h2 className="mt-4 font-display text-3xl font-normal text-[#f4efe6]">
                  {hall.name}
                </h2>
                {hall.tagline && (
                  <p className="mt-2 font-display text-sm italic text-[#e0be7c]/90">
                    {hall.tagline}
                  </p>
                )}

                {/* Big capacity centerpiece */}
                <div className="mt-6 flex items-baseline justify-between border-y border-[#c59b52]/20 py-4">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-[#c59b52]" aria-hidden="true" />
                    <span className="font-display text-3xl font-medium text-[#e0be7c] tabular-nums">
                      {hall.capacity ?? 'Custom'}
                    </span>
                    {hall.capacity !== null && (
                      <span className="text-xs uppercase tracking-[0.14em] text-[#d7d0c3]">
                        Guests
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#f4efe6]">
                    {price ?? siteConfig.ui.customQuoteLabel}
                  </span>
                </div>

                {hall.description && (
                  <p className="mt-5 text-sm leading-relaxed text-[#d7d0c3]">
                    {hall.description}
                  </p>
                )}

                {/* Seatings */}
                {hall.seatings.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#c59b52]">
                      {copy.seatingsHeading}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {hall.seatings.map((s) => (
                        <div
                          key={s.label}
                          className="rounded-lg border border-[#f4efe6]/10 bg-[#18200f]/60 px-3 py-2 text-xs"
                        >
                          <span className="block text-[#c2b7a8]">{s.label}</span>
                          <span className="font-semibold tabular-nums text-[#f4efe6]">
                            {s.capacity ?? '—'} pax
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ideal for tags */}
                {hall.idealFor.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {hall.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#c59b52]/25 px-3 py-1 text-[11px] text-[#e0be7c]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Amenities */}
                {hall.amenities.length > 0 && (
                  <ul className="mt-6 flex flex-col gap-2 text-xs text-[#d7d0c3]">
                    {hall.amenities.slice(0, 6).map((a) => (
                      <li key={a} className="flex items-center gap-2">
                        <Check size={13} className="shrink-0 text-[#c59b52]" aria-hidden="true" />
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto pt-8">
                  <EnquiryAction
                    label={siteConfig.ui.enquireLabel}
                    fallbackLabel={`${siteConfig.ui.callLabel} Events`}
                    message={hall.ctaMessage}
                    modalTitle={`Enquire · ${hall.name}`}
                    entityWhatsappEnabled={hall.whatsappEnabled}
                    variant={isFlagship ? 'brass' : 'outline-dark'}
                    className="w-full"
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </section>

      {/* Occasion Types */}
      <section className="border-t border-[#c59b52]/18 bg-[#18200f] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <h2 className="mb-10 font-display text-3xl font-light text-[#f4efe6] sm:text-4xl">
            {copy.eventTypesHeading}
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.eventTypes.map((ev, i) => (
              <motion.div
                key={ev.title}
                variants={shouldReduce ? undefined : fadeUpVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-[#c59b52]/18 bg-[#232e17]/70 p-6"
              >
                <span className="font-display text-xl italic text-[#c59b52]">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl text-[#f4efe6]">{ev.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#c2b7a8]">{ev.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-4 py-20 text-center sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-light text-[#f4efe6] sm:text-4xl">
            {copy.ctaHeading}
          </h2>
          <p className="mt-4 text-sm text-[#d7d0c3] sm:text-base">{copy.ctaDescription}</p>
          <div className="mt-8 flex justify-center">
            <EnquiryAction
              label={siteConfig.ui.whatsappCtaLabel}
              fallbackLabel={siteConfig.ui.callLabel}
              message="Hello Sarovar Elite! I would like to enquire about booking a banquet hall."
              modalTitle="Banquet Desk"
              variant="brass"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
