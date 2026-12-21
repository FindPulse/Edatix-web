# eDatix — WordPress conversion handoff

**Status:** The Make project is the responsive design and interaction reference, not a WordPress theme or live service. Start the WordPress build in staging. Keep the existing live site in place until the launch checks below pass.

**Source of truth:** The supplied master prompt pack and subsequent design review. The review describes a manual Phase A and automation when the checker is ready; an earlier direction requested automation. Keep the page copy mode-neutral and confirm the launch operating model with eDatix before configuring intake. Both paths deliver the complete report by email. The requested one-business-day target is not a public SLA until staffing and delivery are verified.

## 1. Rebuild the design system once

- Use the brief’s Hello Elementor + Elementor Pro stack on staging. The Make project renders React/Tailwind; recreate the approved layouts as editable Elementor templates and global components. Review output manually if using a design-to-Elementor importer.
- Copy semantic color and typography tokens from `src/index.css`. Use Inter Tight for headings, Inter for body/forms, and JetBrains Mono for codes and measurements. Keep amber CTA text dark. Self-host approved font files, serving only the weights actually used.
- Create shared Header and Footer templates; reuse the announcement, mega menus, mobile navigation, report card, health score ring, tile grids, CTA band, FAQ and sticky check bar. Carry over the light cards’ hover/focus states and reduced-motion behavior. Use responsive Elementor containers; do not convert content into screenshots.
- Upload `public/edatix-wheel.webp` to the Media Library with its alt text. Use approved client photography, logos and staff portraits only when supplied.
- Template source: `src/App.tsx`; secondary-page copy, diagnostic examples and content starters: `src/siteContent.ts`. Keep editorial copy, FAQs, results, guides and glossary entries editable rather than hardcoding each template.

## 2. Route and template map

Use normal server-rendered WordPress permalinks. The `#/` URLs are for Make review only.

| Template | Canonical path pattern |
|---|---|
| Home | `/` |
| Check hub and one shared check template | `/free-checks/` plus `catalog-health-check`, `pricing-health-check`, `attribute-variant-check`, `product-seo-check`, `stock-status-snapshot` |
| Confirmation and sample report | `/free-checks/thank-you/`, `/free-checks/sample-report/` |
| Services hub and service template | `/services/` plus `catalog-management`, `product-data-enrichment`, `pricing-management`, `inventory-management`, `product-image-services`, `product-feed-management`, `ecommerce-automation` |
| Industries hub and industry template | `/industries/` plus `tires-wheels`, `auto-parts`, `health-supplements`, `fashion-apparel`, `home-furniture` |
| Flagship deep dives and tool wrappers | `/industries/tires-wheels/` plus `fitment-data`, `map-pricing`, `freight-tax`, `fitment-chatbot`, `wheel-visualizer` |
| Platforms hub and platform template | `/platforms/` plus `shopify`, `woocommerce`, `bigcommerce`, `magento`, `amazon`, `ebay`, `walmart`, `google-merchant-center` |
| Results hub and published anonymous case study | `/results/`, `/results/regional-tire-retailer/` |
| Company and authority | `/about/`, `/how-we-work/`, `/contact/`, `/data-health-standard/` |
| Resources, guides and glossary | `/resources/`, `/resources/guides/`, `/resources/guides/{article-slug}/`, `/glossary/`, `/glossary/{term}/` |
| Trust and fallback | `/privacy/`, `/terms/`, `/data-handling/`, actual HTTP 404 template |

Render real links with `href` values for all internal navigation. Keep guide filters for industry, platform and topic. Preserve the direct tool links until the live tools have been embedded or safely migrated; avoid redirecting a legacy tool route to a wrapper that links back to the same redirected URL.

## 3. Connect the production workflows

1. Configure one reusable form template in Fluent Forms or Gravity Forms. Pass the selected check and sanitized `store`, `co`, `src`, `cmp` attribution from email links. Prefill the store field; never include work emails or report data in campaign URLs.
2. Validate store and email server-side, use anti-spam controls and rate limiting, and limit optional uploads to product-only files. Keep files private; set documented size and retention limits. If the checker fetches a merchant-supplied URL, limit it to public storefront requests, including after redirects.
3. Route accepted requests to the agreed Phase A queue or the approved automated checker. Show success only after intake accepts the request. Design separate states for invalid input, accepted, insufficient data, failed, retried, and delivered. Never claim an instant result or a delivery SLA unless verified.
4. Send the report through a transactional email provider. Test sending-domain authentication, bounce handling, duplicates, and retries. Use the sample report design with scope, score, prioritized findings and fix plan. Clearly mark unassessed areas. Add cost or MAP findings only when the needed inputs were provided. Keep request fulfillment separate from optional marketing consent.
5. Connect actual calendar scheduling on Contact and the confirmation page, contact form delivery, and the newsletter platform. The preview Contact page opens a draft in the visitor’s email app; it never claims to send a message. Obtain the approved Cal.com or Calendly URL and the official social profile URLs before embedding or linking them. Remove the site-wide Make review notice from production only once the forms and report delivery are live. Add a consent control before loading non-essential analytics or embedded tracking.

## 4. Migration and approvals before publishing

- Confirm `edatix.com` as the intended canonical host and validate ownership in Search Console. Export indexed URLs from both hosts, map each legacy URL to the closest new destination, and test one-hop 301s. Verify the existing fitment tools and highest-traffic legacy service pages explicitly.
- Use one canonical URL, unique title and description, one H1, and meaningful internal links per page. Use Organization/WebSite and appropriate Service, Article and Breadcrumb schema; mark up only visible, accurate content. Noindex staging, private reports, and the confirmation endpoint. Submit the production XML sitemap after cutover.
- The anonymous retail case uses figures from the [current eDatix Results page](https://www.edatix.io/results): 8,000 SKUs, 94% fewer data-related errors, three weeks for initial cleanup, and zero suppression notices over six months. Do not attribute that project to Discounted Wheel Warehouse. Add the separate named story only with approved metrics, attribution, and assets.
- The searchable Standard lists 60 reference rules. Approve weighting, thresholds, severity, the versioned PDF, and report methodology against the actual assessment process. Approve Privacy, Terms, Data Handling, and the real retention/deletion process before launch. Marketing pages should not carry internal editorial notes or unverified claims.
- Move any older guide routes `/resources/{article-slug}/` to `/resources/guides/{article-slug}/` with one-hop redirects. Keep the unapproved named case study out of the sitemap.
- Test mobile and desktop navigation, keyboard use, reduced motion, 404s, canonical redirects, form error/empty states, transactional reports for all five checks, and campaign attribution. Verify GA4 events after consent (`check_started`, `check_submitted`, `walkthrough_booked`, `sample_report_viewed`, `standard_downloaded`) without email or store URLs in event payloads. Check staging performance, including mobile LCP, before cutover.
