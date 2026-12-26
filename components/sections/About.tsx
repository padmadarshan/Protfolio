"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Code2, MapPin } from "lucide-react";
import { ABOUT_HIGHLIGHTS, SITE_CONFIG } from "@/data/portfolio";
import { ArchitectureStack } from "@/components/animations/ArchitectureStack";
import { MagneticButton } from "@/components/animations/MagneticButton";
import { Button } from "@/components/ui/Button";
import { EASE_SIGNATURE } from "@/lib/animations";
import { scrollToSection } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reduced) { setDisplay(value); return; }
    if (!inView) { setDisplay(0); return; }

    const start = value > 1000 ? value - 28 : 0;
    const duration = 1600;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(start + (value - start) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, reduced, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function About() {
  const reduced = useReducedMotion();
  const isFinePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const [portraitTilt, setPortraitTilt] = useState({ x: 0, y: 0 });

  const handlePortraitMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || reduced || !portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    // Gentle perspective response capped at 3 degrees
    setPortraitTilt({ x: ny * -3, y: nx * 3 });
  };

  const handlePortraitLeave = () => {
    setPortraitTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-ivory blueprint-grid-fine"
    >
      {/* Ambient subtle gradient orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full opacity-35 blur-3xl animate-gradient-drift"
        style={{
          background:
            "radial-gradient(circle, #D8D5FF 0%, rgba(183,197,255,0.4) 45%, transparent 75%)",
        }}
      />

      {/* PART 1: FULL-VIEWPORT HERO */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between px-5 pt-24 pb-10 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left side (~52%) */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_SIGNATURE }}
              className="mb-5 inline-flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-indigo-brand"
            >
              <span className="h-px w-8 bg-indigo-brand/60" />
              <span>{SITE_CONFIG.title}</span>
            </motion.div>

            {/* Primary H1 */}
            <h1 className="font-display text-[clamp(2.85rem,7.2vw,7.4rem)] font-bold leading-[0.98] tracking-[-0.045em] text-navy">
              <span className="block pb-[0.04em]">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "28%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.7, delay: 0.1, ease: EASE_SIGNATURE }}
                >
                  {SITE_CONFIG.firstName}
                </motion.span>
              </span>
              <span className="block pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduced ? false : { y: "28%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.2, ease: EASE_SIGNATURE }}
                >
                  <span className="text-gradient-signature">
                    {SITE_CONFIG.highlightName}
                  </span>{" "}
                  <span className="text-navy">
                    {SITE_CONFIG.initial}
                    <span className="text-indigo-brand">.</span>
                  </span>
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EASE_SIGNATURE }}
              className="mt-6 font-display text-[clamp(1.25rem,2.3vw,1.75rem)] font-medium tracking-[-0.02em] text-navy"
            >
              {SITE_CONFIG.taglinePrefix}
              <span className="text-indigo-brand">{SITE_CONFIG.taglineAccent}</span>
              {SITE_CONFIG.taglineSuffix}
            </motion.p>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44, ease: EASE_SIGNATURE }}
              className="mt-4 max-w-[540px] text-[15px] leading-[1.7] text-secondary sm:text-base"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-secondary">
              <span>REVA University · B.Tech CSE · 2028 expected</span>
              <a href={SITE_CONFIG.leetcode} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-indigo-brand">100+ LeetCode problems</a>
            </p>
            <div className="mt-1 flex flex-wrap gap-3 text-xs font-medium text-indigo-brand">
              <a href="https://busmind.vercel.app/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">BusMind · Live Website ↗</a>
              <a href={SITE_CONFIG.resumePath} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">View Resume ↗</a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="inline-flex min-h-11 items-center">Contact ↗</a>
            </div>
            {/* Buttons & Subtle Links */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.54, ease: EASE_SIGNATURE }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton>
                <Button
                  size="lg"
                  onClick={() => scrollToSection("projects")}
                  className="pr-5"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </Button>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] items-center gap-2 rounded-full border border-blueprint-border bg-surface/90 px-6 py-3 text-[15px] font-medium text-navy transition hover:border-indigo-brand/60 hover:bg-lavender/20"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </MagneticButton>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-blueprint-border bg-surface/80 px-4 text-secondary transition hover:border-indigo-brand/50 hover:text-indigo-brand"
                >
                  <Linkedin className="h-4 w-4" /><span className="text-sm font-medium">LinkedIn</span>
                </a>
                <a
                  href={SITE_CONFIG.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-blueprint-border bg-surface/80 text-secondary transition hover:border-indigo-brand/50 hover:text-indigo-brand"
                >
                  <Code2 className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right side (~48%) — Interactive Exploded Architecture */}
          <div className="lg:col-span-6 xl:col-span-6">
            <ArchitectureStack mode="hero" />
          </div>
        </div>

        {/* Bottom Hero Strip */}
        <div className="mt-10 flex items-center justify-between border-t border-blueprint-border/60 pt-5 text-xs">
          <button
            type="button"
            onClick={() => scrollToSection("about-intro")}
            className="group inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary transition hover:text-indigo-brand cursor-pointer"
          >
            <span className="relative flex h-7 w-4 justify-center rounded-full border border-indigo-brand/50">
              <span className="mt-1.5 h-1.5 w-1 rounded-full bg-indigo-brand animate-scroll-dot" />
            </span>
            <span>Scroll to explore</span>
          </button>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] text-secondary">
            <MapPin className="h-3.5 w-3.5 text-indigo-brand" />
            <span>{SITE_CONFIG.locationShort}</span>
          </div>
        </div>
      </div>

      {/* PART 2: PERSONAL INTRODUCTION (Inside Section 01) */}
      <div
        id="about-intro"
        className="relative mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Frame (4:5 natural crop, architectural corner brackets) */}
          <div className="lg:col-span-5">
            <div
              ref={portraitRef}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              className="relative mx-auto max-w-[400px]"
              style={{ perspective: "900px" }}
            >
              {/* Architectural corner lines */}
              <div aria-hidden="true" className="pointer-events-none absolute -top-3 -left-3 h-7 w-7 border-t-2 border-l-2 border-indigo-brand/70" />
              <div aria-hidden="true" className="pointer-events-none absolute -top-3 -right-3 h-7 w-7 border-t-2 border-r-2 border-indigo-brand/40" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-3 -left-3 h-7 w-7 border-b-2 border-l-2 border-indigo-brand/40" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-3 -right-3 h-7 w-7 border-b-2 border-r-2 border-indigo-brand/70" />

              <motion.div
                initial={reduced ? false : { opacity: 0, clipPath: "inset(8% 0% 8% 0% round 18px)" }}
                whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 18px)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.85, ease: EASE_SIGNATURE }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-blueprint-border bg-lavender/20 shadow-[0_24px_60px_-24px_rgba(16,21,46,0.22)]"
                style={{
                  transform:
                    isFinePointer && !reduced
                      ? `rotateX(${portraitTilt.x}deg) rotateY(${portraitTilt.y}deg)`
                      : undefined,
                  transition: "transform 0.25s ease-out",
                }}
              >
                <Image
                  src={SITE_CONFIG.portraitPath}
                  alt="Professional portrait of Padma Darshan V, Computer Science student and aspiring Software Developer"
                  fill
                  sizes="(max-width: 768px) 90vw, 400px"
                  className="object-cover object-top"
                  priority
                />
              </motion.div>

              <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-secondary">
                <span>Padma Darshan V</span>
                <span className="text-indigo-brand">BLR · IN</span>
              </div>
            </div>
          </div>

          {/* Bio & Highlights */}
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-brand">
              <span className="h-px w-8 bg-indigo-brand/60" />
              <span>01 / About</span>
            </div>

            <h2 className="font-display text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.16] tracking-[-0.03em] text-navy pb-[0.06em]">
              The person behind the{" "}
              <span className="text-gradient-signature">code</span>.
            </h2>

            <div className="mt-6 space-y-4 max-w-2xl text-[15px] leading-[1.75] text-secondary sm:text-base">
              <p>
                I&apos;m Darshan, a Computer Science and Engineering student at
                REVA University, Bengaluru. I enjoy understanding how software
                works, from the algorithms behind a feature to the interfaces
                people interact with.
              </p>
              <p>
                My interests include full-stack development, data structures and
                algorithms, database systems and building applications that
                address everyday problems.
              </p>
              <p>
                Outside programming, I explore creativity through video editing
                and pencil sketching.
              </p>
            </div>

            {/* Three Confirmed Highlights */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={reduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: EASE_SIGNATURE,
                  }}
                  className="rounded-2xl border border-blueprint-border bg-surface/90 p-5 transition-colors hover:border-indigo-brand/45"
                >
                  <div className="font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                    <AnimatedCounter value={item.value} suffix={item.suffix} />
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-navy">
                    {item.label}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-secondary">
                    {item.detail}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
