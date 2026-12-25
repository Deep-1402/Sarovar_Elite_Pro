'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { useSwipe } from '@/lib/hooks/useSwipe';
import { overlayVariants } from '@/lib/motion';
import type { GalleryMediaItem } from '@/types';

export interface LightboxSlide extends GalleryMediaItem {
  categoryLabel: string;
}

interface GalleryLightboxProps {
  slides: LightboxSlide[];
  startIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function GalleryLightbox({ slides, startIndex, isOpen, onClose }: GalleryLightboxProps) {
  const [index, setIndex] = useState(startIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const shouldReduce = useReducedMotion();

  const prev = useCallback(() => {
    if (slides.length <= 1) return;
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const next = useCallback(() => {
    if (slides.length <= 1) return;
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  useFocusTrap(dialogRef, isOpen, onClose);
  const swipeHandlers = useSwipe({ onSwipeLeft: next, onSwipeRight: prev });

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, prev, next]);

  if (typeof document === 'undefined' || !isOpen || slides.length === 0) return null;

  const active = slides[index % slides.length];

  return createPortal(
    <AnimatePresence>
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={active.caption || active.alt}
        variants={shouldReduce ? undefined : overlayVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={onClose}
        className="fixed inset-0 z-[9000] flex flex-col items-center justify-between bg-[#120d0a]/96 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-14"
        {...swipeHandlers}
      >
        {/* Top bar */}
        <div
          className="flex w-full max-w-6xl shrink-0 items-center justify-between gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em]">
            <span className="rounded-full border border-[#c59b52]/40 bg-[#c59b52]/10 px-3 py-1 text-[#e0be7c]">
              {active.categoryLabel}
            </span>
            <span className="tabular-nums text-[#c2b7a8]">
              {String((index % slides.length) + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cinema viewer"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#f4efe6] transition-colors hover:bg-[#c59b52] hover:text-[#18120e]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Center media */}
        <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center py-4">
          {slides.length > 1 && (
            <button
              type="button"
              aria-label="Previous image"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#c59b52]/35 bg-[#1c1511]/85 text-[#f4efe6] transition-colors hover:bg-[#c59b52] hover:text-[#18120e] sm:flex"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          <motion.div
            key={active.id}
            initial={shouldReduce ? undefined : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-full w-full flex-col items-center justify-center"
          >
            <Image
              src={active.src}
              alt={active.alt}
              width={active.width}
              height={active.height}
              priority
              className="max-h-[68dvh] w-auto max-w-full rounded-xl object-contain shadow-2xl sm:max-h-[74dvh]"
            />
          </motion.div>

          {slides.length > 1 && (
            <button
              type="button"
              aria-label="Next image"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-0 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#c59b52]/35 bg-[#1c1511]/85 text-[#f4efe6] transition-colors hover:bg-[#c59b52] hover:text-[#18120e] sm:flex"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </div>

        {/* Bottom caption + mobile nav */}
        <div
          className="flex w-full max-w-3xl shrink-0 flex-col items-center gap-3 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          {active.caption && (
            <p className="font-display text-base text-[#f4efe6] sm:text-lg">{active.caption}</p>
          )}
          {slides.length > 1 && (
            <div className="flex items-center gap-4 sm:hidden">
              <button
                type="button"
                aria-label="Previous image"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c59b52]/35 bg-white/10 text-[#f4efe6]"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="text-xs font-medium tabular-nums text-[#e0be7c]">
                Swipe or tap
              </span>
              <button
                type="button"
                aria-label="Next image"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c59b52]/35 bg-white/10 text-[#f4efe6]"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>,
    document.body,
  );
}
