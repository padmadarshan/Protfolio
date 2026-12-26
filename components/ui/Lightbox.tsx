"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { EASE_SIGNATURE } from "@/lib/animations";

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  meta?: string;
  verifyUrl?: string;
  onPrev?: () => void;
  onNext?: () => void;
  counter?: string;
}

export function Lightbox({
  isOpen,
  onClose,
  imageSrc,
  imageAlt,
  title,
  subtitle,
  meta,
  verifyUrl,
  onPrev,
  onNext,
  counter,
}: LightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (isOpen) {
      triggerRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = "hidden";
      setTimeout(() => closeBtnRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = "";
      triggerRef.current?.focus?.();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, onPrev, onNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 50 && onPrev) onPrev();
    if (delta < -50 && onNext) onNext();
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-dark-bg/92 p-4 sm:p-6"
          style={{ backdropFilter: "blur(8px)" }}
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar */}
          <div
            className="mb-3 flex w-full max-w-5xl items-center justify-between gap-4 text-ivory"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-3">
                {counter && (
                  <span className="font-mono text-xs text-lavender/70">
                    {counter}
                  </span>
                )}
                <h3 className="truncate font-display text-base font-semibold sm:text-lg">
                  {title}
                </h3>
              </div>
              {subtitle && (
                <p className="truncate text-xs text-lavender/70 sm:text-sm">
                  {subtitle}
                  {meta ? ` · ${meta}` : ""}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {verifyUrl && (
                <a
                  href={verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-lavender/30 bg-white/10 px-3.5 py-2 text-xs font-medium text-ivory transition hover:bg-white/20"
                >
                  Verify <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-lavender/25 bg-white/10 text-ivory transition hover:bg-white/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Image Stage */}
          <motion.div
            key={imageSrc}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-2xl border border-lavender/20 bg-white/5 p-2 sm:p-4"
            style={{ maxHeight: "76dvh" }}
          >
            <div className="relative h-full w-full min-h-[260px] sm:min-h-[420px]">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                sizes="(max-width: 1200px) 95vw, 1024px"
                className="object-contain"
                priority
              />
            </div>

            {onPrev && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous certificate"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-dark-bg/80 text-ivory transition hover:bg-indigo-brand cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {onNext && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next certificate"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-dark-bg/80 text-ivory transition hover:bg-indigo-brand cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </motion.div>

          {/* Bottom hint & mobile verify */}
          <div
            className="mt-3 flex w-full max-w-5xl items-center justify-between text-xs text-lavender/65"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono">
              ESC to close{onPrev && onNext ? " · ← → or swipe to navigate" : ""}
            </span>
            {verifyUrl && (
              <a
                href={verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex sm:hidden items-center gap-1 text-lavender underline underline-offset-4"
              >
                Verify credential <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
