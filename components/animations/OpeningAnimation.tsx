"use client";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function OpeningAnimation() {
  const [show, setShow] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused") return;
    try { if (sessionStorage.getItem("pd-opening-v2")) return; sessionStorage.setItem("pd-opening-v2", "1"); } catch { return; }
    setShow(true);
    const timer = setTimeout(() => setShow(false), 720);
    return () => clearTimeout(timer);
  }, []);
  if (!show || reduced) return null;
  return <div aria-hidden="true" className="pd-opening pointer-events-none fixed inset-0 z-40 grid place-items-center">
    <div className="pd-opening-left absolute inset-y-0 left-0 w-1/2 bg-ivory/95"/>
    <div className="pd-opening-right absolute inset-y-0 right-0 w-1/2 bg-ivory/95"/>
    <svg viewBox="0 0 40 40" fill="none" className="pd-opening-mark relative h-24 w-24">
      <path d="M4 10V4H10M30 4H36V10M36 30V36H30M10 36H4V30" stroke="#8b5cf6" strokeOpacity=".5"/>
      <path className="pd-opening-stroke" pathLength="1" d="M9 30V10H17.5C25 10 25 20.4 17.5 20.4H9M19 10H23.5C36 10 36 30 23.5 30H19V20.4" stroke="#515ada" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  </div>;
}
