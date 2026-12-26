"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { HOBBIES } from "@/data/portfolio";

export function HobbyMedia() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (active === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.showModal();
    return () => { dialog.current?.close(); document.body.style.overflow = previous; trigger.current?.focus({ preventScroll: true }); };
  }, [active]);
  if (!HOBBIES.edits.length && !HOBBIES.sketches.length) return null;
  return <div className="mt-8 grid gap-6 sm:grid-cols-2">
    {HOBBIES.edits.map(edit => <figure key={edit.src} className="overflow-hidden rounded-2xl border border-blueprint-border bg-navy p-4 text-ivory">
      <video controls playsInline preload="none" poster={edit.poster} src={edit.src} className="max-h-96 w-full rounded-xl" onPlay={e => { for (const video of document.querySelectorAll("video")) if (video !== e.currentTarget) video.pause(); }} />
      <figcaption className="mt-3"><strong>{edit.title}</strong>{edit.description && <p className="mt-1 text-sm">{edit.description}</p>}</figcaption>
    </figure>)}
    {HOBBIES.sketches.map((sketch, i) => <button key={sketch.src} type="button" onClick={() => { trigger.current = document.activeElement as HTMLElement; setActive(i); }} className="rounded-2xl border border-blueprint-border bg-white p-4 text-left">
      <Image src={sketch.src} alt={sketch.title} width={sketch.width} height={sketch.height} sizes="(max-width: 640px) 90vw, 45vw" className="h-auto max-h-96 w-full rounded-xl object-contain" />
      <span className="mt-3 block text-sm font-medium">{sketch.title}</span>
    </button>)}
    <dialog ref={dialog} role="dialog" aria-modal="true" aria-label="Artwork preview" onClose={() => setActive(null)} onClick={e => { if (e.target === e.currentTarget) setActive(null); }} className="m-auto max-h-[90svh] w-[min(92vw,1000px)] rounded-2xl bg-ivory p-4 backdrop:bg-navy/85">
      <button type="button" autoFocus onClick={() => setActive(null)} className="mb-3 min-h-11 rounded-full border border-blueprint-border px-5">Close preview</button>
      {active !== null && <Image src={HOBBIES.sketches[active].src} alt={HOBBIES.sketches[active].title} width={HOBBIES.sketches[active].width} height={HOBBIES.sketches[active].height} className="h-auto max-h-[72svh] w-full object-contain" />}
    </dialog>
  </div>;
}
