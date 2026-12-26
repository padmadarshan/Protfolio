"use client";

import { motion } from "motion/react";
import { EASE_SIGNATURE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface BrandLogoProps {
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Custom geometric PD monogram inspired by software architecture, connected nodes,
 * and blueprint construction lines. Draws itself on initial mount and responds to hover.
 */
export function BrandLogo({ onClick }: BrandLogoProps) {
  const reduced = useReducedMotion();

  return (
    <a
      href="#about"
      onClick={onClick}
      aria-label="Padma Darshan V — Software Developer (Back to top)"
      className="group inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-brand"
    >
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blueprint-border bg-surface/95 shadow-[0_6px_18px_-10px_rgba(16,21,46,0.3)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:border-indigo-brand/60 group-hover:shadow-[0_10px_24px_-10px_rgba(81,90,218,0.45)]">
        <svg
          viewBox="0 0 40 40"
          className="h-7 w-7 overflow-visible"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="pdNodeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D8D5FF" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#515ADA" />
            </linearGradient>
          </defs>

          {/* Subtle blueprint corner guides */}
          <path
            d="M4 10 V4 H10 M30 4 H36 V10 M36 30 V36 H30 M10 36 H4 V30"
            stroke="#515ADA"
            strokeOpacity="0.28"
            strokeWidth="1"
            className="transition-opacity duration-300 group-hover:stroke-opacity-70"
          />

          {/* Interlocked geometric P */}
          <motion.path
            d="M9 30 V10 H17.5 C21 10 23 12 23 15.2 C23 18.4 21 20.4 17.5 20.4 H9"
            stroke="#10152E"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.7, ease: EASE_SIGNATURE }}
          />

          {/* Connected geometric D sharing the vertical axis */}
          <motion.path
            d="M19 10 H23.5 C29 10 32.5 14 32.5 20 C32.5 26 29 30 23.5 30 H19 V20.4"
            stroke="#515ADA"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, delay: 0.16, ease: EASE_SIGNATURE }}
            className="transition-colors duration-300 group-hover:stroke-deep-indigo"
          />

          {/* Horizontal signal connector */}
          <motion.line
            x1="15"
            y1="25"
            x2="26"
            y2="25"
            stroke="#8B5CF6"
            strokeWidth="1.2"
            strokeDasharray="2 2"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 0.4, delay: 0.45 }}
            className="transition-all duration-300 group-hover:opacity-100"
          />

          {/* Lavender-indigo node accent */}
          <motion.circle
            cx="29"
            cy="11"
            r="2.6"
            fill="url(#pdNodeGrad)"
            stroke="#FFFFFF"
            strokeWidth="1"
            initial={reduced ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.35, delay: 0.55, ease: EASE_SIGNATURE }}
            className="transition-transform duration-300 origin-[29px_11px] group-hover:scale-125"
          />
        </svg>
      </div>

      {/* Compact Personal Identity Lockup */}
      <div className="hidden flex-col leading-none sm:flex">
        <span className="font-display text-[13px] font-bold tracking-[0.04em] text-navy transition-colors group-hover:text-deep-indigo">
          PADMA DARSHAN
        </span>
        <span className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-secondary">
          Software Developer
        </span>
      </div>
    </a>
  );
}
