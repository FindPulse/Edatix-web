import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Tire & Wheel E-Commerce Data Services for Retailers, Wholesalers & Distributors",
  description:
    "Edatix serves tire and wheel retailers, wholesalers, and distributors — fitment data for eBay Motors, MAP compliance, and catalog ops tailored for each business type.",
  alternates: { canonical: "/who-we-serve" },
};

/* ── Data ─────────────────────────────────────────────────────────── */

const audiences = [
  {
    id: "retailers",
    label: "Retailers",
    tagline: "Selling direct to consumers on your own store and marketplaces.",
    heading: "For the retailer selling direct to consumers.",
    description:
      "You're selling on Amazon, eBay Motors, your own Shopify or WooCommerce store, or all three at once. Your catalog needs to be accurate on every channel. Your pricing needs to stay MAP-compliant. And every wrong-fit order is a return, a bad review, and lost margin you can't get back.",
    challenges: [
      {
        title: "Wrong fitment data causing returns",
        description:
          "A customer orders tires that don't fit their vehicle. The return ships at your cost. The one-star review stays. And it started with one wrong field in your catalog.",
      },
      {
        title: "Marketplace listing suppression",
        description:
          "Amazon and eBay penalize listings with incorrect fitment data, missing spec fields, or mismatched attributes — removing your products from search without warning.",
      },
      {
        title: "MAP violations risking manufacturer relationships",
        description:
          "Pricing at or below MAP across multiple channels manually is exhausting and error-prone. One sustained violation can cost you a manufacturer account.",
      },
      {
        title: "Catalog falling behind launches and discontinuations",
        description:
          "Manufacturers release new products and retire old ones constantly. Without a team watching the feeds, your catalog drifts further from reality every week.",
      },
    ],
    services: [
      {
        title: "Product Listings & Catalog Data",
        description: "Keeps your listings accurate, current, and suppression-free across all channels.",
        href: "/services/product-listings",
      },
      {
        title: "Pricing Management",
        description: "Enforces MAP compliance automatically so you never have to check manually again.",
        href: "/services/pricing",
      },
      {
        title: "Free Fitment Chatbot",
        description: "Answers 'will this fit my vehicle?' on your store, reducing wrong-fit orders and returns.",
        href: "/fitment-chatbot",
      },
    ],
  },
  {
    id: "wholesalers",
    label: "Wholesalers",
    tagline: "Managing massive SKU counts and selling to dealer networks.",
    heading: "For the wholesaler managing scale and dealer pricing.",
    description:
      "You're managing tens of thousands of SKUs across multiple brands, syndicating data to dealer portals, and running tiered pricing structures that change by account, volume, and rebate window. The catalog work alone is a full-time job — and it's one that's easy to get wrong at scale.",
    challenges: [
      {
        title: "Massive SKU counts impossible to maintain manually",
        description:
          "A 20,000+ SKU catalog doesn't get maintained — it drifts. Without a systematic process, errors accumulate and data quality becomes a competitive liability.",
      },
      {
        title: "Tiered and dealer pricing complexity",
        description:
          "Different price levels for different dealer tiers, volume breaks, and seasonal promotions — managed manually across multiple channels is an error waiting to happen.",
      },
      {
        title: "Rebate programs that are hard to track at scale",
        description:
          "Manufacturer rebate windows, eligibility rules, and SKU mappings across dozens of brands require constant attention — and misapplied rebates directly hit your margin.",
      },
      {
        title: "Data syndication to dealer and retailer networks",
        description:
          "Pushing consistent, accurate product data to your dealer network — with the right pricing tier for each — is a logistics problem that gets messier as you grow.",
      },
    ],
    services: [
      {
        title: "Product Listings & Catalog Data",
        description: "Bulk catalog management built for high SKU counts — with systematic quality control.",
        href: "/services/product-listings",
      },
      {
        title: "Pricing Management",
        description: "Tiered dealer pricing, rebate management, and MAP compliance at scale.",
        href: "/services/pricing",
      },
      {
        title: "Data Management Augmentation",
        description: "Extra bandwidth for large-scale projects — pay-as-you-go with no retainer required.",
        href: "/services/add-ons",
      },
    ],
  },
  {
    id: "distributors",
    label: "Distributors",
    tagline: "Syndicating product data across channels, brands, and partners.",
    heading: "For the distributor managing data across a complex network.",
    description:
      "You sit between manufacturers and retailers, moving product and data simultaneously. Keeping your product information consistent across multiple sales channels, fulfillment partners, and retail integrations is a constant challenge — and the freight costs across your logistics network are an even bigger one.",
    challenges: [
      {
        title: "Multi-channel data inconsistencies",
        description:
          "The same product described differently on Amazon, your B2B portal, and your EDI feeds creates downstream errors and erodes trust with retail partners.",
      },
      {
        title: "Keeping up with multiple manufacturer feeds",
        description:
          "When you carry 50+ brands, manufacturer data updates, launches, and discontinuations come from all directions simultaneously. Someone has to be watching all of them.",
      },
      {
        title: "Complex logistics and freight cost management",
        description:
          "Distributing tires and wheels at scale means navigating LTL freight, oversized surcharges, and carrier rules across a wide range of routes — with margin on the line at every shipment.",
      },
      {
        title: "Order planning across a complex supply chain",
        description:
          "Balancing inventory across multiple brands, fulfillment locations, and lead times requires data-driven order planning — not spreadsheets and guesswork.",
      },
    ],
    services: [
      {
        title: "Product Listings & Catalog Data",
        description: "Multi-channel data consistency and manufacturer feed monitoring across all your brands.",
        href: "/services/product-listings",
      },
      {
        title: "Orders & Shipping Operations",
        description: "Freight cost analysis and order planning for complex distribution logistics.",
        href: "/services/orders-shipping",
      },
      {
        title: "Data Management Augmentation",
        description: "Flexible, scalable data support that grows with your network — no long-term commitment required.",
        href: "/services/add-ons",
      },
    ],
  },
];

/* ── Page ─────────────────────────────────────────────────────────── */

export default function WhoWeServePage() {
  return (
    <>
      {/* Hero */}
      <Hero
        eyebrow="Who we serve"
        heading="Built for every tier of the tire & wheel industry."
        subheading="Retailers, wholesalers, and distributors all face different e-commerce challenges. We serve all three — with services tuned to what each operation actually needs."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
      />

      {/* Sticky in-page navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto gap-0">
            {audiences.map((a) => (
              <a
                key={a.id}
                href={`#${a.id}`}
                className="flex-shrink-0 px-6 py-4 text-sm font-semibold text-slate-500 hover:text-orange-500 border-b-2 border-transparent hover:border-orange-500 transition-all whitespace-nowrap"
              >
                {a.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ── Audience sections ────────────────────────────────────── */}
      {audiences.map((audience, idx) => {
        const isDark = idx === 1; // Wholesalers get the dark treatment
        const bg = isDark ? "bg-slate-900 text-white" : idx === 2 ? "bg-slate-50" : "bg-white";
        const headingColor = isDark ? "text-white" : "text-slate-900";
        const bodyColor = isDark ? "text-slate-300" : "text-slate-600";
        const cardBg = isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200";
        const cardTitle = isDark ? "text-white" : "text-slate-900";
        const cardBody = isDark ? "text-slate-400" : "text-slate-600";
        const tagColor = "text-orange-400";
        const serviceCardBg = isDark
          ? "bg-slate-800/60 border-slate-700 hover:border-orange-500"
          : "bg-white border-slate-200 hover:border-orange-300 hover:shadow-sm";
        const serviceTitle = isDark ? "text-white" : "text-slate-900";
        const serviceBody = isDark ? "text-slate-400" : "text-slate-500";
        const serviceLink = "text-orange-400 hover:text-orange-300";

        return (
          <section
            key={audience.id}
            id={audience.id}
            className={`py-16 md:py-24 scroll-mt-28 ${bg}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

              {/* Section header */}
              <div className="mb-12">
                <span className={`text-xs font-bold uppercase tracking-widest ${tagColor}`}>
                  {audience.label}
                </span>
                <h2 className={`mt-2 text-3xl sm:text-4xl font-bold leading-tight ${headingColor}`}>
                  {audience.heading}
                </h2>
                <p className={`mt-4 text-lg leading-relaxed max-w-2xl ${bodyColor}`}>
                  {audience.description}
                </p>
              </div>

              {/* Two-column: challenges + services */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

                {/* Challenges */}
                <div>
                  <h3 className={`text-sm font-semibold uppercase tracking-widest mb-5 ${tagColor}`}>
                    Your challenges
                  </h3>
                  <div className="space-y-4">
                    {audience.challenges.map((c) => (
                      <div
                        key={c.title}
                        className={`border rounded-xl p-5 ${cardBg}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 flex-shrink-0 text-orange-500">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                            </svg>
                          </span>
                          <div>
                            <h4 className={`font-semibold text-sm mb-1 ${cardTitle}`}>{c.title}</h4>
                            <p className={`text-sm leading-relaxed ${cardBody}`}>{c.description}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Services + CTA */}
                <div className="flex flex-col justify-between gap-8">
                  <div>
                    <h3 className={`text-sm font-semibold uppercase tracking-widest mb-5 ${tagColor}`}>
                      How we help
                    </h3>
                    <div className="space-y-4">
                      {audience.services.map((s) => (
                        <Link
                          key={s.href}
                          href={s.href}
                          className={`group block border rounded-xl p-5 transition-all ${serviceCardBg}`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className={`font-semibold text-sm mb-1 ${serviceTitle}`}>{s.title}</h4>
                              <p className={`text-sm leading-relaxed ${serviceBody}`}>{s.description}</p>
                            </div>
                            <span className={`flex-shrink-0 mt-0.5 text-lg transition-transform group-hover:translate-x-1 ${serviceLink}`}>
                              →
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Per-audience CTA */}
                  <div className={`rounded-xl p-6 border ${isDark ? "bg-orange-500/10 border-orange-500/30" : "bg-orange-50 border-orange-200"}`}>
                    <p className={`text-sm font-semibold mb-1 ${isDark ? "text-orange-400" : "text-orange-600"}`}>
                      Ready to talk about your operation?
                    </p>
                    <p className={`text-sm mb-4 ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                      Book a free 30-minute audit. We&apos;ll review your current setup and tell you exactly where we&apos;d start.
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-md text-sm transition-colors"
                    >
                      Book a Free Audit <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* "Not sure which fits you?" bridge section */}
      <section className="py-14 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Not sure which category you fall into?
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Many of our clients span more than one category — a wholesaler who also retails direct, or a
            distributor who operates a dealer portal. The free audit is the right place to start
            regardless. We&apos;ll figure out what fits your operation together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Book a Free Audit
            </Link>
            <Link
              href="/services"
              className="border border-slate-300 hover:border-slate-500 text-slate-700 font-semibold px-6 py-3 rounded-md transition-colors"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        heading="Your industry deserves a specialist."
        subtext="Every service we offer is designed for tire and wheel businesses specifically — because that&apos;s all we do."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}
