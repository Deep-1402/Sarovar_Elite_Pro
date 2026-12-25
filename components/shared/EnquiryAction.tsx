'use client';

import Link from 'next/link';
import { MessageCircle, Phone, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink, getPrimaryCallablePhone, isWhatsAppAvailable } from '@/lib/site';
import { useWhatsApp } from '@/contexts/WhatsAppContext';

type Variant = 'olive' | 'brass' | 'outline-dark' | 'outline-light' | 'terracotta';
type Size = 'sm' | 'md';

interface EnquiryActionProps {
  label: string;
  fallbackLabel?: string;
  message?: string | null;
  modalTitle?: string;
  entityWhatsappEnabled?: boolean;
  fallbackHref?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const VARIANT_CLASS: Record<Variant, string> = {
  olive: 'bg-[#3f5224] text-[#f6f1e8] hover:bg-[#31411c] border border-[#3f5224]',
  brass: 'bg-[#c59b52] text-[#18120e] hover:bg-[#d7b069] border border-[#c59b52]',
  terracotta: 'bg-[#b55a2e] text-[#f6f1e8] hover:bg-[#9c4b24] border border-[#b55a2e]',
  'outline-dark': 'bg-transparent text-[#f4efe6] border border-[#c59b52]/65 hover:bg-[#c59b52] hover:text-[#18120e]',
  'outline-light': 'bg-transparent text-[#1b1511] border border-[#3f5224]/55 hover:bg-[#3f5224] hover:text-[#f6f1e8]',
};

const SIZE_CLASS: Record<Size, string> = {
  sm: 'min-h-[44px] px-5 py-2 text-xs',
  md: 'min-h-[48px] px-6 py-3 text-xs sm:text-sm',
};

/**
 * Single smart enquiry button used everywhere in the app:
 * - When global `whatsappEnabled` is TRUE (+ entity enabled + number configured):
 *   renders direct `wa.me` link (1 number) or opens WhatsAppPickerModal (2+ numbers).
 * - When `whatsappEnabled` is FALSE:
 *   cleanly falls back to `fallbackHref` or `tel:` link for the primary phone — ZERO dead buttons!
 */
export default function EnquiryAction({
  label,
  fallbackLabel,
  message,
  modalTitle,
  entityWhatsappEnabled,
  fallbackHref,
  variant = 'brass',
  size = 'md',
  className = '',
}: EnquiryActionProps) {
  const { whatsappPhones, openWhatsApp } = useWhatsApp();
  const canWhatsApp = isWhatsAppAvailable(entityWhatsappEnabled);
  const primaryPhone = getPrimaryCallablePhone();
  const cls = `inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold uppercase tracking-[0.14em] transition-all duration-200 ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`;

  if (canWhatsApp) {
    if (whatsappPhones.length === 1) {
      const href = buildWhatsAppLink(message, whatsappPhones[0].whatsappDigits);
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          <MessageCircle size={15} aria-hidden="true" />
          <span>{label}</span>
        </a>
      );
    }
    return (
      <button
        type="button"
        onClick={() => openWhatsApp(message, { title: modalTitle })}
        className={cls}
      >
        <MessageCircle size={15} aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }

  // Fallback mode when WhatsApp is toggled off in site.json
  const text = fallbackLabel ?? label;
  if (fallbackHref) {
    return (
      <Link href={fallbackHref} className={cls}>
        <span>{text}</span>
        <ArrowUpRight size={15} aria-hidden="true" />
      </Link>
    );
  }

  if (primaryPhone) {
    return (
      <a href={primaryPhone.telHref} className={cls}>
        <Phone size={15} aria-hidden="true" />
        <span>{text}</span>
      </a>
    );
  }

  return (
    <Link href="/contact" className={cls}>
      <span>{text}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </Link>
  );
}
