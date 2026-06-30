# Edatix SEO Progress — Phase 1

_Last updated: 2026-06-30_

## Phase 1 — Technical Foundation: COMPLETE ✅

### 1.1 Canonical + Domain Config ✅
- [x] `NEXT_PUBLIC_BASE_URL` env var drives all canonical URLs (no hardcoded vercel.app)
- [x] `next.config.ts` — 301 redirect from Vercel staging URL to production domain (activates once domain is live)
- [x] `poweredByHeader: false` added
- [x] Canonical `alternates` added to every route (19 pages)
- [x] No mixed content (no http:// references in source)

**Owner TODO:** Set `NEXT_PUBLIC_BASE_URL=https://edatix.com` in Vercel environment variables once your custom domain is pointed.

### 1.2 robots.txt + sitemap.xml ✅
- [x] `app/robots.ts` — allows all, disallows `/api/` and `/thank-you`, links sitemap
- [x] `app/sitemap.ts` — 18 routes with priorities, driven by `NEXT_PUBLIC_BASE_URL`

### 1.3 Analytics & Conversion Tracking ✅
- [x] `src/lib/analytics.ts` — `trackEvent()` helper (no-op if GA4 not configured)
- [x] `src/components/Analytics.tsx` — GA4 script via `next/script` (afterInteractive), event delegation for `[data-track-event]` attributes
- [x] GSC verification meta tag slot (`NEXT_PUBLIC_GSC_VERIFICATION` env var)
- [x] Conversion events wired:
  - `contact_form_submit` — ContactForm on success
  - `catalog_health_submit` — CatalogHealthForm on success
  - `newsletter_signup` — NewsletterForm on success
  - `book_audit_click` — Header (desktop + mobile) and Hero CTA links

**Owner TODOs:**
- Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` in Vercel environment variables
- Set `NEXT_PUBLIC_GSC_VERIFICATION=<your_token>` in Vercel environment variables

### 1.4 Schema Markup (JSON-LD) ✅
- [x] **Organization** schema — root layout (name, url, contactPoint)
- [x] **WebSite** schema — root layout
- [x] **Service** schema (with OfferCatalog) — root layout
- [x] **FAQPage** schema — `/faq` page (all Q&As)
- [x] **BreadcrumbList** schema — all 13 inner content pages:
  - `/services`, `/services/product-listings`, `/services/pricing`,
    `/services/orders-shipping`, `/services/add-ons`
  - `/about`, `/results`, `/faq`, `/resources`
  - `/resources/fixing-fitment-data`, `/resources/map-compliance`,
    `/resources/oversized-freight-costs`
  - `src/lib/site.ts` — `breadcrumbLd()` helper for consistent generation

### 1.5 Animated Counter Bug — FIXED ✅
- [x] `StatsBand.tsx` — initializes to final values (SSR fallback; crawlers + no-JS users see real numbers)
- [x] On client: `prefers-reduced-motion` keeps final values; otherwise resets to 0 and animates up via rAF
- [x] Threshold lowered from 0.3 → 0.15; `cancelAnimationFrame` on cleanup
- [x] `animated.current` guard prevents double-firing

### 1.6 Core Web Vitals + Images ✅
- [x] No `<img>` tags found — all assets are inline SVG (no CLS risk)
- [x] Geist font via `next/font/google` (no layout shift from font loading)
- [x] `poweredByHeader: false` set

### 1.7 Content Fixes ✅
- [x] **Homepage H1** updated to keyword-optimized: "Tire & Wheel E-Commerce Catalog Management & Data Services"
- [x] **Homepage metadata title** updated: `{ absolute: "Tire & Wheel E-Commerce Catalog Management & Data Services | Edatix" }`
- [x] **Case study cards 2 & 3** — removed TODO placeholder text from visible content; cards are commented out in code with clean TODO markers for owner
- [x] **Duplicate testimonials** — removed (all 3 were duplicates of case study quotes); replaced with 1 real quote + 2 commented placeholder slots for owner

---

## Phase 2 — On-Page Optimization + Content (Month 2): NOT STARTED

### Owner TODOs before Phase 2
1. **Form integrations** (critical before launch):
   - Replace `YOUR_FORM_ID` in `src/components/ContactForm.tsx`
   - Replace `YOUR_FORM_ID` in `src/app/fitment-chatbot/page.tsx`
   - Wire `/api/catalog-health` route to Formspree / Resend / HubSpot
   - Wire `/api/newsletter` route to Mailchimp / ConvertKit / Resend Audiences

2. **Google Analytics + Search Console**:
   - Set `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` in Vercel env vars
   - Set `NEXT_PUBLIC_GSC_VERIFICATION=<token>` in Vercel env vars
   - Submit sitemap to Google Search Console: `https://edatix.com/sitemap.xml`

3. **Production domain**:
   - Set `NEXT_PUBLIC_BASE_URL=https://edatix.com` in Vercel env vars
   - Configure domain in Vercel → Settings → Domains

4. **OG image** (`public/og-image.png`, 1200×630):
   - Create image, then uncomment the `images:` lines in `src/app/layout.tsx`

5. **Case studies** (high impact):
   - Un-comment cards 2 & 3 in `src/app/page.tsx` and fill in real challenge/outcome copy
   - Also update `src/app/results/page.tsx` with the same real data

6. **Testimonials**:
   - Add 2 more unique client testimonials in `src/app/page.tsx` (testimonials array)

### Phase 2 Code Tasks (Claude Code to implement)
- [ ] Unique keyword-optimized title + meta description + OG on every route
- [ ] Service pages expanded to 700–900 words with Q&A blocks
- [ ] `/who-we-serve` optimized for "fitment data for eBay Motors tires" and related
- [ ] Internal linking network (homepage → service pages; service pages → resources)
- [ ] Blog system at `/blog` with `[slug]` — MDX or static pages
- [ ] 4 Batch-1 blog posts (full drafts):
  1. "Top 5 Fitment Data Errors Costing Tire Retailers Money" (~1,200 words)
  2. "What is ACES PIES Data and Why Your Store Depends on It" (~1,000 words)
  3. "How MAP Violations Silently Destroy Manufacturer Relationships" (~900 words)
  4. "Oversized Tire LTL Freight: Where Hidden Costs Eat Your Margins" (~1,000 words)
- [ ] Contact form email delivery (Resend or Formspree)
- [ ] Lead magnet: PDF download + email-gate form

---

## Phase 3 — Authority Content + AEO/GEO (Month 3): NOT STARTED

Code tasks to implement:
- [ ] Blog Batch 2 (2 posts + original-research post)
- [ ] Glossary page (`/glossary`) with DefinedTermSet schema
- [ ] Speakable schema on key FAQ answers
- [ ] AEO/GEO hardening: concise answers at top of key pages

---

## Phase 4 — Scaling + Results Pages (Month 4): NOT STARTED

Code tasks to implement:
- [ ] Blog Batch 3 (2 posts, topics from GSC data)
- [ ] `/results` SEO landing page expansion
- [ ] Fitment chatbot page optimization
- [ ] Older post refreshes

---

## Keyword → Page Map (reference)

| Keyword | Target page |
|---|---|
| tire catalog management service | /services/product-listings |
| ACES PIES data validation service | /services/product-listings |
| MAP compliance monitoring tires | /services/pricing |
| MAP violation detection tires | /services/pricing |
| e-commerce catalog management tires | /services |
| tire catalog outsourcing | /services |
| tire wheel e-commerce data services | Homepage |
| fitment data for eBay Motors tires | /who-we-serve |
| tire fitment data errors | Blog post 1 |
| what is ACES PIES fitment data | Blog post 2 + FAQ |
| how to fix MAP pricing violations | Blog post 3 |
| oversized tire freight LTL cost | Blog post 4 |
