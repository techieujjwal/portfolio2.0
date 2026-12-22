"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowUpRight, RefreshCw } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import type { LeetCodeData } from "@/types";
import { SITE_CONFIG } from "@/lib/constants";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Reveal } from "@/components/animations/reveal";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

const WEEKDAYS = ["", "Mon", "", "Wed", "", "Fri", ""];

/*
 * Perceptually spaced solid luminance scale in the electric vermilion family.
 * Every cell is 100% opaque solid hex — zero transparency mixing or gradients.
 */
const CELL_COLORS = [
  "#232622",
  "#542419",
  "#8C321D",
  "#C93F21",
  "#FF4D24",
];

interface CalendarCell {
  date: Date;
  key: string;
  count: number;
  inYear: boolean;
}

interface CalendarWeek {
  days: CalendarCell[];
}

interface TooltipState {
  x: number;
  y: number;
  date: Date;
  count: number;
}

function levelFor(count: number) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 5) return 2;
  if (count <= 9) return 3;
  return 4;
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function buildWeeks(
  year: number,
  submissionDays: Record<string, number>
): CalendarWeek[] {
  const start = new Date(Date.UTC(year, 0, 1));
  const end = new Date(Date.UTC(year, 11, 31));
  const gridStart = new Date(start);
  gridStart.setUTCDate(start.getUTCDate() - start.getUTCDay());

  const weeks: CalendarWeek[] = [];
  const cursor = new Date(gridStart);

  while (cursor <= end) {
    const days: CalendarCell[] = [];
    for (let i = 0; i < 7; i += 1) {
      const date = new Date(cursor);
      const key = date.toISOString().slice(0, 10);
      const inYear = date.getUTCFullYear() === year;
      days.push({
        date,
        key,
        count: inYear ? submissionDays[key] ?? 0 : 0,
        inYear,
      });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    weeks.push({ days });
  }

  return weeks;
}

function monthLabelForWeek(week: CalendarWeek, weekIndex: number) {
  if (weekIndex === 0) {
    const first = week.days.find((day) => day.inYear);
    return first ? MONTHS[first.date.getUTCMonth()] : null;
  }
  const firstOfMonth = week.days.find(
    (day) => day.inYear && day.date.getUTCDate() === 1
  );
  return firstOfMonth ? MONTHS[firstOfMonth.date.getUTCMonth()] : null;
}

function LeetCodeSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="space-y-5"
    >
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-sm border border-border bg-background p-6 md:p-7 lg:col-span-7">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="mt-4 h-16 w-40" />
        </div>
        <div className="grid grid-cols-3 gap-3 lg:col-span-5">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      </div>
      <div className="rounded-sm border border-border bg-background p-6 md:p-7">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-40" />
          <Skeleton className="h-6 w-16" />
        </div>
        <Skeleton className="mt-8 h-[140px]" />
        <span className="sr-only">Loading live LeetCode statistics…</span>
      </div>
    </div>
  );
}

function ErrorState({
  message,
  profileUrl,
  onRetry,
}: {
  message: string;
  profileUrl: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="rounded-sm border border-border bg-background px-6 py-12 text-center"
    >
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-sm border border-destructive bg-destructive-surface text-destructive">
        <AlertCircle className="h-5 w-5" />
      </span>
      <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
        Live LeetCode stats are unavailable
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {message}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button type="button" size="sm" onClick={onRetry}>
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </Button>
        <Button asChild variant="secondary" size="sm">
          <Link href={profileUrl} target="_blank" rel="noopener noreferrer">
            Open LeetCode profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Button>
      </div>
    </div>
  );
}

function MiniStat({
  label,
  value,
  suffix,
}: {
  label: string;
  value: number;
  suffix?: string;
}) {
  return (
    <div className="rounded-sm border border-border bg-background p-4">
      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-subtle">
        {label}
      </p>
      <p className="mt-2 font-mono text-2xl font-medium tabular-nums tracking-[-0.03em] text-foreground">
        <AnimatedNumber value={value} />
        {suffix ? (
          <span className="ml-0.5 text-sm font-normal text-muted-foreground">
            {suffix}
          </span>
        ) : null}
      </p>
    </div>
  );
}

export function LeetCodeSection() {
  const [data, setData] = useState<LeetCodeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [selectedDay, setSelectedDay] = useState<{ date: Date; count: number } | null>(null);
  const calendarScrollRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const load = useCallback(async (selectedYear?: number) => {
    setLoading(true);
    setError(null);
    try {
      const query = selectedYear ? `?year=${selectedYear}` : "";
      const response = await fetch(`/api/leetcode${query}`, {
        headers: { Accept: "application/json" },
      });
      const payload = (await response.json().catch(() => null)) as
        | LeetCodeData
        | { error?: string }
        | null;

      if (!response.ok || !payload || "error" in payload) {
        throw new Error(
          (payload && "error" in payload && payload.error) ||
            "The LeetCode API did not return usable data."
        );
      }

      setData(payload as LeetCodeData);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Live LeetCode data is unavailable right now."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const el = calendarScrollRef.current;
    if (!data || !el) return;
    if (window.innerWidth < 1024) {
      el.scrollLeft = el.scrollWidth;
    }
  }, [data]);

  const weeks = useMemo(
    () => (data ? buildWeeks(data.calendar.year, data.calendar.days) : []),
    [data]
  );
  const monthLabels = useMemo(
    () => weeks.map((week, index) => monthLabelForWeek(week, index)),
    [weeks]
  );

  const peakDay = useMemo(() => {
    if (!data) return null;
    let bestKey = "";
    let bestCount = 0;
    for (const [key, count] of Object.entries(data.calendar.days)) {
      if (count > bestCount) {
        bestKey = key;
        bestCount = count;
      }
    }
    return bestKey
      ? { date: new Date(`${bestKey}T00:00:00Z`), count: bestCount }
      : null;
  }, [data]);

  const profileUrl = data?.profileUrl ?? SITE_CONFIG.links.leetcode;
  const username = data?.username ?? SITE_CONFIG.links.leetcodeUsername;

  const difficulty = data
    ? [
        { label: "Easy", color: "#F2EFE6", ...data.difficulty.easy },
        { label: "Medium", color: "#B9B6AD", ...data.difficulty.medium },
        { label: "Hard", color: "#FF4D24", ...data.difficulty.hard },
      ]
    : [];

  const showTooltip = (event: React.MouseEvent, cell: CalendarCell) => {
    if (!cell.inYear) return;
    setSelectedDay({ date: cell.date, count: cell.count });
    setTooltip({
      x: event.clientX,
      y: event.clientY,
      date: cell.date,
      count: cell.count,
    });
  };

  const handleYear = (year: number) => {
    if (!data || year === data.year || loading) return;
    void load(year);
  };

  return (
    <section
      id="leetcode"
      className="relative scroll-mt-20 border-y border-border bg-surface py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
            <span className="text-[14px] font-normal tracking-[-0.01em] text-[#C8C3B8] sm:text-[15px]">
              LeetCode
            </span>
          </div>
          <Link
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[11px] text-foreground transition-colors hover:text-accent"
          >
            <SiLeetcode className="h-3.5 w-3.5 text-accent" />
            <span>@{username}</span>
            <ArrowUpRight className="h-3 w-3 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-6 pt-8 md:flex-row md:items-end md:pt-10">
          <h2 className="text-[clamp(2.2rem,5.2vw,4.15rem)] font-bold leading-[0.98] tracking-[-0.04em] text-foreground">
            <span className="block">Consistency,</span>
            <span className="mt-1 block text-accent">compiled.</span>
          </h2>

          <p className="max-w-sm border-l-2 border-foreground pl-4 text-sm leading-relaxed text-[#9E9A92] md:border-l-0 md:border-r-2 md:pl-0 md:pr-4 md:text-right">
            Live problem counts and submission history pulled directly from
            LeetCode.
          </p>
        </div>

        <div className="mt-12">
          {loading && !data ? <LeetCodeSkeleton /> : null}

          {error && !data ? (
            <ErrorState
              message={error}
              profileUrl={profileUrl}
              onRetry={() => void load()}
            />
          ) : null}

          {data ? (
            <div className="space-y-4">
              {error ? (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-warning bg-warning-surface px-4 py-3 text-xs text-warning"
                >
                  <span>{error}</span>
                  <button
                    type="button"
                    onClick={() => void load(data.year)}
                    className="font-mono uppercase tracking-[0.14em] underline underline-offset-4"
                  >
                    Retry
                  </button>
                </div>
              ) : null}

              <div className="space-y-5">
                <div className="grid gap-4 lg:grid-cols-12">
                  <Reveal className="lg:col-span-7">
                    <div className="flex h-full flex-col justify-between rounded-sm border border-border border-t-2 border-t-accent bg-background p-6 md:p-7">
                      <div className="flex flex-wrap items-end justify-between gap-6">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                            Total solved
                          </p>
                          <p className="mt-2 text-5xl font-bold leading-none tracking-[-0.045em] text-foreground md:text-6xl">
                            <AnimatedNumber value={data.totalSolved} />
                          </p>
                          <p className="mt-2.5 text-sm text-muted-foreground">
                            {data.totalSubmissions} accepted submissions
                          </p>
                        </div>

                        <div className="grid grid-cols-3 gap-6 border-t border-border pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                          {difficulty.map((item) => (
                            <div key={item.label}>
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-2 w-2 shrink-0"
                                  style={{ backgroundColor: item.color }}
                                />
                                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                                  {item.label}
                                </span>
                              </div>
                              <p className="mt-2 font-mono text-2xl font-medium tabular-nums tracking-[-0.03em] text-foreground">
                                <AnimatedNumber value={item.solved} />
                              </p>
                              <p className="mt-0.5 text-[10px] text-subtle">
                                {item.submissions} acc.
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={0.05} className="lg:col-span-5">
                    <div className="grid h-full grid-cols-3 gap-3">
                      <MiniStat
                        label="Current streak"
                        value={data.calendar.streak}
                        suffix="d"
                      />
                      <MiniStat
                        label="Max streak"
                        value={data.calendar.maxStreak}
                        suffix="d"
                      />
                      <MiniStat
                        label="Active days"
                        value={data.calendar.activeDays}
                      />
                    </div>
                  </Reveal>
                </div>

                <Reveal delay={0.08} className="min-w-0">
                  <div className="flex min-w-0 flex-col justify-between rounded-sm border border-border bg-background p-5 md:p-7">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-subtle">
                            Submission calendar
                          </p>
                          <p className="mt-1.5 text-sm text-muted-foreground">
                            {data.calendar.activeDays} active days ·{" "}
                            {data.calendar.submissions} submissions in {data.year}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          {data.badge ? (
                            <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-accent sm:inline">
                              {data.badge.name}
                            </span>
                          ) : null}

                          {data.activeYears.length > 1 ? (
                            <div
                              role="group"
                              aria-label="Select submission year"
                              className="flex items-center rounded-sm border border-border bg-surface p-0.5"
                            >
                              {data.activeYears.map((yearOption) => (
                                <button
                                  key={yearOption}
                                  type="button"
                                  onClick={() => handleYear(yearOption)}
                                  aria-pressed={data.year === yearOption}
                                  disabled={loading}
                                  className={cn(
                                    "min-h-10 min-w-[44px] rounded-sm px-2.5 py-1 font-mono text-[10px] transition-colors disabled:opacity-60 sm:min-h-8 sm:min-w-0",
                                    data.year === yearOption
                                      ? "bg-accent font-bold text-accent-foreground"
                                      : "text-muted-foreground hover:text-foreground"
                                  )}
                                >
                                  {yearOption}
                                </button>
                              ))}
                            </div>
                          ) : (
                            <span className="rounded-sm border border-border bg-surface px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
                              {data.year}
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        className={cn(
                          "mt-6 transition-opacity duration-200",
                          loading && data ? "opacity-60" : "opacity-100"
                        )}
                      >
                        <div
                          ref={calendarScrollRef}
                          className="hide-scrollbar overflow-x-auto pb-3"
                        >
                          <div className="mx-auto min-w-max lg:w-full">
                            <div className="flex gap-[3px] pl-[28px] lg:gap-[4px] lg:pl-[30px]">
                              {weeks.map((_, weekIndex) => (
                                <div
                                  key={weekIndex}
                                  className="relative h-4 w-[11px] lg:h-4 lg:flex-1 lg:min-w-[12px]"
                                >
                                  {monthLabels[weekIndex] ? (
                                    <span className="absolute left-0 top-0 whitespace-nowrap font-mono text-[9px] uppercase tracking-wider text-subtle">
                                      {monthLabels[weekIndex]}
                                    </span>
                                  ) : null}
                                </div>
                              ))}
                            </div>

                            <div className="mt-1 flex gap-[3px] lg:gap-[4px]">
                              <div className="mr-3 flex flex-col gap-[3px] lg:gap-[4px]">
                                {WEEKDAYS.map((label, index) => (
                                  <span
                                    key={index}
                                    className="flex h-[11px] w-3 items-center font-mono text-[9px] text-subtle lg:h-[13px]"
                                  >
                                    {label}
                                  </span>
                                ))}
                              </div>

                              {weeks.map((week, weekIndex) => (
                                <motion.div
                                  key={`${data.year}-${weekIndex}`}
                                  initial={
                                    reduced ? false : { opacity: 0, y: 3 }
                                  }
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.25,
                                    delay: Math.min(weekIndex * 0.004, 0.2),
                                    ease: EASE_OUT_EXPO,
                                  }}
                                  className="flex flex-col gap-[3px] lg:flex-1 lg:gap-[4px]"
                                >
                                  {week.days.map((cell) => {
                                    if (!cell.inYear) {
                                      return (
                                        <span
                                          key={cell.key}
                                          aria-hidden="true"
                                          className="h-[11px] w-[11px] lg:h-[13px] lg:w-full"
                                        />
                                      );
                                    }

                                    const level = levelFor(cell.count);
                                    const label = `${formatDate(cell.date)}: ${
                                      cell.count === 0
                                        ? "no submissions"
                                        : `${cell.count} submission${
                                            cell.count === 1 ? "" : "s"
                                          }`
                                    }`;

                                    return (
                                      <button
                                        key={cell.key}
                                        type="button"
                                        aria-label={label}
                                        onMouseEnter={(event) =>
                                          showTooltip(event, cell)
                                        }
                                        onMouseLeave={() => setTooltip(null)}
                                        onFocus={() =>
                                          setSelectedDay({
                                            date: cell.date,
                                            count: cell.count,
                                          })
                                        }
                                        onClick={() =>
                                          setSelectedDay({
                                            date: cell.date,
                                            count: cell.count,
                                          })
                                        }
                                        className="h-[11px] w-[11px] rounded-[1px] border border-transparent transition-colors duration-100 hover:border-foreground focus-visible:border-foreground focus-visible:outline-none lg:h-[13px] lg:w-full"
                                        style={{
                                          backgroundColor: CELL_COLORS[level],
                                        }}
                                      />
                                    );
                                  })}
                                </motion.div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                          {selectedDay
                            ? `${formatDate(selectedDay.date)}: ${selectedDay.count} submission${selectedDay.count === 1 ? "" : "s"}`
                            : peakDay
                              ? `Peak: ${peakDay.count} on ${peakDay.date.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" })}`
                              : `${data.calendar.streak}d streak · max ${data.calendar.maxStreak}d`}
                        </p>
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-subtle">
                          Less
                          {CELL_COLORS.map((color, index) => (
                            <span
                              key={index}
                              className="h-[11px] w-[11px] rounded-[1px]"
                              style={{ backgroundColor: color }}
                            />
                          ))}
                          More
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                          Source: LeetCode GraphQL · cached 30 min
                        </span>
                        <Link
                          href={profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline text-muted-foreground hover:text-foreground"
                        >
                          View profile <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {tooltip
        ? createPortal(
            <div
              role="tooltip"
              className="pointer-events-none fixed z-[9990] -translate-x-1/2 -translate-y-full"
              style={{ left: tooltip.x, top: tooltip.y - 10 }}
            >
              <div className="rounded-sm border border-border-strong bg-surface-2 px-3 py-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {formatDate(tooltip.date)}
                </p>
                <p className="mt-0.5 text-sm font-semibold text-foreground">
                  {tooltip.count === 0
                    ? "No submissions"
                    : `${tooltip.count} submission${
                        tooltip.count === 1 ? "" : "s"
                      }`}
                </p>
              </div>
            </div>,
            document.body
          )
        : null}
    </section>
  );
}
