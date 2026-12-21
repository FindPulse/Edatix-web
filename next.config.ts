import type { NextConfig } from "next";

// TODO: Set NEXT_PUBLIC_BASE_URL=https://edatix.com in Vercel environment variables
// once your custom domain is live. The staging → production 301 redirect below only
// activates when VERCEL_URL (set automatically by Vercel) and NEXT_PUBLIC_BASE_URL are
// both present and NEXT_PUBLIC_BASE_URL points to the real domain.
const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://edatix.com";
const VERCEL_URL = process.env.VERCEL_URL; // e.g. "edatix-web.vercel.app"

const nextConfig: NextConfig = {
  poweredByHeader: false,

  async rewrites() {
    return [{ source: "/make-preview", destination: "/make-preview/index.html" }];
  },

  async redirects() {
    if (!VERCEL_URL || !SITE_URL.startsWith("https://edatix.com")) return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: VERCEL_URL }],
        destination: `${SITE_URL}/:path*`,
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
