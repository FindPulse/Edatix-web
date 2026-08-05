import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import ResultsShowcase from "@/components/sections/ResultsShowcase";
import CTABand from "@/components/sections/CTABand";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Client Results — Tire & Wheel E-Commerce Data Services",
  description:
    "Real outcomes from tire and wheel e-commerce — catalog cleanup, MAP compliance, and freight savings. Names anonymized, numbers verified.",
  alternates: { canonical: "/results" },
};

const caseStudies = [
  {
    id: "retailer",
    label: "Regional retailer",
    headline: "8,000 SKUs, years of drift, Amazon suppressing listings",
    story:
      "Their catalog had been patched together for years — wrong load indexes, stale fitment, listings pulled without anyone noticing. We audited everything in three weeks, fixed the feed at the source, and set up ongoing monitoring so manufacturer updates don't pile up again.",
    metrics: [
      { value: "94%", label: "Fewer data-related errors" },
      { value: "0", label: "Suppression notices in 6 mo." },
      { value: "3 wks", label: "Initial cleanup" },
    ],
    quote:
      "We used to lose a full Monday every month fixing listing errors. Haven't touched that spreadsheet since March.",
    quoteAuthor: "Operations manager, regional tire retailer",
    image: images.pageResultsRetail,
  },
  {
    id: "distributor",
    label: "Wheel distributor",
    headline: "MAP violations across four channels — manufacturer ready to pull the account",
    story:
      "Pricing was checked by hand, when someone had time. Violations stacked up on Amazon and eBay until the rep called. We mapped MAP rules by brand, automated daily sweeps, and corrected the backlog before the next review.",
    metrics: [
      { value: "100%", label: "MAP compliance since launch" },
      { value: "4", label: "Channels monitored" },
      { value: "6 mo+", label: "Zero violations" },
    ],
    quote:
      "MAP was a weekly argument with our rep. Haven't had that call in six months.",
    quoteAuthor: "E-commerce director, wheel distributor",
    image: images.pageResultsDistributor,
  },
  {
    id: "wholesaler",
    label: "Tire wholesaler",
    headline: "Shipping looked fine on the P&L until we mapped it SKU by SKU",
    story:
      "Oversized surcharges and dim-weight rules were different on almost every carrier they used. Nobody had lined up actual cost per wheel set against what they quoted customers. The audit found over $40K in annualized savings — mostly routing and packaging, not magic.",
    metrics: [
      { value: "$40K+", label: "Annual savings found" },
      { value: "15%", label: "Freight cost down" },
      { value: "90 days", label: "To first changes live" },
    ],
    quote:
      "I knew shipping was expensive. I didn't know we were picking the wrong carrier on half our wheel sets.",
    quoteAuthor: "Owner, tire wholesaler",
    image: images.pageResultsWholesale,
  },
];

const aggregateStats = [
  { value: "12K+", label: "SKUs cleaned" },
  { value: "94%", label: "Avg. error drop" },
  { value: "$40K+", label: "Freight savings found" },
  { value: "3×", label: "Faster update cycles" },
];

const breadcrumb = breadcrumbLd([{ name: "Results", url: "/results" }]);

export default function ResultsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="Results"
        heading={
          <>
            Real numbers.
            <br />
            Anonymous names.
          </>
        }
        subheading="We don't put client logos on the site without permission. What you see here is verified work — business type and metrics, not marketing fluff. Ask for a reference on the audit call if you want one."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Our Services", href: "/services" }}
        image={images.pageResultsHero}
      />

      <ResultsShowcase cases={caseStudies} />

      <section className="border-y border-rubber-800 bg-rubber-atmosphere py-14 md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-center text-xs font-bold uppercase tracking-widest text-rim">
            Across recent engagements
          </p>
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {aggregateStats.map((m) => (
              <div key={m.label}>
                <p className="text-4xl font-black tabular-nums text-chrome sm:text-5xl">{m.value}</p>
                <p className="mt-2 text-sm text-muted">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        heading="Want to know what's hiding in your catalog?"
        subtext="We'll run the same kind of review on your store — free, thirty minutes, no obligation."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}
