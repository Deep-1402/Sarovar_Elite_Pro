'use client';

/**
 * WhatsAppFab — Sleek single floating concierge button (NO chatbot per spec).
 * Automatically hides when site.json -> whatsappEnabled is false.
 */

import { MessageCircle } from 'lucide-react';
import { useWhatsApp } from '@/contexts/WhatsAppContext';
import { siteConfig } from '@/lib/site';

export default function WhatsAppFab() {
  const { isEnabled, openWhatsApp } = useWhatsApp();
  if (!isEnabled) return null;

  return (
    <button
      type="button"
      onClick={() =>
        openWhatsApp(siteConfig.whatsappDefaultMessage, {
          title: siteConfig.ui.whatsappPickerTitle,
        })
      }
      aria-label={siteConfig.ui.whatsappFabLabel}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[60] flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </button>
  );
}
