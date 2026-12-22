"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Download } from "lucide-react";
import {
  experienceData,
  experienceTypeLabels,
  type Experience as ExperienceEntry,
} from "@/data/experience";
import { SITE_CONFIG } from "@/lib/constants";
import { EASE_OUT_EXPO } from "@/lib/motion";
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

function TimelineItem({
  entry,
  index,
  reduced,
}: {
  entry: ExperienceEntry;
  index: number;
  reduced: boolean;
}) {
  const rowRef = useRef<HTMLLIElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.15 });
  const num = String(index + 1).padStart(2, "0");

  return (
    <li
      ref={rowRef}
      className="group relative border-b border-border py-9 pl-8 first:pt-2 last:border-b-0 md:grid md:grid-cols-12 md:gap-8 md:py-12 md:pl-0"
    >
      {/* Mobile spine marker */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-[4.5px] top-10 h-2.5 w-2.5 border transition-colors duration-200 md:hidden",
          entry.current
            ? "border-accent bg-accent"
            : "border-border-strong bg-background group-hover:border-accent"
        )}
      />

      {/* Left date / location column on desktop */}
      <motion.div
        initial={reduced ? false : { y: 10 }}
        animate={reduced || inView ? { y: 0 } : undefined}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        className="md:col-span-4 md:pr-8 md:text-right"
      >
        <div className="flex flex-wrap items-center gap-2.5 md:justify-end">
          {entry.current ? (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
              <span className="h-1.5 w-1.5 bg-accent" />
              Current
            </span>
          ) : null}
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-foreground">
            {entry.duration}
          </span>
        </div>

        <p className="mt-1.5 font-mono text-[11px] text-subtle">
          {entry.location}
        </p>

        <p className="mt-3 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-subtle md:block">
          {num} · {experienceTypeLabels[entry.type]}
        </p>
      </motion.div>

      {/* Right editorial content column */}
      <motion.div
        initial={reduced ? false : { y: 14 }}
        animate={reduced || inView ? { y: 0 } : undefined}
        transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT_EXPO }}
        className="relative mt-3 md:col-span-8 md:mt-0 md:pl-10"
      >
        {/* Desktop spine marker anchored onto the center vertical rule */}
        <span
          aria-hidden="true"
          className={cn(
            "absolute -left-[5px] top-2 hidden h-2.5 w-2.5 border transition-colors duration-200 md:block",
            entry.current
              ? "border-accent bg-accent"
              : "border-border-strong bg-background group-hover:border-accent group-hover:bg-accent"
          )}
        />

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent transition-transform duration-200 group-hover:translate-x-0.5">
            {entry.company}
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle md:hidden">
            {num} · {experienceTypeLabels[entry.type]}
          </span>
        </div>

        <h3 className="mt-2 text-balance text-2xl font-bold leading-[1.12] tracking-[-0.03em] text-foreground transition-colors duration-200 sm:text-[1.75rem]">
          {entry.role}
        </h3>

        <p className="mt-3.5 max-w-2xl border-l-2 border-border-strong pl-4 text-sm leading-[1.65] text-muted-foreground transition-colors duration-200 group-hover:border-accent sm:text-[15px]">
          {entry.description}
        </p>

        <ul className="mt-5 space-y-2.5">
          {entry.achievements.map((achievement) => (
            <li
              key={achievement}
              className="flex gap-3 text-sm leading-relaxed text-[#C8C3B8]"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
              <span>{achievement}</span>
            </li>
          ))}
        </ul>

        <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle">
          {entry.technologies.join(" · ")}
        </p>
      </motion.div>
    </li>
  );
}

export function Experience({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const reduced = useReducedMotion() ?? false;
  const timelineRef = useRef<HTMLDivElement>(null);
  const Heading = headingAs;

  const entries = experienceData;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative scroll-mt-20 bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        {/* Editorial opening header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <FourPointStar className="h-3.5 w-3.5 text-accent" />
            <span className="text-[14px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[15px]">
              Experience
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            {String(entries.length).padStart(2, "0")} Roles · 2025 — Present
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-end md:pt-10">
          <Heading className="text-[clamp(2.2rem,5.2vw,4.15rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
            <span className="block">A timeline of building</span>
            <span className="mt-1 block">
              <span className="text-accent">and leading</span>
              <EightPointBurst className="ml-1.5 inline-block h-4 w-4 -translate-y-4 text-accent sm:h-5 sm:w-5 sm:-translate-y-6" />
            </span>
          </Heading>

          <p className="max-w-sm border-l-2 border-foreground pl-4 text-sm leading-relaxed text-[#9E9A92] md:border-l-0 md:border-r-2 md:pl-0 md:pr-4 md:text-right">
            Roles, internships, and developer communities where I&apos;ve built
            automation, AI workflows, and collaborative software.
          </p>
        </div>

        {/* Scroll-linked vertical spine + editorial chronology */}
        <div
          ref={timelineRef}
          className="relative mt-14 border-t border-border pt-10 md:mt-16 md:pt-12"
        >
          {/* Mobile left track */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-[9px] top-10 w-px bg-border md:hidden"
          >
            <motion.div
              className="h-full w-full origin-top bg-accent"
              style={{ scaleY: reduced ? 1 : spineScale }}
            />
          </div>

          {/* Desktop 1/3 vertical track aligned between col-span-4 and col-span-8 */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-[calc(33.333333%+0.66rem)] top-12 hidden w-px bg-border md:block"
          >
            <motion.div
              className="h-full w-full origin-top bg-accent"
              style={{ scaleY: reduced ? 1 : spineScale }}
            />
          </div>

          <ol className="relative">
            {entries.map((entry, index) => (
              <TimelineItem
                key={entry.id}
                entry={entry}
                index={index}
                reduced={reduced}
              />
            ))}
          </ol>
        </div>

        {/* Bottom résumé bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
            Complete work &amp; academic record available in PDF
          </p>
          <a
            href={SITE_CONFIG.links.resume}
            download="Ujjwal-Shukla-Resume.pdf"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>Download Resume</span>
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
