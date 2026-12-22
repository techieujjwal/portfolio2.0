import { NextResponse, type NextRequest } from "next/server";
import type { LeetCodeData } from "@/types";
import { checkRateLimit, getClientIp, rateLimitHeaders } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const LEETCODE_ENDPOINT = "https://leetcode.com/graphql";
const CACHE_TTL_MS = 30 * 60 * 1000;
const DEFAULT_USERNAME = process.env.LEETCODE_USERNAME || "ujjwal_LIET";

const PROFILE_QUERY = `
  query leetcodeProfile($username: String!, $year: Int) {
    matchedUser(username: $username) {
      username
      githubUrl
      profile {
        ranking
      }
      submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      activeBadge {
        displayName
        icon
      }
      userCalendar(year: $year) {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
  }
`;

interface RawDifficulty {
  difficulty: string;
  count: number;
  submissions: number;
}

interface RawResponse {
  data?: {
    matchedUser?: {
      username?: string;
      githubUrl?: string | null;
      profile?: { ranking?: number | null } | null;
      submitStatsGlobal?: { acSubmissionNum?: RawDifficulty[] } | null;
      activeBadge?: { displayName?: string; icon?: string } | null;
      userCalendar?: {
        activeYears?: number[];
        streak?: number;
        totalActiveDays?: number;
        submissionCalendar?: string;
      } | null;
    } | null;
  };
  errors?: { message?: string }[];
}

type CacheEntry = { data: LeetCodeData; expires: number };
const cache = new Map<string, CacheEntry>();
const MAX_CACHE_ENTRIES = 64;

function isSafeIconUrl(value: string) {
  return value.startsWith("https://") || value.startsWith("/");
}

function computeMaxStreak(days: Record<string, number>) {
  const dates = Object.keys(days)
    .filter((key) => days[key] > 0)
    .sort();
  let max = 0;
  let current = 0;
  let previous: number | null = null;

  for (const key of dates) {
    const time = Date.parse(`${key}T00:00:00Z`);
    if (Number.isNaN(time)) continue;

    if (previous !== null && time - previous === 86400000) {
      current += 1;
    } else {
      current = 1;
    }

    max = Math.max(max, current);
    previous = time;
  }

  return max;
}

function resolveYear(rawYear: string | null): number | null {
  if (!rawYear) return new Date().getFullYear();
  if (!/^\d{4}$/.test(rawYear)) return null;
  const year = Number(rawYear);
  const currentYear = new Date().getFullYear();
  if (year < 2000 || year > currentYear + 1) return null;
  return year;
}

export async function GET(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = await checkRateLimit("api", ip);
  const rlHeaders = rateLimitHeaders(limit);

  if (!limit.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429, headers: rlHeaders }
    );
  }

  const url = new URL(request.url);
  const year = resolveYear(url.searchParams.get("year"));

  if (year === null) {
    return NextResponse.json(
      { error: "Invalid year parameter." },
      { status: 400, headers: rlHeaders }
    );
  }

  const username = DEFAULT_USERNAME;
  const cacheKey = `${username}:${year}`;
  const cached = cache.get(cacheKey);

  if (cached && cached.expires > Date.now()) {
    return NextResponse.json(cached.data, {
      headers: {
        ...rlHeaders,
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
      },
    });
  }

  try {
    const response = await fetch(LEETCODE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/u/${username}/`,
        Origin: "https://leetcode.com",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
      },
      body: JSON.stringify({
        query: PROFILE_QUERY,
        variables: { username, year },
      }),
      signal: AbortSignal.timeout(9000),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`[leetcode] upstream responded with ${response.status}`);
      if (cached) {
        return NextResponse.json(cached.data, {
          headers: {
            ...rlHeaders,
            "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
            "X-Data-Stale": "true",
          },
        });
      }
      return NextResponse.json(
        { error: "LeetCode is not responding right now." },
        { status: 502, headers: rlHeaders }
      );
    }

    const payload = (await response.json()) as RawResponse;
    const user = payload.data?.matchedUser;

    if (!user) {
      const notFound = payload.errors?.some((item) =>
        /does not exist/i.test(item.message ?? "")
      );
      return NextResponse.json(
        {
          error: notFound
            ? "That LeetCode profile could not be found."
            : "Unable to load LeetCode stats right now.",
        },
        { status: notFound ? 404 : 502, headers: rlHeaders }
      );
    }

    const stats = user.submitStatsGlobal?.acSubmissionNum ?? [];
    const findStat = (difficulty: string) =>
      stats.find((item) => item.difficulty === difficulty);
    const all = findStat("All");
    const easy = findStat("Easy");
    const medium = findStat("Medium");
    const hard = findStat("Hard");

    const calendar = user.userCalendar;
    let rawDays: Record<string, unknown> = {};
    try {
      rawDays = JSON.parse(calendar?.submissionCalendar || "{}") as Record<
        string,
        unknown
      >;
    } catch {
      rawDays = {};
    }

    const days: Record<string, number> = {};
    for (const [timestamp, value] of Object.entries(rawDays)) {
      if (typeof value !== "number" || value <= 0) continue;
      const date = new Date(Number(timestamp) * 1000).toISOString().slice(0, 10);
      days[date] = (days[date] ?? 0) + value;
    }

    const data: LeetCodeData = {
      username: user.username ?? username,
      profileUrl: `https://leetcode.com/u/${username}/`,
      ranking: user.profile?.ranking ?? null,
      totalSolved: all?.count ?? 0,
      totalSubmissions: all?.submissions ?? 0,
      difficulty: {
        easy: { solved: easy?.count ?? 0, submissions: easy?.submissions ?? 0 },
        medium: {
          solved: medium?.count ?? 0,
          submissions: medium?.submissions ?? 0,
        },
        hard: { solved: hard?.count ?? 0, submissions: hard?.submissions ?? 0 },
      },
      activeYears: (calendar?.activeYears ?? [])
        .filter((value): value is number => Number.isInteger(value))
        .sort((a, b) => b - a),
      year,
      calendar: {
        year,
        activeDays: calendar?.totalActiveDays ?? Object.keys(days).length,
        streak: calendar?.streak ?? 0,
        maxStreak: computeMaxStreak(days),
        submissions: Object.values(days).reduce((sum, count) => sum + count, 0),
        days,
      },
      badge:
        user.activeBadge?.displayName &&
        user.activeBadge?.icon &&
        isSafeIconUrl(user.activeBadge.icon)
          ? {
              name: user.activeBadge.displayName,
              icon: user.activeBadge.icon,
            }
          : null,
    };

    if (cache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = cache.keys().next().value;
      if (oldestKey) cache.delete(oldestKey);
    }
    cache.set(cacheKey, { data, expires: Date.now() + CACHE_TTL_MS });

    return NextResponse.json(data, {
      headers: {
        ...rlHeaders,
        "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("[leetcode] request failed", error);
    if (cached) {
      return NextResponse.json(cached.data, {
        headers: {
          ...rlHeaders,
          "Cache-Control": "public, s-maxage=300, stale-while-revalidate=86400",
          "X-Data-Stale": "true",
        },
      });
    }
    return NextResponse.json(
      { error: "LeetCode data is temporarily unavailable." },
      { status: 503, headers: rlHeaders }
    );
  }
}
