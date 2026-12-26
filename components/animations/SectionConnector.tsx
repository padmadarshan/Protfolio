"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

type Variant =
  | "about-education"
  | "education-certificates"
  | "certificates-projects"
  | "projects-skills"
  | "skills-hobbies"
  | "hobbies-contact";

interface SectionConnectorProps {
  variant: Variant;
}

/**
 * GSAP ScrollTrigger-driven cinematic architectural transitions bridging adjacent sections.
 * Reversible on upward scroll, zero scroll hijacking, and GPU transform/opacity friendly.
 */
export function SectionConnector({ variant }: SectionConnectorProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const leftPanelRef = useRef<HTMLDivElement | null>(null);
  const rightPanelRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Draw primary SVG transition path on scroll
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 90%",
            end: "bottom 35%",
            scrub: 0.45,
          },
        });
      }

      // Dramatic dual architectural panels opening into Projects dark navy chapter
      if (variant === "certificates-projects" && leftPanelRef.current && rightPanelRef.current) {
        gsap.fromTo(
          leftPanelRef.current,
          { xPercent: 0 },
          {
            xPercent: -102,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 88%",
              end: "bottom 25%",
              scrub: 0.4,
            },
          }
        );
        gsap.fromTo(
          rightPanelRef.current,
          { xPercent: 0 },
          {
            xPercent: 102,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 88%",
              end: "bottom 25%",
              scrub: 0.4,
            },
          }
        );
      }

      // Expanding geometric frame reveal for Education -> Certificates
      if (variant === "education-certificates" && frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { scaleX: 0.35, opacity: 0.3 },
          {
            scaleX: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: rootRef.current,
              start: "top 90%",
              end: "bottom 35%",
              scrub: 0.4,
            },
          }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [variant, reduced]);

  const bgClass =
    variant === "certificates-projects"
      ? "bg-dark-bg"
      : variant === "projects-skills"
      ? "bg-gradient-to-b from-dark-bg via-[#23284F] to-ivory"
      : variant === "about-education"
      ? "bg-gradient-to-b from-ivory to-[#F2F1FA]"
      : variant === "education-certificates"
      ? "bg-gradient-to-b from-[#F2F1FA] to-ivory"
      : variant === "skills-hobbies"
      ? "bg-gradient-to-b from-ivory to-[#F4F3FA]"
      : "bg-gradient-to-b from-[#F4F3FA] to-ivory";

  const heightClass =
    variant === "certificates-projects" || variant === "projects-skills"
      ? "h-20 sm:h-24"
      : "h-14 sm:h-16";

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`pointer-events-none relative w-full overflow-hidden ${heightClass} ${bgClass}`}
    >
      {/* Certificates -> Projects: Dual sliding architectural curtains revealing dark navy */}
      {variant === "certificates-projects" && (
        <>
          <div
            ref={leftPanelRef}
            className="absolute inset-y-0 left-0 w-1/2 border-r border-indigo-brand/40 bg-ivory"
          />
          <div
            ref={rightPanelRef}
            className="absolute inset-y-0 right-0 w-1/2 border-l border-indigo-brand/40 bg-ivory"
          />
        </>
      )}

      {/* Education -> Certificates: Expanding geometric corner frame */}
      {variant === "education-certificates" && (
        <div
          ref={frameRef}
          className="absolute inset-x-8 top-3 bottom-3 mx-auto max-w-[1200px] border-x-2 border-indigo-brand/30"
        >
          <span className="absolute -top-px left-0 h-2 w-6 bg-indigo-brand/55" />
          <span className="absolute -top-px right-0 h-2 w-6 bg-indigo-brand/55" />
        </div>
      )}

      {/* Coordinated SVG Signal Line */}
      <svg
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="relative z-10 h-full w-full"
        fill="none"
      >
        {variant === "about-education" && (
          <path
            ref={pathRef}
            d="M0 18 H420 L460 56 H740 L780 18 H1200"
            stroke="#515ADA"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />
        )}
        {variant === "education-certificates" && (
          <path
            ref={pathRef}
            d="M0 40 H360 L390 16 H810 L840 64 H1200"
            stroke="#515ADA"
            strokeOpacity="0.4"
            strokeWidth="1.6"
          />
        )}
        {variant === "certificates-projects" && (
          <path
            ref={pathRef}
            d="M0 64 H380 L430 16 H770 L820 64 H1200"
            stroke="#C4B5FD"
            strokeOpacity="0.7"
            strokeWidth="1.8"
          />
        )}
        {variant === "projects-skills" && (
          <path
            ref={pathRef}
            d="M0 16 H360 L410 56 H590 L610 28 H790 L840 56 H1200"
            stroke="#8B5CF6"
            strokeOpacity="0.65"
            strokeWidth="1.8"
          />
        )}
        {variant === "skills-hobbies" && (
          <path
            ref={pathRef}
            d="M0 40 C260 40, 360 12, 520 40 C680 68, 780 12, 940 40 C1040 58, 1120 40, 1200 40"
            stroke="#8B5CF6"
            strokeOpacity="0.55"
            strokeWidth="1.8"
          />
        )}
        {variant === "hobbies-contact" && (
          <path
            ref={pathRef}
            d="M0 54 C240 16, 420 64, 580 40 H1200"
            stroke="#515ADA"
            strokeOpacity="0.45"
            strokeWidth="1.6"
          />
        )}
      </svg>
    </div>
  );
}
