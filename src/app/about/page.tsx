import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CTABand from "@/components/CTABand";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Edatix — Tire & Wheel E-Commerce Data Specialists",
  description:
    "Edatix is a done-for-you e-commerce data and operations company built exclusively for the tire and wheel industry. We speak tire.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Accuracy over speed",
    description:
      "Bad data moves fast and causes slow damage — suppressed listings, wrong-fit returns, MAP violations that take months to surface. We'd rather take the extra day to get it right than ship something that causes problems a quarter later.",
  },
  {
    title: "Niche over breadth",
    description:
      "We could serve any product category. We choose not to. The tire and wheel industry has its own language, its own data standards, its own freight rules — and staying in this lane means we serve our clients at a depth that generalists can't match.",
  },
  {
    title: "Outcomes over activity",
    description:
      "We measure our work by results — fewer errors, better compliance, lower freight costs — not by hours logged or tasks closed. If the catalog isn't improving, something is wrong and we own it.",
  },
];

const expertise = [
  { label: "ACES / PIES data standards", detail: "The Auto Care Association's fitment and product data specs — we structure every catalog to these standards for maximum marketplace compatibility." },
  { label: "Tire size nomenclature", detail: "Width / aspect ratio / rim diameter / load index / speed rating / UTQG. Every field, correctly sourced and validated." },
  { label: "MAP & rebate policy management", detail: "Manufacturer pricing rules, rebate windows, and channel-specific compliance — we know how they work and how to enforce them automatically." },
  { label: "Oversized freight rules", detail: "LTL carrier policies, dimensional weight pricing, and oversized surcharges for tires and wheels — where the margin hides on every shipment." },
  { label: "Marketplace listing requirements", detail: "Amazon, eBay Motors, Walmart, Google Shopping — fitment data requirements, suppression triggers, and listing quality rules specific to auto parts." },
  { label: "Fitment data accuracy", detail: "Year / make / model / trim fitment — the most critical data for tire and wheel listings. We validate against industry fitment databases, not guesses." },
];

const breadcrumb = breadcrumbLd([{ name: "About", url: "/about" }]);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <Hero
        eyebrow="About Edatix"
        heading="The data team tire & wheel businesses actually needed."
        subheading="We built Edatix around a single observation: tire and wheel e-commerce has data and operations problems that generic agencies consistently get wrong — because they don't understand the industry."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />

      {/* Origin story */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            <div className="lg:col-span-3">
              <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
                Why we exist
              </p>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Tire and wheel data isn&apos;t like other product data.
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  A 235/55R17 isn&apos;t just a product name — it&apos;s a structured spec that
                  determines fitment for specific vehicles, load capacity, speed safety, and eligibility
                  on specific marketplaces. Getting one field wrong doesn&apos;t just make a listing
                  look bad. It causes a return, a bad review, or a suppressed listing.
                </p>
                <p>
                  Tire and wheel sellers deal with this complexity constantly: ACES fitment data,
                  PIES product attributes, MAP pricing enforcement, manufacturer rebate windows,
                  oversized LTL freight rules. Most e-commerce service companies don&apos;t know any
                  of these things — and their work shows it.
                </p>
                <p>
                  We built Edatix to serve this industry properly. Every service we offer comes from
                  deep familiarity with how tire and wheel e-commerce actually works — not applied
                  frameworks from other product categories.
                </p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-slate-900 rounded-2xl p-7 text-white">
                <p className="text-orange-400 text-xs font-semibold uppercase tracking-widest mb-4">
                  Our focus
                </p>
                <ul className="space-y-3">
                  {[
                    "Tire & wheel retailers",
                    "Tire & wheel wholesalers",
                    "Tire & wheel distributors",
                    "No other industries",
                  ].map((item, i) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          i < 3 ? "bg-orange-500" : "bg-slate-600"
                        }`}
                      />
                      <span className={i < 3 ? "text-white" : "text-slate-500 line-through"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-slate-700">
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Staying in one niche means deeper knowledge, better results, and a team that
                    understands your business without a lengthy onboarding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
              How we work
            </p>
            <h2 className="text-3xl font-bold text-slate-900">What we believe.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white rounded-xl p-7 border border-slate-200">
                <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-5">
                  <span className="w-3 h-3 rounded-full bg-orange-500" />
                </div>
                <h3 className="font-bold text-slate-900 text-lg mb-3">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise grid */}
      <section className="py-16 md:py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
              Industry knowledge
            </p>
            <h2 className="text-3xl font-bold text-white">
              What we know that generic agencies don&apos;t.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {expertise.map((e) => (
              <div
                key={e.label}
                className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                  <span className="text-white font-semibold text-sm">{e.label}</span>
                </div>
                <p className="text-slate-400 text-xs leading-relaxed">{e.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we engage */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
            How we engage
          </p>
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            Every engagement starts with a free audit.
          </h2>
          <p className="text-slate-600 leading-relaxed mb-4">
            We don&apos;t sell packages from a price sheet. We start by understanding your operation
            — your SKU count, your channels, your current data quality, and your biggest pain — and
            then we scope a plan that fits what you actually need.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            The audit is free, takes 30 minutes, and has no obligation. If we&apos;re a fit, we
            move forward. If we&apos;re not, we&apos;ll tell you that too.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-md transition-colors"
          >
            Book a Free Audit
          </Link>
        </div>
      </section>

      <CTABand
        heading="Built for your industry. Ready for your operation."
        subtext="Book a free 30-minute audit and see what industry-specific e-commerce support actually looks like."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}
