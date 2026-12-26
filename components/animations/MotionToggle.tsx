"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

export function MotionToggle() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.motion = paused ? "paused" : "active";
  }, [paused]);

  return (
    <button
      type="button"
      onClick={() => setPaused((p) => !p)}
      aria-label={paused ? "Resume ambient animations" : "Pause ambient animations"}
      title={paused ? "Resume ambient motion" : "Pause ambient motion"}
      className="fixed bottom-4 right-4 z-[60] inline-flex h-10 items-center gap-1.5 rounded-full border border-blueprint-border bg-surface/90 px-3 font-mono text-[10px] uppercase tracking-wider text-secondary shadow-sm transition hover:border-indigo-brand/50 hover:text-navy cursor-pointer"
      style={{ backdropFilter: "blur(6px)" }}
    >
      {paused ? (
        <>
          <Play className="h-3 w-3 text-indigo-brand" />
          <span className="hidden sm:inline">Motion Off</span>
        </>
      ) : (
        <>
          <Pause className="h-3 w-3 text-indigo-brand" />
          <span className="hidden sm:inline">Motion On</span>
        </>
      )}
    </button>
  );
}
