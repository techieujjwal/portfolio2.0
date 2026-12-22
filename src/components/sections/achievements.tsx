"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Cpu, ShieldCheck } from "lucide-react";
import { VscAzure } from "react-icons/vsc";
import { awardsData, certificationsData } from "@/data/achievements";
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

const certIcons = {
  "cert-cybersecurity": ShieldCheck,
  "cert-azure": VscAzure,
  "cert-ibm-ai": Cpu,
} as const;

export function Achievements({
  borderedTop = false,
}: {
  borderedTop?: boolean;
}) {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [zeroDay, hackIndia] = awardsData;

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className={cn(
        "relative scroll-mt-20 bg-background py-24 md:py-32",
        borderedTop && "border-t border-border"
      )}
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        {/* Editorial opening header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <FourPointStar className="h-3.5 w-3.5 text-accent" />
            <span className="text-[14px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[15px]">
              Recognition
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            {String(awardsData.length).padStart(2, "0")} Hackathons ·{" "}
            {String(certificationsData.length).padStart(2, "0")} Certifications
          </span>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-end md:pt-10">
          <h2 className="text-[clamp(2.2rem,5.2vw,4.15rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
            <span className="block">Competitions and</span>
            <span className="mt-1 block">
              <span className="text-accent">credentials</span>
              <EightPointBurst className="ml-1.5 inline-block h-4 w-4 -translate-y-4 text-accent sm:h-5 sm:w-5 sm:-translate-y-6" />
            </span>
          </h2>

          <p className="max-w-sm border-l-2 border-foreground pl-4 text-sm leading-relaxed text-[#9E9A92] md:border-l-0 md:border-r-2 md:pl-0 md:pr-4 md:text-right">
            Hackathon placements and technical certifications documented in my
            résumé.
          </p>
        </div>

        {/* Part 1 — Asymmetric Award Gallery (Prominent Top 15 Placements) */}
        <div className="mt-14 grid gap-6 lg:mt-16 lg:grid-cols-12">
          {zeroDay ? (
            <motion.article
              initial={reduced ? false : { y: 16 }}
              animate={reduced || inView ? { y: 0 } : undefined}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="group flex flex-col justify-between border border-border border-t-2 border-t-accent bg-surface p-7 transition-colors duration-200 hover:border-accent sm:p-9 lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                    01 · Hackathon
                  </span>
                  <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                </div>

                <p className="mt-8 text-[clamp(3.25rem,6.5vw,5.25rem)] font-bold leading-[0.9] tracking-[-0.05em] text-accent transition-transform duration-200 group-hover:translate-x-1">
                  {zeroDay.metric}
                </p>
              </div>

              <div className="mt-10 border-t border-border pt-5">
                <h3 className="text-xl font-bold tracking-[-0.025em] text-foreground sm:text-2xl">
                  {zeroDay.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {zeroDay.description}
                </p>
              </div>
            </motion.article>
          ) : null}

          {hackIndia ? (
            <motion.article
              initial={reduced ? false : { y: 16 }}
              animate={reduced || inView ? { y: 0 } : undefined}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="group flex flex-col justify-between border border-border border-t-2 border-t-accent bg-surface p-7 transition-colors duration-200 hover:border-accent sm:p-9 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                  02 · National Hackathon
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-foreground">
                  2025 Edition
                </span>
              </div>

              <div className="mt-8 grid items-end gap-6 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <p className="text-[clamp(3.5rem,7vw,5.75rem)] font-bold leading-[0.88] tracking-[-0.05em] text-accent transition-transform duration-200 group-hover:translate-x-1">
                    {hackIndia.metric}
                  </p>
                </div>
                {hackIndia.scaleNote ? (
                  <div className="border-l-2 border-accent pl-4 sm:col-span-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                      Field Scale
                    </p>
                    <p className="mt-1 text-lg font-semibold tracking-[-0.02em] text-foreground">
                      {hackIndia.scaleNote}
                    </p>
                  </div>
                ) : null}
              </div>

              <div className="mt-10 border-t border-border pt-5">
                <h3 className="text-xl font-bold tracking-[-0.025em] text-foreground sm:text-2xl">
                  {hackIndia.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {hackIndia.description}
                </p>
              </div>
            </motion.article>
          ) : null}
        </div>

        {/* Part 2 — Cohesive Certifications Ledger (Distinct Hairline Rows) */}
        <motion.div
          initial={reduced ? false : { y: 14 }}
          animate={reduced || inView ? { y: 0 } : undefined}
          transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="mt-16 border-t border-border pt-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Certifications
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Verified Credentials · {String(certificationsData.length).padStart(2, "0")}
            </span>
          </div>

          <ul className="mt-6 divide-y divide-border border-y border-border">
            {certificationsData.map((cert, index) => {
              const Icon =
                certIcons[cert.id as keyof typeof certIcons] ?? ShieldCheck;
              return (
                <li
                  key={cert.id}
                  className="group grid items-center gap-3 px-2 py-5 transition-colors duration-200 hover:bg-surface sm:px-4 md:grid-cols-12 md:gap-6 md:py-6"
                >
                  <div className="flex items-center gap-3.5 md:col-span-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle transition-colors duration-200 group-hover:text-accent">
                      Cert. 0{index + 1}
                    </span>
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                    />
                    <h3 className="text-base font-semibold tracking-[-0.015em] text-foreground transition-transform duration-200 group-hover:translate-x-1 sm:text-lg">
                      {cert.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-muted-foreground md:col-span-5">
                    {cert.description}
                  </p>

                  <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle transition-colors duration-200 group-hover:text-foreground">
                      {cert.organization}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
