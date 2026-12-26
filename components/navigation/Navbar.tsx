"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";
import { cn, scrollToSection } from "@/lib/utils";
import { MobileMenu } from "@/components/navigation/MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasResume, setHasResume] = useState(false);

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

  // Scroll state & active section tracking
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sectionEls = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] }
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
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
            ? "border-b border-blueprint-border/80 bg-ivory/88 shadow-[0_4px_24px_-12px_rgba(16,21,46,0.12)]"
            : "border-b border-transparent bg-ivory/50"
        )}
        style={scrolled ? { backdropFilter: "blur(10px)" } : undefined}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:h-[72px] lg:px-12">
          {/* PD. Monogram */}
          <a
            href="#about"
            onClick={handleBackToTop}
            aria-label="Padma Darshan V — Back to top"
            className="group inline-flex items-center gap-1 font-display text-xl font-bold tracking-[-0.04em] text-navy transition hover:opacity-85 lg:text-[22px]"
          >
            <span>PD</span>
            <span className="text-indigo-brand transition-transform duration-200 group-hover:scale-125">
              .
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className={cn(
                    "relative px-3.5 py-2 text-[13px] font-medium transition-colors cursor-pointer",
                    isActive
                      ? "text-navy"
                      : "text-secondary hover:text-navy"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] rounded-full bg-indigo-brand"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right action */}
          <div className="flex items-center gap-3">
            {hasResume && (
              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden items-center gap-1.5 rounded-full border border-navy/15 bg-navy px-4 py-2 text-xs font-medium text-ivory transition hover:bg-deep-indigo lg:inline-flex"
              >
                <span>Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blueprint-border bg-surface/80 text-navy transition hover:border-indigo-brand/50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        activeId={activeId}
        hasResume={hasResume}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
      />
    </>
  );
}
