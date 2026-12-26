"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { EASE_SIGNATURE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  isOpen: boolean;
  activeId: string;
  hasResume: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function MobileMenu({
  isOpen,
  activeId,
  hasResume,
  onClose,
  onNavigate,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[80] flex flex-col bg-ivory blueprint-grid lg:hidden"
        >
          {/* Header */}
          <div className="flex h-16 items-center justify-between px-5 border-b border-blueprint-border/70">
            <span className="font-display text-xl font-bold tracking-tight text-navy">
              PD<span className="text-indigo-brand">.</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blueprint-border bg-surface text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.045,
                    ease: EASE_SIGNATURE,
                  }}
                  onClick={() => {
                    onNavigate(item.id);
                    onClose();
                  }}
                  className={cn(
                    "flex items-baseline gap-4 border-b border-blueprint-border/60 py-4 text-left transition min-h-[48px]",
                    isActive ? "text-indigo-brand" : "text-navy"
                  )}
                >
                  <span className="font-mono text-xs text-indigo-brand/80">
                    {item.index}
                  </span>
                  <span className="font-display text-2xl font-bold tracking-tight">
                    {item.label}
                  </span>
                </motion.button>
              );
            })}
          </nav>

          {/* Footer actions */}
          <div className="border-t border-blueprint-border/70 px-6 py-6 space-y-4">
            {hasResume && (
              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-medium text-ivory"
              >
                Resume <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <div className="flex items-center justify-between text-xs font-mono text-secondary">
              <span>{SITE_CONFIG.locationShort}</span>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-indigo-brand"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
