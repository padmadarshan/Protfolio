"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  Database,
  Layers,
  Bus,
  Package,
  ArrowLeftRight,
  Table2,
  X,
  Info,
  Cpu,
  MonitorSmartphone,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { EASE_SIGNATURE } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { BusMindShowcase } from "@/components/interactive/BusMindShowcase";

function BusMindArchitectureDiagram() {
  const [selected, setSelected] = useState(0);
  const nodes = [
    { label: "BMTC GTFS Data", sub: "Routes & stops", icon: Database },
    { label: "Data Processing", sub: "Normalization", icon: Layers },
    { label: "Supabase DB", sub: "PostgreSQL", icon: Database },
    { label: "App Logic", sub: "Demo estimates", icon: Cpu },
    { label: "Dual Dashboards", sub: "Rider & Operator", icon: MonitorSmartphone },
  ];

  return (
    <div className="rounded-2xl border border-lavender/15 bg-white/[0.03] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-lavender/70">
        <span>System Architecture Flow</span>
        <span className="inline-flex items-center gap-1.5 text-lavender/80">
          <span className="h-1.5 w-1.5 rounded-full bg-violet-brand animate-pulse-node" />
          Data Pipeline
        </span>
      </div>

      <div className="relative flex flex-col gap-2.5 sm:flex-row sm:items-stretch sm:justify-between sm:gap-2">
        {nodes.map((node, idx) => {
          const Icon = node.icon;
          return (
            <div key={node.label} className="relative flex flex-1 items-center sm:flex-col">
              <button type="button" aria-pressed={selected === idx} onClick={() => setSelected(idx)} className={cn("flex w-full items-center gap-3 rounded-xl border p-3 transition hover:border-indigo-brand/70 hover:bg-indigo-brand/10 sm:flex-col sm:text-center", selected === idx ? "border-lavender/60 bg-indigo-brand/25" : "border-lavender/20 bg-dark-bg/80")}>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-brand/20 text-lavender">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-ivory leading-tight">
                    {node.label}
                  </div>
                  <div className="font-mono text-[9px] text-lavender/60 mt-0.5">
                    {node.sub}
                  </div>
                </div>
              </button>
              {idx < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden sm:flex items-center justify-center w-4 shrink-0 text-indigo-brand/70"
                >
                  <svg viewBox="0 0 16 8" className="w-4 h-2 overflow-visible" fill="none">
                    <line
                      x1="0"
                      y1="4"
                      x2="16"
                      y2="4"
                      stroke="#8B5CF6"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                      className="animate-dash-travel"
                    />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-lavender/80" aria-live="polite">
        {[
          "Imported GTFS reference tables describe routes, stops, trips and schedules.",
          "Curated corridors map ordered stops to routes for the shared network.",
          "Supabase stores the relational network and application records in PostgreSQL.",
          "Queries filter the directory. Operational scenarios use simulated values.",
          "Passenger and operator portals read the shared network and support separate workflows.",
        ][selected]}
      </p>

      <div className="mt-3 flex items-start gap-2 rounded-lg border border-lavender/15 bg-lavender/[0.06] px-3 py-2 text-[11px] leading-relaxed text-lavender/75">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lavender" />
        <span>
          Clearly distinguishes <strong className="text-ivory">demo estimates</strong> from live real-time passenger observations. Not an official BMTC production deployment.
        </span>
      </div>
    </div>
  );
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  if (project.visualType === "busmind") {
    return (
      <div className="space-y-4">
        <div className="relative overflow-hidden rounded-2xl border border-lavender/20 bg-gradient-to-br from-[#161B3B] to-[#0D1025] p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-lavender/15 pb-3 font-mono text-[10px] uppercase tracking-wider text-lavender/70">
            <span className="inline-flex items-center gap-2">
              <Bus className="h-3.5 w-3.5 text-indigo-brand" />
              BusMind · Bengaluru GTFS
            </span>
            <span>Illustrative Architecture</span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-lavender/15 bg-white/[0.04] p-3">
              <div className="font-mono text-[10px] text-lavender/60">Interface</div>
              <div className="mt-1 text-xs font-semibold text-ivory">Passenger Explorer</div>
            </div>
            <div className="rounded-xl border border-lavender/15 bg-white/[0.04] p-3">
              <div className="font-mono text-[10px] text-lavender/60">Dashboard</div>
              <div className="mt-1 text-xs font-semibold text-ivory">Operator View</div>
            </div>
            <div className="col-span-2 rounded-xl border border-lavender/15 bg-indigo-brand/15 p-3 sm:col-span-1">
              <div className="font-mono text-[10px] text-lavender/70">Storage</div>
              <div className="mt-1 text-xs font-semibold text-ivory">PostgreSQL / Supabase</div>
            </div>
          </div>

          {/* Animated stylized route schematic */}
          <svg viewBox="0 0 400 72" className="mt-5 w-full h-auto" fill="none">
            <path
              d="M16 48 C80 12, 140 62, 204 34 C268 8, 320 56, 384 24"
              stroke="#515ADA"
              strokeOpacity="0.35"
              strokeWidth="2"
            />
            <path
              d="M16 48 C80 12, 140 62, 204 34 C268 8, 320 56, 384 24"
              stroke="#C4B5FD"
              strokeWidth="2"
              strokeDasharray="6 10"
              className="animate-dash-travel"
            />
            {[
              [16, 48],
              [112, 39],
              [204, 34],
              [296, 32],
              [384, 24],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="6" fill="#0D1025" stroke="#A5B4FC" strokeWidth="2" />
                <circle cx={cx} cy={cy} r="2.2" fill="#FFFFFF" />
              </g>
            ))}
          </svg>
        </div>

        <BusMindArchitectureDiagram />
      </div>
    );
  }

  if (project.visualType === "inventory") {
    return (
      <div className="rounded-2xl border border-lavender/20 bg-gradient-to-br from-[#171836] to-[#0D1025] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-lavender/15 pb-3 font-mono text-[10px] uppercase tracking-wider text-lavender/70">
          <span className="inline-flex items-center gap-2">
            <Package className="h-3.5 w-3.5 text-violet-brand" />
            Inventory Records Concept
          </span>
          <span>Schematic</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {["Product Entry", "Category Filter", "Stock Status", "Quick Update"].map((item, i) => (
            <div
              key={item}
              className="rounded-xl border border-lavender/15 bg-white/[0.04] p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-lavender/55">
                  SLOT 0{i + 1}
                </span>
                <span className="h-1.5 w-8 rounded-full bg-violet-brand/50" />
              </div>
              <div className="mt-2.5 text-xs font-semibold text-ivory">{item}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.visualType === "banking") {
    return (
      <div className="rounded-2xl border border-lavender/20 bg-gradient-to-br from-[#151A3A] to-[#0D1025] p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-lavender/15 pb-3 font-mono text-[10px] uppercase tracking-wider text-lavender/70">
          <span className="inline-flex items-center gap-2">
            <ArrowLeftRight className="h-3.5 w-3.5 text-indigo-brand" />
            Transaction Flow Concept
          </span>
          <span>Python</span>
        </div>
        <div className="mt-6 flex items-center justify-between gap-2">
          <div className="flex-1 rounded-xl border border-lavender/20 bg-white/[0.05] p-3 text-center">
            <div className="font-mono text-[10px] text-lavender/60">Node A</div>
            <div className="mt-1 text-xs font-semibold text-ivory">Source Acct</div>
          </div>
          <svg viewBox="0 0 64 24" className="w-12 sm:w-16 shrink-0" fill="none">
            <line
              x1="2"
              y1="12"
              x2="62"
              y2="12"
              stroke="#A5B4FC"
              strokeWidth="2"
              strokeDasharray="5 6"
              className="animate-dash-travel"
            />
          </svg>
          <div className="flex-1 rounded-xl border border-indigo-brand/40 bg-indigo-brand/15 p-3 text-center">
            <div className="font-mono text-[10px] text-lavender/70">Check</div>
            <div className="mt-1 text-xs font-semibold text-ivory">Validate</div>
          </div>
          <svg viewBox="0 0 64 24" className="w-12 sm:w-16 shrink-0" fill="none">
            <line
              x1="2"
              y1="12"
              x2="62"
              y2="12"
              stroke="#C4B5FD"
              strokeWidth="2"
              strokeDasharray="5 6"
              className="animate-dash-travel"
            />
          </svg>
          <div className="flex-1 rounded-xl border border-lavender/20 bg-white/[0.05] p-3 text-center">
            <div className="font-mono text-[10px] text-lavender/60">Node B</div>
            <div className="mt-1 text-xs font-semibold text-ivory">Target Acct</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-lavender/20 bg-gradient-to-br from-[#141936] to-[#0D1025] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-lavender/15 pb-3 font-mono text-[10px] uppercase tracking-wider text-lavender/70">
        <span className="inline-flex items-center gap-2">
          <Table2 className="h-3.5 w-3.5 text-lavender" />
          Academic Record Schema
        </span>
        <span>C++ · SQL</span>
      </div>
      <div className="mt-4 overflow-hidden rounded-xl border border-lavender/15">
        <div className="grid grid-cols-3 bg-white/[0.06] px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-lavender/75">
          <span>Field</span>
          <span>Type</span>
          <span>Role</span>
        </div>
        {[
          ["student_id", "INT PK", "Identifier"],
          ["subject_code", "VARCHAR", "Course key"],
          ["marks", "INT", "Score entry"],
        ].map(([field, type, role]) => (
          <div
            key={field}
            className="grid grid-cols-3 border-t border-lavender/10 px-3 py-2 font-mono text-[11px] text-ivory/90"
          >
            <span className="text-lavender">{field}</span>
            <span className="text-lavender/65">{type}</span>
            <span className="text-lavender/80">{role}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectStack() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const reduced = useReducedMotion();
  const featuredRef = useRef<HTMLElement | null>(null);
  const [featuredTop, setFeaturedTop] = useState(92);
  useEffect(() => {
    const node = featuredRef.current;
    if (!node) return;
    const update = () => setFeaturedTop(Math.min(92, window.innerHeight - node.offsetHeight - 24));
    const observer = new ResizeObserver(update);
    observer.observe(node);
    window.addEventListener("resize", update);
    update();
    return () => { observer.disconnect(); window.removeEventListener("resize", update); };
  }, []);

  useEffect(() => {
    const viewBusMind = () => {
      triggerRef.current = document.activeElement as HTMLElement | null;
      setActiveProject(PROJECTS[0]);
    };
    window.addEventListener("portfolio:view-busmind", viewBusMind);
    return () => window.removeEventListener("portfolio:view-busmind", viewBusMind);
  }, []);

  const openProject = (project: ProjectItem) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setActiveProject(project);
  };

  useEffect(() => {
    if (!activeProject) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
      if (e.key === "Tab") {
        const modal = document.querySelector("[aria-label$='case study']");
        const controls = modal?.querySelectorAll<HTMLElement>("button, a[href], input");
        if (!controls?.length) return;
        const first = controls[0], last = controls[controls.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus?.();
    };
  }, [activeProject]);

  return (
    <>
      <div className="space-y-8 lg:space-y-12">
        {PROJECTS.map((project, idx) => (
          <motion.article
            ref={idx === 0 ? featuredRef : undefined}
            key={project.id}
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: 0.65,
              delay: idx === 0 ? 0 : 0.06,
              ease: EASE_SIGNATURE,
            }}
            className={cn(
              "rounded-3xl border border-lavender/15 bg-[#121633]/95 p-6 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] transition-colors hover:border-lavender/35 sm:p-8 lg:p-10",
              // Gentle sticky stacking on large desktop viewports
              "lg:sticky"
            )}
            style={{
              top: idx === 0 ? featuredTop : `calc(92px + ${idx * 18}px)`,
            }}
          >
            {project.featured ? (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-5">
                  <div className="max-w-2xl">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender">Project {project.number} · Featured Project</div>
                    <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-ivory sm:text-5xl">{project.title}</h3>
                    <p className="mt-1 font-mono text-xs text-lavender">{project.subtitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-lavender/85 sm:text-base">{project.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-5 text-sm font-medium text-navy hover:bg-lavender">Live Website <ArrowUpRight size={16} /></a>}
                    {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lavender/30 px-5 text-sm text-ivory hover:bg-white/10">Source Code <ArrowUpRight size={16} /></a>}
                    <button type="button" onClick={() => openProject(project)} className="min-h-11 rounded-full border border-lavender/30 px-5 text-sm text-ivory hover:bg-white/10">Detailed Case Study</button>
                  </div>
                </div>
                <div className="my-5 flex flex-wrap gap-2">{project.stack.map(tech => <span key={tech} className="rounded-full border border-lavender/20 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-lavender">{tech}</span>)}</div>
                <BusMindShowcase architecture={<ProjectVisualPreview project={project} />} screenshots={project.screenshots} />
              </div>
            ) : <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              {/* Text Info */}
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-lavender/70">Project {project.number}</span>
                  {project.featured && (
                    <span className="rounded-full border border-indigo-brand/60 bg-indigo-brand/25 px-3 py-1 font-semibold text-lavender">
                      Featured Project
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-lavender/75">
                  {project.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-lavender/80 sm:text-[15px]">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-lavender/20 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-lavender/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    data-cursor="view"
                    onClick={() => openProject(project)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-ivory px-5 py-2.5 text-sm font-medium text-navy transition hover:bg-lavender cursor-pointer"
                  >
                    <span>Case Study</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-lavender/25 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-ivory transition hover:border-lavender/60 hover:bg-indigo-brand/25"
                    >
                      <span>Live Website</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lavender/25 px-5 text-sm text-ivory hover:bg-white/10">Source Code <ArrowUpRight size={16}/></a>}
                </div>
              </div>

              {/* Visual Diagram / Preview */}
              <div
                className="lg:col-span-7 cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`View ${project.title} case study`}
                onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(project); } }}
                data-cursor="view"
                onClick={() => openProject(project)}
              >
                <ProjectVisualPreview project={project} />
              </div>
            </div>}
          </motion.article>
        ))}
      </div>

      {/* Case Study Drawer / Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} case study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] flex items-center justify-end bg-dark-bg/85"
            style={{ backdropFilter: "blur(8px)" }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.42, ease: EASE_SIGNATURE }}
              onClick={(e) => e.stopPropagation()}
              className="relative h-full w-full max-w-2xl overflow-y-auto border-l border-lavender/20 bg-[#0F132C] p-6 text-ivory shadow-2xl sm:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-lavender/15 pb-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-lavender/70">
                    Project {activeProject.number} · {activeProject.category}
                  </span>
                  <h3 className="mt-1.5 font-display text-3xl font-bold tracking-tight">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm text-lavender/75">
                    {activeProject.subtitle}
                  </p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-lavender/25 bg-white/10 text-ivory transition hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <ProjectVisualPreview project={activeProject} />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-lavender/15 bg-white/[0.03] p-4">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender/70">
                      Problem Statement
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-lavender/85">
                      {activeProject.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-lavender/15 bg-white/[0.03] p-4">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender/70">
                      Solution
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-lavender/85">
                      {activeProject.solution}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender/70">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {activeProject.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-lavender/85"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-brand" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender/70">
                    Architecture Layers
                  </h4>
                  <div className="mt-3 space-y-2">
                    {activeProject.architecture.map((layer, idx) => (
                      <div
                        key={layer.label}
                        className="flex items-start gap-3 rounded-xl border border-lavender/15 bg-white/[0.03] px-4 py-3"
                      >
                        <span className="font-mono text-xs text-indigo-brand">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-ivory">
                            {layer.label}
                          </div>
                          <div className="text-xs text-lavender/70">
                            {layer.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-lavender/20 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-lavender"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {activeProject.disclaimer && (
                  <p className="rounded-xl border border-lavender/15 bg-lavender/[0.06] p-3.5 text-xs leading-relaxed text-lavender/75">
                    {activeProject.disclaimer}
                  </p>
                )}
                {activeProject.study?.map(section => <section key={section.heading} className="rounded-2xl border border-lavender/15 bg-white/[0.03] p-4">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-lavender">{section.heading}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-lavender/85">{section.text}</p>
                </section>)}
                {activeProject.repoUrl && <a href={activeProject.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-lavender/25 px-5 text-sm text-ivory">Source Code <ArrowUpRight size={16} /></a>}

                {activeProject.liveUrl && (
                  <div className="pt-2">
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ivory px-6 py-3 text-sm font-medium text-navy transition hover:bg-lavender"
                    >
                      <span>Open Live Website</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
