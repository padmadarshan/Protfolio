"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  Download,
  ExternalLink,
  FileText,
  Github,
  Menu,
  Pause,
  Play,
} from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { cn, scrollToSection } from "@/lib/utils";
import { BrandLogo } from "@/components/navigation/BrandLogo";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { EASE_SIGNATURE } from "@/lib/animations";
import { CommandPalette } from "@/components/navigation/CommandPalette";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function Navbar() {
  const { activeSection, scrolled } = useScrollSpy();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasResume, setHasResume] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [focusedSection, setFocusedSection] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const underlineSection = hoveredSection ?? focusedSection ?? activeSection;
  const resumeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.dataset.motion = motionPaused ? "paused" : "active";
  }, [motionPaused]);

  useEffect(() => {
    const toggle = () => setMotionPaused(p => !p);
    window.addEventListener("portfolio:toggle-motion", toggle);
    return () => window.removeEventListener("portfolio:toggle-motion", toggle);
  }, []);

  // Verify /resume.pdf exists before displaying Resume controls
  useEffect(() => {
    let active = true;
    fetch(SITE_CONFIG.resumePath, { method: "HEAD" })
      .then((res) => {
        if (active && res.ok) setHasResume(true);
      })
      .catch(() => {
        if (active) setHasResume(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Close resume menu on outside click or Escape
  useEffect(() => {
    if (!resumeOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (resumeRef.current && !resumeRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [resumeOpen]);

  const handleBackToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-blueprint-border/80 bg-ivory/90 shadow-[0_4px_24px_-12px_rgba(16,21,46,0.12)]"
            : "border-b border-transparent bg-ivory/60"
        )}
        style={scrolled ? { backdropFilter: "blur(10px)" } : undefined}
      >
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:h-[74px] lg:grid-cols-[240px_1fr_auto] lg:px-10">
          {/* LEFT: Custom Geometric PD Monogram */}
          <div className="flex items-center justify-start">
            <BrandLogo onClick={handleBackToTop} />
          </div>

          {/* CENTER: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredSection(null)}
            onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocusedSection(null); }}
            className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredSection(item.id)}
                  onFocus={() => setFocusedSection(item.id)}
                  onClick={() => scrollToSection(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative px-3 py-2 text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap",
                    isActive ? "text-navy" : "text-secondary hover:text-navy"
                  )}
                >
                  {item.label}
                  {underlineSection === item.id && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-indigo-brand"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Motion, GitHub & Premium Resume Control */}
          <div className="flex items-center justify-end gap-2">
            <CommandPalette />
            <button
              type="button"
              onClick={() => setMotionPaused((p) => !p)}
              aria-label={
                motionPaused ? "Resume ambient animations" : "Pause ambient animations"
              }
              title={motionPaused ? "Motion Off — click to resume" : "Motion On — click to pause"}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-blueprint-border bg-surface/90 px-3 font-mono text-[10px] uppercase tracking-wider text-secondary transition hover:border-indigo-brand/50 hover:text-navy cursor-pointer lg:inline-flex"
            >
              {motionPaused ? (
                <>
                  <Play className="h-3 w-3 text-indigo-brand" />
                  <span>Motion Off</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-indigo-brand" />
                  <span>Motion On</span>
                </>
              )}
            </button>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-blueprint-border bg-surface/90 text-navy transition hover:-translate-y-0.5 hover:border-indigo-brand/60 hover:text-indigo-brand lg:inline-flex"
            >
              <Github className="h-4 w-4" />
            </a>

            {hasResume && (
              <div ref={resumeRef} className="relative hidden lg:block">
                <MagneticButton strength={0.18}>
                  <button
                    type="button"
                    onClick={() => setResumeOpen((open) => !open)}
                    aria-expanded={resumeOpen}
                    aria-haspopup="menu"
                    className="group relative inline-flex h-9 items-center gap-1.5 rounded-full p-[1px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-brand"
                    style={{
                      background:
                        "linear-gradient(110deg, #3730A3 0%, #515ADA 50%, #8B5CF6 100%)",
                    }}
                  >
                    <span className="inline-flex h-full items-center gap-1.5 rounded-full bg-navy px-3.5 text-xs font-medium text-ivory transition-colors duration-200 group-hover:bg-deep-indigo">
                      <Download className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:translate-y-0.5" />
                      <span>Resume</span>
                      <ChevronDown
                        className={cn(
                          "h-3 w-3 text-lavender/80 transition-transform duration-200",
                          resumeOpen && "rotate-180"
                        )}
                      />
                    </span>
                  </button>
                </MagneticButton>

                <AnimatePresence>
                  {resumeOpen && (
                    <motion.div
                      role="menu"
                      aria-label="Resume options"
                      initial={{ opacity: 0, y: 6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: EASE_SIGNATURE }}
                      className="absolute right-0 top-11 z-50 w-52 overflow-hidden rounded-2xl border border-blueprint-border bg-surface p-1.5 shadow-[0_18px_40px_-14px_rgba(16,21,46,0.22)]"
                    >
                      <a
                        role="menuitem"
                        href={SITE_CONFIG.resumePath}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setResumeOpen(false)}
                        className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-navy transition hover:bg-lavender/30"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FileText className="h-4 w-4 text-indigo-brand" />
                          View Resume
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 text-secondary" />
                      </a>
                      <a
                        role="menuitem"
                        href={SITE_CONFIG.resumePath}
                        download="Padma-Darshan-V-Resume.pdf"
                        onClick={() => setResumeOpen(false)}
                        className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs font-medium text-navy transition hover:bg-lavender/30"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Download className="h-4 w-4 text-indigo-brand" />
                          Download PDF
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-secondary" />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blueprint-border bg-surface/85 text-navy transition hover:border-indigo-brand/50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        activeId={activeSection}
        hasResume={hasResume}
        motionPaused={motionPaused}
        onToggleMotion={() => setMotionPaused((p) => !p)}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
      />
    </>
  );
}
