"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Film, Sparkles } from "lucide-react";
import { HOBBIES } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function EditingTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playheadRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const playhead = playheadRef.current;
    if (!playhead || reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        playhead,
        { left: "12%" },
        {
          left: "86%",
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 25%",
            scrub: 0.4,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div
      ref={containerRef}
      className="flex h-full flex-col justify-between rounded-3xl border border-lavender/20 bg-dark-bg p-6 text-ivory shadow-[0_24px_60px_-24px_rgba(16,21,46,0.45)] sm:p-8"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-lavender/20 bg-white/[0.05] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-lavender">
            <Film className="h-3.5 w-3.5" />
            {HOBBIES.videoEditing.tool}
          </span>
          <span className="font-mono text-[10px] text-lavender/60">
            00:12:08:24
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {HOBBIES.videoEditing.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-lavender/75">
          {HOBBIES.videoEditing.description}
        </p>
      </div>

      {/* Preview Monitor & Motion Curve */}
      <div className="mt-6 rounded-2xl border border-lavender/15 bg-[#151A36] p-4">
        <div className="flex items-center justify-between font-mono text-[10px] text-lavender/60 mb-2">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-violet-brand" />
            Easing Curve · cubic-bezier(0.22, 1, 0.36, 1)
          </span>
          <span>60 FPS</span>
        </div>

        <svg viewBox="0 0 320 68" className="w-full h-auto" fill="none">
          <line x1="12" y1="56" x2="308" y2="56" stroke="#D8D5FF" strokeOpacity="0.16" />
          <line x1="12" y1="12" x2="12" y2="56" stroke="#D8D5FF" strokeOpacity="0.16" />
          <path
            d="M12 56 C78 56, 98 14, 170 16 C230 18, 250 42, 308 12"
            stroke="url(#curveGrad)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="98" cy="24" r="4" fill="#0D1025" stroke="#8B5CF6" strokeWidth="2" />
          <circle cx="242" cy="34" r="4" fill="#0D1025" stroke="#515ADA" strokeWidth="2" />
          <defs>
            <linearGradient id="curveGrad" x1="12" y1="56" x2="308" y2="12" gradientUnits="userSpaceOnUse">
              <stop stopColor="#515ADA" />
              <stop offset="1" stopColor="#C4B5FD" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Layered Timeline Tracks */}
      <div className="relative mt-5 overflow-hidden rounded-2xl border border-lavender/15 bg-[#0A0D1E] p-4">
        {/* Scroll-linked playhead */}
        <div
          ref={playheadRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-[1.5px] bg-violet-brand"
          style={{ left: "34%" }}
        >
          <span className="absolute -top-0.5 -left-[4px] h-2.5 w-2.5 rotate-45 bg-violet-brand" />
        </div>

        <div className="space-y-2.5">
          {HOBBIES.videoEditing.tracks.map((track) => (
            <div key={track.label} className="space-y-1">
              <div className="font-mono text-[9px] uppercase tracking-wider text-lavender/55">
                {track.label}
              </div>
              <div className="relative h-6 w-full rounded-md bg-white/[0.04]">
                <div
                  className="absolute top-1 bottom-1 flex items-center justify-between rounded px-2"
                  style={{
                    left: `${track.start}%`,
                    width: `${track.width}%`,
                    backgroundColor: `${track.color}44`,
                    border: `1px solid ${track.color}aa`,
                  }}
                >
                  {/* Keyframe diamonds */}
                  <span className="h-1.5 w-1.5 rotate-45 bg-lavender" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-lavender/80" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-lavender" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-lavender/50">
        Interactive timeline concept · add edits in /public/videos/edits
      </p>
    </div>
  );
}
