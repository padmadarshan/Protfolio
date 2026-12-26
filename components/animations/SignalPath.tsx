"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { scrollToSection } from "@/lib/utils";

/**
 * Single authoritative coordinate table for all 7 section nodes.
 * Both the angular circuit SVG path AND every node circle/hit-area are
 * generated directly from these exact coordinates so no node can ever detach.
 */
const NODES = [
  { id: "about", label: "About", index: "01", x: 22, y: 24 },
  { id: "education", label: "Education", index: "02", x: 32, y: 180 },
  { id: "certificates", label: "Certificates", index: "03", x: 12, y: 340 },
  { id: "projects", label: "Projects", index: "04", x: 32, y: 500 },
  { id: "skills", label: "Skills", index: "05", x: 12, y: 660 },
  { id: "hobbies", label: "Hobbies", index: "06", x: 32, y: 820 },
  { id: "contact", label: "Contact", index: "07", x: 22, y: 976 },
] as const;

/** Build an intentional angular circuit-board spine passing directly through every node. */
function buildCircuitPath(): string {
  const parts: string[] = [`M ${NODES[0].x} ${NODES[0].y}`];
  for (let i = 1; i < NODES.length; i++) {
    const prev = NODES[i - 1];
    const curr = NODES[i];
    const midY1 = prev.y + 42;
    const midY2 = curr.y - 42;
    parts.push(`L ${prev.x} ${midY1}`);
    parts.push(`L ${curr.x} ${midY2}`);
    parts.push(`L ${curr.x} ${curr.y}`);
  }
  return parts.join(" ");
}

const CIRCUIT_PATH = buildCircuitPath();

const BRANCH_STUBS = NODES.slice(1, -1).map((node) => ({
  x1: node.x,
  y1: node.y,
  x2: node.x > 22 ? 41 : 3,
  y2: node.y,
}));

/**
 * Interactive circuit-network scroll indicator synchronized with useScrollSpy().
 * Visible nodes, active halo ring, and travelling pulse all share the exact SVG
 * coordinate space so alignment stays exact across all viewport heights.
 */
export function SignalPath() {
  const { activeSection, progress } = useScrollSpy();
  const activePathRef = useRef<SVGPathElement | null>(null);
  const pulseRef = useRef<SVGGElement | null>(null);
  const lengthRef = useRef<number>(0);
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeIdx = useMemo(
    () => Math.max(0, NODES.findIndex((n) => n.id === activeSection)),
    [activeSection]
  );

  // Measure path length and keep strokeDashoffset / pulse tightly synced to scroll progress
  useEffect(() => {
    const path = activePathRef.current;
    const pulse = pulseRef.current;
    if (!path) return;

    const len = lengthRef.current || path.getTotalLength();
    lengthRef.current = len;
    const clamped = Math.min(1, Math.max(0, progress));

    path.style.strokeDasharray = `${len}`;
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
            strokeOpacity="0.18"
            strokeWidth="1.25"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Branch stubs anchored directly to each node coordinate */}
          {BRANCH_STUBS.map((stub, i) => (
            <g key={i}>
              <line
                x1={stub.x1}
                y1={stub.y1}
                x2={stub.x2}
                y2={stub.y2}
                stroke="#515ADA"
                strokeOpacity="0.24"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={stub.x2}
                cy={stub.y2}
                r="1.4"
                fill="#8B5CF6"
                fillOpacity="0.45"
              />
            </g>
          ))}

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
          <g ref={pulseRef} transform={`translate(${NODES[0].x}, ${NODES[0].y})`}>
            <circle
              r="5"
              fill="#D8D5FF"
              fillOpacity="0.7"
              className={!reduced ? "animate-pulse-node" : ""}
            />
            <circle r="2.4" fill="#3730A3" />
          </g>
        </svg>

        {/* Interactive Clickable Section Nodes centered on the exact same coordinates */}
        {NODES.map((node, idx) => {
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
                left: `${(node.x / 44) * 100}%`,
                top: `${(node.y / 1000) * 100}%`,
              }}
            >
              <span
                className={`block rounded-full border transition-all duration-200 ${
                  isActive
                    ? "h-3 w-3 border-indigo-brand bg-deep-indigo shadow-[0_0_0_4px_rgba(216,213,255,0.85)]"
                    : isCompleted
                    ? "h-2.5 w-2.5 border-indigo-brand/80 bg-indigo-brand/75"
                    : "h-2 w-2 border-indigo-brand/45 bg-ivory group-hover:border-indigo-brand group-hover:bg-lavender"
                }`}
              />

              <span
                className={`pointer-events-none absolute left-7 whitespace-nowrap rounded-md border border-blueprint-border bg-surface/95 px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider text-navy shadow-md transition-all duration-150 ${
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
