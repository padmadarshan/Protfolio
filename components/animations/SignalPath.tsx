"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { scrollToSection } from "@/lib/utils";

/**
 * Angular circuit-board SVG path geometry spanning 0..1000 vertically inside a 44px rail.
 * Each primary node sits cleanly at an intentional junction along the circuit spine.
 */
const CIRCUIT_PATH =
  "M22 20 V110 L32 132 V215 L12 242 V320 L32 346 V438 L12 465 V548 L32 574 V662 L12 690 V772 L32 800 V892 L22 918 V980";

const NODE_COORDS: Array<{ id: string; label: string; index: string; cx: number; cy: number }> = [
  { id: "about", label: "About", index: "01", cx: 22, cy: 20 },
  { id: "education", label: "Education", index: "02", cx: 32, cy: 175 },
  { id: "certificates", label: "Certificates", index: "03", cx: 12, cy: 320 },
  { id: "projects", label: "Projects", index: "04", cx: 32, cy: 485 },
  { id: "skills", label: "Skills", index: "05", cx: 12, cy: 650 },
  { id: "hobbies", label: "Hobbies", index: "06", cx: 32, cy: 815 },
  { id: "contact", label: "Contact", index: "07", cx: 22, cy: 980 },
];

const BRANCH_STUBS = [
  "M32 175 H40",
  "M12 320 H4",
  "M32 485 H40",
  "M12 650 H4",
  "M32 815 H40",
  "M22 90 L30 90",
  "M22 940 L14 940",
];

/**
 * Interactive circuit-network scroll indicator synchronized to the single authoritative
 * useScrollSpy() progress model. Uses getPointAtLength() so the travelling signal follows
 * the exact angular circuit path without ever drifting ahead of the visitor.
 */
export function SignalPath() {
  const { activeSection, progress } = useScrollSpy();
  const activePathRef = useRef<SVGPathElement | null>(null);
  const pulseRef = useRef<SVGGElement | null>(null);
  const lengthRef = useRef<number>(0);
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeSection)
  );

  // Measure path length once on mount
  useEffect(() => {
    const path = activePathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    lengthRef.current = len;
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len * (1 - Math.min(1, Math.max(0, progress)))}`;
  }, []);

  // Update stroke dashoffset and travelling pulse directly via DOM for silky 60fps
  useEffect(() => {
    const path = activePathRef.current;
    const pulse = pulseRef.current;
    const len = lengthRef.current || path?.getTotalLength() || 0;
    if (!path || !len) return;

    const clamped = Math.min(1, Math.max(0, progress));
    path.style.strokeDashoffset = `${len * (1 - clamped)}`;

    if (pulse) {
      const pt = path.getPointAtLength(clamped * len);
      pulse.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
    }
  }, [progress]);

  return (
    <aside
      aria-label="Section circuit navigation"
      className="fixed left-2 top-24 bottom-10 z-30 hidden w-11 xl:flex xl:flex-col xl:items-center"
    >
      <div className="relative h-full w-full">
        <svg
          viewBox="0 0 44 1000"
          preserveAspectRatio="none"
          className="pointer-events-none h-full w-full overflow-visible"
          fill="none"
        >
          <defs>
            <linearGradient
              id="circuitSignalGrad"
              x1="0"
              y1="0"
              x2="0"
              y2="1000"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#3730A3" />
              <stop offset="50%" stopColor="#515ADA" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>

          {/* Muted base circuit spine */}
          <path
            d={CIRCUIT_PATH}
            stroke="#515ADA"
            strokeOpacity="0.16"
            strokeWidth="1.25"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Decorative branch stubs */}
          {BRANCH_STUBS.map((d, i) => (
            <path
              key={i}
              d={d}
              stroke="#515ADA"
              strokeOpacity="0.22"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {/* Small decorative junction dots */}
          <circle cx="30" cy="90" r="1.5" fill="#8B5CF6" fillOpacity="0.45" />
          <circle cx="14" cy="940" r="1.5" fill="#515ADA" fillOpacity="0.45" />

          {/* Active scroll-synchronized circuit signal path */}
          <path
            ref={activePathRef}
            d={CIRCUIT_PATH}
            stroke="url(#circuitSignalGrad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Travelling illuminated pulse */}
          <g ref={pulseRef} transform="translate(22, 20)">
            <circle
              r="5.5"
              fill="#D8D5FF"
              fillOpacity="0.65"
              className={!reduced ? "animate-pulse-node" : ""}
            />
            <circle r="2.6" fill="#3730A3" />
          </g>
        </svg>

        {/* Interactive Clickable Section Nodes */}
        {NODE_COORDS.map((node, idx) => {
          const isActive = idx === activeIdx;
          const isCompleted = idx < activeIdx;
          const isHovered = hoveredId === node.id;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => scrollToSection(node.id)}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(node.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`Jump to ${node.label} section`}
              aria-current={isActive ? "true" : undefined}
              className="group absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-indigo-brand cursor-pointer"
              style={{
                left: `${(node.cx / 44) * 100}%`,
                top: `${(node.cy / 1000) * 100}%`,
              }}
            >
              <span
                className={`block rounded-full border transition-all duration-200 ${
                  isActive
                    ? "h-3 w-3 border-indigo-brand bg-deep-indigo shadow-[0_0_0_4px_rgba(216,213,255,0.85)]"
                    : isCompleted
                    ? "h-2.5 w-2.5 border-indigo-brand/80 bg-indigo-brand/70"
                    : "h-2 w-2 border-indigo-brand/40 bg-ivory group-hover:border-indigo-brand group-hover:bg-lavender"
                }`}
              />

              {/* Hover / Focus Section Label Tooltip */}
              <span
                className={`pointer-events-none absolute left-7 whitespace-nowrap rounded-md border border-blueprint-border bg-surface/95 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-navy shadow-md transition-all duration-150 ${
                  isHovered
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-1 opacity-0"
                }`}
              >
                <span className="mr-1.5 text-indigo-brand">{node.index}</span>
                {node.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
