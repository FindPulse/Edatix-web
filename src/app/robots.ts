import { MetadataRoute } from "next";

// TODO: Update BASE_URL to your production domain (e.g. https://edatix.com)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://edatix.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/thank-you"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
