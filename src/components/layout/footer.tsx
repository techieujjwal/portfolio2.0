import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";

const socials = [
  { label: "GitHub", href: SITE_CONFIG.links.github },
  { label: "LinkedIn", href: SITE_CONFIG.links.linkedin },
  { label: "LeetCode", href: SITE_CONFIG.links.leetcode },
  { label: "Email", href: `mailto:${SITE_CONFIG.links.email}` },
];

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border bg-surface">
      <div className="mx-auto max-w-[1380px] px-5 pb-10 pt-16 md:px-10 md:pb-12 md:pt-20 lg:px-14">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Ujjwal Shukla — home"
              className="inline-flex items-baseline text-[22px] font-extrabold tracking-[-0.04em] text-foreground"
            >
              <span>U</span>
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Software engineer in {SITE_CONFIG.location}, building full-stack
              and AI products. ServiceNow Developer Associate at Consultiquo.
            </p>
            <a
              href={SITE_CONFIG.links.resume}
              download="Ujjwal-Shukla-Resume.pdf"
              className="link-underline mt-6 inline-flex text-sm font-medium text-foreground"
            >
              <Download className="h-3.5 w-3.5 text-accent" />
              Download résumé (PDF)
            </a>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
              Sections
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  All projects
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
              Elsewhere
            </p>
            <ul className="mt-4 space-y-2.5">
              {socials.map((item) => {
                const external = item.href.startsWith("http");
                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="group inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
              <span className="h-1.5 w-1.5 bg-accent" />
              Open to software roles
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <p
            aria-hidden="true"
            className="select-none text-[clamp(2.6rem,11vw,8.25rem)] font-bold leading-[0.88] tracking-[-0.055em] text-foreground"
          >
            Ujjwal <span className="text-accent">Shukla</span>
            <span className="text-foreground">.</span>
          </p>

          <div className="mt-8 flex flex-col gap-2 font-mono text-[11px] text-subtle sm:flex-row sm:items-center sm:justify-between">
            <span>&copy; {new Date().getFullYear()} Ujjwal Shukla</span>
            <span>Next.js · TypeScript · Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
