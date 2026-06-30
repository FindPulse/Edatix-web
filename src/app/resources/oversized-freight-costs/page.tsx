import type { Metadata } from "next";
import Link from "next/link";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Oversized Tire LTL Freight Billing — Finding & Recovering Hidden Costs",
  description:
    "Tires and wheels ship as oversized LTL freight with complex billing rules. Learn where the money hides in tire shipping invoices and how to recover it.",
  alternates: { canonical: "/resources/oversized-freight-costs" },
};

// TODO: This article is a structured stub. Replace each section body with full
//       editorial content. Suggested length: 1,400–1,800 words.

const breadcrumb = breadcrumbLd([
  { name: "Resources", url: "/resources" },
  { name: "Oversized Freight Costs", url: "/resources/oversized-freight-costs" },
]);

export default function OversizedFreightPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <header className="bg-slate-900 text-white py-14 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <span className="bg-green-500/20 text-green-300 text-xs font-semibold px-3 py-1 rounded-full">
              Operations
            </span>
            <span className="text-slate-500 text-xs">7 min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            Recovering Oversized-Freight Costs on Tire Shipments
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            Tires and wheels ship as oversized freight — and the billing rules are different from
            standard parcels. Here&rsquo;s where the money hides and how to get it back.
          </p>
        </div>
      </header>

      <article className="py-12 md:py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

          <nav className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-10" aria-label="Table of contents">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">In this article</p>
            <ol className="space-y-2">
              {[
                "Why tires are shipped as oversized freight",
                "How carriers actually bill for oversized freight",
                "The most common billing overcharges in tire shipping",
                "How to audit 6–12 months of shipping invoices",
                "Negotiating better carrier programs for tire shippers",
                "Building ongoing freight cost controls",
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
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Why tires are shipped as oversized freight</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain dimensional weight vs. actual weight for tires. Why standard parcel
                carriers often won&rsquo;t take them. LTL (Less-Than-Truckload) basics for tire
                sellers. The difference between how retailers, wholesalers, and distributors ship.
                ~200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How carriers actually bill for oversized freight</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain NMFC freight classification for tires, dimensional weight formulas,
                fuel surcharges, accessorial fees. How platforms like Amazon FBA and eBay calculate
                oversized fees differently from direct carriers. ~200–250 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">The most common billing overcharges in tire shipping</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: List and explain the 4–5 most common overcharges: incorrect freight class
                billing, dimensional weight errors, redelivery fees that should be disputed,
                fuel surcharge calculation errors, incorrect accessorial billing. These are where
                the $40K+ in savings Edatix has identified typically comes from. ~200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">How to audit 6–12 months of shipping invoices</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Step-by-step audit process — export invoices, classify each charge type,
                cross-reference against actual shipment data, identify patterns in overcharges,
                build a dispute summary. Note that Edatix does this as part of every engagement.
                Link to{" "}
                <Link href="/services/orders-shipping" className="text-orange-500">
                  orders &amp; shipping service
                </Link>
                . ~200–250 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Negotiating better carrier programs for tire shippers</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: How volume-based carrier programs work. What tire sellers can realistically
                negotiate. The difference between a standard LTL account and a dedicated tire
                carrier program. When it makes sense to use multiple carriers. ~200 words.]
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Building ongoing freight cost controls</h2>
              <p className="text-slate-500 italic text-sm bg-slate-50 border border-slate-200 rounded-lg p-4">
                [TODO: Explain that a one-time audit isn&rsquo;t enough — freight billing errors
                recur. Cover building a monthly billing review process, setting up carrier alerts,
                and what &ldquo;ongoing ops&rdquo; looks like in practice. Transition to Edatix
                managed services. ~150–200 words.]
              </p>
            </section>
          </div>

          <aside className="mt-12 bg-slate-50 rounded-xl p-6 border border-slate-200">
            <p className="text-sm font-semibold text-slate-900 mb-3">Related from Edatix</p>
            <ul className="space-y-2">
              <li>
                <Link href="/services/orders-shipping" className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors">
                  Orders &amp; Shipping Operations service →
                </Link>
              </li>
              <li>
                <Link href="/results" className="text-orange-500 hover:text-orange-600 text-sm font-medium transition-colors">
                  Client results: $40K+ freight savings identified →
                </Link>
              </li>
            </ul>
          </aside>
        </div>
      </article>

      <section className="bg-orange-500 py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Find out what freight is costing you — for free
          </h2>
          <p className="text-orange-100 mb-8">
            Our audit includes a freight cost analysis. Book a call and we&rsquo;ll show you what we
            find.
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
