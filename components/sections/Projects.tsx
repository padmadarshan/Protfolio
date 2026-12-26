import { ArrowUpRight, Github } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectStack } from "@/components/interactive/ProjectStack";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-x-clip border-t border-lavender/10 bg-dark-bg py-20 text-ivory lg:py-28"
    >
      {/* Subtle dark blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid-dark opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, #515ADA 0%, rgba(139,92,246,0.35) 50%, transparent 75%)",
        }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-16">
          <SectionHeading
            index="04"
            label="Projects"
            tone="dark"
            title={
              <>
                Things I&apos;ve{" "}
                <span className="text-gradient-light">built</span>.
              </>
            }
            description="Selected software applications exploring full-stack engineering, structured data, and core computer science concepts."
          />
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-lavender/25 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-ivory transition hover:border-lavender/60 hover:bg-indigo-brand/20"
          >
            <Github className="h-4 w-4" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <ProjectStack />
      </div>
    </section>
  );
}
