"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { Reveal } from "@/components/animations/reveal";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

function ProjectDetails({
  project,
  twoColumns = false,
}: {
  project: Project;
  twoColumns?: boolean;
}) {
  return (
    <div className={cn("grid gap-4", twoColumns && "pb-2 md:grid-cols-2 md:gap-6")}>
      <div>
        <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
          Architecture
        </h4>
        <ul className="mt-2 space-y-1.5">
          {project.architecture.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-xs leading-relaxed text-muted-foreground"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-mono text-[9px] uppercase tracking-[0.2em] text-subtle">
          Key contributions
        </h4>
        <ul className="mt-2 space-y-1.5">
          {project.contributions.map((item) => (
            <li
              key={item}
              className="flex gap-2 text-xs leading-relaxed text-muted-foreground"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-border-strong" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  featuredSpan,
}: {
  project: Project;
  index: number;
  featuredSpan: boolean;
}) {
  return (
    <Reveal
      delay={Math.min(index * 0.04, 0.2)}
      className={cn("h-full", featuredSpan && "md:col-span-2")}
    >
      <article
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-surface transition-colors duration-200 hover:border-accent",
          featuredSpan && "md:grid md:grid-cols-12 md:items-center"
        )}
      >
        <div
          className={cn(
            "relative aspect-[2/1] overflow-hidden border-b border-border bg-surface-2",
            featuredSpan && "md:col-span-7 md:self-start md:border-b-0 md:border-r"
          )}
          data-cursor-label={project.demoUrl ? "View" : "Code"}
        >
          <Link
            href={project.demoUrl ?? project.githubUrl ?? "#"}
            target={project.demoUrl || project.githubUrl ? "_blank" : undefined}
            rel={
              project.demoUrl || project.githubUrl
                ? "noopener noreferrer"
                : undefined
            }
            aria-label={`Open ${project.shortTitle}`}
            className="block h-full w-full"
          >
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes={
                featuredSpan
                  ? "(max-width: 768px) 100vw, 58vw"
                  : "(max-width: 768px) 100vw, 45vw"
              }
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </Link>

          <span className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-sm border border-border-strong bg-background text-foreground opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>

        <div
          className={cn(
            "flex flex-1 flex-col p-6",
            featuredSpan && "md:col-span-5 md:p-8"
          )}
        >
          <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
            <span className="text-accent">
              {String(index + 1).padStart(2, "0")} · {project.meta}
            </span>
            <span>{project.category}</span>
          </div>
          <h2 className="mt-3 text-xl font-semibold leading-snug tracking-[-0.025em] text-foreground md:text-2xl">
            {project.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <p className="mt-4 font-mono text-[10px] leading-relaxed text-subtle">
            {project.technologies.join(" · ")}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
            <Button asChild size="sm" className="min-h-11 rounded-full sm:min-h-9">
              <Link href={`/projects/${project.id}`}>
                Case study
              </Link>
            </Button>
            {project.demoUrl ? (
              <Button asChild variant="secondary" size="sm" className="min-h-11 rounded-full sm:min-h-9">
                <Link
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.demoLabel ?? "Live"}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            ) : null}
            {project.githubUrl ? (
              <Button asChild variant="secondary" size="sm" className="min-h-11 rounded-full sm:min-h-9">
                <Link
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-3.5 w-3.5" />
                  Code
                </Link>
              </Button>
            ) : null}
          </div>

          {!featuredSpan ? (
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem
                value={project.id}
                className="border-t border-border pt-2.5"
              >
                <AccordionTrigger className="w-full justify-between py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
                  Details
                </AccordionTrigger>
                <AccordionContent className="pt-3">
                  <ProjectDetails project={project} />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ) : null}
        </div>

        {featuredSpan ? (
          <div className="border-t border-border px-6 py-3 md:col-span-12 md:px-8">
            <Accordion type="single" collapsible>
              <AccordionItem value={project.id} className="border-0">
                <AccordionTrigger className="w-full justify-between py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
                  Details
                </AccordionTrigger>
                <AccordionContent className="pt-4">
                  <ProjectDetails project={project} twoColumns />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ) : null}
      </article>
    </Reveal>
  );
}

export function Projects() {
  const [category, setCategory] = useState<"all" | ProjectCategory>("all");
  const reduced = useReducedMotion();

  const filtered = useMemo(
    () =>
      category === "all"
        ? projects
        : projects.filter((project) => project.category === category),
    [category]
  );

  return (
    <section className="relative bg-background pb-24 pt-28 md:pb-32 md:pt-32">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        <div className="max-w-3xl">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Projects
          </span>
          <motion.h1
            initial={reduced ? false : { y: 10 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
            className="mt-5 text-4xl font-bold tracking-[-0.045em] text-foreground sm:text-5xl lg:text-6xl"
          >
            Selected <span className="text-accent">work.</span>
          </motion.h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            AI platforms, full-stack dashboards and data tools — with the
            architecture, stack and contributions behind each build.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="mt-10 flex flex-wrap gap-2 border-b border-border pb-4"
        >
          {projectCategories.map((item) => {
            const active = item.value === category;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setCategory(item.value)}
                aria-pressed={active}
                className={cn(
                  "relative rounded-sm px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  active
                    ? "bg-accent font-bold text-accent-foreground"
                    : "border border-border bg-surface text-muted-foreground hover:border-border-strong hover:text-foreground"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={category}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="grid gap-6 md:grid-cols-2"
            >
              {filtered.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  featuredSpan={category === "all" && index === 0}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center gap-4 border-t border-border pt-8">
          <p className="text-sm text-muted-foreground">
            Looking for the short version?
          </p>
          <Button asChild size="sm">
            <a href="/resume/resume.pdf" download="Ujjwal-Shukla-Resume.pdf">
              Download resume
            </a>
          </Button>
          <Link
            href="/#work"
            className="link-underline text-xs text-muted-foreground hover:text-foreground"
          >
            Back to featured work
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
