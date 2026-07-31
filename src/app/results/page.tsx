import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import CaseStudyCard from "@/components/sections/CaseStudyCard";
import CTABand from "@/components/sections/CTABand";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Client Results — Tire & Wheel E-Commerce Data Services",
  description:
    "Real outcomes from tire and wheel e-commerce businesses — catalog cleanup, MAP compliance, and freight savings. Names anonymized, numbers real.",
  alternates: { canonical: "/results" },
};

const caseStudies = [
  {
    clientType: "Regional Tire Retailer",
    challenge:
      "8,000+ SKU catalog with years of accumulated data errors. Amazon was suppressing dozens of listings. Wrong-fit returns were running above 4% of orders.",
    outcome:
      "Full catalog audited and corrected in three weeks. Suppressed listings restored. Fitment-related returns dropped 94% in the following quarter.",
    metrics: [
      { value: "94%", label: "Reduction in data errors" },
      { value: "8,000+", label: "SKUs cleaned" },
      { value: "3 wks", label: "To completion" },
    ],
    quote:
      "We went from spending three days a month fixing listing errors to zero. The catalog is always current with manufacturer updates now.",
    quoteAuthor: "Operations Manager, Regional Tire Retailer",
  },
  {
    clientType: "Wheel Distributor",
    challenge:
      "Manual MAP compliance checking was failing across four sales channels. A major wheel manufacturer threatened account suspension after repeated violations.",
    outcome:
      "MAP compliance automated across all channels. Zero violations in the six months since implementation. Manufacturer relationship fully restored.",
    metrics: [
      { value: "100%", label: "MAP compliance rate" },
      { value: "4", label: "Channels covered" },
      { value: "0", label: "Violations in 6+ months" },
    ],
    quote:
      "MAP pricing compliance was a constant headache. Now it's fully handled and we haven't had a single manufacturer complaint in six months.",
    quoteAuthor: "E-commerce Director, Wheel Distributor",
  },
  {
    clientType: "Tire Wholesaler",
    challenge:
      "Margin squeeze on oversized tire and wheel shipments with no visibility into where carrier surcharges were accumulating across routes and SKUs.",
    outcome:
      "Comprehensive freight audit identified over $40,000 in annualized recoverable costs through carrier changes, routing adjustments, and packaging configs.",
    metrics: [
      { value: "$40K+", label: "Annual savings identified" },
      { value: "15%", label: "Freight cost reduction" },
      { value: "90 days", label: "To first savings" },
    ],
    quote:
      "The shipping audit paid for itself many times over in the first year. We had no idea how much we were leaving on the table with every order.",
    quoteAuthor: "Owner, Tire Wholesaler",
  },
];

const aggregateStats = [
  { value: "12,000+", label: "SKUs cleaned & managed" },
  { value: "94%", label: "Average data error reduction" },
  { value: "$40K+", label: "Annual freight savings identified" },
  { value: "3×", label: "Faster catalog update cycles" },
];

const breadcrumb = breadcrumbLd([{ name: "Results", url: "/results" }]);

export default function ResultsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Hero
        eyebrow="Results"
        heading="Real outcomes for tire & wheel businesses."
        subheading="Every number below comes from real client work. Names are anonymized — but the results aren't."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
      />

      {/* Transparency note */}
      <section className="bg-surface border-b border-rubber-700/20 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-graphite text-sm leading-relaxed">
            We don&apos;t share client names publicly without permission. All case studies use
            anonymized business types with accurate numbers. If you&apos;d like to speak with a
            reference client, just ask on the audit call.
          </p>
        </div>
      </section>

      {/* Case study cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {caseStudies.map((cs) => (
              <CaseStudyCard key={cs.clientType} {...cs} />
            ))}
          </div>
        </div>
      </section>

      {/* Aggregate stats */}
      <section className="bg-rubber-950 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-rim text-sm font-semibold uppercase tracking-widest text-center mb-12">
            Combined across all clients
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {aggregateStats.map((m) => (
              <div key={m.label}>
                <div className="text-4xl sm:text-5xl font-bold text-rim mb-2 leading-none">
                  {m.value}
                </div>
                <div className="text-graphite text-sm leading-snug mt-2">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        heading="Want results like these?"
        subtext="Book a free audit — we'll review your catalog, pricing, and shipping and tell you exactly where the opportunities are."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}
