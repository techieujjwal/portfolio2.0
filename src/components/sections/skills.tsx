"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { skillsData, type SkillCategory } from "@/data/skills";
import { TechIcon } from "@/components/ui/tech-icon";
import { EASE_OUT_EXPO } from "@/lib/motion";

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

export function SkillsShowcase() {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.08 });

  const byId = (id: string): SkillCategory | undefined =>
    skillsData.find((item) => item.id === id);

  const languages = byId("languages");
  const frontend = byId("frontend");
  const backend = byId("backend");
  const tools = byId("tools");
  const aiData = byId("ai-data");

  const totalCount = skillsData.reduce(
    (sum, category) => sum + category.skills.length,
    0
  );

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative scroll-mt-20 border-y border-border bg-surface py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        {/* Editorial opening header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <FourPointStar className="h-3.5 w-3.5 text-accent" />
            <span className="text-[14px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[15px]">
              Skills &amp; Stack
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            {String(skillsData.length).padStart(2, "0")} Disciplines ·{" "}
            {String(totalCount).padStart(2, "0")} Technologies
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-end md:pt-10">
          <h2 className="text-[clamp(2.2rem,5.2vw,4.15rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
            <span className="block">A focused stack,</span>
            <span className="mt-1 block">
              <span className="text-accent">used in real builds</span>
              <EightPointBurst className="ml-1.5 inline-block h-4 w-4 -translate-y-4 text-accent sm:h-5 sm:w-5 sm:-translate-y-6" />
            </span>
          </h2>

          <p className="max-w-sm border-l-2 border-foreground pl-4 text-sm leading-relaxed text-[#9E9A92] md:border-l-0 md:border-r-2 md:pl-0 md:pr-4 md:text-right">
            The languages, frameworks, databases, and AI tools behind the
            projects and roles above.
          </p>
        </div>

        {/* 01 — Featured Specimen Band: Programming Languages */}
        {languages ? (
          <motion.div
            initial={reduced ? false : { y: 14 }}
            animate={reduced || inView ? { y: 0 } : undefined}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="mt-14 border-t-2 border-t-accent bg-background p-6 sm:p-8 lg:mt-16 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  01 / Core Foundation
                </p>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                  {languages.title}
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {languages.description}
              </p>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-px bg-border sm:grid-cols-3 lg:grid-cols-6">
              {languages.skills.map((skill, idx) => (
                <li key={skill.name} className="bg-background">
                  <div className="group flex h-full flex-col justify-between border-t-2 border-t-transparent p-4 transition-colors duration-200 hover:border-t-accent hover:bg-surface sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] text-subtle transition-colors duration-200 group-hover:text-accent">
                        0{idx + 1}
                      </span>
                      <TechIcon
                        name={skill.name}
                        className="h-4 w-4 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                      />
                    </div>
                    <p className="mt-6 text-lg font-semibold tracking-[-0.02em] text-foreground transition-transform duration-200 group-hover:translate-x-1">
                      {skill.name}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}

        {/* 02 & 03 — Asymmetric Editorial Split: Frontend Matrix + Backend Obsidian Column */}
        <div className="mt-12 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {frontend ? (
            <motion.div
              initial={reduced ? false : { y: 14 }}
              animate={reduced || inView ? { y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    02 / Interface Layer
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-foreground">
                    {frontend.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                  {String(frontend.skills.length).padStart(2, "0")} Items
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {frontend.description}
              </p>

              <ul className="mt-6 grid divide-y divide-border border-y border-border sm:grid-cols-2 sm:gap-x-8 sm:divide-y-0">
                {frontend.skills.map((skill, idx) => (
                  <li
                    key={skill.name}
                    className="group flex items-center justify-between gap-3 border-b border-border py-4 transition-colors duration-200 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                  >
                    <div className="flex items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1.5">
                      <span className="font-mono text-[10px] text-subtle transition-colors duration-200 group-hover:text-accent">
                        0{idx + 1}
                      </span>
                      <TechIcon
                        name={skill.name}
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                      />
                      <span className="text-[15px] font-semibold tracking-[-0.015em] text-foreground">
                        {skill.name}
                      </span>
                    </div>
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 bg-border-strong transition-colors duration-200 group-hover:bg-accent"
                    />
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}

          {backend ? (
            <motion.div
              initial={reduced ? false : { y: 14 }}
              animate={reduced || inView ? { y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between border border-border bg-background p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    03 / Data Layer
                  </p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    {String(backend.skills.length).padStart(2, "0")} Systems
                  </span>
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-foreground">
                  {backend.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {backend.description}
                </p>
              </div>

              <ul className="mt-8 divide-y divide-border border-t border-border">
                {backend.skills.map((skill, idx) => (
                  <li
                    key={skill.name}
                    className="group flex items-center justify-between gap-4 py-4 first:pt-4 last:pb-1"
                  >
                    <div className="flex items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1.5">
                      <TechIcon
                        name={skill.name}
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                      />
                      <span className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-subtle transition-colors duration-200 group-hover:text-accent">
                      DB-0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}
        </div>

        {/* 04 & 05 — Bottom Hairline Ledger: Tools & Platforms + AI & Data */}
        <div className="mt-12 grid gap-12 border-t border-border pt-12 lg:mt-14 lg:grid-cols-12">
          {tools ? (
            <motion.div
              initial={reduced ? false : { y: 12 }}
              animate={reduced || inView ? { y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="lg:col-span-6"
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3.5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                    04 / Workflow &amp; Cloud
                  </p>
                  <h3 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-foreground">
                    {tools.title}
                  </h3>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                  {String(tools.skills.length).padStart(2, "0")} Items
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tools.description}
              </p>

              <ul className="mt-5 divide-y divide-border border-t border-border">
                {tools.skills.map((skill, idx) => (
                  <li
                    key={skill.name}
                    className="group flex items-center justify-between py-3.5"
                  >
                    <div className="flex items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1.5">
                      <TechIcon
                        name={skill.name}
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                      />
                      <span className="text-[15px] font-semibold text-foreground">
                        {skill.name}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-subtle group-hover:text-accent">
                      0{idx + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : null}

          {aiData ? (
            <motion.div
              initial={reduced ? false : { y: 12 }}
              animate={reduced || inView ? { y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-3 border-b border-border pb-3.5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                      05 / Intelligence &amp; Analysis
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold tracking-[-0.025em] text-foreground">
                      {aiData.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                    {String(aiData.skills.length).padStart(2, "0")} Items
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {aiData.description}
                </p>

                <ul className="mt-5 divide-y divide-border border-t border-border">
                  {aiData.skills.map((skill, idx) => (
                    <li
                      key={skill.name}
                      className="group flex items-center justify-between py-3.5"
                    >
                      <div className="flex items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1.5">
                        <TechIcon
                          name={skill.name}
                          className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                        />
                        <span className="text-[15px] font-semibold text-foreground">
                          {skill.name}
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-subtle group-hover:text-accent">
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-l-2 border-accent pl-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  Currently Exploring
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  Anomaly detection, explainable AI workflows, and data
                  integrity for public-interest datasets.
                </p>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
