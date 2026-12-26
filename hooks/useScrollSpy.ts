"use client";

import { useEffect, useState, useRef } from "react";
import { NAV_ITEMS } from "@/data/portfolio";

export interface ScrollState {
  activeSection: string;
  /** Normalized 0..1 overall reading progress across the 7 sections */
  progress: number;
  /** Whether the user has scrolled past the top header threshold */
  scrolled: boolean;
}

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const NAV_HEIGHT = 76;

/**
 * Single authoritative scroll model shared by Navbar, SignalPath, and section transitions.
 * Uses real DOM section boundaries, handles resize/font/image layout shifts, and avoids
 * IntersectionObserver ratio bugs on tall sections like About and Projects.
 */
export function useScrollSpy(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    activeSection: "about",
    progress: 0,
    scrolled: false,
  });

  const lastRef = useRef<ScrollState>({
    activeSection: "about",
    progress: 0,
    scrolled: false,
  });

  useEffect(() => {
    let rafId = 0;

    const compute = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const vh = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const maxScroll = Math.max(1, docHeight - vh);

      const scrolled = scrollY > 24;
      const rawProgress = Math.min(1, Math.max(0, scrollY / maxScroll));

      // Compute active section using a consistent reading line near upper-middle viewport
      let activeSection = SECTION_IDS[0];

      if (scrollY <= 40) {
        activeSection = "about";
      } else if (scrollY + vh >= docHeight - 40) {
        activeSection = "contact";
      } else {
        const readingLine = scrollY + NAV_HEIGHT + (vh - NAV_HEIGHT) * 0.28;

        for (let i = 0; i < SECTION_IDS.length; i++) {
          const id = SECTION_IDS[i];
          const el = document.getElementById(id);
          if (!el) continue;

          const rect = el.getBoundingClientRect();
          const top = rect.top + scrollY;
          const bottom = top + rect.height;

          if (readingLine >= top && readingLine < bottom) {
            activeSection = id;
            break;
          }

          if (top <= readingLine) {
            activeSection = id;
          }
        }
      }

      const prev = lastRef.current;
      // Avoid unnecessary React re-renders: only update when activeSection, scrolled,
      // or quantized progress meaningfully changes.
      const progressRounded = Math.round(rawProgress * 1000) / 1000;
      if (
        prev.activeSection !== activeSection ||
        prev.scrolled !== scrolled ||
        Math.abs(prev.progress - progressRounded) >= 0.002
      ) {
        const next: ScrollState = {
          activeSection,
          progress: progressRounded,
          scrolled,
        };
        lastRef.current = next;
        setState(next);
      }
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(compute);
    };

    // Run immediately on mount, and again after fonts/images finish laying out
    compute();
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(document.body);

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("hashchange", schedule);
    window.addEventListener("load", schedule);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      window.removeEventListener("load", schedule);
    };
  }, []);

  return state;
}
