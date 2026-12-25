'use client';

/**
 * PageLoader — Kinetic typographic reveal for Sarovar Elite (NO logo / SVG crest).
 * Sequence (~3.0s hold before curtain lift, first browser session only, 4.2s hard safety timeout):
 *  1. Masked letter-stagger wordmark rise with unhurried optical tracking settle
 *  2. Center-out Champagne Brass hairline + ESTD micro-stamp + tagline bloom
 *  3. Dignified hold (~1.0s) followed by architectural curtain lift into the Hero
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { siteConfig } from '@/lib/site';
import { EASE_CURTAIN, EASE_LUXE } from '@/lib/motion';

const LOADER_KEY = 'sarovar_elite_loader_seen_v1';

export default function PageLoader() {
  const [visible, setVisible] = useState(false);
  const shouldReduce = useReducedMotion();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      if (sessionStorage.getItem(LOADER_KEY) === 'true') return;
    } catch {
      // sessionStorage may be blocked in strict private mode
    }

    const startTimer = window.setTimeout(() => setVisible(true), 0);
    const finish = () => {
      setVisible(false);
      try {
        sessionStorage.setItem(LOADER_KEY, 'true');
      } catch {
        // ignore
      }
    };

    const doneTimer = window.setTimeout(finish, shouldReduce ? 480 : 3000);
    const safetyTimer = window.setTimeout(finish, 4200);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [shouldReduce]);

  const nameParts = siteConfig.name.trim().toUpperCase().split(/\s+/);
  const primaryWord = nameParts[0] ?? 'SAROVAR';
  const secondaryWord = nameParts.slice(1).join(' ') || 'ELITE';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="sarovar-loader"
          role="status"
          aria-live="polite"
          aria-label={`Loading ${siteConfig.name}`}
          className="grain-overlay fixed inset-0 z-[9999] flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#17110d] px-6 text-[#f4efe6]"
          initial={{ y: 0 }}
          exit={shouldReduce ? { opacity: 0 } : { y: '-100%' }}
          transition={
            shouldReduce
              ? { duration: 0.35, ease: 'easeOut' }
              : { duration: 0.72, ease: EASE_CURTAIN }
          }
        >
          {/* Warm architectural spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 60% 45% at 50% 48%, rgba(197,155,82,0.13) 0%, rgba(63,82,36,0.08) 42%, transparent 72%)',
            }}
          />

          <div className="relative flex flex-col items-center text-center">
            {/* Upper heritage stamp */}
            {siteConfig.estYear && (
              <motion.p
                className="mb-4 text-[11px] font-medium uppercase text-[#e0be7c]/85 sm:mb-5 sm:text-xs"
                initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 10, letterSpacing: '0.48em' }}
                animate={{ opacity: 1, y: 0, letterSpacing: '0.32em' }}
                transition={{ duration: 0.95, delay: 0.5, ease: EASE_LUXE }}
              >
                ESTD {siteConfig.estYear} · {siteConfig.city.toUpperCase()}
              </motion.p>
            )}

            {/* Primary word masked letter rise */}
            <div className="overflow-hidden py-1">
              <motion.div
                className="flex items-center justify-center font-display text-[clamp(2.2rem,9.5vw,5.4rem)] font-light leading-none tracking-[0.18em] text-[#f4efe6]"
                initial={shouldReduce ? { opacity: 1 } : { letterSpacing: '0.36em' }}
                animate={{ letterSpacing: '0.18em' }}
                transition={{ duration: 1.4, ease: EASE_LUXE }}
              >
                {primaryWord.split('').map((ch, i) => (
                  <motion.span
                    key={`${ch}-${i}`}
                    className="inline-block"
                    initial={shouldReduce ? { opacity: 1, y: 0 } : { y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: shouldReduce ? 0 : i * 0.065,
                      ease: EASE_LUXE,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* Brass hairline rule expanding from center */}
            <motion.div
              aria-hidden="true"
              className="my-3 h-px w-[min(22rem,72vw)] origin-center bg-gradient-to-r from-transparent via-[#c59b52] to-transparent sm:my-4"
              initial={shouldReduce ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0.4 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.45, ease: EASE_LUXE }}
            />

            {/* Secondary italic brass word */}
            <div className="overflow-hidden pb-1">
              <motion.div
                className="flex items-center justify-center font-display text-[clamp(1.65rem,6.5vw,3.6rem)] font-normal italic leading-none tracking-[0.28em] text-[#c59b52]"
                initial={shouldReduce ? { opacity: 1 } : { letterSpacing: '0.46em' }}
                animate={{ letterSpacing: '0.28em' }}
                transition={{ duration: 1.35, delay: 0.32, ease: EASE_LUXE }}
              >
                {secondaryWord.split('').map((ch, i) => (
                  <motion.span
                    key={`${ch}-${i}`}
                    className="inline-block"
                    initial={shouldReduce ? { opacity: 1, y: 0 } : { y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: shouldReduce ? 0 : 0.42 + i * 0.07,
                      ease: EASE_LUXE,
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </motion.div>
            </div>

            {/* Tagline whisper */}
            <motion.p
              className="mt-5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#c2b7a8] sm:mt-6"
              initial={shouldReduce ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ duration: 0.85, delay: 1.15, ease: EASE_LUXE }}
            >
              {siteConfig.tagline}
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
