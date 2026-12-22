import Link from "next/link";
import { ArrowUpRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GoBackButton } from "@/components/common/go-back-button";

const quickLinks = [
  { label: "Selected work", href: "/#work" },
  { label: "LeetCode", href: "/#leetcode" },
  { label: "Experience", href: "/experience" },
  { label: "All projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-[88vh] items-center bg-background px-5 py-32 md:px-10 lg:px-14">
      <div className="relative mx-auto w-full max-w-[1380px]">
        <div className="flex flex-col-reverse justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
              404 — Page not found
            </p>
            <h1 className="mt-5 text-balance text-5xl font-bold leading-[0.96] tracking-[-0.05em] text-foreground sm:text-6xl md:text-7xl">
              This route isn&apos;t{" "}
              <span className="text-accent">here.</span>
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
              The page you requested doesn&apos;t exist, may have moved, or the
              link might be outdated.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/">
                  <Home className="h-4 w-4" />
                  Back home
                </Link>
              </Button>
              <GoBackButton />
            </div>
          </div>

          <p
            aria-hidden="true"
            className="select-none text-[28vw] font-bold leading-[0.78] tracking-[-0.06em] text-surface-3 sm:text-[18vw] lg:text-[14rem]"
          >
            404
          </p>
        </div>

        <nav
          aria-label="Useful links"
          className="mt-16 border-t border-border pt-6"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
            Explore instead
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
