"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { educationData } from "@/data/achievements";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { scrollToId } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";

function FourPointStar({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 0L14.8 9.2L24 12L14.8 14.8L12 24L9.2 14.8L0 12L9.2 9.2L12 0Z" />
    </svg>
  );
}

function EightPointBurst({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="square"
      className={className}
    >
      <line x1="12" y1="1.5" x2="12" y2="22.5" />
      <line x1="1.5" y1="12" x2="22.5" y2="12" />
      <line x1="4.6" y1="4.6" x2="19.4" y2="19.4" />
      <line x1="19.4" y1="4.6" x2="4.6" y2="19.4" />
    </svg>
  );
}

const engineeringPillars = [
  {
    index: "01",
    label: "What I build",
    text: "Full-stack platforms, AI workflows, and real-time analytics portals with Next.js, TypeScript, PostgreSQL, and Supabase.",
  },
  {
    index: "02",
    label: "How I approach problems",
    text: "Design clear data models first, enforce validation and caching at the API layer, and trace results back to source evidence.",
  },
  {
    index: "03",
    label: "Currently exploring",
    text: "Anomaly detection, explainable AI workflows, and data integrity for public-interest datasets.",
  },
] as const;

const focusAreas = [
  "Full-stack development",
  "AI integration",
  "Data analytics",
  "Cybersecurity",
] as const;

export function About({
  headingAs = "h2",
  tone = "surface",
}: {
  headingAs?: "h1" | "h2";
  tone?: "background" | "surface";
}) {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.08 });
  const Heading = headingAs;
  const isSurface = tone === "surface";

  return (
    <section
      ref={sectionRef}
      id="about"
      className={cn(
        "relative scroll-mt-20 py-24 md:py-32",
        isSurface ? "border-y border-border bg-surface" : "bg-background"
      )}
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        {/* Editorial opening header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <FourPointStar className="h-3.5 w-3.5 text-accent" />
            <span className="text-[14px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[15px]">
              About &amp; Identity
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            Delhi, India · B.Tech CSE &apos;28
          </span>
        </div>

        <motion.div
          initial={reduced ? false : { y: 14 }}
          animate={reduced || inView ? { y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="pt-8 md:pt-10"
        >
          <Heading className="text-[clamp(2.2rem,5.4vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
            <span className="block">Engineer by training,</span>
            <span className="mt-1 flex items-center gap-5 md:gap-8">
              <span className="block">
                <span className="text-accent">builder</span> by habit
                <EightPointBurst className="ml-1.5 inline-block h-4 w-4 -translate-y-4 text-accent sm:h-5 sm:w-5 sm:-translate-y-6" />
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-border-strong md:block"
              />
              <span className="hidden shrink-0 font-mono text-[10px] font-normal uppercase tracking-[0.18em] text-subtle lg:block">
                Schema to Interface
              </span>
            </span>
          </Heading>
        </motion.div>

        {/* Asymmetric 12-column editorial body */}
        <div className="mt-10 grid gap-12 border-t border-border pt-10 lg:mt-12 lg:grid-cols-12 lg:gap-14 lg:pt-12">
          {/* Left 7 columns: Narrative + 3-pillar engineering breakdown */}
          <motion.div
            initial={reduced ? false : { y: 12 }}
            animate={reduced || inView ? { y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7"
          >
            <p className="border-l-2 border-foreground pl-5 text-lg font-medium leading-[1.45] tracking-[-0.015em] text-foreground sm:text-[21px]">
              I&apos;m Ujjwal Shukla, a B.Tech Computer Science student at Lloyd
              Institute of Engineering &amp; Technology (AKTU), graduating in
              2028. I enjoy building software end to end — from database schema
              and APIs to the final interface polish.
            </p>

            <div className="mt-8 grid gap-6 border-t border-border pt-7 sm:grid-cols-2 sm:gap-8">
              <p className="text-sm leading-[1.7] text-muted-foreground sm:text-[15px]">
                Right now I work as a ServiceNow Developer Associate at
                Consultiquo, building workflow automation and API integrations
                that shorten manual processes. Alongside that, I co-founded
                Coders Circle, a student-led developer community focused on
                learning tracks, bootcamps, and collaborative builds.
              </p>
              <p className="text-sm leading-[1.7] text-muted-foreground sm:text-[15px]">
                My projects center on full-stack web engineering, AI
                integration, and data-heavy systems: Next.js, React, and
                TypeScript on the front, PostgreSQL and Supabase behind it, and
                the Gemini API where AI makes the product measurably more
                useful.
              </p>
            </div>

            {/* Verified engineering focus & approach */}
            <div className="mt-9 grid gap-6 border-t border-border pt-8 sm:grid-cols-3 sm:gap-7">
              {engineeringPillars.map((pillar) => (
                <div key={pillar.index}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                    {pillar.index} / {pillar.label}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                {focusAreas.join(" · ")}
              </p>

              <button
                type="button"
                onClick={() => scrollToId("contact")}
                className="group inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-accent px-5 text-[12px] font-semibold text-accent-foreground transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </div>
          </motion.div>

          {/* Right 5 columns: Environmental portrait plate + biographical ledger */}
          <motion.div
            initial={reduced ? false : { y: 14 }}
            animate={reduced || inView ? { y: 0 } : undefined}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="space-y-8 lg:col-span-5"
          >
            {/* Environmental image plate — distinct wide framing from Hero */}
            <figure
              className={cn(
                "overflow-hidden border border-border-strong border-t-2 border-t-accent",
                isSurface ? "bg-background" : "bg-surface"
              )}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                <Image
                  src="/images/profile.jpg"
                  alt="Ujjwal Shukla outdoors in the mountains"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-[center_35%] grayscale contrast-[1.08] brightness-[0.94] transition-transform duration-500 ease-out hover:scale-[1.02]"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                <span className="text-muted-foreground">
                  Fig. 02 — Field Notes
                </span>
                <span className="text-accent">Greater Noida · Delhi</span>
              </figcaption>
            </figure>

            {/* Current Roles Ledger */}
            <div className="border-t border-border pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Currently
              </p>
              <dl className="mt-3 divide-y divide-border">
                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <div>
                    <dt className="text-sm font-semibold text-foreground">
                      ServiceNow Developer Associate
                    </dt>
                    <dd className="mt-0.5 text-xs text-muted-foreground">
                      Consultiquo · Delhi, India · Hybrid
                    </dd>
                  </div>
                  <dd className="shrink-0 font-mono text-[10px] text-accent">
                    Jul 2026 — Present
                  </dd>
                </div>

                <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-baseline">
                  <div>
                    <dt className="text-sm font-semibold text-foreground">
                      Co-Founder
                    </dt>
                    <dd className="mt-0.5 text-xs text-muted-foreground">
                      Coders Circle · Greater Noida, India
                    </dd>
                  </div>
                  <dd className="shrink-0 font-mono text-[10px] text-subtle">
                    Aug 2025 — Present
                  </dd>
                </div>
              </dl>
            </div>

            {/* Education Ledger */}
            <div className="border-t border-border pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Education
              </p>
              <ul className="mt-3 divide-y divide-border">
                {educationData.map((edu, index) => (
                  <li
                    key={edu.id}
                    className="flex flex-col justify-between gap-1 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-baseline sm:gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {edu.degree}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {edu.institution}
                        {index === 0 ? ` · ${edu.location}` : ""}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-subtle">
                      {edu.duration}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
