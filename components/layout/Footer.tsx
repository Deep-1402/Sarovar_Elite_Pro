'use client';

import Link from 'next/link';
import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import navItemsData from '@/data/navigation.json';
import { getCallablePhones, siteConfig } from '@/lib/site';
import PhoneNumbersList from '@/components/shared/PhoneNumbersList';
import SocialIcons from '@/components/shared/SocialIcons';
import EnquiryAction from '@/components/shared/EnquiryAction';
import type { NavItem } from '@/types';

const navItems = navItemsData as NavItem[];
const currentYear = new Date().getFullYear();

export default function Footer() {
  const hasPhones = getCallablePhones().length > 0;

  return (
    <footer className="grain-overlay relative mt-auto overflow-hidden bg-[#18120e] pb-[env(safe-area-inset-bottom)] text-[#f4efe6]">
      {/* Subtle brass top rule */}
      <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-[#c59b52]/55 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 pt-16 pb-10 sm:px-6 sm:pt-20 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex min-h-[44px] items-baseline gap-2">
              <span className="font-display text-2xl font-medium tracking-[0.14em] text-[#f4efe6] sm:text-3xl">
                SAROVAR
              </span>
              <span className="font-display text-2xl italic tracking-[0.14em] text-[#c59b52] sm:text-3xl">
                Elite
              </span>
            </Link>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#e0be7c]/85">
              {siteConfig.tagline}
              {siteConfig.estYear ? ` · ESTD ${siteConfig.estYear}` : ''}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#c2b7a8]">
              {siteConfig.ui.footerBlurb}
            </p>
            <SocialIcons className="mt-6" tone="dark" />
          </div>

          {/* Explore links */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#c59b52]">
              {siteConfig.ui.quickLinksHeading}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:flex-col sm:gap-1">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[38px] items-center text-sm text-[#c2b7a8] transition-colors hover:text-[#e0be7c]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Call */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#c59b52]">
              {siteConfig.ui.contactHeading}
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 shrink-0 text-[#c59b52]" aria-hidden="true" />
                <address className="break-words text-sm not-italic leading-relaxed text-[#c2b7a8]">
                  {siteConfig.address}
                </address>
              </li>
              {hasPhones && (
                <li className="flex items-start gap-3">
                  <Phone size={16} className="mt-2.5 shrink-0 text-[#c59b52]" aria-hidden="true" />
                  <PhoneNumbersList tone="dark" />
                </li>
              )}
            </ul>
          </div>

          {/* Reservations CTA */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#c59b52]">
              {siteConfig.ui.connectHeading}
            </h3>
            <p className="mb-5 text-sm leading-relaxed text-[#c2b7a8]">
              {siteConfig.subTagline}
            </p>
            <div className="flex flex-col items-start gap-3">
              <EnquiryAction
                label={siteConfig.ui.whatsappCtaLabel}
                fallbackLabel={siteConfig.ui.enquireLabel}
                message={siteConfig.whatsappDefaultMessage}
                modalTitle={siteConfig.ui.whatsappPickerTitle}
                variant="brass"
                fallbackHref="/contact"
              />
              {siteConfig.googleMapsUrl && (
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#e0be7c] transition-opacity hover:opacity-80"
                >
                  {siteConfig.ui.directionsLabel}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Giant typographic architectural watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-12 select-none overflow-hidden text-center font-display text-[clamp(3rem,12vw,10.5rem)] font-light leading-[0.88] tracking-[0.12em] text-[#f4efe6]/[0.04]"
        >
          SAROVAR ELITE
        </div>

        {/* Bottom bar — NO Privacy/Terms per spec */}
        <div className="mt-6 flex flex-col gap-2 border-t border-[rgba(244,239,230,0.1)] pt-6 text-xs text-[#c2b7a8]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.name}. {siteConfig.ui.copyrightSuffix}
          </p>
          <p>
            {siteConfig.city}, {siteConfig.state}
            {siteConfig.isPureVeg && siteConfig.pureVegLabel ? ` · ${siteConfig.pureVegLabel}` : ''}
          </p>
        </div>
      </div>
    </footer>
  );
}
