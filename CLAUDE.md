@AGENTS.md

# Edatix Web — Project Context

Marketing site for **Edatix**, a B2B services company for the tire & wheel e-commerce industry.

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
- Analytics: GA4 via `src/lib/analytics.ts` + `data-track-event` attributes

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_BASE_URL` | Canonical URLs, sitemap, JSON-LD (default: `https://edatix.com`) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console meta tag |

## Architecture

```
src/
├── app/                    # Routes (App Router)
│   ├── page.tsx            # Homepage
│   ├── wheel-visualizer/   # One-car photo visualizer demo
│   ├── fitment-chatbot/    # Free tool landing page
│   ├── services/           # Service category pages
│   ├── resources/          # SEO content articles
│   ├── contact/            # Lead capture
│   ├── layout.tsx          # Root layout, JSON-LD, Header/Footer
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── layout/             # Header, Footer
│   ├── ui/                 # Button, Container, SectionHeading, Badge
│   ├── sections/           # Homepage + shared marketing sections
│   └── visualizer/         # WheelVisualizer, VehiclePlate, WheelOverlay
└── lib/
    ├── site.ts             # breadcrumbLd(), shared site helpers
    ├── analytics.ts
    ├── images.ts           # Central image registry
    └── wheel-visualizer-data.ts  # One-car demo + wheel SKUs
```

## Design System — Rubber & Rim

Tire rubber (dark) + machined wheel metal (shine). No orange accent.

| Token | Role | Example |
|-------|------|---------|
| rubber-950 / 900 / 800 | Chrome, cards, borders | `bg-rubber-950` |
| rim | Eyebrows, links, accents | `text-rim` |
| chrome / chrome-ink | Primary CTAs | `bg-chrome text-chrome-ink` |
| graphite | Secondary text | `text-graphite` |
| surface / ink | Light sections | `bg-surface text-ink` |

- **Typography:** Geist via `next/font/google`
- **Patterns:** Eyebrow labels (uppercase tracking-widest), chrome CTAs on rubber, rim focus rings
- **Atmosphere:** `.bg-rubber-atmosphere` in `globals.css`
- **Motion:** CSS animations; respect `prefers-reduced-motion`
- **Imagery:** `src/lib/images.ts` + `public/images/ATTRIBUTION.md`

## Living docs

| File | Purpose |
|------|---------|
| `PROGRESS.md` | What shipped (append dated entries) |
| `ROADMAP.md` | Near-term launch + growth backlog |
| `SEO_PROGRESS.md` | SEO phase checklist |

## Wheel Visualizer — Strategy

Reference: [DWW Wheel Visualizer](https://www.discountedwheelwarehouse.com/wheels/wheel-visualizer) — YMM selector → tire size → fitment level → rim overlay on vehicle photo.

**For Edatix clients (retailers), a production visualizer needs:**

1. **Vehicle images** — Licensed library (EVOX Images ~40k+ templates) with calibrated wheel positions
2. **Wheel catalog images** — Transparent PNGs per SKU (250–2000px, slightly angled)
3. **Fitment data** — ACES/PIES YMM + bolt pattern, diameter, width, offset validation
4. **Composition API** — e.g. [Wheel-Size Configurator API](https://developer.wheel-size.com/), custom Canvas pipeline, or AI (Vizbl AutoFit)

**Our demo** (`/wheel-visualizer`): **one calibrated car photo** + real rim/tire overlays (Element EL006, Eldorado HTX) + SVG fallbacks. Proves UX; not multi-YMM EVOX production. Position as "what we build for your clients' stores."

**Edatix value-add:** fitment data layer, catalog normalization, UX design, platform integration, MAP-compliant product linking — not licensing EVOX or hosting rim PNGs ourselves.

## Key Pages & CTAs

| Route | Purpose |
|-------|---------|
| `/` | Main landing — hero, diagnosis, services, case study, chatbot, catalog health form |
| `/wheel-visualizer` | Interactive demo + "how production visualizers work" explainer |
| `/fitment-chatbot` | Free lead magnet |
| `/contact` | Primary conversion |
| `/services/*` | Service detail pages via `ServicePageTemplate` |

Track events: `book_audit_click`, `contact_form_submit`, `catalog_health_submit`, `newsletter_signup`

## SEO Status

See `SEO_PROGRESS.md`. Phase 1 complete (canonical, sitemap, schema, analytics wiring). Phase 2 pending (blog, expanded service copy, form integrations).

## Owner TODOs (Do Not Block Dev Work)

- Wire Formspree/Resend form IDs in ContactForm, fitment-chatbot, catalog-health, newsletter APIs
- Set production env vars in Vercel
- Add real case studies 2 & 3, testimonials, OG image at `public/og-image.png`
- Replace TODO chip copy in DiagnosisModule with verified client metrics

## Code Conventions

- Server components by default; `"use client"` only when needed (state, effects, event handlers)
- Metadata export per page; canonical via `alternates`
- JSON-LD breadcrumbs on inner pages via `breadcrumbLd()` from `src/lib/site.ts`
- No `<img>` tags — inline SVG preferred (CLS-safe); product photos via `next/image` + `lib/images.ts`
- Match Rubber & Rim Tailwind tokens; minimal scope per change

## Gotchas

- Next.js 16 in this repo may differ from training data — check local docs first
- `HeroWheel` hidden below `md` on homepage — intentional for mobile performance
- Prefer inline SVG for decorative icons; product photos via `next/image` + `lib/images.ts`
- Match Rubber & Rim Tailwind tokens; minimal scope per change
- Case study cards 2 & 3 commented out in `page.tsx` until owner provides copy
- `.next/` is build output — never commit
- Update `PROGRESS.md` / `ROADMAP.md` when shipping meaningful work
