"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Command, Search } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { scrollToSection } from "@/lib/utils";

type Action = { label: string; category: string; run: () => void };
function openLink(url: string) { window.open(url, "_blank", "noopener,noreferrer"); }

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const actions = useMemo<Action[]>(() => [
    ...NAV_ITEMS.map(item => ({ label: `Navigate to ${item.label}`, category: "Navigate", run: () => scrollToSection(item.id) })),
    { label: "View BusMind", category: "Projects", run: () => { scrollToSection("projects"); window.dispatchEvent(new Event("portfolio:view-busmind")); } },
    { label: "View Resume", category: "Resume", run: () => openLink(SITE_CONFIG.resumePath) },
    { label: "Download Resume", category: "Resume", run: () => {
      const a = document.createElement("a"); a.href = SITE_CONFIG.resumePath; a.download = "Padma-Darshan-V-Resume.pdf"; a.click();
    } },
    { label: "Open GitHub", category: "Profiles", run: () => openLink(SITE_CONFIG.github) },
    { label: "Open LinkedIn", category: "Profiles", run: () => openLink(SITE_CONFIG.linkedin) },
    { label: "Open LeetCode", category: "Profiles", run: () => openLink(SITE_CONFIG.leetcode) },
    { label: "Toggle Motion", category: "Preferences", run: () => window.dispatchEvent(new Event("portfolio:toggle-motion")) },
    { label: "Return to Top", category: "Navigate", run: () => window.scrollTo({ top: 0, behavior: document.documentElement.dataset.motion === "paused" || matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }) },
  ], []);
  const filtered = actions.filter(a => `${a.label} ${a.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  function show() {
    trigger.current = document.activeElement as HTMLElement | null;
    setQuery(""); setSelected(0); setOpen(true);
  }
  useEffect(() => {
    const shortcut = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (!dialog.current?.open && !document.querySelector("dialog[open], [role='dialog'][aria-modal='true']:not(dialog)")) show();
      }
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  useEffect(() => {
    const el = dialog.current;
    if (!open || !el) return;
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    el.showModal();
    input.current?.focus();
    return () => {
      if (el.open) el.close();
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
      requestAnimationFrame(() => {
        if (!document.querySelector("dialog[open], [role='dialog'][aria-modal='true']:not(dialog)")) trigger.current?.focus({ preventScroll: true });
      });
    };
  }, [open]);
  useEffect(() => {
    if (open) document.getElementById(`command-option-${selected}`)?.scrollIntoView({ block: "nearest" });
  }, [selected, open]);
  function execute(index: number) {
    const action = filtered[index];
    if (!action) return;
    // Close synchronously before opening another dialog or navigating.
    dialog.current?.close();
    setOpen(false);
    action.run();
  }
  return <>
    <button type="button" onClick={show} aria-label="Open command palette" title="Command palette (Ctrl or Cmd K)"
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blueprint-border bg-surface/90 text-indigo-brand hover:border-indigo-brand">
      <Command size={18} />
    </button>
    <dialog ref={dialog} role="dialog" aria-modal="true" aria-label="Command palette" onClose={() => setOpen(false)}
      onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
      className="command-dialog w-[min(92vw,540px)] rounded-2xl border border-lavender/30 bg-[#10152e] p-0 text-ivory shadow-2xl">
      <div className="p-4 sm:p-5">
        <div className="flex items-center gap-3 rounded-xl border border-lavender/30 bg-white/5 px-3">
          <Search size={18} className="shrink-0 text-lavender" />
          <input ref={input} value={query} onChange={e => { setQuery(e.target.value); setSelected(0); }}
            role="combobox" aria-label="Search commands" aria-expanded={open} aria-controls="command-list"
            aria-activedescendant={filtered.length ? `command-option-${selected}` : undefined}
            placeholder="Search commands…" className="min-h-12 min-w-0 flex-1 bg-transparent text-sm outline-none" onKeyDown={e => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault(); const d = e.key === "ArrowDown" ? 1 : -1;
                if (filtered.length) setSelected(s => (s + d + filtered.length) % filtered.length);
              } else if (e.key === "Enter") { e.preventDefault(); execute(selected); }
            }} />
          <button type="button" onClick={() => setOpen(false)} className="min-h-11 px-2 font-mono text-xs text-lavender">Esc</button>
        </div>
        <div id="command-list" role="listbox" aria-label="Commands" className="mt-3 max-h-[min(55vh,380px)] overflow-y-auto">
          {filtered.length === 0 && <p className="p-4 text-sm text-lavender">No matching commands.</p>}
          {filtered.map((a, i) => <button type="button" key={a.label} id={`command-option-${i}`} role="option" aria-selected={i === selected} tabIndex={-1}
            onMouseEnter={() => setSelected(i)} onClick={() => execute(i)}
            className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-lg px-3 text-left text-sm ${i === selected ? "bg-indigo-brand text-white" : "text-lavender"}`}>
            <span>{a.label}</span><span className="font-mono text-[10px] opacity-75">{a.category}</span>
          </button>)}
        </div>
        <p className="mt-3 border-t border-lavender/20 pt-3 font-mono text-[10px] text-lavender/75">↑ ↓ Navigate · Enter Select · Esc Close</p>
      </div>
    </dialog>
  </>;
}
