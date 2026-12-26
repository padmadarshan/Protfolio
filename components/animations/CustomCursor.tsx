"use client";

import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "button" | "view" | "zoom" | "text" | "hidden";

function resolveMode(el: Element | null): CursorMode {
  if (!el) return "default";
  if (el.closest("input, textarea, select, [contenteditable='true']")) {
    return "hidden";
  }

  // Whenever any modal, drawer, or lightbox is open, ignore background [data-cursor] elements
  const openDialog = document.querySelector("dialog[open], [role='dialog'][aria-modal='true']:not(dialog)");
  if (openDialog) {
    if (!openDialog.contains(el)) return "default";
    if (el.closest("a, button, [role='button']")) return "button";
    return "default";
  }

  if (el.closest("[data-cursor='view']")) {
    return "view";
  }
  if (el.closest("[data-cursor='inspect']")) {
    return "zoom";
  }
  if (el.closest("a, button, [role='button'], [data-cursor='interactive']")) {
    return "button";
  }
  return "default";
}

/**
 * Low-latency desktop custom cursor with direct pointer tracking for the inner dot,
 * responsive ring smoothing, modal awareness (never stuck in VIEW over backdrops),
 * and scroll/visibility re-evaluation.
 */
export function CustomCursor() {
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringPosRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<CursorMode>("default");
  const lastPointer = useRef({ x: -100, y: -100, active: false });

  const [mode, setMode] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isFinePointer || reduced) return;

    let ringX = -100;
    let ringY = -100;
    let rafId = 0;
    let shown = false;

    const applyMode = (next: CursorMode) => {
      if (modeRef.current !== next) {
        modeRef.current = next;
        setMode(next);
      }
    };

    const evaluateUnderPointer = () => {
      if (!lastPointer.current.active) return;
      const el = document.elementFromPoint(
        lastPointer.current.x,
        lastPointer.current.y
      );
      applyMode(resolveMode(el));
    };

    const handlePointerMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      lastPointer.current = { x: clientX, y: clientY, active: true };

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      }

      if (!shown) { shown = true; setVisible(true); }
      applyMode(resolveMode(e.target as Element | null));
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handleReset = () => {
      lastPointer.current.active = false;
      shown = false;
      cancelAnimationFrame(rafId);
      rafId = 0;
      setVisible(false);
      applyMode("default");
    };

    const handleScroll = () => {
      evaluateUnderPointer();
    };

    const handleVisibility = () => {
      if (document.hidden) handleReset();
    };

    // Immediately reset/re-evaluate cursor mode whenever a modal opens or closes
    const modalObserver = new MutationObserver(() => {
      evaluateUnderPointer();
    });
    modalObserver.observe(document.body, { childList: true, subtree: true });

    const tick = () => {
      rafId = 0;
      if (lastPointer.current.active) {
        ringX += (lastPointer.current.x - ringX) * 0.28;
        ringY += (lastPointer.current.y - ringY) * 0.28;

        if (ringPosRef.current) {
          ringPosRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
        }
        if (Math.abs(lastPointer.current.x - ringX) + Math.abs(lastPointer.current.y - ringY) > 0.5) rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", handleReset);
    document.addEventListener("pointerleave", handleReset);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      modalObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", handleReset);
      document.removeEventListener("pointerleave", handleReset);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [isFinePointer, reduced]);

  if (!isFinePointer || reduced || mode === "hidden") return null;

  const isExpanded = mode === "view" || mode === "zoom";
  const ringSize = isExpanded ? 62 : mode === "button" ? 40 : 28;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.16s ease" }}
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-indigo-brand"
        style={{
          opacity: isExpanded ? 0 : 1,
          transition: "opacity 0.12s ease",
        }}
      />

      <div ref={ringPosRef} className="fixed left-0 top-0">
        <div
          className="flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-150 ease-out"
          style={{
            width: ringSize,
            height: ringSize,
            backgroundColor: isExpanded
              ? "rgba(81, 90, 218, 0.9)"
              : mode === "button"
              ? "rgba(216, 213, 255, 0.28)"
              : "rgba(216, 213, 255, 0.08)",
            borderColor: isExpanded
              ? "rgba(81, 90, 218, 0.95)"
              : "rgba(81, 90, 218, 0.55)",
          }}
        >
          {mode === "view" && (
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ivory">
              View
            </span>
          )}
          {mode === "zoom" && (
            <span className="font-mono text-[9px] font-semibold uppercase tracking-wider text-ivory">
              Zoom
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
