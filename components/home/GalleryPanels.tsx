'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import type { GalleryMediaItem } from '@/types';

export interface PanelItem extends GalleryMediaItem {
  categoryLabel: string;
}

/**
 * Home Page Gallery Preview (Option D Hybrid):
 * - Desktop (>= 1024px): 5-Panel Expanding Architectural Strip on hover/focus
 * - Mobile / Tablet (< 1024px): Smooth touch peek Swiper carousel
 */
export default function GalleryPanels({ panels }: { panels: PanelItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  if (panels.length === 0) return null;

  return (
    <>
      {/* Desktop Expanding Strip */}
      <div className="hidden h-[500px] gap-3 lg:flex xl:h-[560px]">
        {panels.map((item, idx) => {
          const isOpen = activeIdx === idx;
          return (
            <Link
              key={item.id}
              href="/gallery"
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              style={{ flexGrow: isOpen ? 3.8 : 1 }}
              className="group relative min-w-0 overflow-hidden rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#1c1511] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 transition-opacity duration-500 ${
                  isOpen
                    ? 'bg-gradient-to-t from-[#18120e]/85 via-[#18120e]/15 to-transparent opacity-100'
                    : 'bg-[#18120e]/45 opacity-100'
                }`}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 text-[#f4efe6]">
                <div className={`min-w-0 transition-all duration-500 ${isOpen ? 'opacity-100' : 'opacity-85'}`}>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e0be7c]">
                    {String(idx + 1).padStart(2, '0')} · {item.categoryLabel}
                  </span>
                  {isOpen && (
                    <span className="mt-1.5 block truncate font-display text-2xl font-light leading-tight">
                      {item.caption || item.alt}
                    </span>
                  )}
                </div>
                {isOpen && (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c59b52]/55 bg-[#18120e]/70 text-[#e0be7c]">
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Mobile / Tablet Peek Carousel */}
      <div className="lg:hidden">
        <Swiper
          modules={[Pagination]}
          spaceBetween={14}
          slidesPerView={1.18}
          breakpoints={{ 640: { slidesPerView: 2.15 } }}
          pagination={{ clickable: true }}
          className="!pb-10"
        >
          {panels.map((item, idx) => (
            <SwiperSlide key={`mob-${item.id}`}>
              <Link
                href="/gallery"
                className="relative block aspect-[4/5] overflow-hidden rounded-2xl border border-[rgba(27,21,17,0.1)] bg-[#1c1511]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 84vw, 46vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#18120e]/85 via-transparent to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#f4efe6]">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e0be7c]">
                    {String(idx + 1).padStart(2, '0')} · {item.categoryLabel}
                  </span>
                  <span className="mt-1 block font-display text-lg">
                    {item.caption || item.alt}
                  </span>
                </div>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
}
