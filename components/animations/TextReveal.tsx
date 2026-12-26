"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { EASE_SIGNATURE } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TextRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Masked reveal that preserves ascenders, descenders, and gradient text clipping.
 * Once the entrance animation finishes, overflow clipping is removed so no glyph
 * can ever be horizontally sliced at any zoom level or viewport width.
 */
export function TextReveal({
  children,
  delay = 0,
  className,
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const [settled, setSettled] = useState(false);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      className={`${settled ? "overflow-visible" : "overflow-hidden"} py-2 -my-2 pb-3 -mb-3 ${className ?? ""}`}
    >
      <motion.div
        initial={{ y: "22%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.65,
          delay,
          ease: EASE_SIGNATURE,
        }}
        onAnimationComplete={() => setSettled(true)}
      >
        {children}
      </motion.div>
    </div>
  );
}
