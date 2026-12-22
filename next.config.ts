import type { NextConfig } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://edatix.com";
const CANONICAL_HOST = new URL(SITE_URL).host; // edatix.com
const IS_PRODUCTION = process.env.VERCEL_ENV === "production";

const guideSlugs = ["catalog-cleanup-checklist", "normalize-shopify-variants", "fix-shopping-availability", "spot-wheel-fitment-gaps"];

/**
 * One-hop 301s from the previous site's URLs to the closest new page.
 * Review against Search Console's indexed-URL export before launch.
 * The previous /fitment-chatbot and /wheel-visualizer tools now live on their Tires & Wheels pages
 * (query strings such as ?tiresize=&wheel= are carried over by the redirect).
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
  ["/wheel-visualizer", "/industries/tires-wheels/wheel-visualizer/"],
  ["/fitment-chatbot", "/industries/tires-wheels/fitment-chatbot/"],
  ...guideSlugs.map((slug): [string, string] => [`/resources/${slug}`, `/resources/guides/${slug}/`]),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: true,
  // We add trailing slashes ourselves (below) so legacy URLs reach their new page in one hop.
  skipTrailingSlashRedirect: true,

  async redirects() {
    const rules = [];
    // Production only: every other host (edatix.io, www.edatix.io, www.edatix.com, *.vercel.app) → the final URL on
    // the canonical domain in ONE hop, keeping the query string (UTM / campaign links from email still work).
    // Never on Preview, or preview URLs would bounce to the live site.
    if (IS_PRODUCTION) {
      const offHost = [{ type: "host" as const, value: CANONICAL_HOST }];
      rules.push(
        ...legacyRedirects.map(([source, destination]) => ({ source: `${source}{/}?`, missing: offHost, destination: `${SITE_URL}${destination}`, permanent: true })),
        { source: "/", missing: offHost, destination: `${SITE_URL}/`, permanent: true },
        // Pages only (with their trailing slash). /_next assets, /api and files (images, robots.txt, sitemap.xml) are
        // served on any host: the image optimizer fetches sources internally and must not be redirected.
        { source: "/:path((?!_next/|api/)(?!.*\\.[^/]*$).+)", missing: offHost, destination: `${SITE_URL}/:path/`, permanent: true },
      );
    }
    rules.push(...legacyRedirects.map(([source, destination]) => ({ source: `${source}{/}?`, destination, permanent: true })));
    // Append the trailing slash to page URLs (not /_next assets or files with an extension).
    rules.push({ source: "/:path((?!_next/)(?!.*\\.[^/]*$)(?!.*/$).*[^/])", destination: "/:path/", permanent: true });
    return rules;
  },
};

export default nextConfig;
