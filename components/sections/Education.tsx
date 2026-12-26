"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { GitBranch, GitCommitHorizontal, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION_ENTRIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EASE_SIGNATURE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const lineRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const line = lineRef.current;
    if (!line || reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            end: "bottom 75%",
            scrub: 0.4,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-blueprint-border/70 bg-[#F2F1FA] py-20 lg:py-28"
    >
      {/* Subtle blueprint accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-55"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="02"
          label="Education"
          title={
            <>
              My learning{" "}
              <span className="text-gradient-signature">journey</span>.
            </>
          }
          description="Building strong foundations in computer science theory, algorithms, and software systems."
        />

        {/* Git Commit Timeline */}
        <div className="relative mt-14 pl-7 sm:pl-12 lg:pl-16">
          {/* Background vertical line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-indigo-brand/15 sm:left-4 lg:left-6"
          />
          {/* Scroll-driven animated progress line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-gradient-to-b from-deep-indigo via-indigo-brand to-violet-brand sm:left-4 lg:left-6"
            style={{ transform: reduced ? "scaleY(1)" : undefined }}
          />

          <div className="space-y-10">
            {EDUCATION_ENTRIES.map((entry) => (
              <div key={entry.id} className="relative">
                {/* Active commit node with subtle pulse */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[25px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-indigo-brand bg-ivory sm:-left-[39px] lg:-left-[47px]"
                >
                  <span className="h-2 w-2 rounded-full bg-indigo-brand animate-pulse-node" />
                </div>

                <motion.article
                  initial={reduced ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.65, ease: EASE_SIGNATURE }}
                  className="rounded-3xl border border-blueprint-border bg-surface/95 p-6 shadow-[0_14px_40px_-24px_rgba(16,21,46,0.18)] sm:p-8 lg:p-10"
                >
                  {/* Git Branch Header */}
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-blueprint-border/70 pb-4 font-mono text-[11px]">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/45 px-3 py-1 font-medium text-deep-indigo">
                        <GitBranch className="h-3.5 w-3.5" />
                        {entry.branch}
                      </span>
                      <span className="inline-flex items-center gap-1 text-secondary">
                        <GitCommitHorizontal className="h-3.5 w-3.5 text-indigo-brand" />
                        {entry.commitHash}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-brand/30 bg-indigo-brand/8 px-3 py-1 text-indigo-brand">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-brand" />
                      {entry.status} · {entry.expectedGraduation}
                    </span>
                  </div>

                  {/* Institution & Degree */}
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-indigo-brand">
                        <GraduationCap className="h-4 w-4" />
                        <span>{entry.degree}</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                        {entry.institution}
                      </h3>
                      <p className="mt-1 text-base font-medium text-navy/85">
                        {entry.field}
                      </p>
                      <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-secondary">
                        <MapPin className="h-3.5 w-3.5 text-indigo-brand" />
                        {entry.location}
                      </div>
                      {entry.notes && (
                        <p className="mt-5 text-sm leading-relaxed text-secondary">
                          {entry.notes}
                        </p>
                      )}
                    </div>

                    {/* Coursework Branch Nodes */}
                    <div className="lg:col-span-7 lg:border-l lg:border-blueprint-border/70 lg:pl-8">
                      <div className="mb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-secondary">
                        Relevant Coursework ({entry.coursework.length})
                      </div>
                      <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {entry.coursework.map((course, idx) => (
                          <motion.li
                            key={course}
                            initial={reduced ? false : { opacity: 0, x: 10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{
                              duration: 0.45,
                              delay: idx * 0.045,
                              ease: EASE_SIGNATURE,
                            }}
                            className="group relative flex items-center gap-3 rounded-xl border border-blueprint-border/80 bg-ivory/80 px-4 py-3 text-sm font-medium text-navy transition-colors hover:border-indigo-brand/50 hover:bg-lavender/20"
                          >
                            <span className="font-mono text-[10px] text-indigo-brand/80">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{course}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
