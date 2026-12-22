"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { EASE_OUT_EXPO } from "@/lib/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const EXHIBITION_IDS = ["drishti", "syncverse", "portfolio-v2"] as const;

function FourPointStar({ className = "h-4 w-4" }: { className?: string }) {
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

function ProjectActionLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Link
        href={`/projects/${project.id}`}
        className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 text-[12px] font-semibold text-accent-foreground transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <span>Case Study</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
      </Link>

      {project.demoUrl ? (
        <Link
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-[12px] font-medium text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <span>{project.demoLabel ?? "Live site"}</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      ) : null}

      {project.githubUrl ? (
        <Link
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-surface px-5 text-[12px] font-medium text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          <Github className="h-3.5 w-3.5 text-muted-foreground" />
          <span>Source</span>
        </Link>
      ) : null}
    </div>
  );
}

function ProjectAccordion({ project }: { project: Project }) {
  return (
    <Accordion type="single" collapsible className="mt-6">
      <AccordionItem value={project.id} className="border-t border-border pt-3">
        <AccordionTrigger className="w-full justify-between py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground hover:text-foreground">
          Architecture &amp; contributions
        </AccordionTrigger>
        <AccordionContent className="pt-4">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Architecture
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Contributions
              </h4>
              <ul className="mt-2.5 space-y-2">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-border-strong" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function PreviewFrame({
  project,
  accentTop = false,
}: {
  project: Project;
  accentTop?: boolean;
}) {
  const href = project.demoUrl ?? project.githubUrl ?? "#";
  const external = href.startsWith("http");

  return (
    <div
      className={`group overflow-hidden border border-border-strong bg-surface transition-colors duration-200 hover:border-accent ${
        accentTop ? "border-t-2 border-t-accent" : ""
      }`}
      data-cursor-label={project.demoUrl ? "View" : "Code"}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-[#141413] px-4 py-2.5">
        <span className="truncate font-mono text-[10px] tracking-[0.06em] text-muted-foreground">
          {project.domainLabel ?? project.meta}
        </span>
        <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.18em] text-subtle">
          {project.category}
        </span>
      </div>

      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        aria-label={`Open ${project.shortTitle}`}
        className="relative block aspect-[2/1] overflow-hidden bg-surface-2"
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 62vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
        />
        <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-background text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </div>
  );
}

/* 01 — Dominant Lead Exhibition */
function DrishtiExhibition({
  project,
  reduced,
}: {
  project: Project;
  reduced: boolean;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.12 });

  return (
    <article className="border-t border-border pt-10 md:pt-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-6 items-center bg-accent px-2 font-mono text-[11px] font-bold tracking-[0.14em] text-accent-foreground">
            01
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8C3B8]">
            {project.meta}
          </span>
        </div>
        <span className="hidden h-px flex-1 bg-border md:mx-4 md:block" />
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
          Lead Exhibition · AI &amp; Public Data
        </span>
      </div>

      <motion.div
        initial={reduced ? false : { y: 12 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
        className="mt-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
      >
        <h3 className="max-w-4xl text-balance text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.03] tracking-[-0.035em] text-foreground">
          {project.title}
        </h3>
        <p className="max-w-sm text-sm font-medium text-accent lg:text-right">
          {project.tagline}
        </p>
      </motion.div>

      <div
        ref={stageRef}
        className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
      >
        {/* Dominant 7-col preview with crisp solid geometric offset block */}
        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2.5 -left-2.5 hidden h-28 w-28 bg-accent sm:block"
          />
          <motion.div
            initial={
              reduced ? false : { clipPath: "inset(0% 18% 0% 0%)", opacity: 0.4 }
            }
            animate={
              reduced || inView
                ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
                : undefined
            }
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="relative z-10"
          >
            <PreviewFrame project={project} />
          </motion.div>
        </div>

        {/* Right 5-col engineering dossier */}
        <motion.div
          initial={reduced ? false : { x: 12 }}
          animate={reduced || inView ? { x: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="flex flex-col justify-between lg:col-span-5"
        >
          <p className="border-l-2 border-foreground pl-4 text-sm leading-[1.6] text-[#B9B6AD] sm:text-[15px]">
            {project.description}
          </p>

          <div className="mt-5 border-t border-border pt-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
              Architecture &amp; Contributions
            </p>
            <ul className="mt-2.5 space-y-2">
              {project.architecture.map((line) => (
                <li
                  key={line}
                  className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle">
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-6">
            <ProjectActionLinks project={project} />
          </div>
        </motion.div>
      </div>
    </article>
  );
}

/* 02 — Asymmetric Reversed Editorial Stage */
function SyncVerseExhibition({
  project,
  reduced,
}: {
  project: Project;
  reduced: boolean;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rowRef, { once: true, amount: 0.12 });

  return (
    <article className="border-t border-border pt-14 md:pt-16">
      <div
        ref={rowRef}
        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <motion.div
          initial={reduced ? false : { y: 12 }}
          animate={reduced || inView ? { y: 0 } : undefined}
          transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          className="order-2 lg:order-1 lg:col-span-5"
        >
          <div className="flex items-baseline justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              02 / {project.meta}
            </span>
            <span className="select-none font-mono text-3xl font-bold leading-none text-surface-3">
              02
            </span>
          </div>

          <h3 className="mt-4 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[2.2rem]">
            {project.title}
          </h3>

          <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-[1.65] text-muted-foreground sm:text-[15px]">
            {project.description}
          </p>

          <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle">
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-6">
            <ProjectActionLinks project={project} />
          </div>

          <ProjectAccordion project={project} />
        </motion.div>

        <motion.div
          initial={
            reduced ? false : { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.5 }
          }
          animate={
            reduced || inView
              ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
              : undefined
          }
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="order-1 lg:order-2 lg:col-span-7"
        >
          <PreviewFrame project={project} accentTop />
        </motion.div>
      </div>
    </article>
  );
}

/* 03 — Architectural Deep Surface Plate */
function PortfolioExhibition({
  project,
  reduced,
}: {
  project: Project;
  reduced: boolean;
}) {
  return (
    <motion.article
      initial={reduced ? false : { y: 16, opacity: 0.4 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
      className="border border-border bg-surface p-6 sm:p-8 lg:p-10"
    >
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <PreviewFrame project={project} />
        </div>

        <div className="lg:col-span-6">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              03 / {project.meta}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Web Architecture
            </span>
          </div>

          <h3 className="mt-4 text-balance text-2xl font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-3xl">
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-[1.65] text-muted-foreground sm:text-[15px]">
            {project.description}
          </p>

          <p className="mt-5 font-mono text-[11px] leading-relaxed text-subtle">
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-6">
            <ProjectActionLinks project={project} />
          </div>

          <ProjectAccordion project={project} />
        </div>
      </div>
    </motion.article>
  );
}

export function FeaturedProjects() {
  const reduced = useReducedMotion() ?? false;
  const exhibition = EXHIBITION_IDS.map((id) =>
    projects.find((item) => item.id === id)
  ).filter((item): item is Project => Boolean(item));

  const [drishti, syncverse, portfolio] = exhibition;

  return (
    <section
      id="work"
      className="relative scroll-mt-20 border-t border-border bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        {/* Section header aligned with Hero typography */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <FourPointStar className="h-3.5 w-3.5 text-accent" />
              <span className="text-[15px] font-normal tracking-[-0.01em] text-[#C8C3B8]">
                Selected Work
              </span>
            </div>

            <h2 className="mt-3 text-[clamp(2.25rem,5vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
              Featured{" "}
              <span className="text-accent">Projects</span>
              <EightPointBurst className="ml-1.5 inline-block h-4 w-4 -translate-y-4 text-accent sm:h-5 sm:w-5 sm:-translate-y-6" />
            </h2>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="max-w-sm border-l-2 border-foreground pl-4 text-sm leading-relaxed text-[#9E9A92] lg:border-l-0 lg:border-r-2 lg:pl-0 lg:pr-4 lg:text-right">
              Products engineered end to end — spanning anomaly analysis, AI
              learning systems, and interactive web architecture.
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
              03 Exhibited / {String(projects.length).padStart(2, "0")} Total
            </span>
          </div>
        </div>

        {/* Distinct Exhibition Stages */}
        <div className="mt-14 space-y-16 md:mt-16 md:space-y-20">
          {drishti ? (
            <DrishtiExhibition project={drishti} reduced={reduced} />
          ) : null}
          {syncverse ? (
            <SyncVerseExhibition project={syncverse} reduced={reduced} />
          ) : null}
          {portfolio ? (
            <PortfolioExhibition project={portfolio} reduced={reduced} />
          ) : null}
        </div>

        {/* Footer archive CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-10 sm:flex-row sm:items-center">
          <p className="text-sm text-[#9E9A92]">
            Explore the full archive — including Community Dashboard, Student
            Result Analyzer, and Portfolio v1.
          </p>
          <Link
            href="/projects"
            className="group inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border border-border-strong bg-surface px-6 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>View All {projects.length} Projects</span>
            <ArrowRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
