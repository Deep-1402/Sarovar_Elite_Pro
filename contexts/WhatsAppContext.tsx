'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppLink,
  getWhatsAppPhones,
  isWhatsAppAvailable,
  siteConfig,
  type WhatsAppPhone,
} from '@/lib/site';
import { bottomSheetVariants, modalVariants, overlayVariants } from '@/lib/motion';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';

export interface OpenWhatsAppOptions {
  title?: string;
  onSelect?: (phone: WhatsAppPhone) => void;
}

interface PickerState {
  isOpen: boolean;
  message: string | null;
  title: string;
  onSelect?: (phone: WhatsAppPhone) => void;
}

interface WhatsAppContextValue {
  whatsappPhones: WhatsAppPhone[];
  isEnabled: boolean;
  openWhatsApp: (message?: string | null, options?: OpenWhatsAppOptions) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue>({
  whatsappPhones: [],
  isEnabled: false,
  openWhatsApp: () => {},
});

const WHATSAPP_PHONES = getWhatsAppPhones();
const WHATSAPP_ENABLED = isWhatsAppAvailable();
const EMPTY_SUBSCRIBE = () => () => {};

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function WhatsAppPickerModal({
  state,
  phones,
  onClose,
}: {
  state: PickerState;
  phones: WhatsAppPhone[];
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const shouldReduce = useReducedMotion();

  useFocusTrap(panelRef, state.isOpen, onClose);

  useEffect(() => {
    if (!state.isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [state.isOpen]);

  const handleSelect = useCallback(
    (phone: WhatsAppPhone) => {
      const cb = state.onSelect;
      onClose();
      cb?.(phone);
    },
    [onClose, state.onSelect],
  );

  if (typeof document === 'undefined') return null;

  const content = (
    <>
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[rgba(244,239,230,0.12)] px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
            <MessageCircle size={17} aria-hidden="true" />
          </span>
          <h2 id={titleId} className="truncate font-display text-xl font-medium text-[#f4efe6]">
            {state.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={siteConfig.ui.closeLabel}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#c2b7a8] transition-colors hover:bg-white/10 hover:text-[#f4efe6]"
        >
          <X size={18} />
        </button>
      </div>
      <div className="flex flex-col gap-3 p-5">
        {phones.map((phone) => {
          const href = buildWhatsAppLink(state.message, phone.whatsappDigits);
          if (!href) return null;
          return (
            <a
              key={phone.id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleSelect(phone)}
              className="group flex min-h-[60px] items-center justify-between gap-3 rounded-xl border border-[rgba(197,155,82,0.35)] bg-[#261d17] px-4 py-3 transition-colors hover:border-[#c59b52]"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <WhatsAppIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  {phone.label && (
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#e0be7c]">
                      {phone.label}
                    </span>
                  )}
                  <span className="block text-sm font-semibold tabular-nums text-[#f4efe6]">
                    {phone.display}
                  </span>
                </div>
              </div>
              <ArrowUpRight size={18} className="shrink-0 text-[#c59b52] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          );
        })}
      </div>
    </>
  );

  return createPortal(
    <AnimatePresence>
      {state.isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[1100] bg-black/75 backdrop-blur-sm"
            variants={shouldReduce ? undefined : overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
            aria-hidden="true"
          />
          {!isDesktop ? (
            <motion.div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              variants={shouldReduce ? undefined : bottomSheetVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[1101] overflow-hidden rounded-2xl border border-[rgba(197,155,82,0.35)] bg-[#1c1511] shadow-2xl"
            >
              {content}
            </motion.div>
          ) : (
            <div className="fixed inset-0 z-[1101] flex items-center justify-center p-6" onClick={onClose}>
              <motion.div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                variants={shouldReduce ? undefined : modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md overflow-hidden rounded-2xl border border-[rgba(197,155,82,0.35)] bg-[#1c1511] shadow-2xl"
              >
                {content}
              </motion.div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const isClient = useSyncExternalStore(EMPTY_SUBSCRIBE, () => true, () => false);
  const [pickerState, setPickerState] = useState<PickerState>({
    isOpen: false,
    message: null,
    title: siteConfig.ui.whatsappPickerTitle,
  });

  const closePicker = useCallback(() => setPickerState((prev) => ({ ...prev, isOpen: false })), []);

  const openWhatsApp = useCallback((message?: string | null, options?: OpenWhatsAppOptions) => {
    if (!WHATSAPP_ENABLED || WHATSAPP_PHONES.length === 0) return;
    if (WHATSAPP_PHONES.length === 1) {
      const single = WHATSAPP_PHONES[0];
      const url = buildWhatsAppLink(message, single.whatsappDigits);
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
        options?.onSelect?.(single);
      }
      return;
    }
    setPickerState({
      isOpen: true,
      message: message ?? null,
      title: options?.title?.trim() || siteConfig.ui.whatsappPickerTitle,
      onSelect: options?.onSelect,
    });
  }, []);

  return (
    <WhatsAppContext.Provider
      value={{
        whatsappPhones: WHATSAPP_ENABLED ? WHATSAPP_PHONES : [],
        isEnabled: WHATSAPP_ENABLED,
        openWhatsApp,
      }}
    >
      {children}
      {isClient && WHATSAPP_ENABLED && (
        <WhatsAppPickerModal state={pickerState} phones={WHATSAPP_PHONES} onClose={closePicker} />
      )}
    </WhatsAppContext.Provider>
  );
}

export function useWhatsApp(): WhatsAppContextValue {
  return useContext(WhatsAppContext);
}
