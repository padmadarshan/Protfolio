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
  const compositionRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const playhead = playheadRef.current;
    if (!playhead || reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(compositionRef.current, { x: -8, rotate: -3 }, { x: 8, rotate: 3, ease: "none",
        scrollTrigger: { trigger: containerRef.current, start: "top 85%", end: "bottom 20%", scrub: 0.4 } });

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

      {/* Decorative typography composition, separate from personal editing work. */}
      <div className="group relative mt-6 overflow-hidden rounded-2xl border border-lavender/20 bg-[#080b19]">
        <div className="flex items-center justify-between border-b border-lavender/15 px-4 py-3 font-mono text-[9px] uppercase tracking-[.18em] text-lavender/65">
          <span className="inline-flex items-center gap-2"><Sparkles size={12}/> Motion composition</span><span>Preview study</span>
        </div>
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden p-6">
          <div aria-hidden="true" className="absolute left-[10%] top-[10%] h-[70%] w-[70%] rotate-[-10deg] rounded-3xl border border-violet-brand/40 bg-gradient-to-br from-violet-brand/25 to-transparent transition-transform duration-700 group-hover:rotate-[-16deg]" />
          <div aria-hidden="true" className="absolute bottom-[10%] right-[8%] h-32 w-32 rounded-full border-[18px] border-indigo-brand/60 shadow-[0_0_80px_20px_rgba(81,90,218,.2)] transition-transform duration-700 group-hover:scale-110" />
          <div ref={compositionRef} className="relative z-10 w-full">
            <div className="font-mono text-[9px] uppercase tracking-[.35em] text-lavender/70">Cut · Layer · Compose</div>
            <div className="mt-3 font-display text-[clamp(2.8rem,8vw,5.5rem)] font-bold leading-[.9] tracking-[-.06em] text-ivory">FRAME<br/><span className="text-gradient-light">BY FRAME.</span></div>
            <div className="mt-5 flex items-center gap-3"><span className="h-px w-12 bg-lavender/50"/><span className="font-mono text-[9px] uppercase tracking-[.2em] text-lavender/65">A study in movement</span></div>
          </div>
          <span className="absolute bottom-3 right-4 font-mono text-[9px] text-lavender/40">01 / COMPOSITION</span>
        </div>
        <div aria-hidden="true" className="grid grid-cols-6 gap-1 border-t border-lavender/15 bg-white/[.025] p-2">
          {[0,1,2,3,4,5].map(i => <div key={i} className="relative aspect-[2/1] overflow-hidden rounded bg-indigo-brand/15"><span className="absolute inset-y-1 left-1/2 w-1/2 border border-lavender/25 bg-violet-brand/20" style={{ transform: `rotate(${i * 12 - 30}deg)` }}/><span className="absolute bottom-0 left-1 font-mono text-[7px] text-lavender/45">0{i+1}</span></div>)}
        </div>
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

      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-lavender/65">
        Motion Design · Timing &amp; Keyframe Transitions
      </p>
    </div>
  );
}
