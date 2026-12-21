import type { NextConfig } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://edatix.com";
const VERCEL_URL = process.env.VERCEL_URL; // e.g. "edatix-web-abc123.vercel.app"
const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

const guideSlugs = ["catalog-cleanup-checklist", "normalize-shopify-variants", "fix-shopping-availability", "spot-wheel-fitment-gaps"];

/**
 * One-hop 301s from the previous site's URLs to the closest new page.
 * Review against Search Console's indexed-URL export before launch.
 * The legacy /fitment-chatbot and /wheel-visualizer tools are intentionally NOT redirected:
 * the new wrapper pages link out to them, so redirecting would create a loop (see docs/WORDPRESS-HANDOFF.md §2).
 */
const legacyRedirects: [string, string][] = [
  ["/who-we-serve", "/industries/"],
  ["/faq", "/how-we-work/"],
  ["/thank-you", "/free-checks/thank-you/"],
  ["/services/pricing", "/services/pricing-management/"],
  ["/services/product-listings", "/services/product-feed-management/"],
  ["/services/orders-shipping", "/industries/tires-wheels/freight-tax/"],
  ["/services/add-ons", "/services/ecommerce-automation/"],
  ["/resources/map-compliance", "/industries/tires-wheels/map-pricing/"],
  ["/resources/fixing-fitment-data", "/resources/guides/spot-wheel-fitment-gaps/"],
  ["/resources/oversized-freight-costs", "/industries/tires-wheels/freight-tax/"],
  ["/results/discounted-wheel-warehouse", "/results/"],
  ...guideSlugs.map((slug): [string, string] => [`/resources/${slug}`, `/resources/guides/${slug}/`]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  // We add trailing slashes ourselves (below) so legacy URLs reach their new page in one hop.
  skipTrailingSlashRedirect: true,

  async redirects() {
    const rules = legacyRedirects.map(([source, destination]) => ({ source: `${source}{/}?`, destination, permanent: true }));
    // Production only: send the *.vercel.app deployment host to the canonical domain.
    // Never on Preview, or every preview URL would bounce to the live site.
    if (IS_PRODUCTION && VERCEL_URL && SITE_URL.startsWith("https://edatix.com")) {
      rules.push({ source: "/:path*", has: [{ type: "host", value: VERCEL_URL }], destination: `${SITE_URL}/:path*`, permanent: true } as never);
    }
    // Append the trailing slash to page URLs (not /_next assets or files with an extension).
    rules.push({ source: "/:path((?!_next/)(?!.*\\.[^/]*$)(?!.*/$).*[^/])", destination: "/:path/", permanent: true });
    return rules;
  },
};

export default nextConfig;
