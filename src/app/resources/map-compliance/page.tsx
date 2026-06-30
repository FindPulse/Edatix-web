import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "MAP Violation Detection & Compliance for Tire & Wheel Sellers",
  description:
    "Manual MAP monitoring breaks at scale. Learn how MAP violations happen in tire & wheel e-commerce, what they cost, and how to run a compliance process that works.",
  alternates: { canonical: "/resources/map-compliance" },
};

// TODO: This article is a structured stub. Replace each section body with full
//       editorial content. Suggested length: 1,200–1,600 words.

const breadcrumb = breadcrumbLd([
  { name: "Resources", url: "/resources" },
  { name: "MAP Compliance", url: "/resources/map-compliance" },
]);

export default function MapCompliancePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <header className="bg-slate-900 text-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-orange-500/20 text-orange-300 text-xs font-semibold px-3 py-1 rounded-full">
              Pricing
            </span>
            <span className="text-slate-500 text-xs">5 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            Staying MAP-Compliant Across Hundreds of SKUs
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Manual MAP monitoring breaks down fast. Here&rsquo;s how violations actually happen,
            what they cost you, and how to run a compliance process that scales.
          </p>
        </div>
      </header>

      <article className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10" aria-label="Table of contents">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">In this article</p>
            <ol className="space-y-2">
              {[
                "What MAP is — and what it isn't",
                "How MAP violations happen in tire & wheel e-commerce",
                "The real cost of going below MAP",
                "Why manual monitoring fails at scale",
                "Building a scalable MAP compliance process",
                "What to do when you find a violation",
              ].map((item, i) => (
                <li key={i} className="text-sm text-slate-600 flex gap-2">
                  <span className="text-orange-500 font-semibold flex-shrink-0">{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-10 text-slate-700 leading-relaxed">

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">What MAP is — and what it isn&rsquo;t</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain MAP (Minimum Advertised Price) vs. MSRP vs. floor price. Clarify what
                manufacturers can and can&rsquo;t enforce. Note that tire brands vary in how strictly
                they enforce MAP. ~150–200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                How MAP violations happen in tire &amp; wheel e-commerce
              </h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Cover the 4–5 most common causes — algorithmic repricing, competitor price
                matching, promotional discounts applied incorrectly, channel-specific pricing rules,
                clearance items going below MAP. ~200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">The real cost of going below MAP</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain the consequences — manufacturer warnings, loss of co-op advertising
                funds, account termination risk, brand relationship damage. Mention that Edatix&rsquo;s
                clients have maintained 100% MAP compliance through managed monitoring. ~150–200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Why manual monitoring fails at scale</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain the math — if you have 500 SKUs on 4 channels, that&rsquo;s 2,000
                price points to check. Prices change daily. Manual checks = 8–15 hours/week wasted,
                plus detection lag. Link to{" "}
                <Link href="/services/pricing" className="text-orange-500">pricing management service</Link>
                . ~150 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Building a scalable MAP compliance process
              </h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Practical steps — maintain a live MAP reference file, set up automated price
                monitoring, define an escalation process when violations are found, review MAP
                agreements with each manufacturer annually. ~200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">What to do when you find a violation</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Step-by-step: correct the price within 24 hrs, notify the manufacturer
                proactively, document the cause and fix for your records, audit for similar pricing
                rules that may trigger future violations. ~150 words.]
              </p>
            </section>
          </div>

          <aside className="mt-12 bg-slate-50 rounded-xl p-6 border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-3">Related from Edatix</p>
            <ul className="space-y-2">
              <li>
                <Link href="/services/pricing" className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors">
                  Pricing Management &amp; MAP Compliance service →
                </Link>
              </li>
              <li>
                <Link href="/results" className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors">
                  Client results: 100% MAP compliance maintained →
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </article>

      <section className="bg-orange-500 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Find out if your catalog has MAP violations right now
          </h2>
          <p className="text-orange-100 mb-8">
            A free audit covers your pricing surface — we&rsquo;ll show you what we find.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-semibold px-7 py-3.5 rounded-md transition-colors"
          >
            Book a Free Audit <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
