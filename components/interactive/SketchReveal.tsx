"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PenTool } from "lucide-react";
import { HOBBIES } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function SketchReveal() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const strokeRef = useRef<SVGPathElement | null>(null);
  const accentRef = useRef<SVGPathElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const stroke = strokeRef.current;
    const accent = accentRef.current;
    if (!stroke || !accent) return;

    const l1 = stroke.getTotalLength();
    const l2 = accent.getTotalLength();

    gsap.set(stroke, { strokeDasharray: l1, strokeDashoffset: reduced ? 0 : l1 });
    gsap.set(accent, { strokeDasharray: l2, strokeDashoffset: reduced ? 0 : l2 });

    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.to(stroke, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "center 45%",
          scrub: 0.45,
        },
      });
      gsap.to(accent, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 68%",
          end: "center 35%",
          scrub: 0.45,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col justify-between rounded-3xl border border-blueprint-border paper-texture p-6 text-navy shadow-[0_18px_50px_-28px_rgba(16,21,46,0.18)] sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-brand/25 bg-lavender/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-deep-indigo">
            <PenTool className="h-3.5 w-3.5" />
            Graphite &amp; Line
          </span>
          <span className="font-mono text-[10px] text-secondary">
            Study Concept
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          {HOBBIES.sketching.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          {HOBBIES.sketching.description}
        </p>
      </div>

      {/* Animated Decorative Pencil Stroke Illustration (Clearly decorative, not claimed as personal artwork) */}
      <div className="relative mt-6 overflow-hidden rounded-2xl border border-blueprint-border bg-white/80 p-5">
        <svg
          viewBox="0 0 360 190"
          className="w-full h-auto"
          fill="none"
          aria-label="Decorative animated pencil line drawing representing architectural sketching"
        >
          {/* Subtle drafting guide lines */}
          <line x1="20" y1="150" x2="340" y2="150" stroke="#D9DCE8" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="180" y1="18" x2="180" y2="170" stroke="#D9DCE8" strokeWidth="1" strokeDasharray="4 4" />

          {/* Primary continuous graphite-like architectural contour */}
          <path
            ref={strokeRef}
            d="M28 148 C62 118, 92 78, 126 112 C154 140, 174 42, 212 58 C246 72, 240 132, 276 116 C302 104, 314 68, 336 44"
            stroke="#10152E"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Secondary indigo construction stroke */}
          <path
            ref={accentRef}
            d="M44 134 Q112 36 184 96 T322 72"
            stroke="#515ADA"
            strokeOpacity="0.65"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Corner drafting ticks */}
          <path d="M18 30 V18 H30" stroke="#515ADA" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M330 18 H342 V30" stroke="#515ADA" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M18 160 V172 H30" stroke="#515ADA" strokeOpacity="0.35" strokeWidth="1" />
          <path d="M330 172 H342 V160" stroke="#515ADA" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-secondary/75">
        Decorative line study · ready for sketches in /public/images/sketches
      </p>
    </div>
  );
}
