"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "interactive" | "view" | "inspect" | "hidden";

export function CustomCursor() {
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isFinePointer || reduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setMode("hidden");
      } else if (target.closest("[data-cursor='view']")) {
        setMode("view");
      } else if (target.closest("[data-cursor='inspect']")) {
        setMode("inspect");
      } else if (target.closest("a, button, [role='button'], [data-cursor='interactive']")) {
        setMode("interactive");
      } else {
        setMode("default");
      }
    };

    const handleLeave = () => setVisible(false);

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isFinePointer, reduced]);

  if (!isFinePointer || reduced || mode === "hidden") return null;

  const isExpanded = mode === "view" || mode === "inspect";
  const ringSize = isExpanded ? 64 : mode === "interactive" ? 42 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.2s ease" }}
    >
      {/* Center indigo dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-indigo-brand"
        style={{
          opacity: isExpanded ? 0 : 1,
          transition: "opacity 0.15s ease",
        }}
      />

      {/* Delayed translucent outer ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border border-indigo-brand/60 bg-lavender/15"
        style={{
          width: ringSize,
          height: ringSize,
          transition:
            "width 0.22s cubic-bezier(0.22,1,0.36,1), height 0.22s cubic-bezier(0.22,1,0.36,1), background-color 0.22s ease, border-color 0.22s ease",
          backgroundColor: isExpanded
            ? "rgba(81, 90, 218, 0.88)"
            : mode === "interactive"
            ? "rgba(216, 213, 255, 0.25)"
            : "rgba(216, 213, 255, 0.08)",
          borderColor: isExpanded
            ? "rgba(81, 90, 218, 0.9)"
            : "rgba(81, 90, 218, 0.5)",
        }}
      >
        {mode === "view" && (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ivory">
            View
          </span>
        )}
        {mode === "inspect" && (
          <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-ivory">
            Zoom
          </span>
        )}
      </div>
    </div>
  );
}
