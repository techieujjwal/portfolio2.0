import type { NextRequest } from "next/server";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitKind = "api" | "contact";

export interface RateLimitResult {
  success: boolean;
  limit: number;
  remaining: number;
  /** Unix timestamp in milliseconds when the window resets */
  reset: number;
}

const CONFIG: Record<
  RateLimitKind,
  { max: number; window: "1 m" | "10 m"; windowMs: number }
> = {
  // LeetCode data is cached upstream for 30 minutes; 40 requests/min per IP is generous.
  api: { max: 40, window: "1 m", windowMs: 60_000 },
  // Contact submissions: 3 messages per 10 minutes per IP.
  contact: { max: 3, window: "10 m", windowMs: 10 * 60_000 },
};

const hasUpstash = Boolean(
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
);

let warnedMissingUpstash = false;
let redis: Redis | null = null;
const limiters = new Map<RateLimitKind, Ratelimit>();

function getLimiter(kind: RateLimitKind) {
  if (!hasUpstash) {
    if (process.env.NODE_ENV === "production" && !warnedMissingUpstash) {
      warnedMissingUpstash = true;
      console.warn(
        "[rate-limit] UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN are not set; falling back to per-instance in-memory rate limiting."
      );
    }
    return null;
  }
  const existing = limiters.get(kind);
  if (existing) return existing;

  if (!redis) redis = Redis.fromEnv();
  const cfg = CONFIG[kind];
  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(cfg.max, cfg.window),
    prefix: `portfolio:ratelimit:${kind}`,
    analytics: false,
  });
  limiters.set(kind, limiter);
  return limiter;
}

// Local fallback used in development or when Upstash is not configured.
// It is per-instance only; configure UPSTASH_REDIS_REST_URL / TOKEN for
// distributed limits across serverless instances.
const memoryStore = new Map<string, { count: number; resetAt: number }>();
const MAX_KEYS = 2000;

function memoryLimit(
  key: string,
  max: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();

  if (memoryStore.size >= MAX_KEYS) {
    for (const [entryKey, entry] of memoryStore) {
      if (entry.resetAt <= now) memoryStore.delete(entryKey);
    }
    if (memoryStore.size >= MAX_KEYS) memoryStore.clear();
  }

  const existing = memoryStore.get(key);
  const entry =
    existing && existing.resetAt > now
      ? existing
      : { count: 0, resetAt: now + windowMs };

  entry.count += 1;
  memoryStore.set(key, entry);

  return {
    success: entry.count <= max,
    limit: max,
    remaining: Math.max(max - entry.count, 0),
    reset: entry.resetAt,
  };
}

/**
 * Check the rate limit for an identifier (usually a client IP).
 * Falls back to a local in-memory window if Upstash is unavailable, so
 * infrastructure errors never take the endpoint down or disable limits.
 */
export async function checkRateLimit(
  kind: RateLimitKind,
  identifier: string
): Promise<RateLimitResult> {
  const cfg = CONFIG[kind];
  const limiter = getLimiter(kind);

  if (limiter) {
    try {
      const result = await limiter.limit(identifier);
      return {
        success: result.success,
        limit: result.limit,
        remaining: result.remaining,
        reset:
          typeof result.reset === "number" ? result.reset : Date.now() + cfg.windowMs,
      };
    } catch (error) {
      console.error("[rate-limit] Upstash unavailable, using local fallback", error);
    }
  }

  return memoryLimit(`${kind}:${identifier}`, cfg.max, cfg.windowMs);
}

function isIp(value: string) {
  return /^[0-9a-fA-F:.]{2,45}$/.test(value);
}

/**
 * Resolve the client IP from platform-controlled headers. Arbitrary
 * client-supplied X-Forwarded-For entries are never trusted; we only use
 * headers injected by the hosting proxy / the right-most proxy hop.
 */
export function getClientIp(request: NextRequest): string {
  const headers = request.headers;

  for (const name of [
    "x-vercel-forwarded-for",
    "x-real-ip",
    "cf-connecting-ip",
  ]) {
    const value = headers.get(name)?.split(",")[0]?.trim();
    if (value && isIp(value)) return value;
  }

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const hops = forwarded
      .split(",")
      .map((hop) => hop.trim())
      .filter(Boolean);
    const last = hops[hops.length - 1];
    if (last && isIp(last)) return last;
  }

  return "unknown";
}

export function rateLimitHeaders(
  result: RateLimitResult,
  extra?: Record<string, string>
): HeadersInit {
  const headers: Record<string, string> = {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.ceil(result.reset / 1000)),
    ...extra,
  };
  if (!result.success) {
    headers["Retry-After"] = String(
      Math.max(1, Math.ceil((result.reset - Date.now()) / 1000))
    );
  }
  return headers;
}
