import Link from "next/link";
import Hero from "@/components/sections/Hero";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";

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
          <h2 className="text-2xl sm:text-3xl font-bold text-ink mb-10 max-w-2xl">
            {data.problemHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {data.problemPoints.map((p) => (
              <div
                key={p.title}
                className="border-l-4 border-rim bg-surface rounded-r-xl pl-5 pr-6 py-5"
              >
                <h3 className="font-semibold text-ink mb-1.5 text-sm">{p.title}</h3>
                <p className="text-graphite text-sm leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's included ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-2">
              What&apos;s included
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">{data.includedHeading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.includedItems.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-rubber-700/20 rounded-xl p-6 hover:border-rim hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full bg-chrome flex-shrink-0" />
                  <h3 className="font-semibold text-ink text-sm">{item.title}</h3>
                </div>
                <p className="text-graphite text-sm leading-relaxed mb-3">{item.description}</p>
                {item.bullets && item.bullets.length > 0 && (
                  <ul className="space-y-1.5 mt-3 border-t border-rubber-700/10 pt-3">
                    {item.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-1.5 text-graphite text-xs leading-relaxed"
                      >
                        <span className="text-rim mt-0.5 flex-shrink-0">—</span>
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
            <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-2">
              Our process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-ink">{data.processHeading}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {data.processSteps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-chrome text-chrome-ink font-bold text-xl flex items-center justify-center mb-4 shadow-lg shadow-rim/20">
                  {i + 1}
                </div>
                <h3 className="font-semibold text-ink mb-2">{step.title}</h3>
                <p className="text-graphite text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Niche knowledge ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-rubber-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-4">
                Industry knowledge
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold mb-5">{data.nicheHeading}</h2>
              <p className="text-graphite leading-relaxed">{data.nicheBody}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.nicheFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="bg-rubber-800 border border-rubber-700 rounded-xl p-5 hover:border-rubber-700 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-chrome flex-shrink-0" />
                    <span className="text-white font-semibold text-sm">{fact.label}</span>
                  </div>
                  <p className="text-graphite text-xs leading-relaxed">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Results callout ──────────────────────────────────────── */}
      <section className="py-16 md:py-20 bg-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-4">
            Real results
          </p>
          <div className="text-7xl sm:text-8xl font-bold text-rim leading-none mb-3">
            {data.resultStat}
          </div>
          <div className="text-ink font-semibold text-xl mb-5">{data.resultStatLabel}</div>
          <p className="text-graphite leading-relaxed max-w-xl mx-auto">{data.resultStory}</p>
          <Link
            href="/results"
            className="mt-6 inline-flex items-center gap-1.5 text-rim hover:text-rubber-700 font-semibold text-sm transition-colors"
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
