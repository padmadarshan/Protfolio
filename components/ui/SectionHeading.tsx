"use client";

import { cn } from "@/lib/utils";
import { TextReveal } from "@/components/animations/TextReveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  tone?: "light" | "dark";
  className?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  index,
  label,
  title,
  description,
  tone = "light",
  className,
  align = "left",
}: SectionHeadingProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-4 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]",
          isDark ? "text-lavender/80" : "text-indigo-brand"
        )}
      >
        <span
          className={cn(
            "inline-block h-px w-8",
            isDark ? "bg-lavender/50" : "bg-indigo-brand/60"
          )}
        />
        <span>{index}</span>
        <span className={isDark ? "text-lavender/40" : "text-secondary/50"}>/</span>
        <span>{label}</span>
      </div>

      <TextReveal>
        <h2
          className={cn(
            "font-display text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.16] tracking-[-0.03em] pb-[0.06em]",
            isDark ? "text-ivory" : "text-navy"
          )}
        >
          {title}
        </h2>
      </TextReveal>

      {description && (
        <p
          className={cn(
            "mt-4 max-w-2xl text-[15px] leading-relaxed sm:text-base md:text-[17px]",
            isDark ? "text-lavender/75" : "text-secondary",
            align === "center" && "mx-auto"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
