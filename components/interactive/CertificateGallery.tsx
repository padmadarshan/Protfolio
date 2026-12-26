"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import {
  Award,
  Calendar,
  ExternalLink,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Hash,
} from "lucide-react";
import { CERTIFICATES, type CertificateItem } from "@/data/portfolio";
import { Lightbox } from "@/components/ui/Lightbox";
import { Button } from "@/components/ui/Button";
import { EASE_SIGNATURE } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function CertificateGallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const selected: CertificateItem = CERTIFICATES[selectedIndex] ?? CERTIFICATES[0];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + CERTIFICATES.length) % CERTIFICATES.length);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % CERTIFICATES.length);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left: Featured Certificate Preview Stage */}
        <div className="lg:col-span-7">
          <div className="relative">
            {/* Subtle stacked card backdrop on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 left-4 right-4 hidden h-full rounded-2xl border border-indigo-brand/15 bg-lavender/25 sm:block"
              style={{ transform: "rotate(-1.2deg)" }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-1.5 left-2 right-2 hidden h-full rounded-2xl border border-blueprint-border bg-surface/80 sm:block"
              style={{ transform: "rotate(0.8deg)" }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.38, ease: EASE_SIGNATURE }}
                className="relative overflow-hidden rounded-2xl border border-blueprint-border bg-surface p-3 shadow-[0_24px_60px_-28px_rgba(16,21,46,0.22)] sm:p-4"
              >
                <button
                  type="button"
                  data-cursor="inspect"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Inspect ${selected.title} certificate in full screen`}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-ivory cursor-zoom-in"
                >
                  <Image
                    src={selected.image}
                    alt={selected.alt}
                    fill
                    sizes="(max-width: 1024px) 94vw, 680px"
                    className="object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    priority={selectedIndex === 0}
                  />
                  <div className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-navy/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-ivory opacity-90 transition group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3" />
                    <span>Expand</span>
                  </div>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Selector Thumbnails / Controls */}
          <div className="mt-6 flex items-center justify-between gap-3">
            <div className="flex flex-1 gap-2 overflow-x-auto pb-1">
              {CERTIFICATES.map((cert, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`Select certificate ${idx + 1}: ${cert.title}`}
                    aria-pressed={isActive}
                    className={cn(
                      "relative flex min-w-[78px] shrink-0 flex-col items-start rounded-xl border px-3 py-2 text-left transition cursor-pointer sm:min-w-[110px]",
                      isActive
                        ? "border-indigo-brand bg-indigo-brand/8 text-navy shadow-sm"
                        : "border-blueprint-border bg-surface/80 text-secondary hover:border-indigo-brand/40 hover:text-navy"
                    )}
                  >
                    <span className="font-mono text-[10px] text-indigo-brand">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-0.5 line-clamp-1 text-[11px] font-semibold">
                      {cert.issuer.split("—")[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="hidden items-center gap-1.5 sm:flex">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blueprint-border bg-surface text-navy transition hover:border-indigo-brand hover:text-indigo-brand cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blueprint-border bg-surface text-navy transition hover:border-indigo-brand hover:text-indigo-brand cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Certificate Details Panel */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.35, ease: EASE_SIGNATURE }}
              className="rounded-3xl border border-blueprint-border bg-surface p-6 shadow-[0_14px_40px_-24px_rgba(16,21,46,0.14)] sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender/45 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-deep-indigo">
                  <Award className="h-3.5 w-3.5" />
                  {selectedIndex === 0 ? "Featured Certificate" : "Credential"}
                </span>
                {selected.achievement && (
                  <span className="inline-flex items-center rounded-full border border-indigo-brand/30 bg-indigo-brand/8 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-indigo-brand">
                    {selected.achievement}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-tight text-navy sm:text-[28px]">
                {selected.title}
              </h3>

              <p className="mt-2 text-sm font-semibold text-indigo-brand">
                {selected.issuer}
              </p>
              {selected.platform && (
                <p className="text-xs text-secondary">{selected.platform}</p>
              )}

              <dl className="mt-6 space-y-2.5 border-y border-blueprint-border/70 py-4 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-secondary">
                    <Calendar className="h-3.5 w-3.5 text-indigo-brand" />
                    Issued
                  </dt>
                  <dd className="text-right font-medium text-navy">
                    {selected.issuedDate}
                  </dd>
                </div>

                {selected.score && (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                      Score
                    </dt>
                    <dd className="text-right font-medium text-navy">
                      {selected.score}
                    </dd>
                  </div>
                )}

                {selected.duration && (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                      Duration
                    </dt>
                    <dd className="text-right font-medium text-navy">
                      {selected.duration}
                    </dd>
                  </div>
                )}

                {selected.type && (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                      Format
                    </dt>
                    <dd className="text-right font-medium text-navy">
                      {selected.type}
                    </dd>
                  </div>
                )}

                {selected.domain && (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-secondary">
                      Domain
                    </dt>
                    <dd className="text-right font-medium text-navy">
                      {selected.domain}
                    </dd>
                  </div>
                )}

                {selected.credentialId && (
                  <div className="flex items-start justify-between gap-4">
                    <dt className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-secondary">
                      <Hash className="h-3 w-3 text-indigo-brand" />
                      ID
                    </dt>
                    <dd className="text-right font-mono text-[11px] font-medium text-navy">
                      {selected.credentialId}
                    </dd>
                  </div>
                )}
              </dl>

              <ul className="mt-5 space-y-2">
                {selected.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-secondary sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-brand" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button onClick={() => setLightboxOpen(true)}>
                  <Maximize2 className="h-4 w-4" />
                  <span>View Certificate</span>
                </Button>

                {selected.verifyUrl && (
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-blueprint-border bg-ivory px-5 py-2.5 text-sm font-medium text-navy transition hover:border-indigo-brand hover:text-indigo-brand"
                  >
                    <span>Verify</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <Lightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        imageSrc={selected.image}
        imageAlt={selected.alt}
        title={selected.title}
        subtitle={selected.issuer}
        meta={selected.issuedDate}
        verifyUrl={selected.verifyUrl}
        onPrev={handlePrev}
        onNext={handleNext}
        counter={`${selectedIndex + 1} / ${CERTIFICATES.length}`}
      />
    </>
  );
}
