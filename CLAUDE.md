@AGENTS.md

# Edatix Web — Project Context

Marketing site for **eDatix**, product data operations for ecommerce stores (tires & wheels is the flagship industry).

## What Edatix Is (and Is Not)

**We are NOT a retailer.** Edatix does not sell tires, wheels, or parts.

**We ARE a done-for-you data & operations partner** for businesses that sell tires and wheels online:
- Tire & wheel **retailers** (DTC, marketplaces)
- **Wholesalers** (dealer pricing, bulk SKUs)
- **Distributors** (multi-channel syndication)

Core services: catalog management, ACES/PIES fitment validation, MAP compliance, freight ops, and storefront tools (fitment chatbot, wheel visualizer integration).

## Business Positioning

| Audience | Message |
|----------|---------|
| Tire/wheel sellers | "We handle catalog, pricing, fitment, and ops so you can sell" |
| Prospects comparing agencies | "We speak tire — 235/55R17, ACES/PIES, MAP, LTL freight" |
| Lead magnets | Free fitment chatbot, catalog health check, wheel visualizer demo |

Primary conversion: **Book a Free Audit** → `/contact`

## Tech Stack

- **Next.js 16** (App Router, Turbopack) — read `node_modules/next/dist/docs/` before changing framework APIs
- **React 19**, **TypeScript**, **Tailwind CSS v4**
- No external UI library — inline SVG, custom components
- Analytics: GA4 loaded only after cookie consent (`SiteProviders.tsx`, `ConsentBanner.tsx`); `track()` for events

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
npm test         # check rules
```

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_BASE_URL` | Canonical URLs, sitemap, JSON-LD (default: `https://edatix.com`) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console meta tag |
| `RESEND_API_KEY`, `INTAKE_FROM_EMAIL`, `INTAKE_TO_EMAIL` | Form delivery via `/api/intake` (all three → email alerts) |
| `RESEND_AUDIENCE_ID` | Optional newsletter audience |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile bot check |

Full setup steps: `docs/LAUNCH.md`.

## Architecture (Data Lab redesign, ported from Figma Make)

```
src/
├── app/                         # App Router — every route is statically prerendered
│   ├── layout.tsx               # Preview notice, Header, <main>, CTA band, Footer, sticky check bar, JSON-LD
│   ├── page.tsx                 # Home
│   ├── free-checks/             # Hub, [check] intake pages, sample-report, thank-you (noindex)
│   ├── services/ industries/ platforms/   # Hubs + [slug] detail pages; industries/tires-wheels/[topic]
│   ├── resources/ glossary/ data-health-standard/ results/ about/ how-we-work/ contact/
│   ├── privacy/ terms/ data-handling/ not-found.tsx
│   ├── sitemap.ts / robots.ts   # robots + meta noindex everywhere except VERCEL_ENV=production
├── components/
│   ├── ui.tsx                   # Icon, Brand, Score ring, PageSection (light-card hover/focus), heroes, grids, FAQ
│   ├── templates.tsx            # DirectoryPage (hubs), DetailPage (service/industry/platform/specialty)
│   ├── Header.tsx / Footer.tsx / Chrome.tsx   # Nav + mega menu + mobile dialog, CTA band, sticky bar, newsletter
│   ├── CheckIntake.tsx          # Check form: campaign prefill (store, co, src, cmp), preview-only submit
│   └── Interactive.tsx          # Guide filters, Data Health Standard search (?rule=), contact mailto form
├── content/siteContent.ts       # Page copy from the Make project (unchanged)
└── lib/site.ts                  # Routes/nav map, pageMeta() (title, description, canonical)
```

URL map and launch checklist: `docs/WORDPRESS-HANDOFF.md` (use §2 and §4 only; the WordPress build notes don't apply).
Original Make source stays on branch `figma/make-integration`.

## Design System — The Data Lab

Tokens in `src/app/globals.css` (`@theme`): ink-900/950, teal-50/400/700/800, amber-500/600 (CTA, dark text),
paper, line, slate-500, score-red/amber/green. Fonts are self-hosted via `@fontsource-variable`:
Inter (body), Inter Tight (`font-display`), JetBrains Mono (`font-mono`). Respect `prefers-reduced-motion`.

## Forms

Contact, newsletter and tool requests post to `src/app/api/intake/route.ts`; free checks post to `src/app/api/check/route.ts`.
Both share `src/lib/server/guards.ts` (honeypot, timing, rate limit, optional Turnstile) and `deliver.ts`, which saves the
request in private Vercel Blob first, then sends Resend and `LEAD_WEBHOOK_URL` alerts when those are set.
`FORMS_LIVE` is true when Blob or Resend is configured; otherwise forms show "Preview form" labels. Never fake a success state.

## Tools

`/industries/tires-wheels/wheel-visualizer/` (one-car demo, `components/tools/WheelVisualizer.tsx`) and
`/industries/tires-wheels/fitment-chatbot/` (sample-data chat demo + request form). Data in `src/content/tools.ts`.

## Redirects

`next.config.ts`: `trailingSlash: true` with `skipTrailingSlashRedirect` so legacy URLs 301 in one hop; a final rule
appends the slash. In production, every host except edatix.com (edatix.io, www, *.vercel.app) 301s to edatix.com
with path and query kept. Never on Preview.

## Living docs

| File | Purpose |
|------|---------|
| `PROGRESS.md` | What shipped (append dated entries) |
| `ROADMAP.md` | Near-term launch + growth backlog |
| `SEO_PROGRESS.md` | SEO phase checklist |


## Conventions

- Server components by default; `"use client"` only for state/effects (menus, forms, filters)
- Every page exports metadata via `pageMeta(path, title, description)` — unique title, description, canonical
- Internal links use `next/link` with trailing-slash paths; images via `next/image`
- Next.js 16 may differ from training data — check `node_modules/next/dist/docs/` first
- Update `PROGRESS.md` / `ROADMAP.md` when shipping meaningful work
