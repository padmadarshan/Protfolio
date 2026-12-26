"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { Maximize, Pause, Play, RotateCcw } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export type ProjectScreenshot = { src: string; alt: string; title: string };

function ConceptPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [desktop, setDesktop] = useState(false);
  const [intent, setIntent] = useState<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const proximity = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); proximity.disconnect(); }
    }, { rootMargin: "300px" });
    const visibility = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && entry.intersectionRatio >= 0.25), { threshold: [0, 0.25] });
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 768px)");
    const update = () => { setDesktop(media.matches); setPageVisible(!document.hidden); };
    update();
    proximity.observe(el);
    visibility.observe(el);
    media.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => { proximity.disconnect(); visibility.disconnect(); media.removeEventListener("change", update); document.removeEventListener("visibilitychange", update); };
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const shouldPlay = near && visible && pageVisible && (intent === "play" || (intent === "auto" && desktop && !reduced));
    if (shouldPlay) void el.play().catch(() => { /* Browser may require a gesture. */ });
    else el.pause();
    return () => el.pause();
  }, [near, visible, pageVisible, desktop, reduced, intent]);

  function toggle() {
    const el = video.current;
    if (el && !el.paused) { setIntent("pause"); el.pause(); }
    else {
      setNear(true);
      setIntent("play");
      if (el?.src) void el.play().catch(() => {});
    }
  }
  function replay() {
    if (video.current) video.current.currentTime = 0;
    setNear(true); setIntent("play");
    if (video.current?.src) void video.current.play().catch(() => {});
  }
  function fullscreen() {
    if (frame.current?.requestFullscreen) void frame.current.requestFullscreen().catch(() => {});
    else {
      const el = video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
      el?.webkitEnterFullscreen?.();
    }
  }
  return (
    <div>
      <div ref={frame} className="concept-frame relative overflow-hidden rounded-2xl border border-lavender/30 bg-dark-bg">
        <div className="relative aspect-video">
          <video ref={video} className="h-full w-full object-contain" muted playsInline
            preload="none" loop={desktop && !reduced && intent === "auto"}
            poster="/images/projects/busmind-poster.webp"
            src={near ? "/videos/projects/busmind-concept.mp4" : undefined}
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onError={() => setError(true)}
            onEnded={() => { setPlaying(false); setIntent("pause"); }} />
          {!playing && !error && <button type="button" onClick={toggle} aria-label="Play concept showcase"
            className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full border border-lavender/60 bg-dark-bg/75 text-ivory shadow-lg">
            <Play className="h-6 w-6" fill="currentColor" />
          </button>}
          {error && <p className="absolute inset-0 flex items-center justify-center bg-dark-bg text-sm text-ivory">Video unavailable.</p>}
        </div>
        <div className="flex items-center gap-2 border-t border-lavender/15 px-3 py-1 text-lavender">
          <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className="grid h-11 w-11 shrink-0 place-items-center">
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <input type="range" aria-label="Video progress" min={0} max={duration || 1} step={0.1} value={time}
            onChange={(e) => { if (video.current) video.current.currentTime = Number(e.target.value); setTime(Number(e.target.value)); }}
            className="min-w-0 flex-1 accent-indigo-brand" />
          <span className="font-mono text-[10px]">{Math.floor(time)}s</span>
          <button type="button" onClick={replay} aria-label="Replay video" className="grid h-11 w-11 shrink-0 place-items-center"><RotateCcw size={16} /></button>
          <button type="button" onClick={fullscreen} aria-label="Fullscreen video" className="grid h-11 w-11 shrink-0 place-items-center"><Maximize size={17} /></button>
        </div>
      </div>
      <p className="mt-3 font-mono text-xs text-lavender">AI-generated concept visualization</p>
      <p className="mt-1 text-xs leading-relaxed text-lavender/75">Concept visuals may differ from the deployed application. Tracking, maps and counts shown are illustrative.</p>
    </div>
  );
}

export function BusMindShowcase({ architecture, screenshots = [] }: { architecture: ReactNode; screenshots?: ProjectScreenshot[] }) {
  const [view, setView] = useState<"concept" | "architecture" | "screenshots">("concept");
  const views: { id: "concept" | "architecture" | "screenshots"; label: string }[] = [{ id: "concept", label: "Concept Showcase" }, { id: "architecture", label: "Architecture" },
    ...(screenshots.length ? [{ id: "screenshots" as const, label: "Product Screenshots" }] : [])];
  return (
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap gap-2" aria-label="BusMind views">
        {views.map((item) => <button key={item.id} type="button" aria-pressed={view === item.id} onClick={() => setView(item.id)}
          className={`min-h-11 rounded-full border px-4 text-xs font-medium transition ${view === item.id ? "border-lavender/60 bg-indigo-brand text-white" : "border-lavender/25 text-lavender hover:bg-white/10"}`}>{item.label}</button>)}
      </div>
      {view === "concept" && <ConceptPlayer />}
      {view === "architecture" && architecture}
      {view === "screenshots" && <div className="grid gap-4 sm:grid-cols-2">{screenshots.map((shot) =>
        <figure key={shot.src}><Image src={shot.src} alt={shot.alt} width={800} height={450} className="h-auto w-full rounded-xl" /><figcaption className="mt-2 text-xs text-lavender">{shot.title}</figcaption></figure>)}</div>}
    </div>
  );
}
