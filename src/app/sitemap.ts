import { MetadataRoute } from "next";

// TODO: Update BASE_URL to your production domain once live (e.g. https://edatix.com)
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL ?? "https://edatix.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const routes: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "/",                                     priority: 1.0, freq: "weekly"  },
    { path: "/services",                             priority: 0.9, freq: "monthly" },
    { path: "/services/product-listings",            priority: 0.9, freq: "monthly" },
    { path: "/services/pricing",                     priority: 0.9, freq: "monthly" },
    { path: "/services/orders-shipping",             priority: 0.9, freq: "monthly" },
    { path: "/services/add-ons",                     priority: 0.8, freq: "monthly" },
    { path: "/who-we-serve",                         priority: 0.8, freq: "monthly" },
    { path: "/results",                              priority: 0.8, freq: "monthly" },
    { path: "/about",                                priority: 0.7, freq: "monthly" },
    { path: "/contact",                              priority: 0.8, freq: "monthly" },
    { path: "/faq",                                  priority: 0.7, freq: "monthly" },
    { path: "/fitment-chatbot",                      priority: 0.8, freq: "monthly" },
    { path: "/wheel-visualizer",                     priority: 0.8, freq: "monthly" },
    { path: "/resources",                            priority: 0.8, freq: "weekly"  },
    { path: "/resources/fixing-fitment-data",        priority: 0.7, freq: "monthly" },
    { path: "/resources/map-compliance",             priority: 0.7, freq: "monthly" },
    { path: "/resources/oversized-freight-costs",    priority: 0.7, freq: "monthly" },
    { path: "/privacy",                              priority: 0.3, freq: "yearly"  },
    { path: "/terms",                                priority: 0.3, freq: "yearly"  },
  ];

  return routes.map(({ path, priority, freq }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency: freq,
    priority,
  }));
}
