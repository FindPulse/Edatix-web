# Edatix — Business & Product Roadmap

_Last updated: 2026-07-28_

What to do next to grow Edatix from a strong marketing site into a category-defining B2B tire/wheel data partner. Revisit quarterly; move completed items into `PROGRESS.md`.

---

## Vision

Become the default **done-for-you catalog, fitment, pricing, and ops partner** for tire & wheel retailers, wholesalers, and distributors — known for speaking the industry language (ACES/PIES, MAP, LTL) and shipping tools that convert shoppers (fitment chatbot, wheel visualizer).

---

## Near term (0–30 days) — Launch readiness

| Priority | Item | Why |
|----------|------|-----|
| P0 | Wire ContactForm, fitment-chatbot form, catalog-health API, newsletter API (Formspree / Resend / HubSpot) | Site cannot convert without working lead capture |
| P0 | Set Vercel env: `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION` | Analytics + SEO foundation |
| P0 | Custom domain live + Search Console sitemap submit | Indexing |
| P1 | Real OG image at `public/og-image.png` (1200×630) | Social / LinkedIn share quality |
| P1 | Un-comment case studies 2 & 3 + 2 unique testimonials with real client metrics | Trust for sales conversations |
| P1 | Replace DiagnosisModule problem-stage chip TODOs with verified metrics | Credibility |

---

## Product demos & lead magnets (30–90 days)

| Item | Outcome |
|------|---------|
| Ship free fitment chatbot install flow end-to-end | Top-of-funnel lead magnet that samples fitment quality |
| Evolve `/wheel-visualizer` from SVG concept → optional licensed vehicle/API path for pilot clients | Sales asset for storefront / UX add-on conversations |
| Catalog Health Check PDF / email reply template | Operationalize the homepage form into a productized audit |
| One-pager PDF: “What Edatix manages in 90 days” | Sales enablement |

### Wheel visualizer — path to “next level”

1. **Demo (done)** — One-car photo plate + real rim overlays on edatix.com  
2. **Pilot** — One retailer: Wheel-Size Configurator or similar API + their rim PNGs + ACES fitment filter  
3. **Productize** — Shopify/Woo embed + MAP-safe product deep links + managed catalog updates  
4. **Do not own** — EVOX licensing or rim photo hosting as Edatix’s core business; partner and integrate  

---

## Marketing & SEO (Phase 2–3 — see `SEO_PROGRESS.md`)

- Unique title/meta/OG per route; expand service pages to 700–900 words  
- Internal linking: homepage ↔ services ↔ resources  
- Blog/MDX with Batch 1 posts (fitment errors, ACES/PIES, MAP, LTL freight)  
- `/who-we-serve` keyword pass for marketplace / eBay Motors fitment intents  
- Glossary + AEO/GEO concise answers (Phase 3)

---

## Business growth (90–180 days)

| Track | Moves |
|-------|--------|
| **Sales** | Weekly audit calendar; outbound to Shopify tire stores; partner with agencies who don’t “speak tire” |
| **Proof** | Publish 3 anonymized case studies with before/after catalog error rates, MAP incidents, freight $ |
| **Packaging** | Clear tiers: Free chatbot → Pay-as-you-go data → Managed retainer → Visualizer / UX add-on |
| **Partnerships** | Wheel-Size / fitment data vendors; platform partners (Shopify experts); freight auditors |
| **Content** | LinkedIn + newsletter “field notes” from real catalog ops (no spam, niche-only) |

---

## Technical backlog (site)

- [ ] Form integrations (all lead forms)  
- [ ] Production env vars + domain  
- [ ] OG image  
- [ ] Case studies / testimonials content from owner  
- [ ] Blog system + first 4 posts  
- [ ] Optional: multi-vehicle visualizer (more YMM / EVOX plates) after pilot demand  
- [ ] Accessibility audit (focus, contrast, motion)  
- [ ] Performance budget check on hero + visualizer images (AVIF/WebP, sizes)

---

## Success metrics (review monthly)

| Metric | Target direction |
|--------|------------------|
| Qualified audit bookings / month | Up |
| Catalog health form → reply within 1 business day | 100% |
| Chatbot install requests | Up |
| Organic impressions for “tire catalog management” / ACES / MAP queries | Up (GSC) |
| Case-study-backed close rate | Track after 3 live studies |

---

## Update ritual

1. After each sprint: append to `PROGRESS.md`, check off / rewrite rows here  
2. Monthly: review metrics table with owner  
3. Quarterly: re-prioritize P0/P1 against pipeline (retailer vs wholesaler vs distributor demand)
