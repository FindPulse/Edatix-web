import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tire Fitment Data Errors Causing Returns — How to Fix Them",
  description:
    "Wrong fitment data causes wrong-fit orders, returns, and marketplace penalties. Learn what causes fitment errors in tire catalogs and how to fix them systematically.",
  alternates: { canonical: "/resources/fixing-fitment-data" },
};

// TODO: This article is a structured stub. Replace each section body with full
//       editorial content. Suggested length: 1,200–1,800 words for SEO value.
//       Internal links are already wired to the correct service pages.

const breadcrumb = breadcrumbLd([
  { name: "Resources", url: "/resources" },
  { name: "Fixing Fitment Data", url: "/resources/fixing-fitment-data" },
]);

export default function FixingFitmentDataPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      {/* Article header */}
      <header className="bg-slate-900 text-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-blue-500/20 text-blue-300 text-xs font-semibold px-3 py-1 rounded-full">
              Catalog Data
            </span>
            <span className="text-slate-500 text-xs">6 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            Fixing Fitment Data to Cut Returns
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Wrong fitment data is one of the most expensive, least-visible problems in tire
            e-commerce. Here&rsquo;s what causes it, how to find it in your catalog, and how to
            eliminate it systematically.
          </p>
        </div>
      </header>

      {/* Article body */}
      <article className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Table of contents */}
          <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10" aria-label="Table of contents">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">In this article</p>
            <ol className="space-y-2">
              {[
                "What is fitment data and why does it break?",
                "How fitment errors reach your live listings",
                "What wrong-fit orders actually cost you",
                "The ACES/PIES standard and why it matters",
                "How to audit your own catalog for fitment errors",
                "Preventing errors from coming back",
              ].map((item, i) => (
                <li key={i} className="text-sm text-slate-600 flex gap-2">
                  <span className="text-orange-500 font-semibold flex-shrink-0">{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </nav>

          <div className="prose-custom space-y-10 text-slate-700 leading-relaxed">

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                What is fitment data and why does it break?
              </h2>
              {/* TODO: Write 200–250 words explaining:
                   - What fitment data is (year/make/model/submodel/engine)
                   - How it differs from product specs
                   - Why it's complex for tires (same tire can fit 200 vehicles, wrong for 5)
                   - Sources: ACES/PIES standard, manufacturer fitment guides, TecDoc
              */}
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Editorial draft for this section — explain fitment data structure,
                year/make/model/submodel/engine, and why errors are common. ~200–250 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                How fitment errors reach your live listings
              </h2>
              {/* TODO: Write 150–200 words explaining:
                   - Manual data entry mistakes
                   - Manufacturer feed errors passed through
                   - Conflicting data between channels
                   - Stale fitment data not updated with model year changes
              */}
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain the 3–4 common paths fitment errors take from source to live listing.
                Include real examples where possible. ~150–200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                What wrong-fit orders actually cost you
              </h2>
              {/* TODO: Write 150–200 words covering:
                   - Return freight (oversized = expensive)
                   - Marketplace metrics (order defect rate, return rate thresholds)
                   - Review damage from frustrated customers
                   - Staff time processing returns
                   Include the 94% error-reduction stat from Edatix's work.
              */}
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Quantify the cost of fitment errors — freight, reviews, marketplace penalties,
                staff time. Mention Edatix&rsquo;s 94% error reduction result. ~150–200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                The ACES/PIES standard and why it matters
              </h2>
              {/* TODO: Write 200–250 words explaining:
                   - What ACES (Aftermarket Catalog Exchange Standard) is
                   - What PIES (Product Information Exchange Standard) covers
                   - How they're used by the Auto Care Association
                   - Why validating against ACES/PIES catches errors manual checks miss
                   - Link: /services/product-listings (our catalog data service validates against this)
              */}
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain ACES/PIES in plain language for a non-technical audience. Mention
                Edatix validates every SKU against these standards.{" "}
                <Link href="/services/product-listings" className="text-orange-500">
                  See our catalog data service
                </Link>
                . ~200–250 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                How to audit your own catalog for fitment errors
              </h2>
              {/* TODO: Write 200–250 words with actionable steps:
                   1. Export your current fitment data
                   2. Cross-reference against an authoritative fitment source (ACES file or manufacturer guide)
                   3. Spot-check high-return SKUs first
                   4. Use YMM lookup tools to verify a sample
                   5. Flag stale entries (no update in 12+ months)
              */}
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Practical 5-step audit process owners can run themselves. Include a note that
                Edatix&rsquo;s free audit covers this for them. ~200–250 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Preventing errors from coming back
              </h2>
              {/* TODO: Write 150–200 words covering:
                   - Ongoing validation vs one-time cleanup
                   - Monitoring manufacturer fitment updates
                   - Why fitment data is never "done"
                   - CTA: link to /services/product-listings and /contact
              */}
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain that one-time cleanup isn&rsquo;t enough — fitment data must be
                maintained. Transition to Edatix&rsquo;s managed service. ~150–200 words.]
              </p>
            </section>
          </div>

          {/* Internal links */}
          <aside className="mt-12 bg-slate-50 rounded-xl p-6 border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-3">Related from Edatix</p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/services/product-listings"
                  className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors"
                >
                  Product Listings &amp; Catalog Data service →
                </Link>
              </li>
              <li>
                <Link
                  href="/fitment-chatbot"
                  className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors"
                >
                  Free fitment chatbot for your store →
                </Link>
              </li>
              <li>
                <Link
                  href="/faq#wrong-fit"
                  className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors"
                >
                  FAQ: How does fitment validation work? →
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </article>

      {/* CTA */}
      <section className="bg-orange-500 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Find out how many fitment errors are in your catalog right now
          </h2>
          <p className="text-orange-100 mb-8">
            Book a free audit — we&rsquo;ll tell you what we find, no obligation.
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
