'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import navItemsData from '@/data/navigation.json';
import { getPrimaryCallablePhone, siteConfig } from '@/lib/site';
import { normalizePath } from '@/lib/utils';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import { drawerVariants, overlayVariants, staggerContainerVariants, staggerItemVariants } from '@/lib/motion';
import EnquiryAction from '@/components/shared/EnquiryAction';
import type { NavItem } from '@/types';

const navItems = navItemsData as NavItem[];
const primaryPhone = getPrimaryCallablePhone();

/** Routes whose hero is light/ivory so header text adapts smoothly before scroll. */
const LIGHT_TOP_ROUTES = new Set(['/rooms', '/gallery', '/about', '/testimonials', '/contact']);

export default function Header() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);
  const shouldReduce = useReducedMotion();

  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const isDesktop = useMediaQuery('(min-width: 72rem)');
  const [wasDesktop, setWasDesktop] = useState(isDesktop);
  const drawerRef = useRef<HTMLDivElement>(null);

  if (lastPath !== pathname) {
    setLastPath(pathname);
    if (drawerOpen) setDrawerOpen(false);
  }
  if (wasDesktop !== isDesktop) {
    setWasDesktop(isDesktop);
    if (isDesktop && drawerOpen) setDrawerOpen(false);
  }

  const closeDrawer = useCallback(() => setDrawerOpen(false), [setDrawerOpen]);
  useFocusTrap(drawerRef, drawerOpen, closeDrawer);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 40);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const useDarkText = !isScrolled && LIGHT_TOP_ROUTES.has(currentPath);

  return (
    <>
      <header
        className={[
          'fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300',
          isScrolled
            ? 'border-b border-[rgba(244,239,230,0.12)] bg-[#18120e]/92 backdrop-blur-md'
            : useDarkText
              ? 'border-b border-[rgba(27,21,17,0.08)] bg-[#f6f1e8]/80 backdrop-blur-sm'
              : 'border-b border-transparent bg-gradient-to-b from-[#18120e]/75 to-transparent',
        ].join(' ')}
      >
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
          {/* Pure typographic wordmark — NO logo */}
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="group flex min-h-[44px] shrink-0 items-baseline gap-1.5 whitespace-nowrap"
          >
            <span
              className={`font-display text-xl font-medium tracking-[0.14em] transition-colors sm:text-[22px] ${
                useDarkText ? 'text-[#1b1511]' : 'text-[#f4efe6]'
              }`}
            >
              SAROVAR
            </span>
            <span className="font-display text-lg italic tracking-[0.14em] text-[#c59b52] sm:text-xl">
              Elite
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {navItems.map((item) => {
              const isActive = currentPath === normalizePath(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={[
                    'relative whitespace-nowrap py-2 text-[13px] font-medium uppercase tracking-[0.11em] transition-colors',
                    isActive
                      ? 'text-[#c59b52]'
                      : useDarkText
                        ? 'text-[#2c231c]/85 hover:text-[#3f5224]'
                        : 'text-[#f4efe6]/85 hover:text-[#e0be7c]',
                  ].join(' ')}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      className="absolute inset-x-0 bottom-0.5 h-[1.5px] bg-[#c59b52]"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop right action (WhatsApp when enabled, Call Desk when paused!) */}
          <div className="hidden shrink-0 items-center lg:flex">
            <EnquiryAction
              label={siteConfig.ui.whatsappCtaLabel}
              fallbackLabel={primaryPhone ? `${siteConfig.ui.callLabel}` : siteConfig.ui.enquireLabel}
              message={siteConfig.whatsappDefaultMessage}
              modalTitle={siteConfig.ui.whatsappPickerTitle}
              variant={useDarkText ? 'olive' : 'brass'}
              size="sm"
            />
          </div>

          {/* Mobile / Tablet controls */}
          <div className="flex shrink-0 items-center gap-1 lg:hidden">
            {primaryPhone && (
              <a
                href={primaryPhone.telHref}
                aria-label={`${siteConfig.ui.callLabel} ${primaryPhone.display}`}
                className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                  useDarkText ? 'text-[#3f5224] hover:bg-black/5' : 'text-[#e0be7c] hover:bg-white/10'
                }`}
              >
                <Phone size={18} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              aria-label={drawerOpen ? siteConfig.ui.closeLabel : siteConfig.ui.menuLabel}
              aria-expanded={drawerOpen}
              aria-controls="sarovar-mobile-drawer"
              className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-colors ${
                useDarkText ? 'text-[#1b1511] hover:bg-black/5' : 'text-[#f4efe6] hover:bg-white/10'
              }`}
            >
              {drawerOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              key="drawer-backdrop"
              className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm lg:hidden"
              variants={shouldReduce ? undefined : overlayVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={closeDrawer}
              aria-hidden="true"
            />
            <motion.div
              ref={drawerRef}
              key="drawer-panel"
              id="sarovar-mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={siteConfig.ui.menuLabel}
              variants={shouldReduce ? undefined : drawerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-y-0 right-0 z-[71] flex w-[min(21rem,86vw)] flex-col border-l border-[rgba(197,155,82,0.22)] bg-[#18120e] pt-[env(safe-area-inset-top)] text-[#f4efe6] shadow-2xl lg:hidden"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-[rgba(244,239,230,0.1)] px-6">
                <span className="font-display text-lg tracking-[0.12em] text-[#e0be7c]">
                  {siteConfig.ui.menuLabel}
                </span>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label={siteConfig.ui.closeLabel}
                  className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#c2b7a8] hover:bg-white/10 hover:text-[#f4efe6]"
                >
                  <X size={20} />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-5">
                <motion.ul
                  className="flex flex-col gap-1"
                  variants={shouldReduce ? undefined : staggerContainerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {navItems.map((item, idx) => {
                    const isActive = currentPath === normalizePath(item.href);
                    return (
                      <motion.li key={item.href} variants={shouldReduce ? undefined : staggerItemVariants}>
                        <Link
                          href={item.href}
                          onClick={closeDrawer}
                          className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-2.5 font-display text-xl transition-colors ${
                            isActive
                              ? 'bg-[#29351b] text-[#e0be7c]'
                              : 'text-[#f4efe6]/90 hover:bg-white/5 hover:text-[#e0be7c]'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-sans text-[11px] tabular-nums tracking-[0.18em] text-[#c59b52]/70">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </Link>
                      </motion.li>
                    );
                  })}
                </motion.ul>
              </nav>

              <div className="shrink-0 border-t border-[rgba(244,239,230,0.1)] px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <EnquiryAction
                  label={siteConfig.ui.whatsappCtaLabel}
                  fallbackLabel={primaryPhone ? `${siteConfig.ui.callLabel} · ${primaryPhone.display}` : siteConfig.ui.enquireLabel}
                  message={siteConfig.whatsappDefaultMessage}
                  modalTitle={siteConfig.ui.whatsappPickerTitle}
                  variant="brass"
                  className="w-full"
                />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
