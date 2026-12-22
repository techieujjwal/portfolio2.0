# PORTFOLIO EXCELLENCE AUDIT

**Target:** `Ujjwal Shukla — Developer Portfolio` (`http://localhost:3000`, canonical `https://ujjwalportfolio2.vercel.app`)  
**Audit Date:** December 22, 2026  
**Scope:** Read-only diagnostic audit across visual design, content accuracy, project credibility, multi-persona UX, accessibility, SEO, performance, security configuration, and code hygiene. No source files were modified for this phase.

---

## Executive Summary & Method

This audit combines:
1. Direct inspection of all route, section, UI, style, data, SEO, API, and configuration files in `src/` and `public/`.
2. Automated verification of build/type/lint (`npm run type-check`, `npm run lint`, `npm run build`, `npm audit --omit=dev`, `npm outdated`), static pattern scans (zero gradients confirmed), WCAG 2.1 contrast math, natural asset dimensions, and external project/GitHub URL checks.
3. Live browser inspection across `/` (`1440×900`, `1024×768`, `768×1024`, `390×844`, `320×680`) and sub-routes (`/projects`, `/about`, `/experience`, `/does-not-exist`).

**Key Baseline Passing Signals:**
- Zero horizontal overflow (`scrollWidth <= innerWidth`) across all 5 tested viewports on `/`, `/projects`, `/about`, and `/experience`.
- Zero CSS/Tailwind gradients anywhere in `src/`.
- `npm run type-check`, `npm run lint`, `npm run build`, and `npm audit --omit=dev` (`0` vulnerabilities) all pass cleanly.
- Solid security headers, custom `404`/`error` boundaries, Zod validation, and rate limiting are active on `/api/contact` and `/api/leetcode`.

**Inspection Limits (Honestly Noted):**
- Programmatic `PerformanceObserver` (exact LCP/CLS numbers), runtime `getComputedStyle` verification, and automated `prefers-reduced-motion` emulation were unsupported in the `webview_browser` runner; visual contrast was mathematically calculated from hex tokens in `src/app/globals.css`, and animations/reduced-motion rules were verified in source code.
- `https://linkedin.com/in/ujjwal-shukla88821` blocks unauthenticated profile body scraping, so LinkedIn copy requires your manual check while logged in.

---

# PART A — VERIFIED ISSUES

Issues below are directly observed in code, asset measurements, live responses, or rendered browser states.

---

## A1. Content, Data & Project Credibility Defects

### 1. SyncVerse Technical Stack Contradicts GitHub Repository & README
- **Section / File:** `FeaturedProjects`, `/projects` — [`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts#L76-L94) vs. live GitHub repo [`techieujjwal/syncVerse01`](https://github.com/techieujjwal/syncVerse01)
- **Why it matters:** `src/data/projects.ts` states SyncVerse is a `"Next.js full-stack app"` with `"Gemini API integration behind server-side routes"` and lists `Next.js` first in `technologies`. However, `syncVerse01/README.md` explicitly states it is **Built with Vite + React 18 + TypeScript + Tailwind CSS + shadcn/ui on a Supabase backend (Auth, Postgres, Edge Functions)** using `VITE_*` client env vars and Supabase Edge Functions (`generate-roadmap`, `gemini-explainer`), with no Next.js routes. A technical interviewer checking the repo immediately catches this mismatch, undermining credibility.
- **Severity:** **Critical**
- **Recommended fix:** Update SyncVerse's `architecture`, `contributions`, and `technologies` in `src/data/projects.ts` to accurately state **React 18, Vite, TypeScript, Tailwind CSS, shadcn/ui, Supabase (Auth, PostgreSQL, Edge Functions), and Gemini API**.
- **Estimated effort:** 15 minutes.

### 2. SyncVerse Live Demo Returns HTTP 429 Challenge on Automated / Link-Preview Requests
- **Section / File:** `FeaturedProjects`, `/projects` — `https://sync-verse01.vercel.app` ([`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts#L97-L100))
- **Why it matters:** Fetching `https://sync-verse01.vercel.app` returns `429` with `x-vercel-mitigated: challenge` (Vercel Attack Challenge / bot mitigation). While human browsers may pass after a challenge screen, link checkers, Slack/LinkedIn unfurlers, and automated recruiter tools treat it as broken or throttled.
- **Severity:** **High**
- **Recommended fix:** Inspect Security / Attack Challenge Mode settings in the Vercel dashboard for `sync-verse01` and ensure standard GET page requests are not gated behind a 429 challenge unless required.
- **Estimated effort:** 15 minutes (external Vercel config).

### 3. Drishti "Live" Link Serves Raw Health-Check JSON Instead of a Web UI
- **Section / File:** `FeaturedProjects`, `/projects` — `https://sih-2026-api.vercel.app` ([`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts#L59-L65))
- **Why it matters:** Drishti is presented as the #1 Lead Exhibition with a full dashboard screenshot (`drishti.webp`), yet clicking the primary CTA (`API deployment`) opens raw JSON (`{"message":"SIH 2026 API is running successfully! 🚀","version":"v1","database":true,"status":"healthy"}`). Recruiters expecting to try the dashboard experience confusion when landing on an API JSON string.
- **Severity:** **High**
- **Recommended fix:** Either deploy the `apps/web` Next.js frontend and link to it as the primary `Live app` alongside an explicit `API status` link, or explicitly clarify on the card CTA/caption that the web frontend (`apps/web`) runs locally via embedded PostgreSQL (`docs/SOURCE-FEASIBILITY.md`) while `sih-2026-api.vercel.app` is the Express API endpoint.
- **Estimated effort:** 30 minutes (copy clarification) to 2–3 hours (deploying web frontend or adding a dedicated `/projects/drishti` walkthrough).

### 4. Hero Stats vs. StatsStrip Project Count Mismatch (`5+` vs. `06`) & Redundant Back-to-Back Stats
- **Section / File:** [`src/components/sections/hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx#L42-L46) & [`src/components/home/stats-strip.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/stats-strip.tsx#L7-L16)
- **Why it matters:** Hero displays `5+ Projects` and `2+ Hackathons`, and immediately below the fold (literally adjacent in the scroll flow) `StatsStrip` displays `06 Projects shipped`, `05 Roles & internships`, `02 Top 15 finishes`, and `03 Certifications`. Having two consecutive statistics rows with mismatched formatting (`5+` vs `06`) and overlapping metrics (`Hackathons` vs `Top 15 finishes`) creates visual redundancy and numeric inconsistency. Additionally, `"1+ Years Experience"` in Hero sits awkwardly alongside `Jul 2025` earliest dated role and `Jul 2026 — Present` Consultiquo tenure depending on when the visitor evaluates it.
- **Severity:** **High**
- **Recommended fix:** Consolidate or differentiate the two stats blocks (either align `heroStats` cleanly to verified counts matching `StatsStrip`, e.g., `6 Shipped Projects`, or remove the duplicate overlap between `Hero` and `StatsStrip` so `StatsStrip` carries distinct, non-duplicated metrics).
- **Estimated effort:** 30 minutes.

### 5. `AnimatedNumber` Scroll-Triggered Count-Up Causes Mismatched Live Numbers Mid-Scroll
- **Section / File:** [`src/components/ui/animated-number.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/animated-number.tsx#L20-L45), [`src/components/home/stats-strip.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/stats-strip.tsx#L35), [`src/components/sections/leetcode.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/leetcode.tsx#L380-L427)
- **Why it matters:** In live browser testing on `/`, scrolling into `StatsStrip` and `#leetcode` showed mid-animation numbers (`04 Roles & internships` instead of `05`; LeetCode `171` / `115` solved, `50d` / `33d` streak, `87` / `58` active days) **at the same moment** the static LeetCode calendar subtitle below rendered `90 active days · 411 submissions`. Because `AnimatedNumber` uses per-element `useInView` with `margin: "-40px"` and starts from `65%` of `value`, numbers in different rows animate out of sync with static text on screen.
- **Severity:** **Medium**
- **Recommended fix:** Render authoritative live figures immediately without misleading mid-count discrepancies (especially for LeetCode stats where a sibling string already shows the exact `activeDays`), or shorten `duration` and trigger off a shared parent section `inView`.
- **Estimated effort:** 20 minutes.

### 6. Stale `"LetsUpgrade"` Entry Remaining in Source Data + Duplicated Exclusion Filter
- **Section / File:** [`src/data/experience.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/experience.ts#L74-L88), [`src/components/sections/experience.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/experience.tsx#L170), [`src/components/home/stats-strip.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/stats-strip.tsx#L10)
- **Why it matters:** Following your instruction to omit LetsUpgrade from Experience, both `experience.tsx` and `stats-strip.tsx` manually filter `item.id !== "letsupgrade"`, yet the entry still remains inside `experienceData`. Any new consumer (such as JSON-LD or a future page) importing `experienceData` would accidentally re-introduce it.
- **Severity:** **Medium**
- **Recommended fix:** Remove the `"letsupgrade"` object directly from `experienceData` in `src/data/experience.ts` (once confirmed you no longer want it anywhere in code) and drop the duplicated `.filter()` workarounds.
- **Estimated effort:** 5 minutes.

### 7. Achievements & Certifications Lack Issuing Organizations, Proof Links, and Context
- **Section / File:** `Achievements` — [`src/data/achievements.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/achievements.ts#L11-L51) & [`src/components/sections/achievements.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/achievements.tsx#L101-L228)
- **Why it matters:**
  - `cert-cybersecurity` lists `organization: "Certification"` (not an issuing institution) and claims `"Verified certification..."` without any credential URL, verification ID, or certificate image.
  - `cert-azure` and `cert-ibm-ai` say `"Verified Microsoft Azure certification."` / `"Verified IBM Artificial Intelligence certification."` with zero credential link, exact course/exam name, or project linkage.
  - `Zero Day AI Hacking 2025` and `HackIndia 2025` descriptions essentially restate their title and ranking without noting what was built or what domain problem the team solved.
- **Severity:** **Medium**
- **Recommended fix:** Without inventing details, attach any genuine certificate verification URLs or PDF/image proofs you hold; refine `cert-cybersecurity` wording so it does not claim `"Verified"` unless backed by a verifiable link/issuer, and align `"Certified"`/`"Completed"` copy honestly.
- **Estimated effort:** 30 minutes (once you supply verified credential URLs/details).

### 8. Portfolio vs. Resume (`public/resume/resume.pdf`) & GitHub Discrepancies
- **Section / File:** [`public/resume/resume.pdf`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/public/resume/resume.pdf), [`src/data/experience.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/experience.ts), [`src/data/skills.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/skills.ts), [`src/data/achievements.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/achievements.ts)
- **Why it matters:** Recruiters downloading `resume.pdf` directly from the Hero/Navbar/Footer see concrete mismatches compared to the website:
  - **Experience:** `resume.pdf` lists only `Consultiquo` and `IBM Future Skills Program`, omitting `Coders Circle (Co-Founder)`, `Google (Student Ambassador)`, and `MakeIntern (App Development Intern)`.
  - **Skills:** Portfolio lists `C++` and `MySQL`; `resume.pdf` omits both.
  - **Education:** Portfolio specifies `Lloyd Institute of Engineering & Technology (AKTU)`; `resume.pdf` lists only `Dr. A.P.J. Abdul Kalam Technical University`.
  - **Certifications:** `resume.pdf` reads `IBM AI`; portfolio reads `IBM Artificial Intelligence`.
  - **GitHub (`techieujjwal`):** Profile `blog` URL is set to an email (`ujjwalshuklabtech24-28@liet.in`), `portfolio2.0` has `0`-byte remote README and `null` description, `SIH2026` and `syncVerse01` lack repo descriptions/topics, and `techieujjwal/README.md` says `"App Designing Internship at MakeIntern"`, duplicates the `Python` badge, and omits Consultiquo/IBM/Google/Drishti/SyncVerse.
- **Severity:** **High**
- **Recommended fix:** Sync `resume.pdf` (when you next update your PDF) and GitHub profile/repo metadata to present one unified, non-contradictory record across portfolio, resume, and GitHub.
- **Estimated effort:** 1–2 hours.

---

## A2. Visual, Responsive & Media Issues

### 9. Duplicated `profile.jpg` With Heavy CSS Upscaling in Hero (`1.55x`) & Forced Landscape Crop in About (`16:10`)
- **Section / File:** [`src/components/sections/hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx#L220-L228) & [`src/components/sections/about.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/about.tsx#L200-L221)
- **Why it matters:** `public/images/profile.jpg` has natural dimensions `1200×1600` (ratio `0.75`, `234.4 KB`). Hero applies `scale-[1.55]` on top of `object-cover` (zooming in via CSS GPU transform rather than a crisp cropped asset), and About reuses the exact same `3:4` portrait inside an `aspect-[16/10]` (`1.60`) horizontal container captioned `"Fig. 02 — Field Notes"`, cropping heavily across the vertical photo and repeating the only personal photo on the site.
- **Severity:** **Medium**
- **Recommended fix:** Export a dedicated, properly cropped Hero portrait asset (optimized WebP/AVIF at exact target crop without `scale-[1.55]`), and either use a distinct landscape/workspace/event photograph for About `Fig. 02` or reshape `Fig. 02`'s frame so a portrait isn't cropped awkwardly into `16:10`.
- **Estimated effort:** 30 minutes (once an alternate photo is chosen, or crop + WebP conversion).

### 10. Outdated, Low-Resolution `portfolio-v2.webp` Preview Image (`1024×488`)
- **Section / File:** `FeaturedProjects` (`03`), `/projects` — [`public/images/projects/portfolio-v2.webp`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/public/images/projects/portfolio-v2.webp) ([`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts#L167))
- **Why it matters:** `portfolio-v2.webp` is only `1024×488` (`8.4 KB`, significantly smaller than the `1600px` crisp screenshots for Drishti/SyncVerse/Community Dashboard) AND shows an outdated earlier version of Portfolio v2 rather than the current Obsidian & Vermilion site. Additionally, `drishti.webp` (white background), `syncverse.webp` (purple gradients), and `community.webp` (blue gradients with `2.5K+` / `98%` template hero) sit inside the strict solid-color `#101110` exhibition without an updated Portfolio v2 capture.
- **Severity:** **Medium**
- **Recommended fix:** Capture a crisp `1600×800` screenshot of the current `portfolio2.0` Hero to replace `portfolio-v2.webp`, matching the resolution and `2:1` framing of the other frames.
- **Estimated effort:** 15 minutes.

### 11. `#contact` Asymmetric Column Creates ~350px+ Empty Void on Desktop (`1440px` / `1024px`)
- **Section / File:** `Contact` — [`src/components/sections/contact.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/contact.tsx#L311-L398)
- **Why it matters:** At `1440×900`, the right-column form (`col-span-7`) is substantially taller than the left-column `Profiles & Channels` list + `Based In` footer note (`col-span-5`), leaving a large empty dark void beneath `Profiles & Channels` (`step_156_shot_3.png`). Note `justify-between` only pushes `Based In` to the bottom, creating an even larger gap *between* item `05 Résumé` and `Based In`.
- **Severity:** **Medium**
- **Recommended fix:** Remove `justify-between` so `Based In` flows at a consistent margin below the channels ledger (e.g., `mt-8`), or include concise availability/response-time notes or direct timezone/engagement scope in the left column without padding artificially.
- **Estimated effort:** 20 minutes.

### 12. Mobile LeetCode Heatmap Clips Jun–Dec Behind Horizontal Scrollbar (`390px` & `320px`)
- **Section / File:** `LeetCodeSection` — [`src/components/sections/leetcode.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/leetcode.tsx#L491-L574)
- **Why it matters:** On `390×844` and `320×680`, the 53-week calendar stays `767px` wide inside a `300.8px` (`390px`) container scrolled to January by default (`step_88_shot_3.png`). Visitors immediately see only Jan–May (which may be mostly empty in a given year) while recent activity (e.g. Jul–Dec) sits off-screen to the right unless manually scrolled.
- **Severity:** **Medium**
- **Recommended fix:** Scroll the container to the **most recent weeks (right edge)** on mount on narrow screens, add a subtle `"Scroll to view full year"` / active-months cue or default to a recent 26-week window toggle on mobile while preserving full-year scroll access.
- **Estimated effort:** 45 minutes.

### 13. Hero Tablet & Mobile Visual Regressions (`768px`, `390px`, `320px`) & Green Status Dot Outside Palette
- **Section / File:** [`src/components/sections/hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx#L171-L217), [`src/components/sections/contact.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/contact.tsx#L262)
- **Why it matters:**
  - At `768×1024`, `390×844`, and `320×680`, the `Available for opportunities` pill overlaps the top-right edge of the portrait frame, and the Hero portrait pushes `#hero` to `1,080px` tall on mobile (`390px`).
  - Both Hero and Contact use `bg-[#36C966]` green dots (`#36C966` is an undocumented off-palette hex not in the approved `#101110 / #F2EFE6 / #FF4D24 / #85857D / #1B1D1A` token system).
- **Severity:** **Low**
- **Recommended fix:** Replace `#36C966` with the established accent token `#FF4D24` (matching the Footer's square `bg-accent` status marker) or define an intentional semantic token in `globals.css`; adjust mobile pill positioning (`top-[4%]` / `static` alignment) so it does not crowd the portrait corner on `320px–390px`.
- **Estimated effort:** 25 minutes.

### 14. Sub-Page Double Top Padding (`176px–224px` Dead Top Gap)
- **Section / File:** [`src/app/(routes)/projects/page.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/(routes)/projects/page.tsx#L14) + [`src/components/sections/projects.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/projects.tsx#L225); [`src/app/(routes)/experience/page.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/(routes)/experience/page.tsx#L15) + [`src/components/sections/experience.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/experience.tsx#L181); [`src/app/(routes)/about/page.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/(routes)/about/page.tsx#L15) + [`src/components/sections/about.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/about.tsx#L87)
- **Why it matters:** All three route wrappers apply `pt-16 md:pt-20`, while the child section components *already* apply `pt-28 md:pt-36` (`Projects`) or `py-24 md:py-32` (`Experience`, `About`), stacking up to `224px` of top whitespace below the `72px` navbar on desktop (`step_156_shot_1.png`).
- **Severity:** **Medium**
- **Recommended fix:** Remove redundant `pt-16 md:pt-20` wrappers from the sub-page files (or parameterize top padding on the section components) so sub-page headers open cleanly below the fixed `72px` header.
- **Estimated effort:** 15 minutes.

### 15. Button Geometry & Sizing Inconsistency Across Pages
- **Section / File:** [`src/components/ui/button.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/button.tsx#L7) vs. raw `<button>`/`<Link>` pill CTAs in `hero.tsx`, `featured-projects.tsx`, `experience.tsx`, `about.tsx`, `contact.tsx`, `navbar.tsx`
- **Why it matters:** The homepage uses custom inline `rounded-full` pill buttons (`h-11` / `h-10`), while `/projects`, `/does-not-exist`, `error.tsx`, and `leetcode.tsx` use shadcn `<Button>` (`rounded-md`, `h-9` `36px` tall). Two button primitives exist side by side with conflicting border-radius (`rounded-full` vs `rounded-md`) and heights (`44px` vs `36px`).
- **Severity:** **Medium**
- **Recommended fix:** Unify button styling inside `src/components/ui/button.tsx` (adding a `pill` or editorial radius variant matching the site's design system) and reuse `<Button>` consistently across all sections and sub-pages.
- **Estimated effort:** 45 minutes.

---

## A3. UX & Navigation Friction

### 16. Navbar Link Order Does Not Match Homepage Section Scroll Order
- **Section / File:** [`src/lib/constants.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/lib/constants.ts#L21-L41) vs. [`src/app/page.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/page.tsx#L11-L25)
- **Why it matters:** `NAV_ITEMS` orders links as:  
  `Home -> About -> Projects -> Experience -> Skills -> Achievements -> LeetCode -> Contact`  
  while `src/app/page.tsx` renders sections as:  
  `Hero -> StatsStrip -> Projects -> LeetCode -> Experience -> Skills -> Achievements -> About -> Contact`.  
  Clicking `About` (2nd link in the header) jumps 7 sections down near the bottom of the page, while `LeetCode` (7th link) sits 2nd right after `Projects`. Even `HOME_SECTIONS` in `constants.ts` reflects the actual DOM order while `NAV_ITEMS` contradicts it.
- **Severity:** **High**
- **Recommended fix:** Align `NAV_ITEMS` order in `src/lib/constants.ts` to match the rendered homepage sequence (`Home -> Projects -> LeetCode -> Experience -> Skills -> Achievements -> About -> Contact`) — or reorder sections on `page.tsx` if `About` is intended second.
- **Estimated effort:** 5 minutes.

### 17. Auto-Hiding Header on Scroll Hides Navigation & `Download Resume` + Traps Keyboard Focus Off-Screen
- **Section / File:** [`src/components/layout/navbar.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/layout/navbar.tsx#L38-L43) and [`L115-L123`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/layout/navbar.tsx#L115-L123)
- **Why it matters:**
  1. On a `13,047px` (desktop) to `20,676px` (320px mobile) single-page flow, hiding `<header>` (`y: -80`) whenever scrolling down forces recruiters/interviewers to scroll up just to reach section jumps or `Download Resume`.
  2. Accessibility defect: When `hidden` is `true`, the header animates offscreen (`y: -80`) without `inert` or `onFocus` reveal (`focus-within` does not restore `hidden = false`). Tabbing backwards (`Shift+Tab`) into header links focuses invisible elements off the top of the viewport.
- **Severity:** **High**
- **Recommended fix:** Keep the slim `72px` header persistently pinned at top (solid `#101110` with `border-b border-border` — zero layout cost) or immediately reveal on `:focus-within` / `onFocus` if hide-on-scroll is retained.
- **Estimated effort:** 15 minutes.

### 18. Deep Technical Case Studies Missing for Featured Projects
- **Section / File:** `FeaturedProjects`, `/projects` — [`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts) & [`src/app/(routes)/projects/page.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/(routes)/projects/page.tsx)
- **Why it matters:** Technical interviewers evaluating engineering depth only see 3 short bullet points under `Architecture` and 3 under `Contributions` inside an accordion — no system diagram, database schema tradeoffs, API security/rate-limit design, or verified technical lessons. For Drishti (`SIH2026`), where the live URL only returns JSON, a dedicated walkthrough page would establish far more engineering credibility.
- **Severity:** **High**
- **Recommended fix:** Add `/projects/[id]` (or expandable structured case-study drawers/pages) for **Drishti**, **SyncVerse**, and **Community Dashboard** grounded strictly in real repository docs (e.g., Drishti's provenance tiers, `pg_trgm`/`tsvector` search, and citizen photo verification workflow; SyncVerse's Supabase RLS + Edge Function Gemini proxy architecture).
- **Estimated effort:** 3–4 hours.

### 19. Client-Side `PageLoader` Flash on Sub-Pages (`/experience`)
- **Section / File:** [`src/app/(routes)/experience/loading.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/(routes)/experience/loading.tsx), [`src/app/loading.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/loading.tsx), [`src/components/ui/page-loader.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/page-loader.tsx)
- **Why it matters:** During live navigation to `/experience` (a purely static data page with no async fetch!), Next.js briefly displayed a full-height `US LOADING` spinner before mounting the timeline.
- **Severity:** **Low**
- **Recommended fix:** Replace blocking spinners on static routes (`/about`, `/experience`, `/projects`) with lightweight skeleton placeholders matching page layout, or remove unnecessary `loading.tsx` files on routes that perform zero server data fetching.
- **Estimated effort:** 15 minutes.

---

## A4. Accessibility & Semantic HTML Defects

### 20. Invalid HTML Structure Inside `<dl>` Elements (`<p>` and `<span>` Direct Children of `<dl><div>`)
- **Section / File:** [`src/components/sections/hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx#L136-L162), [`src/components/home/stats-strip.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/stats-strip.tsx#L25-L48), [`src/components/sections/about.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/about.tsx#L228-L256)
- **Why it matters:** Per the HTML specification, `<div>` wrappers inside `<dl>` may only contain `<dt>` and `<dd>` elements. Putting `<p>` inside `Hero` and `StatsStrip` `<dl><div>`, or `<span>` duration inside `About`'s `"Currently"` `<dl><div>`, breaks valid HTML landmark/list semantics for assistive technologies. Also, `Hero` and `StatsStrip` use `<dt className="sr-only">` + `<dd>5+</dd>` + `<p>Projects</p>`, reading `"Projects 5+ Projects"` redundantly to screen readers.
- **Severity:** **Medium**
- **Recommended fix:** Convert `Hero` and `StatsStrip` stat rows to semantic `<ul>/<li>` (or place visible labels in `<dt>` and values in `<dd>` cleanly without extra `<p>` tags); wrap the duration in `About` inside `<dd>`.
- **Estimated effort:** 20 minutes.

### 21. Heading Hierarchy Collisions & Broken Level Order in Project Accordions
- **Section / File:** [`src/components/ui/accordion.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/accordion.tsx#L22), [`src/components/home/featured-projects.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/featured-projects.tsx#L85-L110), [`src/components/sections/projects.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/projects.tsx#L35-L55) & [`L182-L199`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/projects.tsx#L182-L199)
- **Why it matters:** `AccordionTrigger` uses `AccordionPrimitive.Header`, which renders an `<h3>` element by default:
  - In `FeaturedProjects` (`/`), `SyncVerse` and `Portfolio v2` use `<h3 class="flex"><button>Architecture & contributions</button></h3>` alongside the card's own `<h3>` title, and the Drishti block uses `<p>` for `"Architecture & Contributions"` (`L258`) while `SyncVerse`/`Portfolio v2` use `<h4>` inside an `<h3>` accordion header.
  - On `/projects`, the card title is `<h2>`, the `"DETAILS"` accordion button is `<h3>`, and `"ARCHITECTURE"` / `"KEY CONTRIBUTIONS"` inside the expanded content are **also `<h3>`** (sibling collision rather than `<h4>` inside the `<h3>` accordion).
- **Severity:** **Medium**
- **Recommended fix:** Support an optional `headingLevel` or `asChild`/non-heading wrapper in `AccordionTrigger` (or upgrade `ProjectDetails` subheadings on `/projects` to `<h4>` and keep project titles `<h3>` on `/` cleanly).
- **Estimated effort:** 20 minutes.

### 22. `"Skip to content"` Link Scrolls Without Moving Keyboard Focus (`#main` Missing `tabIndex={-1}`)
- **Section / File:** [`src/app/layout.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/layout.tsx#L54-L62)
- **Why it matters:** Pressing `Enter` on `"Skip to content"` updates the URL to `/#main` and jumps visually, but live keyboard testing showed `document.activeElement` became `null`/`body` rather than moving focus into `<main>`, forcing keyboard users to tab through earlier/unexpected stops.
- **Severity:** **Medium**
- **Recommended fix:** Add `tabIndex={-1}` and `focus:outline-none` on `<main id="main" tabIndex={-1} ...>` in `src/app/layout.tsx`.
- **Estimated effort:** 2 minutes.

### 23. LeetCode Calendar Tooltip Is Hover-Only (Inaccessible to Keyboard & Touch Users)
- **Section / File:** [`src/components/sections/leetcode.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/leetcode.tsx#L555-L642)
- **Why it matters:** Day cells are non-focusable `<span role="img" aria-label={label} onMouseEnter={...} onMouseLeave={...}>` elements. Keyboard-only and mobile touch users cannot trigger the custom `createPortal` tooltip to inspect daily submission counts. Meanwhile, `@radix-ui/react-tooltip` is already mounted globally via `<TooltipProvider>` in [`src/app/providers.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/providers.tsx#L11) with zero consumers!
- **Severity:** **Medium**
- **Recommended fix:** Make day cells focusable (e.g., `button` or `tabIndex={0}` with `onFocus`/`onBlur` + touch tap inspection showing a selected-day readout next to `Peak:` below the calendar) and remove the unused global `<TooltipProvider>` / `tooltip.tsx` if not needed elsewhere.
- **Estimated effort:** 35 minutes.

### 24. Undersized Touch Targets (`< 44px`) on Mobile (`390px` & `320px`)
- **Section / File:** [`src/components/layout/navbar.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/layout/navbar.tsx#L186) (`Open navigation menu`, `36×36px`), [`src/components/sections/hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx#L175) (`Scroll to explore work`, `36×36px`), [`src/components/home/featured-projects.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/featured-projects.tsx#L59) (`h-10` `40px` project CTAs), [`src/components/sections/projects.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/projects.tsx#L151-L163) (`size="sm"` `36px` buttons), [`src/components/sections/leetcode.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/leetcode.tsx#L467) (`26px` year selector buttons)
- **Why it matters:** Live audit counted **29 interactive controls under `44px` height at `390×844`** (`27` at `320×680`), violating WCAG 2.5.5 / mobile ergonomics for primary controls like the hamburger menu button (`36×36px`) and `/projects` `Live site`/`Code` buttons (`36px` tall).
- **Severity:** **Medium**
- **Recommended fix:** Raise primary mobile tap targets (`Open navigation menu`, `Scroll to explore`, `Button size="sm"` on mobile, year selector, accordion triggers) to at least `44×44px` hit area (via `min-h-11 min-w-11` or mobile padding).
- **Estimated effort:** 30 minutes.

### 25. WCAG AA Contrast Failure / Borderline Ratio on `--subtle` (`#85857D`) & `--accent-strong` (`#E63E17`)
- **Section / File:** [`src/app/globals.css`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/globals.css#L78-L80) and `text-subtle` (`9px–11px` labels across all sections + LeetCode `9px` labels + form placeholder text)
- **Why it matters:** Exact luminance math computed directly from `globals.css` hex values shows:
  - `--subtle` (`#85857D`) on `--surface-2` (`#232622`) = **`4.12:1`** (**FAILS WCAG AA 4.5:1** for small text).
  - `--subtle` (`#85857D`) on `--surface` (`#1B1D1A`) = **`4.57:1`** (barely above `4.5:1`, rendered at tiny `9px–11px` uppercase mono labels such as `StatsStrip` hints, `Skills` sublabels, `Contact` form labels/placeholders, and `Footer` links).
  - `--accent-strong` (`#E63E17`) on `--surface` (`#1B1D1A`) = **`4.09:1`** (fails AA normal text if ever used on `#1B1D1A`).
  - `--foreground` (`#F2EFE6`) on `--accent` (`#FF4D24`) = **`2.88:1`** (note: currently primary buttons correctly use `--accent-foreground: #101110` at `5.71:1`, so keep `#101110` text strictly enforced on `#FF4D24`).
- **Severity:** **Medium**
- **Recommended fix:** Brighten `--subtle` slightly within the same warm stone hue (e.g., `#94948B` or `#9B9A91`) so small `10px–11px` mono labels comfortably clear `>= 5.0:1` across `#101110`, `#1B1D1A`, and `#232622`.
- **Estimated effort:** 10 minutes.

---

## A5. Performance, SEO, Architecture & Dependency Findings

### 26. Continuous Idle `requestAnimationFrame` Loop in `PageWrapper` + Conflict With `scroll-behavior: smooth`
- **Section / File:** [`src/components/layout/page-wrapper.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/layout/page-wrapper.tsx#L20-L42) & [`src/app/globals.css`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/globals.css#L94-L98)
- **Why it matters:** `PageWrapper` starts an unbounded `requestAnimationFrame(raf)` loop calling `lenis.raf(time)` every frame (60–120 FPS) for the entire session lifetime even when idle, keeping the main thread busy and consuming battery on laptops/mobile. Simultaneously, `globals.css` declares `html { scroll-behavior: smooth; }`, which Lenis explicitly warns against because native smooth scroll fights Lenis programmatic scrolling.
- **Severity:** **Medium**
- **Recommended fix:** Either use Lenis's `autoRaf: true` (or pause rAF when idle / remove Lenis altogether in favor of lightweight native scrolling since smooth section jumps already support native fallback, removing ~20 KB JS). Remove `scroll-behavior: smooth` on `html` if Lenis remains enabled.
- **Estimated effort:** 20 minutes.

### 27. Client Bundle Footprint & Unused Root `<TooltipProvider>`
- **Section / File:** `npm run build` output (`/` First Load JS **`266 kB`**, `/about` `175 kB`, `/projects` `178 kB`, `/experience` `163 kB`), [`src/app/providers.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/providers.tsx#L5-L12)
- **Why it matters:** Every route mounts 5 root client wrappers (`Providers`, `CustomCursor`, `ScrollProgress`, `Navbar`, `PageWrapper`, `Template`), and `/` loads `266 kB` of First Load JS (~`163 kB` route-specific JS over the `103 kB` shared baseline). `@radix-ui/react-tooltip` is initialized in `Providers` globally even though **zero components render `<Tooltip>`**.
- **Severity:** **Medium**
- **Recommended fix:** Remove unused `TooltipProvider` / `src/components/ui/tooltip.tsx` (or actually use it for LeetCode cells), lazy-load heavy below-the-fold client islands (`LeetCodeSection` / `Contact` / `CustomCursor`) cleanly, and convert non-interactive wrappers where possible.
- **Estimated effort:** 30 minutes.

### 28. SEO & Brand Details (`sitemap.ts` Non-Deterministic `lastModified` & `icon.svg` Monogram Mismatch)
- **Section / File:** [`src/app/sitemap.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/sitemap.ts#L6) & [`src/app/icon.svg`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/icon.svg#L1-L5)
- **Why it matters:**
  - `sitemap.ts` computes `const now = new Date()` dynamically, changing `lastModified` on every crawl without actual content updates.
  - `icon.svg` renders `"US"` in `ui-monospace` inside a framed square, whereas the entire visual identity (`Navbar`, `Footer`, `opengraph-image.tsx`) uses bold sans **`U.`** with a vermilion period.
- **Severity:** **Low**
- **Recommended fix:** Use fixed ISO build/release dates in `sitemap.ts` (and include `/projects/[id]` entries once case studies are added); update `icon.svg` to the `U.` monogram so browser tabs match the header/OG visual identity.
- **Estimated effort:** 15 minutes.

### 29. Production Environment Variables Unconfigured Locally (`RESEND_API_KEY`, `UPSTASH_REDIS_*`)
- **Section / File:** [`src/app/api/contact/route.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/api/contact/route.ts), [`src/lib/rate-limit.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/lib/rate-limit.ts), [`.env.example`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/.env.example)
- **Why it matters:** Verified during runtime QA: submitting the contact form returns HTTP `503` (`"The contact form isn't accepting messages right now..."`) until `RESEND_API_KEY` is configured in production, and rate limiting falls back to per-instance in-memory counters until `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set.
- **Severity:** **High** *(for production launch)*
- **Recommended fix:** Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` in Vercel environment variables before public announcement, and run a real end-to-end delivery test.
- **Estimated effort:** 15 minutes (external configuration).

### 30. Minor & Patch Package Updates Available (`npm outdated`)
- **Section / File:** [`package.json`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/package.json)
- **Why it matters:** `npm audit --omit=dev` shows `0` vulnerabilities, and `next`/`eslint-config-next` (`15.5.31`) are current on v15. However, several packages have minor/patch or major updates pending (`framer-motion` `12.23.5 -> 12.43.0` / major `15.0.3`, `tailwindcss` `4.1.11 -> 4.3.5`, `lucide-react` `0.525.0 -> 1.94.0`, `lenis` `1.3.23 -> 1.3.32`, `@radix-ui/react-dialog` `1.1.14 -> 1.3.6`). Also `next lint` emits a deprecation notice for Next 16 migration.
- **Severity:** **Low**
- **Recommended fix:** Apply safe minor/patch updates (`framer-motion` 12.x, `tailwindcss` 4.x, `lenis` 1.3.x, `tailwind-merge`) after testing; leave breaking major upgrades (`next` 16, `react` 19.3, `framer-motion` 15, `eslint` 10, `typescript` 7) unless specifically planned.
- **Estimated effort:** 30 minutes.

---

# PART B — SUBJECTIVE DESIGN & PRODUCT SUGGESTIONS

These observations reflect senior product/editorial judgment rather than strict defects.

1. **Break Up Repetitive Section Opening Templates (`Experience`, `Skills`, `Achievements`, `About`, `Contact`):**  
   Nearly every section after Hero opens with the exact same structure: `FourPointStar + eyebrow label`, horizontal hairline, 2-line `clamp` headline with `EightPointBurst` accent word, and right-aligned `border-r-2` summary paragraph. Varying 2–3 section openers (e.g., an asymmetric left-rail title on `Skills` or compact single-line opener on `Achievements`) would create stronger architectural rhythm and reduce vertical bloat (`13,047px` at `1440px` and `20,676px` at `320px`). Also, `FourPointStar` and `EightPointBurst` SVG helpers are copy-pasted across 6 component files and can be centralized in one shared component.

2. **Reduce Total Mobile Scroll Length (`19,162px` at `390px`, `20,676px` at `320px`):**  
   Each of the 9 stacked sections currently uses generous vertical padding (`py-24` = `192px` vertical padding per section on mobile alone, plus tall card stacks in `Skills` and `Experience`). Tightening mobile padding (`py-16 md:py-28`) and condensing verbose sub-headings on `390px`/`320px` would noticeably improve mobile scannability without losing editorial breathing room.

3. **Unify Visual Presentation of Project Screenshots (`drishti.webp`, `syncverse.webp`, `community.webp`):**  
   Because your portfolio uses strict dark solid Obsidian (`#101110`), placing bright white (`Drishti`) or neon-purple/blue gradient (`SyncVerse`, `Community Dashboard`) screenshots side-by-side creates sharp visual contrast shifts. Subtle consistent browser/device framing and uniform `1600×800` captures (especially updating `portfolio-v2.webp`) would make the exhibition feel cohesive without adding gradients.

4. **Surface Role Relevance Early for Recruiters (`Consultiquo` Timeline Label Clarity):**  
   Hero's first visible role badge is `"Available for opportunities"`, while Hero mentions `"Software Developer"` generically rather than naming `ServiceNow Developer Associate @ Consultiquo` or `B.Tech CSE '28` above the fold, forcing recruiters to scroll down to `Experience` or `About` to verify current affiliation. Tightening Hero's eyebrow or bio line adds immediate clarity.

5. **Consolidate Custom Scrollbar & Native Form Attributes:**  
   In `Contact`, adding standard `required` / `aria-required="true"` attributes on the required fields (`Name`, `Email`, `Message`) helps screen readers announce mandatory fields before form blur/submit validation fires.

---

# Top 10 Highest-Impact Improvements (Ranked by Priority)

| Rank | Improvement | File / Target | Severity | Effort |
|---|---|---|---|---|
| **1** | **Fix SyncVerse factual tech-stack mismatch** (Vite + React 18 + Supabase Edge Functions instead of claiming Next.js) & inspect `sync-verse01.vercel.app` Vercel `429` challenge | [`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts#L68-L102) & Vercel dashboard | **Critical / High** | 30 min |
| **2** | **Resolve Drishti live link expectation gap** (currently returns raw API JSON instead of a web app) & build deep `/projects/[id]` engineering case studies | [`src/data/projects.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/projects.ts#L33-L66), [`src/app/(routes)/projects/`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/(routes)/projects/page.tsx) | **High** | 3–4 hrs |
| **3** | **Configure production `RESEND_API_KEY` & Upstash Redis env vars** before announcement and verify real email delivery | Vercel Environment Settings / [`.env.example`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/.env.example) | **High** | 15 min |
| **4** | **Align `NAV_ITEMS` order with actual DOM section order** (`Projects` -> `LeetCode` -> `Experience` -> `Skills` -> `Achievements` -> `About` -> `Contact`) | [`src/lib/constants.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/lib/constants.ts#L21-L41) | **High** | 5 min |
| **5** | **Fix Navbar auto-hide keyboard trap & keep header accessible** during long downward scrolls (`focus-within` restore or persistent header) | [`src/components/layout/navbar.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/layout/navbar.tsx#L38-L123) | **High** | 15 min |
| **6** | **Reconcile Hero `5+ Projects` vs. StatsStrip `06 Projects shipped`** and stop `AnimatedNumber` from showing stale mid-count LeetCode numbers beside live text | [`hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx#L42-L46), [`stats-strip.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/home/stats-strip.tsx), [`animated-number.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/animated-number.tsx) | **High** | 40 min |
| **7** | **Sync Resume (`resume.pdf`), GitHub (`techieujjwal`), and Portfolio Achievements** (remove dead `letsupgrade` source data, align Experience/Skills/Cert wording, add real proof links where available) | [`resume.pdf`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/public/resume/resume.pdf), [`experience.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/experience.ts), [`achievements.ts`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/data/achievements.ts) | **High** | 1–2 hrs |
| **8** | **Fix accessibility semantics & touch ergonomics**: valid `<dl>` children, non-colliding Accordion heading levels, `#main` `tabIndex={-1}`, keyboard-accessible LeetCode heatmap cells, `>= 44px` mobile touch targets, and brighter `--subtle` contrast (`>= 5.0:1`) | [`layout.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/layout.tsx#L60), [`accordion.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/accordion.tsx#L22), [`leetcode.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/leetcode.tsx#L555-L642), [`globals.css`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/globals.css#L78) | **Medium** | 1.5 hrs |
| **9** | **Fix visual/media consistency & sub-page padding**: replace `portfolio-v2.webp` (`1024×488` outdated capture), stop reusing `profile.jpg` scaled `1.55x` / cropped `16:10`, remove `#36C966` off-palette dot, unify `<Button>` radii, and remove double top padding on `/projects`, `/about`, `/experience` | [`hero.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/hero.tsx), [`about.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/about.tsx), [`contact.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/contact.tsx), [`button.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/ui/button.tsx) | **Medium** | 1.5 hrs |
| **10** | **Improve mobile LeetCode calendar discovery & clean up runtime overhead**: auto-scroll heatmap to latest months on mobile, fix idle continuous Lenis `rAF` + `scroll-behavior: smooth` conflict, drop unused `TooltipProvider`, and match `icon.svg` to `U.` | [`leetcode.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/sections/leetcode.tsx), [`page-wrapper.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/components/layout/page-wrapper.tsx), [`providers.tsx`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/providers.tsx), [`icon.svg`](file:///c:/Users/ujjwal/Desktop/dsa/portfolio2.0/src/app/icon.svg) | **Medium** | 1 hr |

---

*End of Phase 1 Audit. Awaiting your approval before implementing any changes.*
