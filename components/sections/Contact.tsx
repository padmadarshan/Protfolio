"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { ArchitectureStack } from "@/components/animations/ArchitectureStack";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [hasResume, setHasResume] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [composed, setComposed] = useState(false);

  const currentYear = new Date().getFullYear();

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: leave email visible
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message before composing.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    setComposed(true);
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-blueprint-border/70 bg-ivory py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 blueprint-grid opacity-60"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Heading, Links & Assembled System Visual */}
          <div className="lg:col-span-6">
            <SectionHeading
              index="07"
              label="Contact"
              title={
                <>
                  Let&apos;s build something{" "}
                  <span className="text-gradient-signature">together</span>.
                </>
              }
              description="Open to software engineering internships, placement opportunities, collaborative projects, and thoughtful technical conversations."
            />

            {/* Direct Contact Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-deep-indigo"
              >
                <Mail className="h-4 w-4" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-blueprint-border bg-surface px-4 py-2.5 text-sm font-medium text-navy transition hover:border-indigo-brand hover:text-indigo-brand cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-indigo-brand" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Profile Links */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-blueprint-border bg-surface px-4 py-2 text-xs font-medium text-navy transition hover:border-indigo-brand hover:text-indigo-brand"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-blueprint-border bg-surface px-4 py-2 text-xs font-medium text-navy transition hover:border-indigo-brand hover:text-indigo-brand"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-blueprint-border bg-surface px-4 py-2 text-xs font-medium text-navy transition hover:border-indigo-brand hover:text-indigo-brand"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>LeetCode</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              {hasResume && (
                <>
                  <a
                    href={SITE_CONFIG.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-indigo-brand/40 bg-lavender/35 px-4 py-2 text-xs font-medium text-deep-indigo transition hover:bg-lavender/60"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>View Resume</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.resumePath}
                    download="Padma-Darshan-V-Resume.pdf"
                    className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-medium text-ivory transition hover:bg-deep-indigo"
                  >
                    <Download className="h-3.5 w-3.5 text-lavender transition-transform duration-200 group-hover:translate-y-0.5" />
                    <span>Download Resume</span>
                  </a>
                </>
              )}
            </div>

            <div className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-secondary">
              <MapPin className="h-3.5 w-3.5 text-indigo-brand" />
              <span>{SITE_CONFIG.location}</span>
            </div>

            {/* Final Reassembled Architecture & PD Monogram */}
            <div className="mt-10 rounded-3xl border border-blueprint-border bg-surface/80 p-6">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-secondary">
                <span>System Assembled</span>
                <span className="font-display text-sm font-bold tracking-tight text-navy">
                  PD<span className="text-indigo-brand">.</span>
                </span>
              </div>
              <ArchitectureStack mode="assembled" className="mt-2" />
            </div>
          </div>

          {/* Right: Validated Mailto Compose Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-lavender/20 bg-dark-bg p-6 text-ivory shadow-[0_30px_70px_-28px_rgba(16,21,46,0.45)] sm:p-8 lg:p-10"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-lavender/70">
                Compose Message · Opens Email Client
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                Send a note to Darshan
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-lavender/70 sm:text-sm">
                This form validates your message and opens your default email app pre-filled to{" "}
                <span className="text-lavender">{SITE_CONFIG.email}</span>.
              </p>

              <div className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-lavender/75"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full rounded-xl border border-lavender/20 bg-white/[0.05] px-4 py-3 text-sm text-ivory placeholder:text-lavender/35 focus:border-indigo-brand focus:outline-none focus:ring-2 focus:ring-indigo-brand/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-lavender/75"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-lavender/20 bg-white/[0.05] px-4 py-3 text-sm text-ivory placeholder:text-lavender/35 focus:border-indigo-brand focus:outline-none focus:ring-2 focus:ring-indigo-brand/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-lavender/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the opportunity, project, or idea..."
                    required
                    className="w-full resize-none rounded-xl border border-lavender/20 bg-white/[0.05] px-4 py-3 text-sm text-ivory placeholder:text-lavender/35 focus:border-indigo-brand focus:outline-none focus:ring-2 focus:ring-indigo-brand/40"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200"
                  >
                    {error}
                  </p>
                )}

                {composed && (
                  <p className="rounded-xl border border-lavender/25 bg-indigo-brand/20 px-4 py-2.5 text-xs text-lavender">
                    Your email draft has been opened in your mail client. No message was stored on a server.
                  </p>
                )}

                <Button type="submit" variant="light" size="lg" className="w-full">
                  <span>Compose Email</span>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-blueprint-border/80 pt-8 text-xs text-secondary sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="font-display text-lg font-bold tracking-tight text-navy">
              PD<span className="text-indigo-brand">.</span>
            </span>
            <span>
              Designed and developed by Padma Darshan V. © {currentYear}
            </span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-blueprint-border bg-surface px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-navy transition hover:border-indigo-brand hover:text-indigo-brand cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </footer>
      </div>
    </section>
  );
}
