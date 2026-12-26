"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PenTool } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const CONTOURS = [
  "M44 264 C91 218 126 130 175 183 C218 231 240 87 291 107 C341 127 325 231 378 198 C417 176 433 130 474 83",
  "M62 244 Q151 104 249 165 T455 123",
];

export function SketchReveal() {
  const card = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const tracing = useRef<SVGSVGElement>(null);
  const keyframe = useRef<SVGGElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const paths = tracing.current?.querySelectorAll("[data-trace] path");
    if (!paths?.length) return;
    gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: reduced ? 0 : 1 });
    gsap.set(keyframe.current, { x: reduced ? 220 : 0 });
    if (reduced) return;
    const context = gsap.context(() => {
      gsap.fromTo(tracing.current, { x: -8, rotate: -3 }, {
        x: 8, rotate: 3, ease: "none",
        scrollTrigger: { trigger: card.current, start: "top 85%", end: "bottom 20%", scrub: .4 },
      });
      gsap.fromTo(keyframe.current, { x: 0 }, { x: 392, ease: "none", scrollTrigger: { trigger: card.current, start: "top 80%", end: "bottom 25%", scrub: .4 } });
      gsap.to(paths, {
        strokeDashoffset: 0, stagger: .08, ease: "none",
        scrollTrigger: { trigger: frame.current, start: "top 80%", end: "bottom 75%", scrub: .5 },
      });
    }, card);
    return () => context.revert();
  }, [reduced]);

  return <div ref={card} className="flex h-full flex-col rounded-3xl border border-blueprint-border paper-texture p-6 text-navy shadow-[0_18px_50px_-28px_rgba(16,21,46,0.18)] sm:p-8">
    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-brand/25 bg-lavender/35 px-3 py-1 font-mono text-[10px] uppercase tracking-[.18em] text-deep-indigo"><PenTool size={14}/> Graphite &amp; Line</span>
    <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">Sketch Artist</h3>
    <p className="mt-2 text-sm leading-relaxed text-secondary">Sketching helps me slow down, observe details and explore ideas through lines, shadows and composition.</p>
    <figure className="mt-6">
      <div ref={frame} className="relative overflow-hidden rounded-2xl border border-blueprint-border bg-[#fdfcf8] p-3 sm:p-5">
        <div className="flex items-center justify-between px-2 pt-2 font-mono text-[9px] uppercase tracking-[.2em] text-secondary/70"><span>Contour study</span><span>01 / Line &amp; Form</span></div>
        <svg ref={tracing} viewBox="0 0 520 340" fill="none" role="img" aria-label="Decorative graphite and indigo line study that traces itself as you scroll" className="mt-3 h-auto w-full">
          <defs>
            <pattern id="sketch-paper-grid" width="24" height="24" patternUnits="userSpaceOnUse"><polyline points="0,24 0,0 24,0" stroke="#515ADA" strokeWidth=".6" strokeOpacity=".17"/></pattern>
            <linearGradient id="sketch-ink" x1="44" y1="264" x2="474" y2="83" gradientUnits="userSpaceOnUse"><stop stopColor="#3730A3"/><stop offset=".5" stopColor="#8B5CF6"/><stop offset="1" stopColor="#515ADA"/></linearGradient>
          </defs>
          <rect x="20" y="20" width="480" height="288" rx="12" fill="url(#sketch-paper-grid)"/>
          <g stroke="#515ADA" strokeOpacity=".17" strokeWidth="1">
            <line x1="44" y1="280" x2="474" y2="280" strokeDasharray="3 6"/>
            <line x1="260" y1="48" x2="260" y2="292" strokeDasharray="3 6"/>
            <line x1="44" y1="264" x2="175" y2="183" strokeDasharray="3 6"/>
            <line x1="291" y1="107" x2="378" y2="198" strokeDasharray="3 6"/>
          </g>
          <g stroke="#515ADA" strokeOpacity=".4" strokeWidth="1.2">
            <polyline points="32,54 32,36 50,36"/><polyline points="470,36 488,36 488,54"/>
            <polyline points="32,274 32,292 50,292"/><polyline points="470,292 488,292 488,274"/>
          </g>
          <g ref={keyframe} aria-hidden="true" transform="translate(0 0)">
            <line x1="54" y1="46" x2="54" y2="282" stroke="#8B5CF6" strokeWidth="1" strokeOpacity=".65"/>
            <polygon points="54,39 59,44 54,49 49,44" fill="#8B5CF6"/>
            <polygon points="54,278 58,282 54,286 50,282" fill="#8B5CF6"/>
          </g>
          <g data-trace="">
            <path d={CONTOURS[1]} pathLength={1} stroke="url(#sketch-ink)" strokeWidth="1.8" strokeOpacity=".6" strokeLinecap="round"/>
            <path d={CONTOURS[0]} pathLength={1} stroke="#10152E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g fill="#fdfcf8" stroke="#515ADA" strokeWidth="1.3">
            <circle cx="44" cy="264" r="3.5"/><circle cx="291" cy="107" r="3.5"/><circle cx="474" cy="83" r="3.5"/>
          </g>
          <g fill="#515ADA" fillOpacity=".55" fontFamily="monospace" fontSize="8" letterSpacing="1.3">
            <text x="46" y="316">OBSERVE</text><text x="225" y="316">EXPLORE</text><text x="422" y="316">REFINE</text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 font-mono text-[10px] uppercase tracking-[.16em] text-secondary">Line study · Observation &amp; composition</figcaption>
    </figure>
  </div>;
}
