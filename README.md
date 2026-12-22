# Ujjwal Shukla — Portfolio

Personal portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui (Radix primitives), and Framer Motion.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` — start the development server
- `npm run type-check` — run TypeScript (`tsc --noEmit`)
- `npm run lint` — run ESLint
- `npm run build` — production build
- `npm run start` — run the production build locally

## Environment variables

All environment variables are server-only and documented in [`.env.example`](./.env.example):

| Variable | Required for | Notes |
| --- | --- | --- |
| `RESEND_API_KEY` | `POST /api/contact` email delivery | Without it, the contact API returns HTTP `503` with a safe mailto fallback. |
| `CONTACT_TO_EMAIL` | Contact destination email | Defaults to `SITE_CONFIG.links.email`. |
| `CONTACT_FROM_EMAIL` | Verified Resend sender | Defaults to `Portfolio Contact <onboarding@resend.dev>`. |
| `UPSTASH_REDIS_REST_URL` | Distributed rate limiting | Used with `@upstash/ratelimit` across multi-instance / serverless deploys. |
| `UPSTASH_REDIS_REST_TOKEN` | Distributed rate limiting | Falls back to per-instance in-memory limiting if unset or unreachable. |
| `LEETCODE_USERNAME` | `GET /api/leetcode` | Defaults to `ujjwal_LIET`. |

## Security & production notes

- **Security headers**: configured in `next.config.ts` (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, HSTS in production).
- **Content Security Policy**: generated per request with a cryptographic nonce in `src/middleware.ts` for page routes.
- **Rate limiting**: `src/lib/rate-limit.ts` enforces sliding-window limits (40 req/min on `/api/leetcode`, 3 req/10 min on `/api/contact`), returning HTTP `429` with `Retry-After` and `X-RateLimit-*` headers.
- **Contact form validation**: shared Zod schema (`src/lib/validations/contact.ts`), UTF-8 payload byte limit (`16 KB`), same-origin check, honeypot field, and minimum submit-time bot signal.
- **Error boundaries**: `src/app/error.tsx`, `src/app/global-error.tsx`, `src/app/not-found.tsx`, and route-level `loading.tsx` skeletons.
