"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Github, Menu, Pause, Play } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { cn, scrollToSection } from "@/lib/utils";
import { BrandLogo } from "@/components/navigation/BrandLogo";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { useScrollSpy } from "@/hooks/useScrollSpy";

export function Navbar() {
  const { activeSection, scrolled } = useScrollSpy();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasResume, setHasResume] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);

  // Sync motion toggle state with document dataset
  useEffect(() => {
    document.documentElement.dataset.motion = motionPaused ? "paused" : "active";
  }, [motionPaused]);

  // Check if /resume.pdf exists; hide button gracefully if absent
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
        <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 lg:h-[74px] lg:grid-cols-[240px_1fr_240px] lg:px-10">
          {/* LEFT: Custom Geometric PD Monogram */}
          <div className="flex items-center justify-start">
            <BrandLogo onClick={handleBackToTop} />
          </div>

          {/* CENTER: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center justify-center gap-0.5 lg:flex xl:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "relative px-3 py-2 text-[13px] font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap",
                    isActive
                      ? "text-navy"
                      : "text-secondary hover:text-navy"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full bg-indigo-brand"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* RIGHT: Balanced Controls */}
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setMotionPaused((p) => !p)}
              aria-label={motionPaused ? "Resume ambient animations" : "Pause ambient animations"}
              title={motionPaused ? "Motion Off — click to resume" : "Motion On — click to pause"}
              className="hidden h-9 items-center gap-1.5 rounded-full border border-blueprint-border bg-surface/90 px-3 font-mono text-[10px] uppercase tracking-wider text-secondary transition hover:border-indigo-brand/50 hover:text-navy cursor-pointer lg:inline-flex"
            >
              {motionPaused ? (
                <>
                  <Play className="h-3 w-3 text-indigo-brand" />
                  <span>Motion</span>
                </>
              ) : (
                <>
                  <Pause className="h-3 w-3 text-indigo-brand" />
                  <span>Motion</span>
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
              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden h-9 items-center gap-1.5 rounded-full bg-navy px-4 text-xs font-medium text-ivory transition hover:bg-deep-indigo lg:inline-flex"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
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
