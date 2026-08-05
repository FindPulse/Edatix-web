import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProcessSteps from "@/components/sections/ProcessSteps";
import CTABand from "@/components/sections/CTABand";
import HeroWheel from "@/components/sections/HeroWheel";
import StatsBand from "@/components/sections/StatsBand";
import DiagnosisModule from "@/components/sections/DiagnosisModule";
import CatalogHealthForm from "@/components/sections/CatalogHealthForm";
import ServicesExplorer from "@/components/sections/ServicesExplorer";
import { serviceCategories } from "@/lib/service-categories";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: {
    absolute: "Tire & Wheel E-Commerce Catalog Management & Data Services | Edatix",
  },
  description:
    "Done-for-you catalog management, MAP compliance, fitment data, and freight ops — built exclusively for tire & wheel businesses.",
  alternates: { canonical: "/" },
};

const specColumns: string[][] = [
  ["235/55R17", "ACES 4.2", "5×114.3", "18×8.5 +35", "UTQG 500AA", "P225/65R16", "MAP →"],
  ["LT265/70R17", "6×139.7", "225/45ZR18", "Y/M/M/T fitment", "305/30R19", "PIES 7.2"],
  ["SKU 48120", "255/35R20", "4×100", "295/25R22", "UTQG 620AB", "245/50R18"],
];

const steps = [
  {
    title: "Find what's leaking",
    description:
      "We audit fitment, MAP risk, catalog drift, and freight spend — then put dollar signs on every gap we find.",
    outcome: "Week 1",
  },
  {
    title: "Scope the fix",
    description:
      "Your channels, your SKU count, ranked by ROI. Not a retainer deck built from a template.",
    outcome: "Clear scope",
  },
  {
    title: "We run the work",
    description:
      "Cleanup, validation, feeds, and channel updates — done by our team so yours can focus on selling.",
    outcome: "Hands-off ops",
  },
  {
    title: "Hold the loop",
    description:
      "Launches, MAP shifts, and data drift get handled on an ongoing basis. Your catalog doesn't go stale on our watch.",
    outcome: "Always on",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-rubber-950 pt-16 pb-20 text-white md:pt-24 md:pb-28">
        <Image
          src={images.servicesHero.src}
          alt=""
          fill
          className="object-cover object-center opacity-40"
          sizes="100vw"
          priority
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-rubber-950 via-rubber-950/95 to-rubber-950/70"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(197,201,206,0.18) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
          style={{
            opacity: 0.45,
            maskImage: "linear-gradient(180deg, transparent, #000 18%, #000 78%, transparent)",
            WebkitMaskImage: "linear-gradient(180deg, transparent, #000 18%, #000 78%, transparent)",
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 flex justify-end gap-10 pr-6 lg:pr-14">
            {specColumns.map((lines, i) => (
              <div
                key={i}
                className="hero-code-scroll font-mono text-sm leading-[2.6] whitespace-nowrap text-steel/80"
                style={{ animationDuration: `${26 + i * 6}s`, animationDelay: `${-i * 6}s` }}
              >
                {[...lines, ...lines].map((line, j) => (
                  <div key={j}>{line}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10 xl:gap-16">
            <div className="relative z-10">
              <p className="mb-5 text-xs font-bold uppercase tracking-widest text-rim">
                Tire &amp; wheel data ops
              </p>
              <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
                Catalog, pricing &amp; ops{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rim to-chrome">
                  for sellers who live in fitment data
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver sm:text-xl">
                ACES/PIES listings, MAP enforcement, oversized freight, and storefront tools —
                run by people who know bolt patterns, load indexes, and manufacturer feeds. Not a
                generalist agency learning on your dime.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  data-track-event="book_audit_click"
                  data-track-label="hero"
                  className="rounded-md bg-chrome px-7 py-3.5 text-base font-semibold text-chrome-ink shadow-lg shadow-chrome/10 transition-colors hover:bg-white"
                >
                  Book a Free Audit
                </Link>
                <Link
                  href="/services"
                  className="rounded-md border border-rubber-700 bg-rubber-950/40 px-7 py-3.5 text-base font-semibold text-chrome backdrop-blur-sm transition-colors hover:border-rim/60 hover:bg-rubber-800/60 hover:text-white"
                >
                  See our services
                </Link>
              </div>
              <p className="mt-5 text-sm text-fog">
                Free audit · Free fitment chatbot · No long contract
              </p>
            </div>

            <div className="relative hidden justify-center md:flex lg:justify-end">
              <div className="relative w-full max-w-[480px]">
                <HeroWheel />
                <div
                  className="pointer-events-none absolute -bottom-1 left-1/2 h-8 w-[70%] -translate-x-1/2 rounded-[100%] bg-black/50 blur-xl"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBand />

      <DiagnosisModule />

      {/* Same interactive explorer as /services */}
      <ServicesExplorer categories={serviceCategories} />

      <div className="border-t border-rubber-700/10 bg-surface pb-16 pt-2 text-center">
        <Link
          href="/services"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-rim transition-colors hover:text-ink"
        >
          Full service details &amp; pricing scope <span aria-hidden="true">→</span>
        </Link>
      </div>

      <ProcessSteps
        eyebrow="How engagement works"
        heading="Audit once. Stay managed."
        subheading="We don't disappear after a cleanup. Manufacturer launches, MAP shifts, and catalog drift get handled on an ongoing basis."
        steps={steps}
      />

      {/* ── Free tools ─────────────────────────────────────────────── */}
      <section className="border-y border-rubber-700/10 bg-surface py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rubber-700">
              Try before you hire us
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Free tools built for tire stores
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article className="flex flex-col overflow-hidden rounded-2xl border border-rubber-700/15 bg-rubber-950 text-white">
              <div className="relative aspect-[16/9]">
                <Image
                  src={images.homeChatbot.src}
                  alt={images.homeChatbot.alt}
                  fill
                  className="object-cover opacity-85"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950 via-rubber-950/30 to-transparent" />
                <span className="absolute left-5 top-5 rounded-md bg-chrome px-3 py-1 text-xs font-bold uppercase tracking-wide text-chrome-ink">
                  Free
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold">Fitment chatbot</h3>
                <p className="mt-2 text-sm leading-relaxed text-fog">
                  Answers &ldquo;will this fit my car?&rdquo; on your store. Cuts wrong-fit orders
                  before they ship.
                </p>
                <Link
                  href="/fitment-chatbot"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-chrome px-5 py-2.5 text-sm font-semibold text-chrome-ink transition-colors hover:bg-white"
                >
                  Get the free chatbot <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            <article className="flex flex-col overflow-hidden rounded-2xl border border-rubber-700/15 bg-white">
              <div className="relative aspect-[16/9] bg-rubber-900">
                <Image
                  src={images.servicesAddons.src}
                  alt={images.servicesAddons.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/60 to-transparent" />
                <span className="absolute left-5 top-5 rounded-md border border-rubber-700 bg-rubber-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-rim backdrop-blur-sm">
                  Live demo
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-bold text-ink">Wheel visualizer</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Shoppers preview rims on a vehicle. Same UX we build for client stores — click
                  through the demo.
                </p>
                <Link
                  href="/wheel-visualizer"
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-rubber-950 px-5 py-2.5 text-sm font-semibold text-chrome transition-colors hover:bg-rubber-900"
                >
                  Try the demo <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Catalog health CTA ─────────────────────────────────────── */}
      <section id="catalog-health" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl border border-rubber-700/15">
                <Image
                  src={images.homeCatalogHealth.src}
                  alt={images.homeCatalogHealth.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/60 to-transparent" />
              </div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rubber-700">
                No cost, no pitch deck
              </p>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Free catalog health check
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                Tell us your platforms and SKU count. We reply with what&apos;s broken, what it
                costs you, and what we&apos;d fix first — usually within one business day.
              </p>
            </div>
            <div className="rounded-2xl border border-rubber-700/20 bg-surface p-7 shadow-[0_20px_50px_rgba(11,11,12,0.06)] md:p-8">
              <h3 className="mb-6 text-lg font-bold text-ink">Request your health check</h3>
              <CatalogHealthForm />
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Your catalog is leaking money every week."
        subtext="Book a free 30-minute audit. We'll show you what's wrong, what it's costing, and what we'd fix first — no obligation."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Who we serve", href: "/who-we-serve" }}
      />
    </>
  );
}
