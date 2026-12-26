"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useAnimationVisibility } from "@/hooks/useAnimationVisibility";
import { EASE_SIGNATURE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ArchLayer {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  description: string;
  elements: string[];
  /** Visual order from top (0) to bottom (3) */
  topIndex: number;
  /** Entrance delay: bottom-to-top assembly */
  enterDelay: number;
  zOffset: number;
}

const LAYERS: ArchLayer[] = [
  {
    id: "interface",
    index: "01",
    name: "INTERFACE",
    subtitle: "Browser UI · React · Interactions",
    description:
      "Responsive user interfaces, accessible components, and motion systems that translate logic into clear visual experiences.",
    elements: ["Browser UI", "Components", "Interactions"],
    topIndex: 0,
    enterDelay: 0.72,
    zOffset: 90,
  },
  {
    id: "application",
    index: "02",
    name: "APPLICATION",
    subtitle: "Business Logic · APIs · Algorithms",
    description:
      "Core program flow, validation rules, API orchestration, and algorithmic problem solving powering each feature.",
    elements: ["Business Logic", "APIs", "Algorithms"],
    topIndex: 1,
    enterDelay: 0.56,
    zOffset: 30,
  },
  {
    id: "data",
    index: "03",
    name: "DATA",
    subtitle: "Databases · SQL · Relationships",
    description:
      "Structured relational schemas, PostgreSQL and MySQL storage, and reliable data flow between tables and views.",
    elements: ["PostgreSQL", "SQL", "Schemas"],
    topIndex: 2,
    enterDelay: 0.4,
    zOffset: -30,
  },
  {
    id: "infrastructure",
    index: "04",
    name: "INFRASTRUCTURE",
    subtitle: "Servers · Deployment · Cloud",
    description:
      "Version control, automated builds, hosting pipelines, and dependable runtime environments for shipping software.",
    elements: ["Servers", "Deployment", "Cloud"],
    topIndex: 3,
    enterDelay: 0.24,
    zOffset: -90,
  },
];

interface ArchitectureStackProps {
  /** Compact mode used when reassembling inside the Contact section */
  mode?: "hero" | "assembled";
  className?: string;
}

export function ArchitectureStack({
  mode = "hero",
  className,
}: ArchitectureStackProps) {
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const { ref: visibilityRef, isVisible } = useAnimationVisibility("100px");

  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) ?? null;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || reduced || !containerRef.current || mode === "assembled") return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: ny * -5, y: nx * 6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setActiveLayerId(null);
  };

  const layerGap = mode === "assembled" ? 30 : 72;

  return (
    <div
      ref={visibilityRef}
      className={cn(
        "relative w-full select-none",
        !isVisible && "motion-offscreen",
        className
      )}
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          "relative mx-auto w-full max-w-[540px]",
          mode === "assembled" ? "h-[240px]" : "h-[360px] sm:h-[430px] lg:h-[470px]"
        )}
        style={{ perspective: "1200px" }}
      >
        {/* Subtle radial ambient glow behind stack */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl",
            mode === "assembled" ? "h-44 w-64 opacity-30" : "h-64 w-80 sm:h-80 sm:w-96 opacity-45"
          )}
          style={{
            background:
              "radial-gradient(circle, rgba(183,197,255,0.65) 0%, rgba(216,213,255,0.35) 45%, transparent 75%)",
          }}
        />

        {/* Vertical Blueprint Axis & Traveling Data Signal */}
        <svg
          aria-hidden="true"
          viewBox="0 0 540 470"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {/* Corner blueprint registration marks */}
          {mode === "hero" && (
            <g stroke="#515ADA" strokeOpacity="0.28" strokeWidth="1">
              <path d="M18 34 V18 H34" />
              <path d="M506 18 H522 V34" />
              <path d="M18 436 V452 H34" />
              <path d="M506 452 H522 V436" />
              <line x1="200" y1="30" x2="200" y2="440" strokeDasharray="3 5" strokeOpacity="0.25" />
            </g>
          )}

          {/* Animated vertical signal bus */}
          {mode === "hero" && (
            <g>
              <line
                x1="200"
                y1="78"
                x2="200"
                y2="375"
                stroke="#515ADA"
                strokeOpacity="0.22"
                strokeWidth="1.25"
              />
              <line
                x1="200"
                y1="78"
                x2="200"
                y2="375"
                stroke="#515ADA"
                strokeWidth="1.75"
                strokeDasharray="6 14"
                className="animate-dash-travel"
              />
            </g>
          )}
        </svg>

        {/* Isometric Layer Stack */}
        <div
          className="relative h-full w-full transition-transform duration-300 ease-out"
          style={{
            transform:
              mode === "hero" && isFinePointer && !reduced
                ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
                : undefined,
            transformStyle: "preserve-3d",
          }}
        >
          {LAYERS.map((layer) => {
            const isHovered = activeLayerId === layer.id;
            const isDimmed = activeLayerId !== null && !isHovered;

            // Compute subtle separation offset when a layer is focused
            let hoverShiftY = 0;
            if (activeLayerId) {
              const activeIdx = LAYERS.find((l) => l.id === activeLayerId)?.topIndex ?? 0;
              if (layer.topIndex < activeIdx) hoverShiftY = -12;
              if (layer.topIndex > activeIdx) hoverShiftY = 12;
              if (isHovered) hoverShiftY = -4;
            }

            const baseTop = mode === "assembled" ? 36 + layer.topIndex * layerGap : 46 + layer.topIndex * layerGap;

            return (
              <motion.div
                key={layer.id}
                initial={
                  reduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: mode === "assembled" ? 40 : 60, scale: 0.94 }
                }
                animate={{
                  opacity: isDimmed ? 0.45 : 1,
                  y: hoverShiftY,
                  scale: isHovered ? 1.03 : 1,
                }}
                transition={{
                  opacity: { duration: 0.35, delay: mode === "hero" ? layer.enterDelay * 0.4 : 0 },
                  y: { duration: 0.45, ease: EASE_SIGNATURE },
                  scale: { duration: 0.35, ease: EASE_SIGNATURE },
                }}
                className="absolute left-0 right-0 flex items-center"
                style={{
                  top: `${(baseTop / 470) * 100}%`,
                  zIndex: 40 - layer.topIndex * 5,
                }}
              >
                <div
                  className={cn(
                    "relative w-full flex items-center",
                    !reduced && mode === "hero" && (layer.topIndex % 2 === 0 ? "animate-float-slow" : "animate-float-mid")
                  )}
                  style={{
                    animationDelay: `${layer.topIndex * 0.65}s`,
                  }}
                >
                  {/* Interactive Isometric Plate Button */}
                  <button
                    type="button"
                    onMouseEnter={() => mode === "hero" && setActiveLayerId(layer.id)}
                    onFocus={() => mode === "hero" && setActiveLayerId(layer.id)}
                    onBlur={() => setActiveLayerId(null)}
                    onClick={() =>
                      mode === "hero" &&
                      setActiveLayerId((prev) => (prev === layer.id ? null : layer.id))
                    }
                    aria-label={`${layer.name} architecture layer: ${layer.subtitle}`}
                    className={cn(
                      "group relative w-[74%] max-w-[360px] text-left focus-visible:outline-none cursor-pointer",
                      mode === "assembled" && "mx-auto w-[82%] max-w-[300px] pointer-events-none"
                    )}
                  >
                    <svg
                      viewBox="0 0 360 156"
                      className="w-full h-auto drop-shadow-[0_18px_28px_rgba(55,48,163,0.12)]"
                      fill="none"
                    >
                      <defs>
                        <linearGradient id={`plate-${layer.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop
                            offset="0%"
                            stopColor={isHovered ? "#FFFFFF" : "#F8F7FF"}
                            stopOpacity={isHovered ? "0.96" : "0.86"}
                          />
                          <stop
                            offset="55%"
                            stopColor={isHovered ? "#E4E2FF" : "#DFDCFF"}
                            stopOpacity="0.72"
                          />
                          <stop
                            offset="100%"
                            stopColor="#B7C5FF"
                            stopOpacity="0.58"
                          />
                        </linearGradient>
                        <linearGradient id={`edge-${layer.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3730A3" stopOpacity="0.55" />
                          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
                        </linearGradient>
                      </defs>

                      {/* 3D extruded bottom thickness edge */}
                      <path
                        d="M28 84 L178 148 Q180 149 182 148 L332 84 L332 94 L182 154 Q180 155 178 154 L28 94 Z"
                        fill={`url(#edge-${layer.id})`}
                        opacity={isHovered ? 0.85 : 0.45}
                      />

                      {/* Main top translucent isometric plate */}
                      <path
                        d="M180 12 L332 76 Q336 78 332 81 L182 144 Q180 145 178 144 L28 81 Q24 78 28 76 Z"
                        fill={`url(#plate-${layer.id})`}
                        stroke={isHovered ? "#3730A3" : "#515ADA"}
                        strokeOpacity={isHovered ? "0.95" : "0.52"}
                        strokeWidth={isHovered ? "1.8" : "1.1"}
                      />

                      {/* Inner blueprint hairline grid */}
                      <path
                        d="M180 28 L302 79 L180 130 L58 79 Z"
                        stroke="#515ADA"
                        strokeOpacity="0.22"
                        strokeWidth="0.9"
                        strokeDasharray="3 4"
                      />

                      {/* Layer-specific crisp vector schematic */}
                      {layer.id === "interface" && (
                        <g stroke="#3730A3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                          {/* Floating browser card */}
                          <path d="M180 42 L248 71 L180 100 L112 71 Z" fill="#FFFFFF" fillOpacity="0.72" />
                          <circle cx="152" cy="64" r="2.2" fill="#515ADA" stroke="none" />
                          <circle cx="161" cy="68" r="2.2" fill="#8B5CF6" stroke="none" />
                          <line x1="145" y1="74" x2="188" y2="92" strokeOpacity="0.5" />
                          <line x1="168" y1="62" x2="218" y2="83" stroke="#515ADA" strokeOpacity="0.65" />
                          {/* Small UI tile */}
                          <path d="M228 66 L264 81 L240 92 L204 77 Z" fill="#D8D5FF" fillOpacity="0.75" />
                        </g>
                      )}

                      {layer.id === "application" && (
                        <g stroke="#3730A3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                          {/* Connected API / Logic nodes */}
                          <path d="M118 76 L180 50 L242 76 L180 102 Z" strokeOpacity="0.35" strokeDasharray="3 3" />
                          <circle cx="180" cy="52" r="6" fill="#515ADA" fillOpacity="0.85" stroke="#FFFFFF" />
                          <circle cx="122" cy="77" r="5" fill="#FFFFFF" stroke="#515ADA" />
                          <circle cx="238" cy="77" r="5" fill="#FFFFFF" stroke="#8B5CF6" />
                          <circle cx="180" cy="99" r="6" fill="#3730A3" fillOpacity="0.9" stroke="#FFFFFF" />
                          <line x1="180" y1="58" x2="180" y2="93" stroke="#515ADA" />
                          <line x1="127" y1="77" x2="233" y2="77" stroke="#515ADA" strokeOpacity="0.5" />
                        </g>
                      )}

                      {layer.id === "data" && (
                        <g stroke="#3730A3" strokeWidth="1.15">
                          {/* Isometric database cylinder */}
                          <ellipse cx="180" cy="60" rx="34" ry="12" fill="#FFFFFF" fillOpacity="0.82" />
                          <path d="M146 60 V86 A34 12 0 0 0 214 86 V60" fill="#D8D5FF" fillOpacity="0.75" />
                          <path d="M146 73 A34 12 0 0 0 214 73" fill="none" strokeOpacity="0.6" />
                          {/* Secondary node disc */}
                          <ellipse cx="236" cy="84" rx="16" ry="6" fill="#FFFFFF" fillOpacity="0.75" />
                          <path d="M220 84 V94 A16 6 0 0 0 252 94 V84" fill="#B7C5FF" fillOpacity="0.65" />
                          <line x1="210" y1="78" x2="222" y2="83" strokeDasharray="2 2" />
                        </g>
                      )}

                      {layer.id === "infrastructure" && (
                        <g stroke="#3730A3" strokeWidth="1.15">
                          {/* Server modules */}
                          <path d="M116 74 L166 53 L194 65 L144 86 Z" fill="#FFFFFF" fillOpacity="0.82" />
                          <path d="M166 94 L216 73 L244 85 L194 106 Z" fill="#D8D5FF" fillOpacity="0.82" />
                          <circle cx="152" cy="74" r="2.2" fill="#515ADA" stroke="none" />
                          <circle cx="160" cy="71" r="2.2" fill="#8B5CF6" stroke="none" />
                          <circle cx="204" cy="94" r="2.2" fill="#3730A3" stroke="none" />
                          <line x1="170" y1="75" x2="192" y2="84" strokeOpacity="0.55" />
                        </g>
                      )}

                      {/* Corner node dot */}
                      <circle
                        cx="332"
                        cy="78"
                        r={isHovered ? 4.5 : 3}
                        fill="#515ADA"
                        className={cn(isHovered && "animate-pulse-node")}
                      />
                    </svg>
                  </button>

                  {/* Technical Leader Line & Label (Hero Mode Only) */}
                  {mode === "hero" && (
                    <div className="flex flex-1 items-center -ml-2 sm:-ml-4">
                      <div
                        className={cn(
                          "h-px flex-1 transition-all duration-300",
                          isHovered ? "bg-indigo-brand" : "bg-indigo-brand/35"
                        )}
                      />
                      <button
                        type="button"
                        onMouseEnter={() => setActiveLayerId(layer.id)}
                        onFocus={() => setActiveLayerId(layer.id)}
                        onBlur={() => setActiveLayerId(null)}
                        onClick={() =>
                          setActiveLayerId((prev) => (prev === layer.id ? null : layer.id))
                        }
                        className="pl-2 text-left cursor-pointer"
                      >
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[9px] text-indigo-brand sm:text-[10px]">
                            {layer.index}
                          </span>
                          <span
                            className={cn(
                              "font-mono text-[10px] font-semibold tracking-[0.14em] transition-colors sm:text-[11px]",
                              isHovered ? "text-deep-indigo" : "text-navy"
                            )}
                          >
                            {layer.name}
                          </span>
                        </div>
                        <p className="hidden font-mono text-[9px] text-secondary sm:block">
                          {layer.elements[0]} · {layer.elements[1]}
                        </p>
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Layer Detail Tooltip (Hero Mode Only) */}
        {mode === "hero" && (
          <AnimatePresence>
            {activeLayer && (
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.22, ease: EASE_SIGNATURE }}
                className="pointer-events-none absolute -bottom-6 left-1/2 z-50 w-[92%] max-w-[380px] -translate-x-1/2 rounded-2xl border border-indigo-brand/25 bg-surface/95 p-4 shadow-[0_18px_40px_-14px_rgba(16,21,46,0.2)] sm:bottom-0 sm:left-0 sm:translate-x-0"
                style={{ backdropFilter: "blur(8px)" }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-indigo-brand">
                    Layer {activeLayer.index} · {activeLayer.name}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-brand" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  {activeLayer.description}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {mode === "hero" && (
        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-secondary/75 sm:mt-2 sm:text-left">
          Interactive stack · hover or tap any layer
        </p>
      )}
    </div>
  );
}
