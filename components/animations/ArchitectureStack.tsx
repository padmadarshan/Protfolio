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
  topIndex: number;
  enterDelay: number;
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
  },
];

interface ArchitectureStackProps {
  mode?: "hero" | "assembled";
  className?: string;
}

export function ArchitectureStack({
  mode = "hero",
  className,
}: ArchitectureStackProps) {
  // Single authoritative activeLayer state
  const [activeLayerId, setActiveLayerId] = useState<string | null>(null);
  const perspectiveRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const { ref: visibilityRef, isVisible } = useAnimationVisibility("100px");

  const activeLayer = LAYERS.find((l) => l.id === activeLayerId) ?? null;

  // Update perspective transform directly via DOM ref (zero React re-renders per pixel)
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isFinePointer || reduced || !containerRef.current || !perspectiveRef.current || mode === "assembled") {
      return;
    }
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    perspectiveRef.current.style.transform = `rotateX(${ny * -4.5}deg) rotateY(${nx * 5.5}deg)`;
  };

  const handlePointerLeave = () => {
    if (perspectiveRef.current) {
      perspectiveRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
    }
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
      {/* Stack Stage */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={cn(
          "relative mx-auto w-full max-w-[540px]",
          mode === "assembled" ? "h-[240px]" : "h-[340px] sm:h-[400px] lg:h-[430px]"
        )}
        style={{ perspective: "1200px" }}
      >
        {/* Subtle radial ambient glow */}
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
          viewBox="0 0 540 430"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
        >
          {mode === "hero" && (
            <g stroke="#515ADA" strokeOpacity="0.28" strokeWidth="1">
              <path d="M18 30 V14 H34" />
              <path d="M506 14 H522 V30" />
              <path d="M18 400 V416 H34" />
              <path d="M506 416 H522 V400" />
              <line x1="184" y1="24" x2="184" y2="404" strokeDasharray="3 5" strokeOpacity="0.25" />
            </g>
          )}
          {mode === "hero" && (
            <g>
              <line x1="184" y1="70" x2="184" y2="348" stroke="#515ADA" strokeOpacity="0.2" strokeWidth="1.25" />
              <line
                x1="184"
                y1="70"
                x2="184"
                y2="348"
                stroke="#515ADA"
                strokeWidth="1.75"
                strokeDasharray="6 14"
                className="animate-dash-travel"
              />
            </g>
          )}
        </svg>

        {/* OUTER WRAPPER: Pointer-driven perspective */}
        <div
          ref={perspectiveRef}
          className="relative h-full w-full transition-transform duration-200 ease-out"
          style={{ transformStyle: "preserve-3d" }}
        >
          {LAYERS.map((layer) => {
            const isHovered = activeLayerId === layer.id;
            const isDimmed = activeLayerId !== null && !isHovered;

            let hoverShiftY = 0;
            if (activeLayerId) {
              const activeIdx = LAYERS.find((l) => l.id === activeLayerId)?.topIndex ?? 0;
              if (layer.topIndex < activeIdx) hoverShiftY = -10;
              if (layer.topIndex > activeIdx) hoverShiftY = 10;
              if (isHovered) hoverShiftY = -4;
            }

            const baseTop = mode === "assembled" ? 32 + layer.topIndex * layerGap : 34 + layer.topIndex * layerGap;

            return (
              <div
                key={layer.id}
                className="absolute left-0 right-0 flex items-center"
                style={{
                  top: `${(baseTop / 430) * 100}%`,
                  zIndex: isHovered ? 50 : 40 - layer.topIndex * 5,
                }}
              >
                {/* MIDDLE WRAPPER: Ambient CSS floating animation only */}
                <div
                  className={cn(
                    "relative flex w-full items-center",
                    !reduced && mode === "hero" && (layer.topIndex % 2 === 0 ? "animate-float-slow" : "animate-float-mid")
                  )}
                  style={{ animationDelay: `${layer.topIndex * 0.65}s` }}
                >
                  {/* INNER WRAPPER: Active/hover transform & opacity via Motion */}
                  <motion.div
                    initial={
                      reduced
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: mode === "assembled" ? 32 : 46, scale: 0.96 }
                    }
                    animate={{
                      opacity: isDimmed ? 0.42 : 1,
                      y: hoverShiftY,
                      scale: isHovered ? 1.03 : 1,
                    }}
                    transition={{
                      opacity: { duration: 0.2 },
                      y: { duration: 0.28, ease: EASE_SIGNATURE },
                      scale: { duration: 0.24, ease: EASE_SIGNATURE },
                    }}
                    className="flex w-full items-center"
                  >
                    <button
                      type="button"
                      onPointerEnter={() => mode === "hero" && setActiveLayerId(layer.id)}
                      onFocus={() => mode === "hero" && setActiveLayerId(layer.id)}
                      onBlur={() => setActiveLayerId((prev) => (prev === layer.id ? null : prev))}
                      onClick={() =>
                        mode === "hero" &&
                        setActiveLayerId((prev) => (prev === layer.id ? null : layer.id))
                      }
                      aria-label={`${layer.name} architecture layer: ${layer.subtitle}`}
                      aria-pressed={isHovered}
                      className={cn(
                        "group relative w-[72%] max-w-[350px] text-left focus-visible:outline-none cursor-pointer",
                        mode === "assembled" && "mx-auto w-[82%] max-w-[300px] pointer-events-none"
                      )}
                    >
                      <svg
                        viewBox="0 0 360 156"
                        className="h-auto w-full drop-shadow-[0_18px_28px_rgba(55,48,163,0.12)]"
                        fill="none"
                      >
                        <defs>
                          <linearGradient id={`plate-${mode}-${layer.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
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
                            <stop offset="100%" stopColor="#B7C5FF" stopOpacity="0.58" />
                          </linearGradient>
                          <linearGradient id={`edge-${mode}-${layer.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3730A3" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
                          </linearGradient>
                        </defs>

                        <path
                          d="M28 84 L178 148 Q180 149 182 148 L332 84 L332 94 L182 154 Q180 155 178 154 L28 94 Z"
                          fill={`url(#edge-${mode}-${layer.id})`}
                          opacity={isHovered ? 0.85 : 0.45}
                        />

                        <path
                          d="M180 12 L332 76 Q336 78 332 81 L182 144 Q180 145 178 144 L28 81 Q24 78 28 76 Z"
                          fill={`url(#plate-${mode}-${layer.id})`}
                          stroke={isHovered ? "#3730A3" : "#515ADA"}
                          strokeOpacity={isHovered ? "0.95" : "0.52"}
                          strokeWidth={isHovered ? "1.8" : "1.1"}
                        />

                        <path
                          d="M180 28 L302 79 L180 130 L58 79 Z"
                          stroke="#515ADA"
                          strokeOpacity="0.22"
                          strokeWidth="0.9"
                          strokeDasharray="3 4"
                        />

                        {layer.id === "interface" && (
                          <g stroke="#3730A3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M180 42 L248 71 L180 100 L112 71 Z" fill="#FFFFFF" fillOpacity="0.72" />
                            <circle cx="152" cy="64" r="2.2" fill="#515ADA" stroke="none" />
                            <circle cx="161" cy="68" r="2.2" fill="#8B5CF6" stroke="none" />
                            <line x1="145" y1="74" x2="188" y2="92" strokeOpacity="0.5" />
                            <line x1="168" y1="62" x2="218" y2="83" stroke="#515ADA" strokeOpacity="0.65" />
                            <path d="M228 66 L264 81 L240 92 L204 77 Z" fill="#D8D5FF" fillOpacity="0.75" />
                          </g>
                        )}

                        {layer.id === "application" && (
                          <g stroke="#3730A3" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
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
                            <ellipse cx="180" cy="60" rx="34" ry="12" fill="#FFFFFF" fillOpacity="0.82" />
                            <path d="M146 60 V86 A34 12 0 0 0 214 86 V60" fill="#D8D5FF" fillOpacity="0.75" />
                            <path d="M146 73 A34 12 0 0 0 214 73" fill="none" strokeOpacity="0.6" />
                            <ellipse cx="236" cy="84" rx="16" ry="6" fill="#FFFFFF" fillOpacity="0.75" />
                            <path d="M220 84 V94 A16 6 0 0 0 252 94 V84" fill="#B7C5FF" fillOpacity="0.65" />
                            <line x1="210" y1="78" x2="222" y2="83" strokeDasharray="2 2" />
                          </g>
                        )}

                        {layer.id === "infrastructure" && (
                          <g stroke="#3730A3" strokeWidth="1.15">
                            <path d="M116 74 L166 53 L194 65 L144 86 Z" fill="#FFFFFF" fillOpacity="0.82" />
                            <path d="M166 94 L216 73 L244 85 L194 106 Z" fill="#D8D5FF" fillOpacity="0.82" />
                            <circle cx="152" cy="74" r="2.2" fill="#515ADA" stroke="none" />
                            <circle cx="160" cy="71" r="2.2" fill="#8B5CF6" stroke="none" />
                            <circle cx="204" cy="94" r="2.2" fill="#3730A3" stroke="none" />
                            <line x1="170" y1="75" x2="192" y2="84" strokeOpacity="0.55" />
                          </g>
                        )}

                        <circle
                          cx="332"
                          cy="78"
                          r={isHovered ? 4.5 : 3}
                          fill="#515ADA"
                        />
                      </svg>
                    </button>

                    {/* Leader Line & Label */}
                    {mode === "hero" && (
                      <div className="flex flex-1 items-center -ml-2 sm:-ml-3">
                        <div
                          className={cn(
                            "h-px flex-1 transition-colors duration-200",
                            isHovered ? "bg-indigo-brand" : "bg-indigo-brand/35"
                          )}
                        />
                        <button
                          type="button"
                          onPointerEnter={() => setActiveLayerId(layer.id)}
                          onFocus={() => setActiveLayerId(layer.id)}
                          onBlur={() => setActiveLayerId((prev) => (prev === layer.id ? null : prev))}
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
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dedicated Non-Overlapping Description Slot (Outside Transformed Parent) */}
      {mode === "hero" && (
        <div className="mx-auto mt-3 min-h-[88px] w-full max-w-[540px] rounded-2xl border border-blueprint-border/90 bg-surface/92 px-4 py-3.5 shadow-[0_12px_30px_-18px_rgba(16,21,46,0.18)]">
          <AnimatePresence mode="wait" initial={false}>
            {activeLayer ? (
              <motion.div
                key={activeLayer.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14, ease: EASE_SIGNATURE }}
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
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.14, ease: EASE_SIGNATURE }}
                className="flex h-full flex-col justify-center"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-brand/85">
                    Interactive Architecture
                  </span>
                  <span className="font-mono text-[10px] text-secondary/70">04 Layers</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                  Hover, focus, or tap any layer above to inspect how interface, logic, data, and infrastructure connect.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
