# Edatix Website — Structure & Owner Handoff

This document summarizes the site's new structure and every TODO item left for you to complete.
Search the codebase for `// TODO:` to find all marked locations.

---

## Site Structure

| Route | Description |
|---|---|
| `/` | Homepage — all new interactive sections |
| `/services` | Services overview (4 categories) |
| `/services/product-listings` | Catalog data service detail |
| `/services/pricing` | Pricing & MAP service detail |
| `/services/orders-shipping` | Orders & shipping detail |
| `/services/add-ons` | Add-ons & flexible plans detail |
| `/who-we-serve` | Retailers / Wholesalers / Distributors |
| `/results` | Case studies and aggregate stats |
| `/about` | Company background and focus |
| `/contact` | Contact form (Formspree) |
| `/faq` | FAQ with JSON-LD structured data |
| `/fitment-chatbot` | Free chatbot signup |
| `/resources` | Blog/resources index |
| `/resources/fixing-fitment-data` | Article stub — needs full copy |
| `/resources/map-compliance` | Article stub — needs full copy |
| `/resources/oversized-freight-costs` | Article stub — needs full copy |
| `/privacy` | Privacy policy |
| `/terms` | Terms of service |
| `/thank-you` | Post-form submission page |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | Auto-generated robots file |
| `/api/catalog-health` | Form endpoint (stub — needs real integration) |
| `/api/newsletter` | Newsletter endpoint (stub — needs real integration) |

---

## New Components Added

| Component | Purpose |
|---|---|
| `HeroWheel` | Decorative spinning wheel graphic in hero (aria-hidden) |
| `StatsBand` | Count-up stats (scroll-triggered) |
| `DiagnosisModule` | Tabbed pain-point diagnosis with 3-stage panels |
| `PlatformStrip` | CSS marquee of platforms we work with |
| `CatalogHealthForm` | Lead capture — "Free Catalog Health Check" |
| `NewsletterForm` | Footer email signup |

---

## TODOs — What You Need to Complete

### 1. Form Integrations (Critical before launch)

**Formspree (contact form + fitment chatbot form)**
- Open `src/components/ContactForm.tsx`
- Open `src/app/fitment-chatbot/page.tsx`
- Replace `YOUR_FORM_ID` with your real Formspree form ID (e.g. `xabcdefg`)

**Catalog Health Check form** (`/api/catalog-health`)
- Open `src/app/api/catalog-health/route.ts`
- Replace the stub with a real integration: Formspree, Resend, HubSpot, or Mailchimp
- The payload has: `name`, `email`, `platforms`, `sku_count`, `biggest_blocker`

**Newsletter signup** (`/api/newsletter`)
- Open `src/app/api/newsletter/route.ts`
- Replace the stub with a real email list integration: Mailchimp, Resend Audiences, ConvertKit
- The payload has: `email`

---

### 2. OG Image (Important for social sharing)

Create a 1200×630 image for Open Graph previews when pages are shared on LinkedIn,
Twitter/X, and iMessage. It should show the Edatix logo and tagline.

- Place it at `public/og-image.png`
- Then open `src/app/layout.tsx` and uncomment the two `images:` lines

---

### 3. Production Domain

Once you have a custom domain (e.g. `edatix.com`):
1. Add `NEXT_PUBLIC_BASE_URL=https://edatix.com` to your Vercel environment variables
2. This updates: sitemap.xml, robots.txt, canonical URLs, OG metadata, and JSON-LD
3. Go to Vercel → Settings → Domains and add your domain

---

### 4. Case Studies — Fill In Real Data (High impact)

Open `src/app/page.tsx` and find the `caseStudies` array.

- **Card 1** (Regional Tire Retailer): Real and confirmed. Verify the quote with the client.
- **Card 2** (Wheel Distributor): The quote is real. You need to fill in:
  - Real `clientType` (e.g. "Mid-size Wheel Distributor")
  - Real `challenge` copy
  - Real `outcome` copy
  - A second confirmed metric (currently shows `TODO`)
- **Card 3** (Online Tire Retailer): Same as Card 2 — quote is real, rest needs real data.

Also update `src/app/results/page.tsx` — it has its own CaseStudyCard instances to update.

---

### 5. DiagnosisModule — Verify Chip Copy

Open `src/components/DiagnosisModule.tsx`.

The "Problem" stage chips use general language (no invented numbers). The "Result" stage
chips use confirmed metrics (94%, $40K+, 3×, 100%). Consider adding more specific numbers
once you have more client data to back them up.

---

### 6. Resources / Blog Articles (3 stubs)

Each article page is structured with clear section headings and `[TODO: ...]` placeholders.
To complete them:

- `src/app/resources/fixing-fitment-data/page.tsx` — ~1,200–1,800 word article
- `src/app/resources/map-compliance/page.tsx` — ~1,200–1,600 word article
- `src/app/resources/oversized-freight-costs/page.tsx` — ~1,400–1,800 word article

The structure, internal links, and CTAs are all wired up — you just need the body copy.
These articles are strong SEO assets. Prioritize writing them once the core site is live.

---

### 7. FAQ — Review New Q&As

Six new tire-data Q&As were added in a "Tire & wheel data specifics" section. Review them
to make sure the language matches your voice and the answers are accurate.

File: `src/app/faq/page.tsx`

---

### 8. Newsletter — Add to Header or Homepage (Optional)

The NewsletterForm component is currently only in the footer. If you want it in a more
prominent position (e.g. a homepage section or a slide-in banner), let us know.

---

### 9. Legal — Attorney Review

Both `/privacy` and `/terms` include a note that attorney review is recommended before
relying on these policies for any legal purpose.

---

### 10. Social / Schema — Optional Enhancements

- Add social media profile URLs to the `sameAs` array in `src/app/layout.tsx` JSON-LD
  once you have LinkedIn, X, or other profiles set up for Edatix
- Individual service pages could have their own `Service` JSON-LD — currently only the
  root layout has Organization + Service schema

---

## Deploy

The site is already deployed to Vercel at:
- `https://edatix-web.vercel.app` (or your current Vercel URL)

To redeploy after making changes:
```
npx vercel --cwd "D:\app\edatix-web" --prod
```

Or connect the GitHub repo to Vercel for automatic deploys on every push.

---

## Accessibility

All new interactive components meet WCAG AA:
- `HeroWheel`: purely decorative, `aria-hidden="true"`, no interactive semantics needed
- `DiagnosisModule`: ARIA tablist, keyboard arrow-key navigation, deep-linkable via URL hash
- `StatsBand`: `aria-label` on section, `aria-label` on each stat showing final value
- `PlatformStrip`: decorative marquee hidden from screen readers, real list accessible via `sr-only`
- `CatalogHealthForm` / `NewsletterForm`: labelled inputs, error messages, `aria-pressed` on toggle buttons
- All animations respect `prefers-reduced-motion`
