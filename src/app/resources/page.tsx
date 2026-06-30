import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resources — Tire & Wheel E-Commerce Data Guides",
  description:
    "Practical guides on ACES/PIES catalog management, MAP compliance monitoring, fitment data errors, and LTL freight ops for tire & wheel e-commerce.",
  alternates: { canonical: "/resources" },
};

const articles = [
  {
    slug: "fixing-fitment-data",
    category: "Catalog Data",
    title: "Fixing Fitment Data to Cut Returns",
    excerpt:
      "Wrong fitment data is one of the most expensive problems in tire e-commerce. Here's what causes it, how to find it in your catalog, and how to fix it systematically.",
    readTime: "6 min read",
    href: "/resources/fixing-fitment-data",
  },
  {
    slug: "map-compliance",
    category: "Pricing",
    title: "Staying MAP-Compliant Across Hundreds of SKUs",
    excerpt:
      "Manual MAP monitoring breaks down fast. This guide covers how MAP violations actually happen, what they cost you, and how to run a compliance process that scales.",
    readTime: "5 min read",
    href: "/resources/map-compliance",
  },
  {
    slug: "oversized-freight-costs",
    category: "Operations",
    title: "Recovering Oversized-Freight Costs on Tire Shipments",
    excerpt:
      "Tires and wheels ship as oversized freight — and the billing rules are different from standard parcels. Here's where the money hides and how to get it back.",
    readTime: "7 min read",
    href: "/resources/oversized-freight-costs",
  },
];

const categoryColors: Record<string, string> = {
  "Catalog Data": "bg-blue-100 text-blue-700",
  Pricing: "bg-orange-100 text-orange-700",
  Operations: "bg-green-100 text-green-700",
};

const breadcrumb = breadcrumbLd([{ name: "Resources", url: "/resources" }]);

export default function ResourcesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {/* Header */}
      <section className="bg-slate-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
            Resources
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Field notes on tire &amp; wheel data
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            Practical guides on catalog ops, MAP compliance, fitment data, and freight — written for
            people who sell tires and wheels online.
          </p>
        </div>
      </section>

      {/* Article grid */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="group border border-slate-200 rounded-xl overflow-hidden hover:shadow-md hover:border-orange-200 transition-all flex flex-col"
              >
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                        categoryColors[article.category] ?? "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {article.category}
                    </span>
                    <span className="text-xs text-slate-400">{article.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-3 leading-snug group-hover:text-orange-600 transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1">
                    {article.excerpt}
                  </p>
                  <Link
                    href={article.href}
                    className="text-orange-500 hover:text-orange-600 text-sm font-semibold inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all"
                  >
                    Read article <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 bg-slate-50 rounded-2xl p-8 md:p-10 text-center border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-900 mb-3">
              More articles coming soon
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto mb-6">
              Subscribe to get field notes on tire &amp; wheel e-commerce data — catalog ops, MAP
              compliance, freight, and more.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Book a free audit while you&rsquo;re here <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
