import Image from "next/image";
import Link from "next/link";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";
import ServiceDetailNav from "@/components/sections/ServiceDetailNav";
import ServiceSectionExplorer from "@/components/sections/ServiceSectionExplorer";
import type { ServiceRouteId } from "@/lib/service-routes";
import type { SiteImage } from "@/lib/images";

export interface ServicePageData {
  serviceId: ServiceRouteId;
  // Hero
  eyebrow: string;
  heading: string;
  subheading: string;
  heroImage?: SiteImage;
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
  const problemItems = data.problemPoints.map((p, i) => ({
    id: `problem-${i}`,
    title: p.title,
    description: p.description,
  }));

  const includedItems = data.includedItems.map((item, i) => ({
    id: `included-${i}`,
    title: item.title,
    description: item.description,
    bullets: item.bullets,
  }));

  return (
    <>
      {/* ── Hero with background image ─────────────────────────────────── */}
      <section className="relative overflow-hidden bg-rubber-950 pt-20 pb-16 md:pt-28 md:pb-20">
        {data.heroImage && (
          <>
            <Image
              src={data.heroImage.src}
              alt=""
              fill
              className="object-cover object-center"
              sizes="100vw"
              priority
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-rubber-950 via-rubber-950/92 to-rubber-950/60"
              aria-hidden="true"
            />
          </>
        )}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(197,201,206,0.2) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-rim">{data.eyebrow}</p>
            <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[3.25rem]">
              {data.heading}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-silver">{data.subheading}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-md bg-chrome px-6 py-3 text-sm font-semibold text-chrome-ink shadow-lg shadow-chrome/10 transition-colors hover:bg-white"
              >
                Book a Free Audit
              </Link>
              <Link
                href="/services"
                className="rounded-md border border-rubber-700 px-6 py-3 text-sm font-semibold text-chrome transition-colors hover:border-rim hover:text-white"
              >
                All Services
              </Link>
            </div>
            <p className="mt-5 text-xs text-fog">Free audit · No long contract required</p>
          </div>
        </div>
      </section>

      {/* ── Cross-service nav ──────────────────────────────────────────── */}
      <ServiceDetailNav activeId={data.serviceId} />

      {/* ── The Problem (tab explorer) ─────────────────────────────────── */}
      <ServiceSectionExplorer
        eyebrow="Why this matters"
        heading={data.problemHeading}
        subheading="Tap each issue to see how it shows up in tire and wheel e-commerce."
        items={problemItems}
        theme="dark"
        panelLabel="The problem"
      />

      {/* ── What's Included (tab explorer) ─────────────────────────────── */}
      <ServiceSectionExplorer
        eyebrow="What's included"
        heading={data.includedHeading}
        subheading="Everything in this service lane — browse by deliverable."
        items={includedItems}
        theme="light"
        panelLabel="Deliverable"
      />

      {/* ── How We Do It ───────────────────────────────────────────────── */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rubber-700">
              How it works
            </p>
            <h2 className="text-3xl font-bold text-ink sm:text-4xl">{data.processHeading}</h2>
          </div>
          <div className="relative">
            <div
              className="absolute top-5 hidden h-px lg:block lg:left-[10%] lg:right-[10%]"
              style={{
                background:
                  "linear-gradient(to right, transparent, rgba(197,201,206,0.3) 20%, rgba(197,201,206,0.3) 80%, transparent)",
              }}
              aria-hidden="true"
            />
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {data.processSteps.map((step, i) => (
                <div key={step.title} className="relative flex flex-col">
                  <div className="relative z-10 mb-5 flex h-10 w-10 items-center justify-center rounded-full border-2 border-rim bg-rubber-950 text-sm font-bold text-chrome">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="mb-2 text-base font-bold text-ink">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Industry Depth ─────────────────────────────────────────────── */}
      <section className="bg-rubber-950 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-rim">
                Industry depth
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">
                {data.nicheHeading}
              </h2>
              <p className="text-lg leading-relaxed text-silver">{data.nicheBody}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.nicheFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-rubber-700 bg-rubber-900 p-5 transition-colors hover:border-rubber-600"
                >
                  <p className="mb-2 text-sm font-semibold text-white">{fact.label}</p>
                  <p className="text-xs leading-relaxed text-fog">{fact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Result ─────────────────────────────────────────────────────── */}
      <section className="bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-rubber-700/20 bg-white px-8 py-12 text-center shadow-[0_24px_60px_rgba(11,11,12,0.06)] md:px-12">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-rubber-700">
              From the work
            </p>
            <div className="mb-3 text-7xl font-black leading-none tabular-nums text-rubber-950 sm:text-8xl">
              {data.resultStat}
            </div>
            <p className="mb-5 text-xl font-bold text-ink">{data.resultStatLabel}</p>
            <p className="mx-auto max-w-lg leading-relaxed text-muted">{data.resultStory}</p>
            <Link
              href="/results"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-rim transition-colors hover:text-ink"
            >
              Full case studies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <FAQAccordion items={data.faqItems} heading="Common questions" />

      {/* ── CTA ────────────────────────────────────────────────────────── */}
      <CTABand
        heading={data.ctaHeading ?? "Ready to get started?"}
        subtext={
          data.ctaSubtext ??
          "Book a free audit and we'll show you exactly what we'd fix — and what it's worth."
        }
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
