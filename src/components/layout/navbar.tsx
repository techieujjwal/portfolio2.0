"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Download, Github, Menu } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants";
import { getLenis, scrollToId } from "@/lib/smooth-scroll";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("/#hero");

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 24);

      if (current < 160) {
        setActiveHref("/#hero");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") {
      setActiveHref(pathname);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const matched = NAV_ITEMS.find(
          (item) => item.section === visible.target.id
        );
        if (matched) setActiveHref(matched.href);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );

    NAV_ITEMS.forEach((item) => {
      const element = document.getElementById(item.section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [pathname]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      event.preventDefault();
      const id = href.slice(2);
      if (id === "hero") {
        const lenis = getLenis();
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.0 });
        } else {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        }
      } else {
        scrollToId(id);
      }
      window.history.replaceState(null, "", href);
      setActiveHref(href);
    }
  };

  const isActive = (href: string) => {
    if (pathname === "/") return activeHref === href;
    if (pathname === "/projects" && href === "/#work") return true;
    if (pathname === "/experience" && href === "/#experience") return true;
    if (pathname === "/about" && href === "/#about") return true;
    return false;
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full bg-background transition-colors duration-200",
        scrolled || open ? "border-b border-border" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between gap-4 px-5 md:px-10 lg:px-14">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            aria-label="Ujjwal Shukla — home"
            className="inline-flex items-baseline text-[22px] font-extrabold tracking-[-0.04em] text-foreground"
          >
            <span>U</span>
            <span className="text-accent">.</span>
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-px w-24 bg-border xl:block"
          />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(event) => handleNavClick(event, item.href)}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "relative py-1.5 text-[13px] font-medium transition-colors duration-200",
                  active
                    ? "text-accent"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {active ? (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex">
          <a
            href={SITE_CONFIG.links.resume}
            download="Ujjwal-Shukla-Resume.pdf"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-border-strong bg-surface px-4 text-[12px] font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            <span>Download Resume</span>
            <Download className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong bg-surface text-foreground transition-colors hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Menu className="h-5 w-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-l border-border-strong bg-background p-0 text-foreground"
            >
              <SheetTitle className="sr-only">Navigation</SheetTitle>
              <SheetDescription className="sr-only">
                Links to the main sections and pages of this portfolio.
              </SheetDescription>
              <div className="flex h-full flex-col">
                <div className="flex h-[72px] items-center gap-2 border-b border-border px-6 pr-14">
                  <span className="text-[20px] font-extrabold tracking-[-0.04em] text-foreground">
                    U<span className="text-accent">.</span>
                  </span>
                  <span className="text-sm font-medium text-muted-foreground">
                    Ujjwal Shukla
                  </span>
                </div>

                <nav
                  aria-label="Mobile"
                  className="flex flex-1 flex-col divide-y divide-border overflow-y-auto px-6 py-3"
                >
                  {NAV_ITEMS.map((item, index) => {
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={(event) => handleNavClick(event, item.href)}
                        aria-current={active ? "location" : undefined}
                        className={cn(
                          "flex items-center justify-between py-3.5 text-base font-medium transition-colors",
                          active
                            ? "text-accent"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[10px] text-subtle">
                          0{index + 1}
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="space-y-3 border-t border-border bg-surface px-6 py-6">
                  <Button asChild size="lg" className="w-full rounded-full">
                    <a
                      href={SITE_CONFIG.links.resume}
                      download="Ujjwal-Shukla-Resume.pdf"
                      onClick={() => setOpen(false)}
                    >
                      Download Resume
                      <Download className="h-4 w-4" />
                    </a>
                  </Button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button
                      asChild
                      variant="secondary"
                      size="default"
                      className="rounded-full"
                    >
                      <a
                        href={SITE_CONFIG.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpen(false)}
                      >
                        <Github className="h-4 w-4" /> GitHub
                      </a>
                    </Button>
                    <Button
                      asChild
                      variant="secondary"
                      size="default"
                      className="rounded-full"
                    >
                      <a
                        href={`mailto:${SITE_CONFIG.links.email}`}
                        onClick={() => setOpen(false)}
                      >
                        Email
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
