'use client';

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import Image from 'next/image';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useSwipe } from '@/lib/hooks/useSwipe';
import { EASE_CURTAIN, EASE_LUXE } from '@/lib/motion';
import type { DiningConfig } from '@/types';

const AUTOPLAY_MS = 5600;

interface ParsedCaption {
  note: string | null;
  price: string | null;
}

/** Splits optional trailing "— ₹390" price from caption so price never wraps awkwardly. */
function parseHighlightCaption(caption: string | null): ParsedCaption {
  if (!caption) return { note: null, price: null };
  const trimmed = caption.trim();
  if (!trimmed) return { note: null, price: null };
  const match = trimmed.match(/^(.*?)\s*[—–-]\s*(₹[\d,]+)\s*$/);
  if (match && match[1]) {
    return { note: match[1].trim(), price: match[2].trim() };
  }
  return { note: trimmed, price: null };
}

function padTwo(n: number): string {
  return String(n).padStart(2, '0');
}

interface SignatureStageProps {
  items: DiningConfig['signatureHighlights'];
  heading: string;
}

/**
 * SignatureStage — "The Chef's Tasting Deck"
 * Bespoke Michelin-style editorial dish spotlight + printed course ledger.
 * Intentionally distinct from Home (expanding panels), Rooms (mini-Swiper),
 * and Gallery (3D Coverflow / Cards deck): zero boxes, zero pagination dots.
 */
export default function SignatureStage({ items, heading }: SignatureStageProps) {
  const total = items.length;
  const headingId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const mobileStripRef = useRef<HTMLDivElement>(null);
  const mobileTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const prefersReducedMotion = useReducedMotion() ?? false;
  const isInView = useInView(sectionRef, { amount: 0.25 });

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [manualPaused, setManualPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [docHidden, setDocHidden] = useState(false);
  const [cycleKey, setCycleKey] = useState(0);

  useEffect(() => {
    const onVisibilityChange = () => {
      setDocHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  const safeIndex = total > 0 ? activeIndex % total : 0;

  const goTo = useCallback(
    (nextIndex: number, explicitDirection?: 1 | -1) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      if (wrapped === safeIndex) {
        setCycleKey((k) => k + 1);
        return;
      }
      const inferred: 1 | -1 =
        explicitDirection ?? (wrapped > safeIndex ? 1 : -1);
      setDirection(inferred);
      setActiveIndex(wrapped);
      setCycleKey((k) => k + 1);
    },
    [safeIndex, total],
  );

  const handleNext = useCallback(() => {
    goTo(safeIndex + 1, 1);
  }, [goTo, safeIndex]);

  const handlePrev = useCallback(() => {
    goTo(safeIndex - 1, -1);
  }, [goTo, safeIndex]);

  const swipeHandlers = useSwipe({
    onSwipeLeft: handleNext,
    onSwipeRight: handlePrev,
    threshold: 42,
  });

  // Gently center the active course chip horizontally inside the mobile strip
  // without ever jerking the vertical page scroll position.
  useEffect(() => {
    const strip = mobileStripRef.current;
    const activeTab = mobileTabRefs.current[safeIndex];
    if (!strip || !activeTab || strip.clientWidth === 0) return;
    const targetLeft =
      activeTab.offsetLeft - (strip.clientWidth - activeTab.offsetWidth) / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [safeIndex, prefersReducedMotion]);

  const handleDeckKeyDown = useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0, -1);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(total - 1, 1);
      }
    },
    [goTo, handleNext, handlePrev, total],
  );

  if (total === 0) return null;

  const current = items[safeIndex];
  const parsedCurrent = parseHighlightCaption(current.caption);
  const canAutoplay = total > 1 && !prefersReducedMotion;
  const isPaused =
    !canAutoplay || manualPaused || hoverPaused || focusPaused || !isInView || docHidden;

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      onKeyDown={handleDeckKeyDown}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={(e) => {
        if (e.target instanceof HTMLElement && e.target.matches(':focus-visible')) {
          setFocusPaused(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocusPaused(false);
        }
      }}
      className="grain-overlay relative overflow-x-clip border-b border-[rgba(197,155,82,0.16)] bg-[#1d1510] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Subtle architectural warmth behind the spotlight stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 58% at 24% 48%, rgba(197,155,82,0.09) 0%, transparent 70%), radial-gradient(ellipse 40% 45% at 88% 72%, rgba(181,90,46,0.09) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px]">
        {/* ── Editorial Header & Folio Controls (Zero Pagination Dots) ── */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#e0be7c]">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-[#c59b52]" />
              The Pass · Curated Plates
            </p>
            <h2
              id={headingId}
              className="mt-3 font-display text-3xl font-light text-[#f4efe6] sm:text-4xl lg:text-[2.65rem]"
            >
              {heading}
            </h2>
          </div>

          <div className="flex items-center justify-between gap-5 sm:justify-end">
            {/* Editorial Folio Counter */}
            <div className="flex items-baseline gap-1.5" aria-live="polite" aria-atomic="true">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={safeIndex}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_LUXE }}
                  className="inline-block font-display text-3xl font-light italic text-[#e0be7c] tabular-nums"
                >
                  {padTwo(safeIndex + 1)}
                </motion.span>
              </AnimatePresence>
              <span className="text-xs font-medium tracking-[0.2em] text-[#c2b7a8]/80 tabular-nums">
                / {padTwo(total)}
              </span>
            </div>

            {total > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous featured dish"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(197,155,82,0.3)] bg-[#241b15]/80 text-[#f4efe6] transition-colors hover:border-[#e0be7c] hover:bg-[#2f231b] hover:text-[#e0be7c]"
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                {canAutoplay && (
                  <button
                    type="button"
                    onClick={() => setManualPaused((p) => !p)}
                    aria-label={manualPaused ? 'Resume tasting slideshow' : 'Pause tasting slideshow'}
                    aria-pressed={manualPaused}
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(197,155,82,0.22)] bg-transparent text-[#c2b7a8] transition-colors hover:border-[#c59b52] hover:text-[#e0be7c]"
                  >
                    {manualPaused ? (
                      <Play size={15} aria-hidden="true" className="translate-x-[1px]" />
                    ) : (
                      <Pause size={15} aria-hidden="true" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next featured dish"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(197,155,82,0.3)] bg-[#241b15]/80 text-[#f4efe6] transition-colors hover:border-[#e0be7c] hover:bg-[#2f231b] hover:text-[#e0be7c]"
                >
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* ── Asymmetric 7 / 5 Tasting Deck ── */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* LEFT: Double-Hairline Framed Spotlight Plate */}
          <div className="relative lg:col-span-7">
            {/* Faint architectural watermark numeral peeking behind the frame */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={`wm-${safeIndex}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE_LUXE }}
                className="pointer-events-none absolute -top-10 -left-3 z-0 hidden select-none font-display text-[7rem] font-light italic leading-none text-[#e0be7c]/[0.055] sm:block lg:-top-12 lg:-left-5 lg:text-[9rem]"
              >
                {padTwo(safeIndex + 1)}
              </motion.span>
            </AnimatePresence>

            <div
              role="tabpanel"
              aria-label={`${current.title} (${safeIndex + 1} of ${total})`}
              onTouchStart={swipeHandlers.onTouchStart}
              onTouchEnd={swipeHandlers.onTouchEnd}
              className="relative z-10 rounded-[26px] border border-[rgba(197,155,82,0.26)] bg-[#221913]/90 p-2 shadow-[0_32px_70px_-38px_rgba(0,0,0,0.9)] sm:rounded-[30px] sm:p-2.5"
            >
              {/* Unobstructed photo well with directional silk curtain wipe */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[18px] bg-[#140e0b] sm:aspect-[16/11] sm:rounded-[22px]">
                <AnimatePresence initial={false} custom={direction} mode="sync">
                  <motion.div
                    key={current.src}
                    custom={direction}
                    variants={{
                      enter: (dir: 1 | -1) =>
                        prefersReducedMotion
                          ? { opacity: 0, zIndex: 2 }
                          : {
                              clipPath:
                                dir >= 0
                                  ? 'inset(0% 0% 0% 100%)'
                                  : 'inset(0% 100% 0% 0%)',
                              opacity: 1,
                              scale: 1.07,
                              zIndex: 2,
                            },
                      center: prefersReducedMotion
                        ? {
                            opacity: 1,
                            zIndex: 2,
                            transition: { duration: 0.25, ease: 'easeOut' },
                          }
                        : {
                            clipPath: 'inset(0% 0% 0% 0%)',
                            opacity: 1,
                            scale: 1,
                            zIndex: 2,
                            transition: {
                              clipPath: { duration: 0.72, ease: EASE_CURTAIN },
                              scale: { duration: 1.05, ease: EASE_LUXE },
                            },
                          },
                      exit: prefersReducedMotion
                        ? {
                            opacity: 0,
                            zIndex: 1,
                            transition: { duration: 0.2, ease: 'easeIn' },
                          }
                        : {
                            opacity: 0.35,
                            scale: 0.985,
                            zIndex: 1,
                            transition: { duration: 0.72, ease: EASE_CURTAIN },
                          },
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="absolute inset-0 will-change-[clip-path,transform,opacity]"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 56vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Quiet corner plate stamp — zero clutter over food */}
                <span className="pointer-events-none absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-2 rounded-full border border-[rgba(224,190,124,0.34)] bg-[#18120e]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f4efe6] backdrop-blur-md">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#e0be7c]" />
                  Plate {padTwo(safeIndex + 1)}
                </span>
              </div>

              {/* Balanced Editorial Caption Plaque (zero orphan price wraps!) */}
              <div className="px-3 pt-4 pb-3 sm:px-5 sm:pt-5 sm:pb-4">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={`cap-${safeIndex}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.34, ease: EASE_LUXE }}
                    className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-light text-[#f4efe6] sm:text-[1.75rem]">
                        {current.title}
                      </h3>
                      {parsedCurrent.note && (
                        <p className="mt-1.5 text-sm leading-relaxed text-[#c2b7a8] text-pretty">
                          {parsedCurrent.note}
                        </p>
                      )}
                    </div>
                    {parsedCurrent.price && (
                      <p className="shrink-0 whitespace-nowrap font-display text-2xl font-normal italic text-[#e0be7c] tabular-nums sm:text-[1.7rem]">
                        {parsedCurrent.price}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Razor-thin GPU-accelerated autoplay progress hairline */}
                <div
                  aria-hidden="true"
                  className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-[rgba(244,239,230,0.09)]"
                >
                  {canAutoplay ? (
                    <div
                      key={`${safeIndex}-${cycleKey}`}
                      onAnimationEnd={handleNext}
                      className="tasting-progress-fill h-full w-full origin-left bg-gradient-to-r from-[#b55a2e] via-[#c59b52] to-[#e0be7c]"
                      style={{
                        animationDuration: `${AUTOPLAY_MS}ms`,
                        animationPlayState: isPaused ? 'paused' : 'running',
                      }}
                    />
                  ) : (
                    <div
                      className="h-full bg-gradient-to-r from-[#b55a2e] to-[#e0be7c] transition-all duration-300"
                      style={{ width: `${((safeIndex + 1) / total) * 100}%` }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT (Desktop): Michelin-Style Printed Tasting Course Ledger */}
          <div className="hidden lg:col-span-5 lg:flex lg:flex-col">
            <div className="flex items-center justify-between border-b border-[rgba(197,155,82,0.24)] pb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c2b7a8]/80">
              <span>Tasting Index</span>
              <span className="tabular-nums text-[#e0be7c]/90">
                {padTwo(total)} Courses
              </span>
            </div>

            <div role="tablist" aria-label="Featured dishes and mocktails">
              {items.map((item, idx) => {
                const isActive = idx === safeIndex;
                const { price } = parseHighlightCaption(item.caption);
                return (
                  <button
                    key={item.src}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => goTo(idx)}
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse' && idx !== safeIndex) {
                        goTo(idx);
                      }
                    }}
                    className="group relative flex min-h-[62px] w-full cursor-pointer items-center gap-4 border-b border-[rgba(197,155,82,0.12)] px-3 py-3 text-left transition-colors"
                  >
                    {/* Smooth sliding warm wash & left brass/terracotta edge rule */}
                    {isActive && (
                      <>
                        <motion.span
                          layoutId="dining-tasting-active-wash"
                          transition={{ duration: 0.36, ease: EASE_LUXE }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(197,155,82,0.12) 0%, rgba(181,90,46,0.04) 58%, transparent 100%)',
                          }}
                        />
                        <motion.span
                          layoutId="dining-tasting-active-bar"
                          transition={{ duration: 0.36, ease: EASE_LUXE }}
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2 bottom-2 left-0 w-[2px] rounded-full bg-gradient-to-b from-[#b55a2e] to-[#e0be7c]"
                        />
                      </>
                    )}

                    {/* Index Numeral */}
                    <span
                      className={`relative z-10 w-6 shrink-0 font-display text-sm italic tabular-nums transition-colors ${
                        isActive
                          ? 'text-[#e0be7c]'
                          : 'text-[#c59b52]/55 group-hover:text-[#c59b52]'
                      }`}
                    >
                      {padTwo(idx + 1)}
                    </span>

                    {/* Circular Plate Medallion (also pre-warms all 8 WebP URLs!) */}
                    <span
                      className={`relative z-10 h-11 w-11 shrink-0 overflow-hidden rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'scale-105 border-[#e0be7c] opacity-100 shadow-[0_0_0_3px_rgba(197,155,82,0.16)]'
                          : 'border-[rgba(197,155,82,0.2)] opacity-60 saturate-[0.72] group-hover:border-[#c59b52]/65 group-hover:opacity-95 group-hover:saturate-100'
                      }`}
                    >
                      <Image
                        src={item.src}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </span>

                    {/* Dish Title */}
                    <span
                      className={`relative z-10 min-w-0 flex-1 font-display text-[1.06rem] leading-snug transition-colors ${
                        isActive
                          ? 'text-[#f4efe6]'
                          : 'text-[#c2b7a8]/85 group-hover:text-[#f4efe6]'
                      }`}
                    >
                      {item.title}
                    </span>

                    {/* Right-aligned optional price or quiet arrow cue */}
                    <span className="relative z-10 flex shrink-0 items-center gap-2.5 pl-2">
                      {price && (
                        <span
                          className={`whitespace-nowrap text-xs font-medium tabular-nums transition-colors ${
                            isActive
                              ? 'text-[#e0be7c]'
                              : 'text-[#c2b7a8]/65 group-hover:text-[#c59b52]'
                          }`}
                        >
                          {price}
                        </span>
                      )}
                      <ArrowRight
                        size={14}
                        aria-hidden="true"
                        className={`transition-all duration-300 ${
                          isActive
                            ? 'translate-x-0 text-[#e0be7c] opacity-100'
                            : '-translate-x-1.5 text-[#c59b52] opacity-0 group-hover:translate-x-0 group-hover:opacity-65'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#c2b7a8]/60">
              <span>Hover or select a course</span>
              <span>Arrow keys supported</span>
            </p>
          </div>
        </div>

        {/* ── Mobile / Tablet Scrollable Numbered Course Strip (Zero Dots) ── */}
        <div
          ref={mobileStripRef}
          role="tablist"
          aria-label="Featured dishes and mocktails"
          className="scrollbar-hide -mx-4 mt-5 flex gap-2.5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:px-6 lg:hidden"
        >
          {items.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={`mob-${item.src}`}
                ref={(el) => {
                  mobileTabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={`relative flex min-h-[52px] shrink-0 cursor-pointer items-center gap-2.5 rounded-full border py-1.5 pr-4 pl-1.5 transition-colors ${
                  isActive
                    ? 'border-[#c59b52] bg-[#2a1f18] text-[#f4efe6]'
                    : 'border-[rgba(244,239,230,0.14)] bg-[#231a14]/70 text-[#c2b7a8]'
                }`}
              >
                <span
                  className={`relative h-9 w-9 shrink-0 overflow-hidden rounded-full border ${
                    isActive
                      ? 'border-[#e0be7c] opacity-100'
                      : 'border-[rgba(197,155,82,0.2)] opacity-70'
                  }`}
                >
                  <Image src={item.src} alt="" fill sizes="36px" className="object-cover" />
                </span>
                <span className="flex flex-col items-start text-left">
                  <span
                    className={`font-display text-[10px] italic leading-none tabular-nums ${
                      isActive ? 'text-[#e0be7c]' : 'text-[#c59b52]/70'
                    }`}
                  >
                    {padTwo(idx + 1)}
                  </span>
                  <span className="mt-0.5 max-w-[148px] truncate text-xs font-medium whitespace-nowrap">
                    {item.title}
                  </span>
                </span>
                {isActive && (
                  <motion.span
                    layoutId="dining-mobile-course-underline"
                    transition={{ duration: 0.3, ease: EASE_LUXE }}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 -bottom-px left-4 h-[2px] rounded-full bg-gradient-to-r from-[#b55a2e] to-[#e0be7c]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
