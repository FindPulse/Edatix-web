# Edatix Web — Progress Log

_Last updated: 2026-08-01_

Living document of what shipped. Update this after meaningful product or marketing work.

---

## 2026-12-28 — Free check tools and forms

- Built the five free checks (52 checks: clean data and rules). Reads Shopify, WooCommerce, other stores through their sitemap, or a CSV. Engine in `src/lib/checks/`, API in `src/app/api/check/`, report at `/free-checks/report/[id]/`.
- Check, contact and newsletter requests are saved in the private Vercel Blob store `edatix-checks` (`leads/`). Reports are deleted after 90 days. Previews write under `preview/`.
- Email alerts start when `RESEND_API_KEY` is set. `LEAD_WEBHOOK_URL` is an optional extra alert.
- Corrected site text on privacy, data handling and report delivery. Next.js upgraded to 16.5.3. Tests: `npm test`.

## 2026-08-01 — Homepage streamlining + shared services explorer

### Shipped
- **Homepage trimmed** — Removed product strip, PlatformStrip, why-niche block, duplicate testimonial, and who-we-serve card grid (now linked from CTABand)
- **Shared `ServicesExplorer`** — Extracted `serviceCategories` to `src/lib/service-categories.ts`; homepage and `/services` use the same tab/slider UI
- **Hero** — Full-bleed tire-shop background (`servicesHero`) with gradient overlay
- **Images** — Reused `site/` assets for results, chatbot, catalog health, and visualizer promo sections
- Production build verified

## 2026-07-28 — Homepage top-to-bottom polish

### Shipped
- Removed redundant hero stat pills (StatsBand carries proof)
- Lightened PlatformStrip + StatsBand to break dark-section stacking before Diagnosis
- Service cards: owner tire/rim product shots for catalog & pricing; contain vs cover fit
- Softened product strip framing; stronger Who we serve / service CTA contrast
- Replaced off-niche chatbot promo image; CTABand atmosphere + eyebrow
- Case study metric contrast tightened

## 2026-07-28 — Rubber & Rim redesign + one-car visualizer

### Shipped
- **Design system** — Replaced slate/orange with Rubber & Rim tokens in `globals.css` (`rubber-*`, `rim`, `chrome`, `graphite`, `surface`, `ink`)
- **Component architecture** — `layout/`, `ui/`, `sections/`, `visualizer/`; shared `Button`, `Container`, `SectionHeading`, `Badge`
- **Imagery** — Normalized owner product assets; Unsplash demo vehicle + atmospheres; `src/lib/images.ts` + `public/images/ATTRIBUTION.md`
- **`/wheel-visualizer`** — One-car photo plate (`VehiclePlate`) with swappable wheel overlays (Element EL006, Eldorado HTX + SVG fallbacks); fitment/tire/URL params kept
- **Site-wide restyle** — Header, Footer, CTABand, Hero, homepage (product strip + visualizer promo), service template, contact, remaining routes on new tokens
- Production build verified

### Positioning locked
Edatix sells **services and tools to tire/wheel e-commerce businesses**. Lead magnets and demos prove capability; conversion remains **Book a Free Audit** → `/contact`.

---

## 2026-07-28 — Wheel visualizer demo + project memory (earlier)

### Shipped
- **`CLAUDE.md`** — Business context, stack, architecture
- Initial `/wheel-visualizer` SVG concept + homepage promo
- Hero upgrade with photorealistic spinning wheel
- **`PROGRESS.md`** / **`ROADMAP.md`**

---

## Earlier (Phase 1 SEO — see `SEO_PROGRESS.md`)

- Canonical URLs, robots, sitemap, GA4 wiring, JSON-LD
- Homepage H1 / metadata keyword pass
- StatsBand SSR + reduced-motion fix

---

## How to update this file

1. Add a dated `## YYYY-MM-DD — Title` section at the top of the log (below this intro)
2. Bullet what shipped (features, copy, SEO, integrations)
3. Note anything deferred into `ROADMAP.md`
4. Keep entries short — link to PRs or routes when useful

## 2026-12-21 — Data Lab redesign ported to Next.js (branch `nextjs-port`)

- Ported the Figma Make React/Vite preview to App Router: 56 indexable routes + confirmation page, all static.
- `#/` hash routes → real trailing-slash URLs per the handoff URL map; per-page metadata and canonicals, sitemap,
  robots (noindex outside production), real 404, one-hop legacy 301s.
- Campaign prefill on check pages (`store`, `co`, `src`, `cmp`); check, newsletter and contact forms are preview-only.
- Removed the old Rubber & Rim site source (still on `master`) and the Vite build step.

## 2026-12-22 — Tools, domains, live forms, consent (branch `nextjs-port`)

- Wheel visualizer (ported, recalibrated overlays) and a new fitment chatbot demo live on
  `/industries/tires-wheels/wheel-visualizer/` and `/fitment-chatbot/`; old URLs 301 there with query strings.
- Production: every non-edatix.com host (edatix.io, www, *.vercel.app) 301s pages to edatix.com in one hop, keeping UTMs.
- `/api/intake` for check, contact, newsletter and chatbot requests: honeypot, timing, rate limit, validation,
  optional Cloudflare Turnstile, Resend delivery + sender acknowledgement. Forms go live when env vars are set.
- GA4 behind a Data Lab cookie consent banner; "Cookie settings" in the footer; privacy page updated.
- Setup steps: `docs/LAUNCH.md`.

## 2026-12-25 — Image refresh from Figma Make (`figma/image-refresh`)

- All 27 hero images replaced with 1600×1067 versions (were 720 px); new case study hero.
- Wheel visualizer uses the new side-profile demo car; overlays recalibrated.
- Social share card `public/edatix-social.png` on every page (og:image / twitter:image).
- Dropdown panels use Make's dark image cards, also in the mobile menu.
