"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { toast } from "sonner";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { SITE_CONFIG } from "@/lib/constants";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

interface ContactResponse {
  ok?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
}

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

const channels = [
  {
    index: "01",
    label: "GitHub",
    handle: "github.com/techieujjwal",
    href: SITE_CONFIG.links.github,
    icon: Github,
    external: true,
  },
  {
    index: "02",
    label: "LinkedIn",
    handle: "linkedin.com/in/ujjwal-shukla88821",
    href: SITE_CONFIG.links.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    index: "03",
    label: "LeetCode",
    handle: "leetcode.com/u/ujjwal_LIET",
    href: SITE_CONFIG.links.leetcode,
    icon: SiLeetcode,
    external: true,
  },
  {
    index: "04",
    label: "Phone",
    handle: SITE_CONFIG.links.phone,
    href: SITE_CONFIG.links.phoneHref,
    icon: Phone,
    external: false,
  },
] as const;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [copied, setCopied] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [showMailto, setShowMailto] = useState(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const startedAtRef = useRef(Date.now());
  const copyTimerRef = useRef<number | null>(null);

  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.08 });

  useEffect(() => {
    startedAtRef.current = Date.now();
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
    mode: "onBlur",
  });

  const { control, handleSubmit, reset, setError, formState } = form;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.links.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.links.email}`;
    }
  };

  const onSubmit = async (values: ContactFormValues) => {
    setFormError(null);
    setShowMailto(false);
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...values,
          website: honeypotRef.current?.value ?? "",
          startedAt: startedAtRef.current,
        }),
      });

      const payload = (await response
        .json()
        .catch(() => null)) as ContactResponse | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          for (const [field, message] of Object.entries(payload.fieldErrors)) {
            if (field in values) {
              setError(field as keyof ContactFormValues, { message });
            }
          }
        }
        setFormError(
          payload?.error ??
            "Your message couldn't be sent. Please try again or email me directly."
        );
        setShowMailto(response.status === 503 || response.status >= 500);
        setStatus("idle");
        return;
      }

      reset();
      setStatus("sent");
    } catch {
      setFormError(
        "Network error — check your connection or email me directly."
      );
      setShowMailto(true);
      setStatus("idle");
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-20 border-t border-border bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        {/* Editorial header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <FourPointStar className="h-3.5 w-3.5 text-accent" />
            <span className="text-[14px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[15px]">
              Contact
            </span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
            {SITE_CONFIG.location} · IST (UTC+5:30)
          </span>
        </div>

        <motion.div
          initial={reduced ? false : { y: 14 }}
          animate={reduced || inView ? { y: 0 } : undefined}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-end md:pt-10"
        >
          <h2 className="text-[clamp(2.25rem,5.4vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
            <span className="block">Let&apos;s build something</span>
            <span className="mt-1 block">
              <span className="text-accent">worth shipping</span>
              <EightPointBurst className="ml-1.5 inline-block h-4 w-4 -translate-y-4 text-accent sm:h-5 sm:w-5 sm:-translate-y-6" />
            </span>
          </h2>

          <p className="max-w-sm border-l-2 border-foreground pl-4 text-sm leading-relaxed text-[#9E9A92] md:border-l-0 md:border-r-2 md:pl-0 md:pr-4 md:text-right">
            Open to software engineering roles, internships, and product
            collaborations. Reach out directly by email or leave a message
            below.
          </p>
        </motion.div>

        {/* Prominent Interactive Email Band */}
        <motion.div
          initial={reduced ? false : { y: 16 }}
          animate={reduced || inView ? { y: 0 } : undefined}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="mt-12 border border-border border-t-2 border-t-accent bg-surface p-6 sm:p-9 lg:mt-14 lg:p-11"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Direct Email
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Available for opportunities
            </span>
          </div>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <a
              href={`mailto:${SITE_CONFIG.links.email}`}
              className="group inline-block break-all text-[clamp(1.25rem,3.4vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-foreground transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:break-normal"
            >
              {SITE_CONFIG.links.email}
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-11 items-center gap-2.5 rounded-full bg-accent px-6 text-[13px] font-semibold text-accent-foreground transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${SITE_CONFIG.links.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-border-strong bg-background px-5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
              >
                <span>Open Mail App</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <span role="status" aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard." : ""}
          </span>
        </motion.div>

        {/* Asymmetric 12-col split: Channels Ledger (left 5) + Form (right 7) */}
        <div className="mt-12 grid gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 columns — Verified links & location */}
          <motion.div
            initial={reduced ? false : { y: 14 }}
            animate={reduced || inView ? { y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="flex flex-col gap-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                Profiles &amp; Channels
              </p>

              <ul className="mt-4 divide-y divide-border border-y border-border">
                {channels.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group flex items-center justify-between gap-4 py-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <div className="flex min-w-0 items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1">
                          <span className="font-mono text-[10px] text-subtle transition-colors duration-200 group-hover:text-accent">
                            {item.index}
                          </span>
                          <Icon
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-foreground">
                              {item.label}
                            </p>
                            <p className="truncate font-mono text-[11px] text-subtle">
                              {item.handle}
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  );
                })}

                <li>
                  <a
                    href={SITE_CONFIG.links.resume}
                    download="Ujjwal-Shukla-Resume.pdf"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <div className="flex items-center gap-3.5 transition-transform duration-200 group-hover:translate-x-1">
                      <span className="font-mono text-[10px] text-subtle transition-colors duration-200 group-hover:text-accent">
                        05
                      </span>
                      <Download
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-muted-foreground transition-colors duration-200 group-hover:text-accent"
                      />
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Résumé
                        </p>
                        <p className="font-mono text-[11px] text-subtle">
                          Download PDF
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight className="h-4 w-4 shrink-0 text-subtle transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-l-2 border-border-strong pl-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-subtle">
                Based In
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm font-medium text-foreground">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {SITE_CONFIG.location} · IST (UTC+5:30)
              </p>
            </div>
          </motion.div>

          {/* Right 7 columns — Direct Message Form */}
          <motion.div
            initial={reduced ? false : { y: 14 }}
            animate={reduced || inView ? { y: 0 } : undefined}
            transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="border border-border bg-surface p-6 sm:p-8 lg:col-span-7 lg:p-10"
          >
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
              <h3 className="text-lg font-semibold tracking-[-0.02em] text-foreground">
                Send a message
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                Direct Inquiry
              </span>
            </div>

            {status === "sent" ? (
              <div
                role="status"
                aria-live="polite"
                className="flex flex-col justify-center border border-accent bg-accent-muted p-7 sm:p-9"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-5 w-5" />
                </span>
                <h4 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-foreground">
                  Message sent.
                </h4>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Thanks for reaching out — I&apos;ll reply to the email address
                  you provided. For anything urgent, email me directly.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="rounded-full"
                    onClick={() => {
                      startedAtRef.current = Date.now();
                      setStatus("idle");
                    }}
                  >
                    Send another message
                  </Button>
                  <a
                    href={`mailto:${SITE_CONFIG.links.email}`}
                    className="link-underline text-xs text-muted-foreground hover:text-foreground"
                  >
                    {SITE_CONFIG.links.email}
                  </a>
                </div>
              </div>
            ) : (
              <Form {...form}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="relative space-y-5"
                >
                  <input
                    ref={honeypotRef}
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[9999px] top-auto h-0 w-0 opacity-0"
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Your name"
                              autoComplete="name"
                              maxLength={80}
                              required
                              aria-required="true"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@company.com"
                              autoComplete="email"
                              maxLength={160}
                              required
                              aria-required="true"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject (optional)</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Role, project or question"
                            maxLength={120}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="A few lines about the opportunity or idea…"
                            maxLength={3000}
                            required
                            aria-required="true"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Up to 3000 characters. Your email address is only used
                          to reply.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {formError ? (
                    <div
                      role="alert"
                      className="flex flex-col gap-2 border border-warning bg-warning-surface px-4 py-3 text-xs leading-relaxed text-warning"
                    >
                      <span>{formError}</span>
                      {showMailto ? (
                        <a
                          href={`mailto:${SITE_CONFIG.links.email}`}
                          className="link-underline w-fit font-medium text-foreground"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {SITE_CONFIG.links.email}
                        </a>
                      ) : null}
                    </div>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={
                        status === "submitting" || formState.isSubmitting
                      }
                      className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-accent px-6 text-[13px] font-semibold text-accent-foreground transition-colors duration-200 hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:pointer-events-none disabled:opacity-50"
                    >
                      {status === "submitting" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : null}
                      <span>
                        {status === "submitting" ? "Sending…" : "Send Message"}
                      </span>
                      {status !== "submitting" ? (
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      ) : null}
                    </button>

                    <p className="text-xs text-subtle">
                      Or write directly to{" "}
                      <a
                        href={`mailto:${SITE_CONFIG.links.email}`}
                        className="link-underline text-muted-foreground hover:text-foreground"
                      >
                        {SITE_CONFIG.links.email}
                      </a>
                    </p>
                  </div>
                </form>
              </Form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
