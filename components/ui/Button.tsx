"use client";

import { forwardRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const base =
      "group relative inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-brand disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap cursor-pointer min-h-[44px]";

    const variants = {
      primary:
        "bg-navy text-ivory hover:bg-deep-indigo shadow-[0_6px_20px_-6px_rgba(16,21,46,0.35)] hover:shadow-[0_10px_28px_-6px_rgba(81,90,218,0.45)]",
      secondary:
        "bg-surface/90 text-navy border border-blueprint-border hover:border-indigo-brand/60 hover:bg-lavender/20",
      ghost:
        "text-navy hover:text-indigo-brand hover:bg-lavender/25 px-3",
      light:
        "bg-ivory text-navy hover:bg-lavender shadow-[0_6px_20px_-6px_rgba(0,0,0,0.4)]",
    };

    const sizes = {
      sm: "px-4 py-2 text-xs tracking-wide",
      md: "px-6 py-3 text-sm",
      lg: "px-7 py-3.5 text-[15px]",
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
