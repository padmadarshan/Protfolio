"use client";

import { useEffect, useMemo, useState } from "react";
import { Pause, Play, RotateCcw, StepBack, StepForward, Shuffle } from "lucide-react";
import { ALGORITHMS, algorithmFrames, parseArray, parseTarget, type Algorithm } from "@/lib/algorithms";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const control = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-blueprint-border px-4 text-xs font-medium text-navy hover:border-indigo-brand disabled:opacity-40";
const field = "min-h-11 w-full rounded-xl border border-blueprint-border bg-white px-3 text-sm text-navy";

export function AlgorithmVisualizer() {
  const [algo, setAlgo] = useState<Algorithm>("binary-search");
  const [input, setInput] = useState("4, 11, 18, 25, 32, 41, 56, 79");
  const [target, setTarget] = useState("56");
  const [speed, setSpeed] = useState(700);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const reduced = useReducedMotion();
  const parsed = useMemo(() => parseArray(input), [input]);
  const targetValue = parseTarget(target);
  const valid = !parsed.error && (algo === "bubble-sort" || targetValue !== null);
  const frames = useMemo(() => valid ? algorithmFrames(algo, parsed.values, targetValue ?? 0) : [], [algo, parsed, targetValue, valid]);
  const current = frames[step] ?? frames[0];
  const info = ALGORITHMS[algo];
  function reset() { setPlaying(false); setStep(0); }
  useEffect(() => {
    if (!playing || frames.length < 2) return;
    const timer = window.setTimeout(() => {
      const next = Math.min(step + 1, frames.length - 1);
      setStep(next);
      if (next === frames.length - 1) setPlaying(false);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [playing, step, speed, frames]);
  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);

  return (
    <div className="rounded-3xl border border-blueprint-border bg-surface p-5 shadow-[0_14px_40px_-24px_rgba(16,21,46,0.14)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blueprint-border/70 pb-4">
        <div><span className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-brand">Interactive Sandbox</span>
          <h4 className="font-display text-lg font-bold text-navy">Algorithm Visualizer</h4></div>
        <div className="flex flex-wrap gap-2">{(Object.keys(ALGORITHMS) as Algorithm[]).map(key =>
          <button key={key} type="button" aria-pressed={algo === key} onClick={() => { reset(); setAlgo(key); if (key !== "bubble-sort") setTarget(key === "two-pointers" ? "25" : "56"); }}
            className={`${control} ${algo === key ? "bg-indigo-brand text-white border-indigo-brand" : "bg-ivory"}`}>{ALGORITHMS[key].label}</button>)}</div>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_110px]">
        <label className="space-y-1 text-xs font-medium text-navy">Array · up to 16 integers
          <input className={field} value={input} onChange={e => { reset(); setInput(e.target.value); }} /></label>
        <button type="button" className={`${control} self-end`} onClick={() => { reset(); setInput(Array.from({ length: 8 }, () => Math.floor(Math.random() * 41) - 20).join(", ")); }}><Shuffle size={16} /> Random</button>
        {algo !== "bubble-sort" && <label className="space-y-1 text-xs font-medium text-navy">Target
          <input className={field} inputMode="numeric" value={target} onChange={e => { reset(); setTarget(e.target.value); }} /></label>}
      </div>
      {algo !== "bubble-sort" && <p className="mt-3 text-xs leading-relaxed text-secondary">Input is sorted ascending before visualization. Indices refer to the sorted array. Sorting adds O(n log n) preprocessing time.</p>}
      {(!valid) && <p role="alert" className="mt-3 text-sm text-red-700">{parsed.error ?? "Enter a valid integer target between −2,000,000 and 2,000,000."}</p>}
      {current && <>
        <div className="mt-5 grid min-h-36 auto-cols-fr grid-flow-col items-center gap-1 rounded-2xl border border-blueprint-border bg-ivory p-3 sm:gap-2" aria-label="Current array">
          {current.array.map((value, i) => <div key={i} className="min-w-0 text-center">
            <div className={`flex min-h-12 items-center justify-center rounded-lg px-0.5 font-mono text-[clamp(8px,1.7vw,13px)] font-semibold break-all ${current.active.includes(i) ? "bg-indigo-brand text-white" : "bg-lavender/65 text-navy"}`}>{value}</div>
            <div className="mt-1 font-mono text-[9px] text-secondary">{current.pointers[i] || "·"}</div>
            <div className="font-mono text-[9px] text-secondary">{i}</div>
          </div>)}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p aria-live="polite" className="rounded-xl bg-[#F2F1FA] p-3 text-sm text-navy">{current.message}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-secondary">
              {Object.entries({ Comparisons: current.comparisons, Pointers: Object.entries(current.pointers).map(([i, p]) => `${p}:${i}`).join(" · ") || "—", Time: info.time, Space: info.space, Result: current.result ?? "In progress", Step: `${step + 1}/${frames.length}` }).map(([k, v]) =>
                <div key={k} className="rounded-lg border border-blueprint-border p-2"><dt className="font-mono">{k}</dt><dd className="mt-1 font-medium text-navy">{v}</dd></div>)}
            </dl>
          </div>
          <div className="rounded-xl bg-navy p-3 text-ivory">
            <h5 className="mb-2 font-mono text-[10px] uppercase tracking-wider text-lavender">Live pseudocode</h5>
            <ol className="space-y-0.5">{info.code.map((line, i) => <li key={i} className={`flex gap-2 rounded px-1.5 py-1 font-mono text-[11px] ${i === current.line ? "bg-indigo-brand text-white" : "text-lavender/80"}`}><span className="w-5 shrink-0 text-right opacity-70">{i + 1}</span><code className="whitespace-pre-wrap">{line}</code></li>)}</ol>
          </div>
        </div>
      </>}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" disabled={!valid || frames.length < 2} className={`${control} bg-navy text-white`} onClick={() => { if (playing) setPlaying(false); else { if (step >= frames.length - 1) setStep(0); setPlaying(true); } }}>{playing ? <Pause size={16}/> : <Play size={16}/>} {playing ? "Pause" : "Play"}</button>
        <button type="button" className={control} disabled={step === 0 || !valid} onClick={() => { setPlaying(false); setStep(s => Math.max(0, s - 1)); }}><StepBack size={16}/> Back</button>
        <button type="button" className={control} disabled={!valid || step >= frames.length - 1} onClick={() => { setPlaying(false); setStep(s => Math.min(frames.length - 1, s + 1)); }}><StepForward size={16}/> Forward</button>
        <button type="button" className={control} onClick={reset}><RotateCcw size={16}/> Reset</button>
        <label className="flex min-h-11 items-center gap-2 text-xs text-secondary">Speed
          <input aria-label="Animation speed" type="range" min={150} max={1500} step={50} value={1650 - speed} onChange={e => setSpeed(1650 - Number(e.target.value))} className="w-24 accent-indigo-brand"/></label>
      </div>
    </div>
  );
}
