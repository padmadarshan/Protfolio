"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Decorative thin indigo signal line that travels vertically along the left rail
 * of the page as the user scrolls, visually connecting all 7 sections from hero
 * architecture down to the Contact PD monogram.
 */
export function SignalPath() {
  const pathRef = useRef<SVGPathElement | null>(null);
  const pulseRef = useRef<SVGCircleElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const path = pathRef.current;
    const pulse = pulseRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: reduced ? 0 : length,
    });

    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          onUpdate: (self) => {
            if (!pulse) return;
            const pt = path.getPointAtLength(self.progress * length);
            pulse.setAttribute("cx", String(pt.x));
            pulse.setAttribute("cy", String(pt.y));
          },
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-2 top-0 bottom-0 z-20 hidden w-8 xl:block"
    >
      <svg
        viewBox="0 0 32 1000"
        preserveAspectRatio="none"
        className="h-full w-full"
        fill="none"
      >
        {/* Subtle static blueprint rail */}
        <path
          d="M16 0 V140 L24 160 V320 L8 340 V520 L24 540 V720 L8 740 V880 L16 900 V1000"
          stroke="#515ADA"
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        {/* Animated traveling signal */}
        <path
          ref={pathRef}
          d="M16 0 V140 L24 160 V320 L8 340 V520 L24 540 V720 L8 740 V880 L16 900 V1000"
          stroke="url(#signalGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Leading pulse dot */}
        {!reduced && (
          <circle
            ref={pulseRef}
            cx="16"
            cy="0"
            r="3"
            fill="#515ADA"
            className="animate-pulse-node"
          />
        )}
        <defs>
          <linearGradient id="signalGrad" x1="0" y1="0" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#515ADA" stopOpacity="0.2" />
            <stop offset="45%" stopColor="#515ADA" stopOpacity="0.85" />
            <stop offset="75%" stopColor="#8B5CF6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#3730A3" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
