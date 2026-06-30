import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CTABand from "@/components/CTABand";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "E-Commerce Catalog Management Services for Tire & Wheel — Edatix",
  description:
    "Catalog data, MAP compliance monitoring, LTL shipping operations, and flexible add-ons — built exclusively for tire and wheel e-commerce businesses.",
  alternates: { canonical: "/services" },
};

const categories = [
  {
    letter: "A",
    title: "Product Listings & Catalog Data",
    tagline: "We keep your catalog complete, accurate, and current.",
    description:
      "From building brand-new listings to cleaning bad data — we handle every SKU in your catalog so your store always reflects reality.",
    services: [
      "New product listings built from scratch",
      "Manufacturer launch tracking",
      "Discontinued product cleanup",
      "Data mismatch detection & correction",
      "Size-specific product images",
    ],
    href: "/services/product-listings",
    accent: "bg-orange-50 border-orange-200",
  },
  {
    letter: "B",
    title: "Pricing Management",
    tagline: "We keep your pricing competitive and compliant.",
    description:
      "Day-to-day price maintenance, rebate pricing, and MAP compliance — automated and managed so you never risk a manufacturer relationship.",
    services: [
      "Inventory & daily pricing upkeep",
      "Rebate pricing management",
      "MAP compliance enforcement",
    ],
    href: "/services/pricing",
    accent: "bg-slate-50 border-slate-200",
  },
  {
    letter: "C",
    title: "Orders & Shipping Operations",
    tagline: "We protect your margins on every order.",
    description:
      "Tires and wheels are heavy, oversized, and expensive to ship. We analyze your freight and help you plan orders to stop leaving money on the table.",
    services: ["Shipping cost analysis & savings identification", "Order planning augmentation"],
    href: "/services/orders-shipping",
    accent: "bg-orange-50 border-orange-200",
  },
  {
    letter: "D",
    title: "Add-ons & Flexible Engagements",
    tagline: "Start small, scale up.",
    description:
      "Not ready for a full engagement? Start with our free fitment chatbot, add pay-as-you-go data work, or get optional storefront design help.",
    services: [
      "Free fitment chatbot (no account needed)",
      "Pay-as-you-go data augmentation",
      "Optional UI/UX design for your storefront",
    ],
    href: "/services/add-ons",
    accent: "bg-slate-50 border-slate-200",
  },
];

const breadcrumb = breadcrumbLd([{ name: "Services", url: "/services" }]);

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Hero
        eyebrow="What we do"
        heading="Four service areas. One niche."
        subheading="Every service we offer is purpose-built for tire and wheel e-commerce. No generalist work, no divided attention — only the industry we know inside out."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Who We Serve", href: "/who-we-serve" }}
      />

      {/* Category cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.href}
                className={`group border rounded-2xl p-8 hover:shadow-lg transition-all ${cat.accent}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
                      Category {cat.letter}
                    </span>
                    <h2 className="text-xl font-bold text-slate-900 mt-1">{cat.title}</h2>
                    <p className="text-orange-600 text-sm font-medium mt-0.5 italic">{cat.tagline}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-orange-500 text-white font-black text-lg flex items-center justify-center flex-shrink-0">
                    {cat.letter}
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">{cat.description}</p>

                {/* Service list */}
                <ul className="space-y-2 mb-6">
                  {cat.services.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-slate-700 text-sm">
                      <span className="text-orange-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                      {s}
                    </li>
                  ))}
                </ul>

                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-all group-hover:gap-2.5"
                >
                  Explore this service <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why niche strip */}
      <section className="bg-slate-900 py-12 md:py-16 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-2">
                Why we only work in this niche
              </p>
              <p className="text-slate-300 leading-relaxed">
                Tire fitment specs, MAP policies, LTL freight rules, ACES/PIES data standards — this
                industry has complexity that generalist agencies miss. We don&apos;t miss it.
              </p>
            </div>
            <Link
              href="/about"
              className="flex-shrink-0 border border-slate-600 hover:border-white text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-md transition-colors text-sm"
            >
              Our background →
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        heading="Not sure which service you need?"
        subtext="Book a free 30-minute audit. We'll review your store and tell you exactly where to start."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
      />
    </>
  );
}
