import Link from "next/link";
import Hero from "@/components/Hero";
import FAQAccordion from "@/components/FAQAccordion";
import CTABand from "@/components/CTABand";

export interface ServicePageData {
  // Hero
  eyebrow: string;
  heading: string;
  subheading: string;
  // Problem
  problemHeading: string;
  problemPoints: { title: string; description: string }[];
  // Included services
  includedHeading: string;
  includedItems: { title: string; description: string; bullets?: string[] }[];
  // Process
  processHeading: string;
  processSteps: { title: string; description: string }[];
  // Niche knowledge
  nicheHeading: string;
  nicheBody: string;
  nicheFacts: { label: string; detail: string }[];
  // Result callout
  resultStat: string;
  resultStatLabel: string;
  resultStory: string;
  // FAQ
  faqItems: { question: string; answer: string }[];
  // CTA overrides (optional)
  ctaHeading?: string;
  ctaSubtext?: string;
}

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <Hero
        eyebrow={data.eyebrow}
        heading={data.heading}
        subheading={data.subheading}
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "All Services", href: "/services" }}
      />

      {/* ── The problem ──────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-10 max-w-2xl">
            {data.problemHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.problemPoints.map((p) => (
              <div
                key={p.title}
                className="border-l-4 border-orange-500 bg-slate-50 rounded-r-xl pl-5 pr-6 py-5"
              >
                <h3 className="font-semibold text-slate-900 mb-1.5 text-sm">{p.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's included ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-2">
              What&apos;s included
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{data.includedHeading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.includedItems.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:border-orange-300 hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                  <h3 className="font-semibold text-slate-900 text-sm">{item.title}</h3>
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-3">{item.description}</p>
                {item.bullets && item.bullets.length > 0 && (
                  <ul className="space-y-1.5 mt-3 border-t border-slate-100 pt-3">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-1.5 text-slate-500 text-xs leading-relaxed"
                      >
                        <span className="text-orange-400 mt-0.5 flex-shrink-0">—</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we do it ─────────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-2">
              Our process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{data.processHeading}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.processSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-orange-500 text-white font-bold text-xl flex items-center justify-center mb-4 shadow-lg shadow-orange-500/25">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Niche knowledge ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
                Industry knowledge
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-5">{data.nicheHeading}</h2>
              <p className="text-slate-300 leading-relaxed">{data.nicheBody}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.nicheFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                    <span className="text-white font-semibold text-sm">{fact.label}</span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Results callout ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
            Real results
          </p>
          <div className="text-7xl sm:text-8xl font-bold text-orange-500 leading-none mb-3">
            {data.resultStat}
          </div>
          <div className="text-slate-900 font-semibold text-xl mb-5">{data.resultStatLabel}</div>
          <p className="text-slate-600 leading-relaxed max-w-xl mx-auto">{data.resultStory}</p>
          <Link
            href="/results"
            className="mt-6 inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
          >
            See full case studies <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <FAQAccordion items={data.faqItems} heading="Common questions" />

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <CTABand
        heading={data.ctaHeading ?? "Ready to get started?"}
        subtext={
          data.ctaSubtext ??
          "Book a free audit and we'll show you exactly what we'd fix — and what it's worth."
        }
      />
    </>
  );
}
