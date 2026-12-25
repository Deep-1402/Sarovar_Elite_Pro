'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Eye, Maximize, Users, BedDouble } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import Modal from '@/components/shared/Modal';
import EnquiryAction from '@/components/shared/EnquiryAction';
import { formatPrice } from '@/lib/utils';
import { siteConfig } from '@/lib/site';
import { staggerContainerVariants, staggerItemVariants } from '@/lib/motion';
import type { PagesConfig, RoomOption } from '@/types';

function RoomDetailModal({
  room,
  isOpen,
  onClose,
  copy,
}: {
  room: RoomOption | null;
  isOpen: boolean;
  onClose: () => void;
  copy: PagesConfig['rooms'];
}) {
  const modalSwiperRef = useRef<SwiperInstance | null>(null);
  if (!room) return null;
  const price = formatPrice(room.pricePerNight);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={room.name}>
      {room.images.length > 0 && (
        <div className="relative bg-[#18120e]">
          <Swiper
            key={room.id}
            onSwiper={(s) => {
              modalSwiperRef.current = s;
            }}
            modules={[Pagination]}
            pagination={{ clickable: true }}
            className="aspect-[16/10] w-full"
          >
            {room.images.map((src, i) => (
              <SwiperSlide key={`${room.id}-${src}-${i}`} className="relative">
                <Image
                  src={src}
                  alt={`${room.name} — view ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
          {room.images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous room photo"
                onClick={() => modalSwiperRef.current?.slidePrev()}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#18120e]/80 text-[#f4efe6] backdrop-blur-sm transition-colors hover:bg-[#c59b52] hover:text-[#18120e]"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                aria-label="Next room photo"
                onClick={() => modalSwiperRef.current?.slideNext()}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#18120e]/80 text-[#f4efe6] backdrop-blur-sm transition-colors hover:bg-[#c59b52] hover:text-[#18120e]"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>
      )}

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(27,21,17,0.1)] pb-5">
          <div>
            {room.tagline && <p className="text-sm text-[#5d5146]">{room.tagline}</p>}
            {room.roomCount !== null && (
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#3f5224]">
                {room.roomCount} {copy.inventoryLabel}
              </p>
            )}
          </div>
          <div className="text-right">
            {price ? (
              <>
                <span className="font-display text-2xl font-medium text-[#1b1511] sm:text-3xl">
                  {price}
                </span>
                {room.priceUnit && (
                  <span className="ml-1.5 text-xs uppercase tracking-wider text-[#5d5146]">
                    / {room.priceUnit}
                  </span>
                )}
              </>
            ) : (
              <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#3f5224]">
                {siteConfig.ui.priceOnRequestLabel}
              </span>
            )}
          </div>
        </div>

        {/* Specs row — null-safe */}
        <div className="mt-5 flex flex-wrap gap-3 text-xs font-medium text-[#1b1511]">
          {room.maxGuests !== null && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ede6d9] px-3.5 py-1.5">
              <Users size={14} className="text-[#3f5224]" /> Up to {room.maxGuests} Guests
            </span>
          )}
          {room.beds && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ede6d9] px-3.5 py-1.5">
              <BedDouble size={14} className="text-[#3f5224]" /> {room.beds}
            </span>
          )}
          {room.sizeSqFt !== null && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ede6d9] px-3.5 py-1.5">
              <Maximize size={13} className="text-[#3f5224]" /> {room.sizeSqFt} sq ft
            </span>
          )}
          {room.view && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ede6d9] px-3.5 py-1.5">
              <Eye size={14} className="text-[#3f5224]" /> {room.view}
            </span>
          )}
        </div>

        {room.description && (
          <p className="mt-5 text-sm leading-relaxed text-[#5d5146] sm:text-base">
            {room.description}
          </p>
        )}

        {room.amenities.length > 0 && (
          <div className="mt-6">
            <h3 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#97702e]">
              {copy.amenitiesHeading}
            </h3>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {room.amenities.map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-[#1b1511]">
                  <Check size={14} className="shrink-0 text-[#3f5224]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-7">
          <EnquiryAction
            label={siteConfig.ui.whatsappCtaLabel}
            fallbackLabel={`${siteConfig.ui.callLabel} to Reserve`}
            message={room.ctaMessage}
            modalTitle={`Reserve ${room.name}`}
            entityWhatsappEnabled={room.whatsappEnabled}
            variant="olive"
            className="w-full"
          />
        </div>
      </div>
    </Modal>
  );
}

export default function RoomShowcase({
  rooms,
  copy,
}: {
  rooms: RoomOption[];
  copy: PagesConfig['rooms'];
}) {
  const [selected, setSelected] = useState<RoomOption | null>(null);
  const [open, setOpen] = useState(false);
  const shouldReduce = useReducedMotion();

  const totalKeys = rooms.reduce((sum, r) => sum + (r.roomCount ?? 0), 0);

  return (
    <>
      {/* Serene Travertine Ivory Header */}
      <section className="border-b border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] px-4 pt-14 pb-12 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
        <div className="mx-auto max-w-[1380px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#3f5224]">
                {copy.eyebrow}
              </p>
              <h1 className="font-display text-4xl font-light text-[#1b1511] sm:text-5xl lg:text-6xl">
                {copy.title}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#5d5146] sm:text-base">
                {copy.description}
              </p>
            </div>

            {totalKeys > 0 && (
              <div className="flex items-center gap-6 rounded-2xl border border-[#16263b]/15 bg-[#ece4d6] px-6 py-4">
                <div>
                  <p className="font-display text-3xl font-medium text-[#16263b] tabular-nums">
                    {totalKeys}
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5d5146]">
                    Total Keys
                  </p>
                </div>
                <span className="h-10 w-px bg-[rgba(27,21,17,0.12)]" aria-hidden="true" />
                <div>
                  <p className="font-display text-3xl font-medium text-[#3f5224] tabular-nums">
                    {rooms.length}
                  </p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5d5146]">
                    Categories
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial Alternating Room Suites */}
      <section className="bg-[#f6f1e8] px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <motion.div
          className="mx-auto flex max-w-[1380px] flex-col gap-12 sm:gap-16 lg:gap-20"
          variants={shouldReduce ? undefined : staggerContainerVariants}
          initial="hidden"
          animate="visible"
        >
          {rooms.map((room, idx) => {
            const reverse = idx % 2 === 1;
            const price = formatPrice(room.pricePerNight);

            return (
              <motion.article
                key={room.id}
                variants={shouldReduce ? undefined : staggerItemVariants}
                className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[1.75rem] border border-[rgba(27,21,17,0.1)] bg-[#efe8dc] p-4 shadow-[0_18px_50px_-30px_rgba(24,18,14,0.22)] sm:p-6 lg:grid-cols-12 lg:gap-10 lg:p-7"
              >
                {/* Interactive mini Swiper gallery per suite */}
                <div className={`min-w-0 lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  {room.images.length > 0 ? (
                    <div className="relative overflow-hidden rounded-2xl bg-[#18120e]">
                      <Swiper
                        modules={[Pagination]}
                        pagination={{ clickable: true }}
                        className="aspect-[4/3] w-full"
                      >
                        {room.images.map((src, i) => (
                          <SwiperSlide key={`${room.id}-${src}-${i}`} className="relative">
                            <Image
                              src={src}
                              alt={`${room.name} — photograph ${i + 1}`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 56vw"
                              className="object-cover"
                            />
                          </SwiperSlide>
                        ))}
                      </Swiper>
                      <span
                        className="pointer-events-none absolute left-4 top-4 z-10 rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f6f1e8] backdrop-blur-md"
                        style={{ backgroundColor: room.accentColor || '#3f5224' }}
                      >
                        {room.category}
                      </span>
                      {room.roomCount !== null && (
                        <span className="pointer-events-none absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-[#18120e]/72 px-3 py-1 text-[11px] font-semibold tabular-nums text-[#e0be7c] backdrop-blur-md">
                          {room.roomCount} Keys
                        </span>
                      )}
                    </div>
                  ) : null}
                </div>

                {/* Details */}
                <div className={`flex flex-col lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#97702e]">
                    0{idx + 1} · {room.category}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-normal text-[#1b1511] sm:text-4xl">
                    {room.name}
                  </h2>
                  {room.tagline && (
                    <p className="mt-2 font-display text-base italic text-[#3f5224]">
                      {room.tagline}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-baseline gap-2">
                    {price ? (
                      <>
                        <span className="font-display text-3xl font-medium text-[#1b1511] tabular-nums">
                          {price}
                        </span>
                        {room.priceUnit && (
                          <span className="text-xs uppercase tracking-[0.14em] text-[#5d5146]">
                            / {room.priceUnit}
                          </span>
                        )}
                      </>
                    ) : (
                      <span className="text-sm font-semibold uppercase tracking-[0.16em] text-[#3f5224]">
                        {siteConfig.ui.priceOnRequestLabel}
                      </span>
                    )}
                  </div>

                  {/* Specs */}
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-[#1b1511]">
                    {room.maxGuests !== null && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] px-3 py-1.5">
                        <Users size={13} className="text-[#16263b]" /> {room.maxGuests} Guests
                      </span>
                    )}
                    {room.beds && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] px-3 py-1.5">
                        <BedDouble size={13} className="text-[#16263b]" /> {room.beds}
                      </span>
                    )}
                    {room.sizeSqFt !== null && (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(27,21,17,0.1)] bg-[#f6f1e8] px-3 py-1.5">
                        <Maximize size={12} className="text-[#16263b]" /> {room.sizeSqFt} sq ft
                      </span>
                    )}
                  </div>

                  {room.description && (
                    <p className="mt-5 text-sm leading-relaxed text-[#5d5146]">
                      {room.description}
                    </p>
                  )}

                  {room.amenities.length > 0 && (
                    <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#1b1511]/85">
                      {room.amenities.slice(0, 6).map((a) => (
                        <li key={a} className="flex items-center gap-1.5">
                          <Check size={13} className="shrink-0 text-[#3f5224]" aria-hidden="true" />
                          <span className="truncate">{a}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(room);
                        setOpen(true);
                      }}
                      className="min-h-[48px] cursor-pointer rounded-full border border-[#16263b]/35 px-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#16263b] transition-colors hover:bg-[#16263b] hover:text-[#f6f1e8]"
                    >
                      {siteConfig.ui.viewDetailsLabel}
                    </button>
                    <EnquiryAction
                      label={siteConfig.ui.bookNowLabel}
                      fallbackLabel={siteConfig.ui.callLabel}
                      message={room.ctaMessage}
                      modalTitle={`Reserve ${room.name}`}
                      entityWhatsappEnabled={room.whatsappEnabled}
                      variant="olive"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Policies Strip */}
        {copy.policies.length > 0 && (
          <div className="mx-auto mt-16 max-w-[1380px] rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#e8dfd0] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-normal text-[#1b1511]">
              {copy.policyHeading}
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#5d5146] md:grid-cols-2">
              {copy.policies.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3f5224]" aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <RoomDetailModal
        room={selected}
        isOpen={open}
        onClose={() => setOpen(false)}
        copy={copy}
      />
    </>
  );
}
