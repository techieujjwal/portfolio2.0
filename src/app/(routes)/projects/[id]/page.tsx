import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { createPageMetadata } from "@/app/metadata";

interface CaseStudyDetail {
  problem: string;
  decisions: string[];
  repoNotes?: string;
}

const CASE_STUDY_DETAILS: Record<string, CaseStudyDetail> = {
  drishti: {
    problem:
      "Public development data under MPLADS (Members of Parliament Local Area Development Scheme) is fragmented across sources. Normal citizens struggle to search an MP, constituency, or project and distinguish verified records from missing or unverified values.",
    decisions: [
      "Enforced strict data honesty rules: unknown values stay NULL and render as 'Not reported' rather than being zero-filled.",
      "Separated provenance tiers explicitly so official-primary, official-secondary, compiled-public, MP-submitted, and admin-verified records are never conflated.",
      "Used PostgreSQL trigram (pg_trgm) and full-text (tsvector) search instead of adding an external search service, keeping local and serverless deployment lean.",
      "Added citizen photo evidence submission tied to integer Work IDs with an admin verification workbench (/admin/verifications) and audit logs.",
    ],
    repoNotes:
      "The hosted Vercel endpoint (sih-2026-api.vercel.app) serves the Express API health/data layer. Full local setup (apps/web + apps/api + embedded PostgreSQL) is documented in the repository README.",
  },
  syncverse: {
    problem:
      "Students navigating technical careers often piece together roadmaps, learning explanations, internships, and peers across disconnected websites, while client-side AI integrations risk exposing API keys.",
    decisions: [
      "Built the frontend as a fast React 18 + Vite + TypeScript SPA styled with Tailwind CSS and shadcn/ui.",
      "Placed Gemini API calls behind Supabase Edge Functions (generate-roadmap and gemini-explainer) so prompts and production API keys never ship to the browser.",
      "Cached generated roadmaps in a Row-Level-Security (RLS) protected Postgres table and automated user profile creation with a handle_new_user database trigger.",
      "Enabled Supabase email confirmation flows and protected routes for /roadmap-generator, /experts, /aihelp, and /premium.",
    ],
  },
  "community-dashboard": {
    problem:
      "Student developer communities like Coders Circle need one place to track member activity, growth trends, top contributors, and announcements without manual spreadsheet updates.",
    decisions: [
      "Paired a React + TypeScript + Tailwind CSS dashboard frontend with Node.js/Express REST endpoints and Supabase PostgreSQL.",
      "Used Supabase Realtime subscriptions so KPIs, leaderboards, and announcements update live without requiring page reloads.",
      "Organized metrics into clear Overview, Analytics Charts, Leaderboards, and Announcements modules for admins and members.",
    ],
  },
  "portfolio-v2": {
    problem:
      "Needed a personal engineering portfolio that prioritizes typography, authentic project documentation, accessibility, and production hardening over generic animated templates.",
    decisions: [
      "Built on Next.js 15 App Router with strict TypeScript, solid-color design tokens (#101110, #1B1D1A, #F2EFE6, #FF4D24), and zero CSS gradients.",
      "Hardened public API routes (/api/contact, /api/leetcode) with Zod validation, origin checks, honeypot spam protection, nonce CSP headers, and Upstash Redis rate limiting.",
      "Generated dynamic Open Graph imagery, robots.txt, sitemap.xml, JSON-LD Person/WebSite schema, and custom 404/error boundaries.",
    ],
  },
  "student-result-analyzer": {
    problem:
      "Managing small student mark sheets manually makes it slow to compute class averages, subject toppers, and visual comparisons.",
    decisions: [
      "Stored student marks in portable CSV files to keep the tool dependency-light and beginner-friendly.",
      "Used pandas for structured record queries, averages, toppers, and lowest-scorer summaries.",
      "Generated subject-wise bar charts via matplotlib for quick visual interpretation.",
    ],
  },
  "portfolio-v1": {
    problem:
      "First personal site built from scratch to learn responsive HTML, CSS, and JavaScript fundamentals without relying on frontend frameworks.",
    decisions: [
      "Structured as a semantic single-page static site deployed via GitHub Pages.",
      "Implemented dark/light theme toggling with CSS custom properties persisted in localStorage.",
      "Integrated Formspree for serverless contact form handling on static hosting.",
    ],
  },
};

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((item) => item.id === id);
  if (!project) return {};

  return createPageMetadata({
    title: `${project.shortTitle} — Case Study`,
    description: project.description,
    path: `/projects/${project.id}`,
  });
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const currentIndex = projects.findIndex((item) => item.id === id);
  if (currentIndex === -1) notFound();

  const project = projects[currentIndex];
  const detail = CASE_STUDY_DETAILS[project.id];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="min-h-screen bg-background pb-24 pt-28 md:pb-32 md:pt-32">
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to all projects
        </Link>

        <header className="mt-6 border-t border-border pt-8">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="text-accent">
              {String(currentIndex + 1).padStart(2, "0")} · {project.meta}
            </span>
            <span className="text-subtle">{project.category}</span>
          </div>

          <h1 className="mt-4 max-w-4xl text-balance text-[clamp(2.2rem,5vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.04em] text-foreground">
            {project.title}
          </h1>

          <p className="mt-5 max-w-2xl border-l-2 border-accent pl-4 text-base leading-[1.65] text-muted-foreground md:text-lg">
            {project.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.demoUrl ? (
              <Link
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 text-[13px] font-semibold text-accent-foreground transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <span>{project.demoLabel ?? "Live site"}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            ) : null}

            {project.githubUrl ? (
              <Link
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border-strong bg-surface px-6 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Github className="h-4 w-4 text-muted-foreground" />
                <span>Source Code</span>
              </Link>
            ) : null}
          </div>
        </header>

        <div className="mt-10 overflow-hidden border border-border-strong border-t-2 border-t-accent bg-surface">
          <div className="flex items-center justify-between gap-3 border-b border-border bg-[#141413] px-4 py-2.5">
            <span className="truncate font-mono text-[10px] tracking-[0.06em] text-muted-foreground">
              {project.domainLabel ?? project.meta}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              Preview
            </span>
          </div>
          <div className="relative aspect-[2/1] bg-surface-2">
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-10 lg:col-span-8">
            {detail?.problem ? (
              <section>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Problem &amp; Context
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-foreground">
                  {detail.problem}
                </p>
              </section>
            ) : null}

            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Architecture
              </h2>
              <ul className="mt-4 space-y-3">
                {project.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {detail?.decisions?.length ? (
              <section>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                  Key Engineering Decisions
                </h2>
                <ul className="mt-4 space-y-3">
                  {detail.decisions.map((decision) => (
                    <li
                      key={decision}
                      className="flex gap-3 border-l-2 border-border-strong pl-4 text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                    >
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                My Contributions
              </h2>
              <ul className="mt-4 space-y-3">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-border-strong" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {detail?.repoNotes ? (
              <aside className="border border-border bg-surface p-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  Deployment Note
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {detail.repoNotes}
                </p>
              </aside>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-border bg-surface p-6">
              <h2 className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Tech Stack
              </h2>
              <ul className="mt-4 divide-y divide-border border-t border-border">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="py-2.5 font-mono text-xs text-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <footer className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
              Next Project
            </p>
            <p className="mt-1 text-xl font-bold tracking-[-0.02em] text-foreground">
              {nextProject.title}
            </p>
          </div>
          <Link
            href={`/projects/${nextProject.id}`}
            className="group inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-full border border-border-strong bg-surface px-6 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>Read {nextProject.shortTitle}</span>
            <ArrowRight className="h-4 w-4 text-accent transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </footer>
      </div>
    </article>
  );
}
