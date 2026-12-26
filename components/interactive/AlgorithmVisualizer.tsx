"use client";

import { useEffect, useState, useCallback } from "react";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { cn } from "@/lib/utils";

type AlgoKey = "binary-search" | "bubble-sort" | "two-pointers";

interface StepFrame {
  array: number[];
  active: number[];
  found?: number[];
  pointers?: Record<number, string>;
  message: string;
}

function generateBinarySearchSteps(): StepFrame[] {
  const arr = [4, 11, 18, 25, 32, 41, 56, 68, 79];
  const target = 56;
  const steps: StepFrame[] = [
    {
      array: arr,
      active: [],
      pointers: { 0: "L", [arr.length - 1]: "R" },
      message: `Start Binary Search for target ${target} in sorted array.`,
    },
  ];
  let l = 0;
  let r = arr.length - 1;
  while (l <= r) {
    const mid = Math.floor((l + r) / 2);
    if (arr[mid] === target) {
      steps.push({
        array: arr,
        active: [mid],
        found: [mid],
        pointers: { [l]: "L", [r]: "R", [mid]: "M" },
        message: `mid = ${mid} → arr[${mid}] is ${arr[mid]}! Target ${target} found.`,
      });
      break;
    } else if (arr[mid] < target) {
      steps.push({
        array: arr,
        active: [mid],
        pointers: { [l]: "L", [r]: "R", [mid]: "M" },
        message: `arr[${mid}] = ${arr[mid]} < ${target}, discard left half (L = ${mid + 1}).`,
      });
      l = mid + 1;
    } else {
      steps.push({
        array: arr,
        active: [mid],
        pointers: { [l]: "L", [r]: "R", [mid]: "M" },
        message: `arr[${mid}] = ${arr[mid]} > ${target}, discard right half (R = ${mid - 1}).`,
      });
      r = mid - 1;
    }
  }
  return steps;
}

function generateBubbleSortSteps(): StepFrame[] {
  const arr = [38, 14, 52, 23, 41, 19];
  const steps: StepFrame[] = [
    { array: [...arr], active: [], message: "Start Bubble Sort: compare adjacent pairs." },
  ];
  const a = [...arr];
  const sorted: number[] = [];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - i - 1; j++) {
      if (a[j] > a[j + 1]) {
        const temp = a[j];
        a[j] = a[j + 1];
        a[j + 1] = temp;
        steps.push({
          array: [...a],
          active: [j, j + 1],
          found: [...sorted],
          message: `Swapped ${a[j + 1]} and ${a[j]} because ${a[j + 1]} > ${a[j]}.`,
        });
      } else {
        steps.push({
          array: [...a],
          active: [j, j + 1],
          found: [...sorted],
          message: `Compared ${a[j]} and ${a[j + 1]} — already in order.`,
        });
      }
    }
    sorted.push(a.length - i - 1);
  }
  sorted.push(0);
  steps.push({
    array: [...a],
    active: [],
    found: a.map((_, idx) => idx),
    message: "Array is completely sorted in ascending order.",
  });
  return steps;
}

function generateTwoPointersSteps(): StepFrame[] {
  const arr = [2, 6, 9, 12, 16, 21, 28];
  const target = 25;
  const steps: StepFrame[] = [
    {
      array: arr,
      active: [0, arr.length - 1],
      pointers: { 0: "L", [arr.length - 1]: "R" },
      message: `Find two numbers that sum to ${target}.`,
    },
  ];
  let l = 0;
  let r = arr.length - 1;
  while (l < r) {
    const sum = arr[l] + arr[r];
    if (sum === target) {
      steps.push({
        array: arr,
        active: [l, r],
        found: [l, r],
        pointers: { [l]: "L", [r]: "R" },
        message: `${arr[l]} + ${arr[r]} = ${sum} === ${target}! Pair found.`,
      });
      break;
    } else if (sum < target) {
      steps.push({
        array: arr,
        active: [l, r],
        pointers: { [l]: "L", [r]: "R" },
        message: `${arr[l]} + ${arr[r]} = ${sum} < ${target}, move L right.`,
      });
      l++;
    } else {
      steps.push({
        array: arr,
        active: [l, r],
        pointers: { [l]: "L", [r]: "R" },
        message: `${arr[l]} + ${arr[r]} = ${sum} > ${target}, move R left.`,
      });
      r--;
    }
  }
  return steps;
}

const ALGO_STEPS: Record<AlgoKey, { label: string; steps: StepFrame[] }> = {
  "binary-search": { label: "Binary Search", steps: generateBinarySearchSteps() },
  "bubble-sort": { label: "Bubble Sort", steps: generateBubbleSortSteps() },
  "two-pointers": { label: "Two Pointers", steps: generateTwoPointersSteps() },
};

export function AlgorithmVisualizer() {
  const [algo, setAlgo] = useState<AlgoKey>("binary-search");
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = ALGO_STEPS[algo].steps;
  const current = steps[stepIdx] ?? steps[0];
  const maxVal = Math.max(...current.array);

  const handleReset = useCallback(() => {
    setPlaying(false);
    setStepIdx(0);
  }, []);

  const handleStep = useCallback(() => {
    setPlaying(false);
    setStepIdx((prev) => (prev < steps.length - 1 ? prev + 1 : 0));
  }, [steps.length]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 950);
    return () => window.clearInterval(id);
  }, [playing, steps.length]);

  const handleSwitchAlgo = (key: AlgoKey) => {
    setAlgo(key);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <div className="rounded-3xl border border-blueprint-border bg-surface p-5 shadow-[0_14px_40px_-24px_rgba(16,21,46,0.14)] sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-blueprint-border/70 pb-4">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-indigo-brand">
            Interactive Sandbox
          </span>
          <h4 className="font-display text-lg font-bold text-navy">
            Algorithm Visualizer
          </h4>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(Object.keys(ALGO_STEPS) as AlgoKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSwitchAlgo(key)}
              className={cn(
                "rounded-full border px-3 py-1.5 font-mono text-[11px] transition cursor-pointer min-h-[36px]",
                algo === key
                  ? "border-indigo-brand bg-indigo-brand text-ivory"
                  : "border-blueprint-border bg-ivory/70 text-secondary hover:border-indigo-brand/40 hover:text-navy"
              )}
            >
              {ALGO_STEPS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Bars Visualization */}
      <div className="mt-6 flex h-44 items-end justify-center gap-2 rounded-2xl border border-blueprint-border/70 bg-ivory/80 px-4 pt-8 pb-6 sm:gap-3">
        {current.array.map((val, idx) => {
          const isFound = current.found?.includes(idx);
          const isActive = current.active.includes(idx);
          const pointer = current.pointers?.[idx];
          const heightPct = Math.max(20, Math.round((val / maxVal) * 100));

          return (
            <div key={idx} className="relative flex flex-1 max-w-[46px] flex-col items-center justify-end h-full">
              {pointer && (
                <span className="mb-1 rounded bg-navy px-1.5 py-0.5 font-mono text-[9px] font-semibold text-ivory">
                  {pointer}
                </span>
              )}
              <div
                className={cn(
                  "flex w-full items-start justify-center rounded-t-lg pt-1.5 font-mono text-[10px] font-semibold transition-all duration-300",
                  isFound
                    ? "bg-violet-brand text-ivory shadow-md"
                    : isActive
                    ? "bg-indigo-brand text-ivory shadow-sm"
                    : "bg-lavender/75 text-navy"
                )}
                style={{ height: `${heightPct}%` }}
              >
                {val}
              </div>
              <span className="mt-1 font-mono text-[9px] text-secondary/70">
                {idx}
              </span>
            </div>
          );
        })}
      </div>

      {/* Step Explanation */}
      <div className="mt-4 flex min-h-[44px] items-center justify-between gap-3 rounded-xl border border-blueprint-border/80 bg-[#F2F1FA] px-4 py-2.5 text-xs text-navy sm:text-sm">
        <span>{current.message}</span>
        <span className="shrink-0 font-mono text-[10px] text-indigo-brand">
          {stepIdx + 1}/{steps.length}
        </span>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (stepIdx >= steps.length - 1) setStepIdx(0);
            setPlaying((p) => !p);
          }}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-navy px-4 py-2 text-xs font-medium text-ivory transition hover:bg-deep-indigo cursor-pointer"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{playing ? "Pause" : "Play"}</span>
        </button>

        <button
          type="button"
          onClick={handleStep}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-blueprint-border bg-ivory px-4 py-2 text-xs font-medium text-navy transition hover:border-indigo-brand hover:text-indigo-brand cursor-pointer"
        >
          <StepForward className="h-3.5 w-3.5" />
          <span>Step Forward</span>
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-blueprint-border bg-ivory px-4 py-2 text-xs font-medium text-secondary transition hover:border-indigo-brand/50 hover:text-navy cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
}
