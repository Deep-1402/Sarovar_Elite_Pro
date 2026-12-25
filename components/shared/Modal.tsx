'use client';

import React, { useEffect, useId, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { bottomSheetVariants, modalVariants, overlayVariants } from '@/lib/motion';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';
import { useFocusTrap } from '@/lib/hooks/useFocusTrap';
import { siteConfig } from '@/lib/site';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function Modal({ isOpen, onClose, title, children, className = '' }: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const shouldReduce = useReducedMotion();

  useFocusTrap(panelRef, isOpen, onClose);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleOverlay = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  if (typeof document === 'undefined') return null;

  const inner = (
    <>
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[rgba(27,21,17,0.1)] px-5 py-4 sm:px-6">
        {title ? (
          <h2 id={titleId} className="truncate font-display text-xl font-medium text-[#1b1511] sm:text-2xl">
            {title}
          </h2>
        ) : (
          <span aria-hidden="true" />
        )}
        <button
          type="button"
          onClick={onClose}
          aria-label={siteConfig.ui.closeLabel}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5d5146] transition-colors hover:bg-[#e8dfd0] hover:text-[#1b1511]"
        >
          <X size={20} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
    </>
  );

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="modal-bg"
            className="fixed inset-0 z-[900] bg-[#120d0a]/78 backdrop-blur-sm"
            variants={shouldReduce ? undefined : overlayVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={handleOverlay}
            aria-hidden="true"
          />
          {!isDesktop ? (
            <motion.div
              key="modal-sheet"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              variants={shouldReduce ? undefined : bottomSheetVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-[901] flex max-h-[calc(100dvh-4.5rem-env(safe-area-inset-top))] flex-col overflow-hidden rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#f6f1e8] shadow-2xl ${className}`}
            >
              {inner}
            </motion.div>
          ) : (
            <div
              key="modal-desktop"
              className="fixed inset-0 z-[901] flex items-center justify-center p-6"
              onClick={handleOverlay}
            >
              <motion.div
                ref={panelRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                variants={shouldReduce ? undefined : modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                onClick={(e) => e.stopPropagation()}
                className={`flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[rgba(27,21,17,0.12)] bg-[#f6f1e8] shadow-2xl ${className}`}
              >
                {inner}
              </motion.div>
            </div>
          )}
        </>
      )}
    </AnimatePresence>,
    document.body,
  );
}
