import { ArrowUpRight, Code2 } from "lucide-react";
import { LEETCODE_TOPICS, SITE_CONFIG } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsGraph } from "@/components/interactive/SkillsGraph";
import { AlgorithmVisualizer } from "@/components/interactive/AlgorithmVisualizer";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-blueprint-border/70 bg-ivory blueprint-grid py-20 lg:py-28"
    >
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeading
          index="05"
          label="Skills & LeetCode"
          title={
            <>
              My engineering{" "}
              <span className="text-gradient-signature">toolkit</span>.
            </>
          }
          description="Languages, frameworks, databases, core CS fundamentals, and tools — connected by how they work together inside real systems."
        />

        <div className="mt-12">
          <SkillsGraph />
        </div>

        {/* Integrated LeetCode Subsection */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-blueprint-border/80 pt-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-indigo-brand">
              <Code2 className="h-4 w-4" />
              <span>Problem Solving, in Practice</span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-5xl font-bold tracking-tight text-navy sm:text-6xl">
                {SITE_CONFIG.leetcodeSolved}
              </span>
              <span className="text-base font-medium text-secondary">
                Problems Solved
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-secondary">
              Consistent algorithmic practice on LeetCode as{" "}
              <span className="font-mono font-medium text-navy">
                @{SITE_CONFIG.leetcodeUsername}
              </span>{" "}
              covering foundational patterns and data structures.
            </p>

            {/* Topics */}
            <div className="mt-6 flex flex-wrap gap-2">
              {LEETCODE_TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-blueprint-border bg-surface px-3.5 py-1.5 text-xs font-medium text-navy"
                >
                  {topic}
                </span>
              ))}
            </div>

            <a
              href={SITE_CONFIG.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-deep-indigo"
            >
              <span>View LeetCode Profile</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-7">
            <AlgorithmVisualizer />
          </div>
        </div>
      </div>
    </section>
  );
}
