"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Grain = { x: number; y: number; homeX: number; homeY: number; vx: number; vy: number; color: string };

/** Photo-sampled particles with the supplied agent's spring and pointer interaction. */
export function ParticlePortrait({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef({ x: -999, y: -999, active: false });
  const [particleView, setParticleView] = useState(true);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = canvas.current, root = host.current;
    if (!el || !root || reduced || !particleView) return;
    const context = el.getContext("2d", { alpha: false });
    if (!context) return;
    let grains: Grain[] = [], raf = 0, visible = false, destroyed = false, loaded = false;
    let width = 0, height = 0, last = 0, intro = 0, settled = 0;
    const image = new window.Image();
    function draw(now: number) {
      raf = 0;
      if (!visible || document.hidden || destroyed || !loaded) return;
      const dt = Math.min(2, (now - last) / 16.67 || 1); last = now;
      context!.fillStyle = "#10152e"; context!.fillRect(0, 0, width, height);
      let motion = 0;
      const spacing = width / Math.max(1, Math.round(width / 3.5));
      for (const grain of grains) {
        let dx = 0, dy = 0;
        if (pointer.current.active) {
          const px = grain.x - pointer.current.x, py = grain.y - pointer.current.y;
          const distance = Math.hypot(px, py);
          if (distance < 65) { const force = (1 - distance / 65) * 1.8; dx = px / (distance || 1) * force; dy = py / (distance || 1) * force; }
        }
        grain.vx = (grain.vx + (grain.homeX - grain.x) * .045 * dt + dx) * Math.pow(.78, dt);
        grain.vy = (grain.vy + (grain.homeY - grain.y) * .045 * dt + dy) * Math.pow(.78, dt);
        grain.x += grain.vx * dt; grain.y += grain.vy * dt;
        motion += Math.abs(grain.vx) + Math.abs(grain.vy);
        context!.fillStyle = grain.color;
        context!.beginPath(); context!.arc(grain.x, grain.y, spacing * .49, 0, Math.PI * 2); context!.fill();
      }
      settled = motion < 1 && !pointer.current.active ? settled + 1 : 0;
      if (now < intro || pointer.current.active || settled < 8) raf = requestAnimationFrame(draw);
    }
    function start() {
      if (!raf && visible && !document.hidden && loaded && !destroyed) { last = performance.now(); raf = requestAnimationFrame(draw); }
    }
    function measure() {
      if (!loaded || destroyed) return;
      width = root!.clientWidth; height = root!.clientHeight;
      const dpr = Math.min(devicePixelRatio, 1.5);
      el!.width = width * dpr; el!.height = height * dpr;
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
      const sample = document.createElement("canvas");
      const columns = Math.min(140, Math.round(width / 3.5)), rows = Math.round(columns * height / width);
      sample.width = columns; sample.height = rows;
      const sampleContext = sample.getContext("2d");
      if (!sampleContext) return;
      const ratio = Math.max(columns / image.width, rows / image.height);
      const drawWidth = image.width * ratio, drawHeight = image.height * ratio;
      sampleContext.drawImage(image, (columns - drawWidth) / 2, 0, drawWidth, drawHeight);
      const data = sampleContext.getImageData(0, 0, columns, rows).data;
      grains = [];
      for (let y = 0; y < rows; y++) for (let x = 0; x < columns; x++) {
        const i = (y * columns + x) * 4, homeX = (x + .5) * width / columns, homeY = (y + .5) * height / rows;
        grains.push({ homeX, homeY, x: homeX + (Math.sin(i * 13.37) * 35), y: homeY + Math.cos(i * 2.53) * 35, vx: 0, vy: 0, color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})` });
      }
      intro = performance.now() + 1000; settled = 0; setReady(true); start();
    }
    image.onload = () => { loaded = true; measure(); };
    image.src = src;
    const size = new ResizeObserver(measure); size.observe(root);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start(); else { cancelAnimationFrame(raf); raf = 0; }
    }); observer.observe(root);
    const visibility = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else start(); };
    const wake = () => { settled = 0; start(); };
    root.addEventListener("pointermove", wake); root.addEventListener("pointerleave", wake);
    document.addEventListener("visibilitychange", visibility);
    return () => { destroyed = true; cancelAnimationFrame(raf); image.onload = null; size.disconnect(); observer.disconnect(); root.removeEventListener("pointermove", wake); root.removeEventListener("pointerleave", wake); document.removeEventListener("visibilitychange", visibility); };
  }, [src, reduced, particleView]);
  const active = particleView && ready && !reduced;
  return <div ref={host} className={`group relative overflow-hidden bg-navy ${className ?? ""}`}
    onPointerMove={e => {
      if (e.pointerType === "touch" || reduced) return;
      const bounds = e.currentTarget.getBoundingClientRect();
      pointer.current = { x: e.clientX - bounds.left, y: e.clientY - bounds.top, active: true };
    }} onPointerLeave={() => { pointer.current.active = false; }}>
    <Image src={src} alt={alt} fill sizes="(max-width: 768px) 90vw, 400px" className={`object-cover object-top transition-opacity duration-500 ${active ? "opacity-0" : "opacity-100"}`} />
    <canvas ref={canvas} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0"}`} />
    {!reduced && ready && <button type="button" aria-pressed={particleView} onClick={() => setParticleView(v => !v)}
      className="absolute bottom-4 right-4 z-10 min-h-11 rounded-full border border-white/30 bg-navy/85 px-4 text-xs font-medium text-white shadow-lg">
      {particleView ? "View Photo" : "Particle Portrait"}
    </button>}
  </div>;
}

