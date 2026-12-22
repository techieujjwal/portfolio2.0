"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Database, User } from "lucide-react";
import { SiNextdotjs, SiPython, SiReact } from "react-icons/si";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { scrollToId } from "@/lib/smooth-scroll";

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

function EightPointBurst({ className = "h-6 w-6" }: { className?: string }) {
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

import { awardsData } from "@/data/achievements";
import { experienceData } from "@/data/experience";
import { projects } from "@/data/projects";

const heroStats = [
  { value: String(projects.length).padStart(2, "0"), label: "Projects" },
  { value: String(awardsData.length).padStart(2, "0"), label: "Top 15 Finishes" },
  { value: String(experienceData.length).padStart(2, "0"), label: "Roles" },
] as const;

export function Hero() {
  const reduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-x-clip bg-background pb-10 pt-24 lg:pb-8 lg:pt-[76px]"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 md:px-10 lg:px-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <div className="relative z-10 lg:col-span-7" data-hero-content>
            {/* Greeting */}
            <motion.div
              initial={reduced ? false : { y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="flex items-center gap-2.5"
            >
              <FourPointStar className="h-4 w-4 text-accent" />
              <span className="text-[17px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[19px]">
                Hello, I&apos;m
              </span>
            </motion.div>

            {/* Primary Display Name */}
            <motion.h1
              initial={reduced ? false : { y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="mt-2.5 text-[clamp(2.6rem,11vw,5.35rem)] font-bold leading-[0.98] tracking-[-0.045em] text-foreground sm:whitespace-nowrap"
            >
              <span>Ujjwal Shukla</span>
              <EightPointBurst className="ml-1.5 inline-block h-5 w-5 -translate-y-4 text-accent sm:h-6 sm:w-6 sm:-translate-y-9" />
            </motion.h1>

            {/* Two-line role headline */}
            <motion.p
              initial={reduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="mt-4 text-[clamp(1.38rem,4.4vw,2.45rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-foreground"
            >
              Building Intelligent
              <br />{" "}
              <span className="text-accent">Solutions</span> for a Smarter
              Tomorrow
            </motion.p>

            {/* Left-ruled bio */}
            <motion.p
              initial={reduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="mt-6 max-w-xl border-l-2 border-foreground pl-4 text-[14px] leading-[1.62] text-[#9E9A92] sm:text-[15px]"
            >
              A Passionate Software Developer, AI Enthusiast and Problem Solver,
              <br className="hidden sm:inline" /> Turning Ideas into Impactful
              Digital Experiences.
            </motion.p>

            {/* Primary & Secondary Pill CTAs */}
            <motion.div
              initial={reduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToId("work")}
                className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-accent px-6 text-[13px] font-semibold text-accent-foreground transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>Explore My Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollToId("about")}
                className="inline-flex h-11 items-center gap-2.5 rounded-full border border-border-strong bg-surface px-6 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>About Me</span>
                <User className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </motion.div>

            {/* Inline 3-Stat Row */}
            <motion.ul
              initial={reduced ? false : { y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT_EXPO }}
              className="mt-10 flex items-stretch"
            >
              {heroStats.map((stat, index) => (
                <li
                  key={stat.label}
                  className={
                    index === 0
                      ? "pr-4 sm:pr-8 md:pr-9"
                      : index === heroStats.length - 1
                        ? "border-l border-border pl-4 sm:pl-8 md:pl-9"
                        : "border-l border-border px-4 sm:px-8 md:px-9"
                  }
                >
                  <span className="block text-[22px] font-bold leading-none tracking-[-0.03em] text-foreground sm:text-[26px]">
                    {stat.value}
                  </span>
                  <span className="mt-1.5 block text-[11px] text-[#9E9A92] sm:text-[12px]">
                    {stat.label}
                  </span>
                </li>
              ))}
            </motion.ul>

            {/* Bottom scroll indicator + hairline */}
            <motion.div
              initial={reduced ? false : { y: 8 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-10 flex items-center gap-3.5 lg:mt-14"
            >
              <button
                type="button"
                onClick={() => scrollToId("work")}
                aria-label="Scroll to explore work"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border-strong bg-background text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <span className="shrink-0 text-[12px] font-medium text-[#C8C3B8]">
                Scroll to explore
              </span>
              <span
                aria-hidden="true"
                className="hidden h-px flex-1 bg-border sm:block"
              />
            </motion.div>
          </div>

          {/* Right column — geometric composition + portrait */}
          <motion.div
            initial={reduced ? false : { y: 14 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="relative mx-auto w-full max-w-[350px] sm:max-w-[460px] lg:col-span-5 lg:max-w-none"
            data-hero-content
          >
            <div className="relative mx-auto h-[410px] w-full sm:h-[510px] lg:h-[640px]">
              {/* Subtle circular thin ring behind top-left of portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[2%] top-[5%] h-[210px] w-[210px] rounded-full border border-[#6E2B19] sm:h-[265px] sm:w-[265px] lg:left-[0%] lg:top-[8%] lg:h-[300px] lg:w-[300px]"
              />

              {/* Bold solid vermilion skewed parallelogram */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[7%] right-[11%] top-[24%] h-[50%] -skew-x-[14deg] bg-accent sm:left-[9%] sm:right-[13%] lg:left-[7%] lg:right-[14%] lg:top-[26%] lg:h-[52%]"
              />

              {/* Floating 4-point star right */}
              <FourPointStar className="pointer-events-none absolute right-[1%] top-[34%] z-20 h-5 w-5 text-accent sm:right-[2%] sm:h-6 sm:w-6 lg:right-[3%] lg:top-[35%]" />

              {/* Available for opportunities pill */}
              <div className="absolute right-0 top-[0%] z-20 inline-flex items-center gap-2 rounded-full border border-border-strong bg-[#141413] px-3.5 py-2 text-[11px] font-medium text-foreground sm:top-[10%] sm:px-4 sm:text-[12px] lg:top-[15%]">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span>Available for opportunities</span>
              </div>

              {/* Portrait image container — tightly cropped onto hair, face & black hoodie */}
              <div className="relative z-10 mx-auto mt-5 h-[340px] w-[235px] overflow-hidden border border-[#242622] bg-surface sm:mt-8 sm:h-[430px] sm:w-[300px] lg:ml-[14%] lg:mr-auto lg:mt-14 lg:h-[530px] lg:w-[365px]">
                <Image
                  src="/images/profile.jpg"
                  alt="Portrait of Ujjwal Shukla"
                  fill
                  priority
                  sizes="(max-width: 640px) 235px, (max-width: 1024px) 300px, 365px"
                  className="origin-[50%_68%] scale-[1.55] object-cover object-[50%_58%] grayscale contrast-[1.12] brightness-[0.92]"
                />
              </div>

              {/* Bottom-right tech stack pill dock */}
              <div
                aria-label="Core stack icons"
                className="absolute bottom-2 right-0 z-20 inline-flex items-center gap-3.5 rounded-2xl border border-border-strong bg-[#141413] px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3 lg:bottom-4"
              >
                <SiPython
                  aria-label="Python"
                  className="h-4 w-4 text-foreground sm:h-5 sm:w-5"
                />
                <SiReact
                  aria-label="React"
                  className="h-4 w-4 text-foreground sm:h-5 sm:w-5"
                />
                <SiNextdotjs
                  aria-label="Next.js"
                  className="h-4 w-4 text-foreground sm:h-5 sm:w-5"
                />
                <Database
                  aria-label="PostgreSQL & Databases"
                  className="h-4 w-4 text-foreground sm:h-5 sm:w-5"
                />
                <Code2
                  aria-label="Full-Stack Engineering"
                  className="h-4 w-4 text-accent sm:h-5 sm:w-5"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
