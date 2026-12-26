"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Code,
  Coffee,
  Terminal,
  Braces,
  FileCode,
  Database,
  Layout,
  Palette,
  Atom,
  Globe,
  Sparkles,
  Server,
  Layers,
  Network,
  Boxes,
  Cpu,
  Wifi,
  HardDrive,
  GitBranch,
  Github,
  SquareTerminal,
  Triangle,
  PenTool,
  ChevronDown,
} from "lucide-react";
import { PROJECTS, SKILL_CATEGORIES, type SkillNode } from "@/data/portfolio";
import { TechIcon, TECH_USAGE } from "@/components/ui/TechIcon";
import { EASE_SIGNATURE } from "@/lib/animations";
import { cn } from "@/lib/utils";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code,
  coffee: Coffee,
  terminal: Terminal,
  braces: Braces,
  "file-code": FileCode,
  database: Database,
  layout: Layout,
  palette: Palette,
  atom: Atom,
  globe: Globe,
  sparkles: Sparkles,
  server: Server,
  layers: Layers,
  network: Network,
  boxes: Boxes,
  cpu: Cpu,
  wifi: Wifi,
  "hard-drive": HardDrive,
  "git-branch": GitBranch,
  github: Github,
  "square-terminal": SquareTerminal,
  triangle: Triangle,
  "pen-tool": PenTool,
};

export function SkillsGraph() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("programming");
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeCategoryId) ?? SKILL_CATEGORIES[0];

  return (
    <div className="space-y-6">
      {/* Desktop Connected Module Tabs */}
      <div className="relative rounded-3xl border border-blueprint-border bg-surface/95 p-5 shadow-[0_14px_40px_-24px_rgba(16,21,46,0.14)] sm:p-8">
        {/* Central Engineering Node Strip */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-blueprint-border/70 pb-6 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy text-ivory shadow-sm">
              <Cpu className="h-5 w-5 text-lavender" />
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-brand">
                Central Node
              </div>
              <div className="font-display text-lg font-bold text-navy">
                Software Engineering Stack
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {SKILL_CATEGORIES.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategoryId(cat.id);
                    setSelectedSkill(null);
                  }}
                  aria-pressed={isActive}
                  className={cn(
                    "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium transition cursor-pointer",
                    isActive
                      ? "border-indigo-brand bg-navy text-ivory shadow-sm"
                      : "border-blueprint-border bg-ivory/70 text-secondary hover:border-indigo-brand/50 hover:text-navy"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      isActive ? "bg-lavender" : "bg-indigo-brand/50"
                    )}
                  />
                  <span>{cat.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Category Details + Skill Nodes */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_SIGNATURE }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-indigo-brand">
                Module · {activeCategory.code}
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-navy">
                {activeCategory.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {activeCategory.description}
              </p>

              {/* Selected Skill Relationship Card */}
              <div className="mt-6 rounded-2xl border border-blueprint-border bg-ivory/80 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-secondary">
                  {selectedSkill ? "Connection Map" : "Inspect a Technology"}
                </div>
                {selectedSkill ? (
                  <div className="mt-2 space-y-2">
                    <div className="font-display text-base font-bold text-navy">
                      {selectedSkill.name}
                    </div>
                    <p className="text-xs leading-relaxed text-secondary">{TECH_USAGE[selectedSkill.name] ?? "Explore this area through computer science coursework and practice."}</p>
                    {PROJECTS.some(p => p.stack.includes(selectedSkill.name)) ? (
                      <div className="text-xs text-secondary">
                        <span className="font-medium text-navy">Used in: </span>
                        {PROJECTS.filter(p => p.stack.includes(selectedSkill.name)).map(p => p.title).join(", ")}
                      </div>
                    ) : (
                      <div className="text-xs text-secondary">
                        No project association listed.
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {selectedSkill.relatedCategories.map((relId) => {
                        const rel = SKILL_CATEGORIES.find((c) => c.id === relId);
                        if (!rel) return null;
                        return (
                          <button
                            key={relId}
                            type="button"
                            onClick={() => {
                              setActiveCategoryId(relId);
                              setSelectedSkill(null);
                            }}
                            className="rounded-full bg-lavender/45 px-2.5 py-0.5 font-mono text-[10px] text-deep-indigo transition hover:bg-lavender cursor-pointer"
                          >
                            ↔ {rel.title}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                    Hover or select any technology node to see how it connects to projects and other CS modules.
                  </p>
                )}
              </div>
            </div>

            {/* Skill Node Grid */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {activeCategory.skills.map((skill, idx) => {
                  const Icon = ICON_MAP[skill.iconKey] ?? Code;
                  const isSelected = selectedSkill?.name === skill.name;
                  return (
                    <motion.button
                      key={skill.name}
                      type="button"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: idx * 0.035,
                        ease: EASE_SIGNATURE,
                      }}
                      onMouseEnter={() => setSelectedSkill(skill)}
                      onFocus={() => setSelectedSkill(skill)}
                      onClick={() => setSelectedSkill(skill)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group flex min-h-[76px] flex-col justify-between rounded-2xl border p-4 text-left transition cursor-pointer",
                        isSelected
                          ? "border-indigo-brand bg-lavender/25 shadow-sm"
                          : "border-blueprint-border bg-ivory/60 hover:border-indigo-brand/50 hover:bg-surface"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={cn(
                            "flex h-9 w-9 items-center justify-center rounded-xl border transition",
                            isSelected
                              ? "border-indigo-brand/50 bg-surface text-indigo-brand shadow-sm"
                              : "border-blueprint-border bg-surface text-indigo-brand group-hover:border-indigo-brand/40"
                          )}
                        >
                          <TechIcon name={skill.name} />{!TECH_USAGE[skill.name] && <Icon className="h-4 w-4" />}
                        </div>
                        <span aria-hidden="true" className={cn("mx-2 h-px flex-1 transition-colors", isSelected ? "bg-indigo-brand" : "bg-blueprint-border")} />
                        <span className="h-1.5 w-1.5 rounded-full bg-indigo-brand/40 group-hover:bg-indigo-brand" />
                      </div>
                      <div className="mt-3 text-sm font-semibold text-navy">
                        {skill.name}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Quick Mobile/Overview Accordion List for Full Scannability */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {SKILL_CATEGORIES.filter((c) => c.id !== activeCategoryId).map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              setActiveCategoryId(cat.id);
              setSelectedSkill(null);
            }}
            className="flex items-center justify-between rounded-2xl border border-blueprint-border bg-surface/85 px-4 py-3.5 text-left"
          >
            <div>
              <div className="text-sm font-semibold text-navy">{cat.title}</div>
              <div className="font-mono text-[10px] text-secondary">
                {cat.skills.length} items
              </div>
            </div>
            <ChevronDown className="h-4 w-4 text-secondary -rotate-90" />
          </button>
        ))}
      </div>
    </div>
  );
}
