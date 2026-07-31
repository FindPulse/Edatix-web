import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ServiceCard from "@/components/sections/ServiceCard";
import ProcessSteps from "@/components/sections/ProcessSteps";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import CTABand from "@/components/sections/CTABand";
import CaseStudyCard from "@/components/sections/CaseStudyCard";
import HeroWheel from "@/components/sections/HeroWheel";
import StatsBand from "@/components/sections/StatsBand";
import DiagnosisModule from "@/components/sections/DiagnosisModule";
import PlatformStrip from "@/components/sections/PlatformStrip";
import CatalogHealthForm from "@/components/sections/CatalogHealthForm";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: {
    absolute: "Tire & Wheel E-Commerce Catalog Management & Data Services | Edatix",
  },
  description:
    "Done-for-you catalog management, MAP compliance, fitment data, and freight ops — built exclusively for tire & wheel businesses.",
  alternates: { canonical: "/" },
};

/* ── Page ─────────────────────────────────────────────────────────── */

const services = [
  {
    eyebrow: "Catalog ops",
    title: "Product listings that stay shoppable",
    description:
      "New launches, discontinuations, size-specific images, and ACES/PIES fitment — maintained so every channel listing converts instead of creating returns.",
    href: "/services/product-listings",
    image: images.eldoradoAngle,
    imageFit: "contain" as const,
  },
  {
    eyebrow: "Pricing & MAP",
    title: "MAP-safe pricing without the scramble",
    description:
      "Day-to-day price maintenance, rebates, and MAP monitoring across Amazon, eBay, Walmart, and your DTC store — competitive without manufacturer risk.",
    href: "/services/pricing",
    image: images.elementRim,
    imageFit: "contain" as const,
  },
  {
    eyebrow: "Freight & orders",
    title: "Oversized shipping that protects margin",
    description:
      "Tire and wheel LTL is its own language. We audit freight spend, recover waste, and help plan orders so dimensional weight stops eating your profit.",
    href: "/services/orders-shipping",
    image: images.sectionFreight,
  },
  {
    eyebrow: "Storefront tools",
    title: "Fitment chatbot & visualizer add-ons",
    description:
      "Start free with a fitment chatbot. Scale into wheel visualizers, catalog health checks, and UX work that turns browsers into buyers.",
    href: "/services/add-ons",
    image: images.sectionAddons,
  },
];

// Decorative background columns behind the hero (aria-hidden, purely atmospheric).
const specColumns: string[][] = [
  ["235/55R17", "ACES 4.2", "5×114.3", "18×8.5 +35", "UTQG 500AA", "P225/65R16", "MAP →"],
  ["LT265/70R17", "6×139.7", "225/45ZR18", "Y/M/M/T fitment", "305/30R19", "PIES 7.2"],
  ["SKU 48120", "255/35R20", "4×100", "295/25R22", "UTQG 620AB", "245/50R18"],
];

const nichePoints = [
  {
    title: "Tire size fluency",
    detail:
      "Width, aspect ratio, rim diameter, load index, speed rating, UTQG — we maintain catalogs in the language your buyers search.",
  },
  {
    title: "Fitment that ships right",
    detail:
      "YMM + trim + bolt pattern validation so shoppers get the right SKU the first time — fewer returns, better reviews.",
  },
  {
    title: "MAP without drama",
    detail:
      "Manufacturer floors enforced across every channel. Catch violations before partners escalate or margins collapse.",
  },
  {
    title: "LTL that pencils out",
    detail:
      "Oversized tire and wheel freight rules differ by carrier and platform. We find the dollars hiding in dim weight.",
  },
];

const steps = [
  {
    title: "Diagnose the leaks",
    description:
      "We audit fitment, MAP risk, catalog drift, and freight waste — then put dollar signs on what’s leaking.",
    outcome: "Week 1",
  },
  {
    title: "Build your playbook",
    description:
      "A scoped plan for your channels and SKU count — ranked by ROI, not a one-size retainer deck.",
    outcome: "Clear scope",
  },
  {
    title: "We run the work",
    description:
      "Cleanup, validation, feeds, and channel updates — executed by our team so yours can sell.",
    outcome: "Hands-off ops",
  },
  {
    title: "Stay ahead of change",
    description:
      "Launches, MAP shifts, and data drift get handled continuously. Your catalog doesn’t go stale again.",
    outcome: "Always on",
  },
];

const caseStudies = [
  {
    clientType: "Regional Tire Retailer",
    challenge:
      "Fitment errors drove wrong-fit returns and marketplace suppression. Ops spent three days a month hand-fixing listings.",
    outcome:
      "Full ACES/PIES cleanup plus a managed update cycle. Zero suppression notices for 6+ months — and the team got their time back.",
    metrics: [
      { value: "94%", label: "catalog error reduction" },
      { value: "0", label: "suppression notices in 6 months" },
    ],
    quote:
      "We went from spending three days a month fixing listing errors to zero. The catalog is always current with manufacturer updates now.",
    quoteAuthor: "Operations Manager, Regional Tire Retailer",
  },
];

const testimonials = [
  {
    quote:
      "We went from spending three days a month fixing listing errors to zero. The catalog is always current with manufacturer updates now.",
    author: "Anonymized",
    role: "Operations Manager",
    company: "Regional Tire Retailer",
  },
];

const audiences = [
  {
    label: "Retailers",
    description: "DTC and marketplace sellers who need listings that convert and fitment that does not create returns.",
    points: [
      "Clean, shoppable product data",
      "Fitment accuracy that cuts returns",
      "MAP compliance on every channel",
    ],
    href: "/who-we-serve",
    image: images.sectionRetail,
  },
  {
    label: "Wholesalers",
    description: "High SKU counts and dealer pricing that must stay accurate as manufacturers change weekly.",
    points: [
      "Bulk catalog management at scale",
      "Tiered & dealer pricing logic",
      "Manufacturer feed integration",
    ],
    href: "/who-we-serve",
    image: images.sectionWholesale,
  },
  {
    label: "Distributors",
    description: "Multi-channel syndication where one bad attribute can cascade across partners and marketplaces.",
    points: [
      "Consistent data across channels",
      "Inventory & shipping ops support",
      "Flexible, scalable engagement",
    ],
    href: "/who-we-serve",
    image: images.sectionOps,
  },
];

const productStrip = [
  { image: images.eldoradoSide, caption: "Sidewall catalog assets" },
  { image: images.elementRim, caption: "Rim PNGs for visualizers" },
  { image: images.eldoradoAngle, caption: "Angle shots that sell" },
  { image: images.eldoradoTread, caption: "Tread detail for PDPs" },
];

/* ── Page ─────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* ── 1. Hero ────────────────────────────────────────────────── */}
      <section className="relative bg-rubber-950 text-white pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        {/* Layered atmosphere: mesh + grid + vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 80% 60% at 70% 40%, rgba(197,201,206,0.14) 0%, transparent 55%),
              radial-gradient(ellipse 50% 40% at 15% 80%, rgba(232,234,237,0.05) 0%, transparent 50%),
              linear-gradient(180deg, #0b0b0c 0%, #141416 45%, #0b0b0c 100%)
            `,
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(197,201,206,0.18) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 20%, transparent 75%)",
          }}
          aria-hidden="true"
        />

        {/* Scrolling fitment / catalog codes — industry language as atmosphere */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block"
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
                className="hero-code-scroll font-mono text-sm leading-[2.6] text-graphite whitespace-nowrap"
                style={{ animationDuration: `${26 + i * 6}s`, animationDelay: `${-i * 6}s` }}
              >
                {[...lines, ...lines].map((line, j) => (
                  <div key={j}>{line}</div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-16 items-center">
            {/* Left: brand + offer */}
            <div className="relative z-10">
              <p className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-5">
                Edatix
                <span className="block text-base sm:text-lg font-semibold text-rim tracking-wide mt-1.5">
                  Tire &amp; Wheel Data Ops
                </span>
              </p>

              <div className="inline-flex items-center gap-2 bg-chrome/10 border border-rim/30 text-rim text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6 tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-rim animate-pulse" aria-hidden="true" />
                Built for sellers — not a tire shop
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] xl:text-6xl font-bold leading-[1.05] tracking-tight">
                Tire &amp; Wheel E-Commerce{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rim to-chrome">
                  Catalog Management &amp; Data Services
                </span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-graphite leading-relaxed max-w-xl">
                Done-for-you ACES/PIES fitment, MAP-safe pricing, freight visibility, and storefront
                tools — for retailers, wholesalers, and distributors. We speak{" "}
                <span className="text-white font-medium">235/55R17</span>, not generic agency.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  data-track-event="book_audit_click"
                  data-track-label="hero"
                  className="bg-chrome hover:bg-white text-chrome-ink font-semibold px-7 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-chrome/10"
                >
                  Book a Free Audit
                </Link>
                <Link
                  href="/wheel-visualizer"
                  className="border border-rubber-700 hover:border-rim/60 bg-rubber-950/40 hover:bg-rubber-800/60 text-chrome hover:text-white font-semibold px-7 py-3.5 rounded-md transition-colors text-base backdrop-blur-sm"
                >
                  Try wheel visualizer
                </Link>
              </div>

              <p className="mt-5 text-sm text-graphite">
                Free audit · Free fitment chatbot · No long contract required
              </p>
            </div>

            {/* Right: realistic spinning wheel + data layer */}
            <div className="relative hidden md:flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[480px]">
                <HeroWheel />
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-[70%] h-8 rounded-[100%] bg-black/50 blur-xl pointer-events-none" aria-hidden="true" />
                <p className="mt-6 text-center font-mono text-[11px] tracking-wide text-graphite uppercase">
                  Product photo + Edatix data layer
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-rubber-950 to-transparent pointer-events-none" aria-hidden="true" />
      </section>

      {/* ── Product imagery strip ──────────────────────────────────── */}
      <section className="border-y border-rubber-800 bg-rubber-950 py-10" aria-label="Catalog imagery we manage">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-rim">
              The assets behind every SKU
            </p>
            <p className="mt-1 max-w-xl text-sm text-graphite">
              Sidewalls, rims, angles, tread — catalog imagery we keep tied to clean product data.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {productStrip.map(({ image, caption }) => (
              <figure
                key={image.src}
                className="group relative overflow-hidden rounded-xl border border-rubber-700/80 bg-rubber-900"
              >
                <div className="relative aspect-[4/3] bg-[radial-gradient(ellipse_at_center,_#2a2a2e_0%,_#0b0b0c_70%)]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                    sizes="240px"
                  />
                </div>
                <figcaption className="border-t border-rubber-800 px-3 py-2.5 text-center text-[11px] font-medium uppercase tracking-wider text-chrome/70">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <PlatformStrip />
      <StatsBand />
      <DiagnosisModule />

      {/* ── Services ───────────────────────────────────────────────── */}
      <section id="services" className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rubber-700">
              What we run for you
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
              Four levers. One tire &amp; wheel specialty.
            </h2>
            <p className="mt-4 text-lg text-graphite">
              Catalog, pricing, freight, and storefront tools — managed by people who already speak
              ACES/PIES, MAP, and LTL.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {services.map((s) => (
              <ServiceCard key={s.href} {...s} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-rim transition-colors hover:text-ink"
            >
              See the full service map <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Why niche ──────────────────────────────────────────────── */}
      <section id="why-niche" className="bg-rubber-atmosphere py-20 text-white md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-rim">
                Why specialty wins
              </p>
              <h2 className="mb-6 text-3xl font-bold leading-tight sm:text-4xl">
                A generic agency doesn&apos;t know what a{" "}
                <span className="text-chrome">235/55R17</span> is.
              </h2>
              <p className="mb-6 text-lg leading-relaxed text-graphite">
                Tire and wheel e-commerce has its own grammar — fitment, MAP floors, UTQG, bolt
                patterns, oversized freight. We live in that world so your catalog, pricing, and
                ops stay accurate without hiring a full in-house data team.
              </p>
              <div className="mb-8 flex flex-wrap gap-2.5">
                {["ACES/PIES fitment", "MAP enforcement", "LTL freight rules", "Manufacturer feeds"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-rubber-700 bg-rubber-900 px-3 py-1.5 text-xs font-medium text-chrome"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-rim transition-colors hover:text-chrome"
              >
                How we built this specialty <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rubber-700">
                <Image
                  src={images.atmosphereWheels.src}
                  alt={images.atmosphereWheels.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/80 via-rubber-950/20 to-transparent" />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {nichePoints.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-rubber-700 bg-rubber-900/90 p-4"
                  >
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-graphite">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps
        eyebrow="How engagement works"
        heading="Audit once. Stay managed."
        subheading="We don’t disappear after a cleanup. We own the loop so manufacturer changes never bury your team again."
        steps={steps}
      />

      {/* ── Results ────────────────────────────────────────────────── */}
      <section id="results" className="bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rubber-700">
                Client results
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Real outcomes for tire &amp; wheel businesses
              </h2>
            </div>
            <p className="text-graphite lg:text-right">
              Anonymized to protect clients. Numbers verified from managed engagements — not
              vanity marketing stats.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div className="relative hidden overflow-hidden rounded-2xl border border-rubber-700/15 lg:col-span-2 lg:block">
              <Image
                src={images.sectionOps.src}
                alt={images.sectionOps.alt}
                fill
                className="object-cover"
                sizes="40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/70 to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-chrome">
                Catalog ops that show up in fewer returns and cleaner marketplaces.
              </p>
            </div>
            <div className="lg:col-span-3">
              {caseStudies.map((cs, i) => (
                <CaseStudyCard key={i} {...cs} />
              ))}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-rim transition-colors hover:text-ink"
            >
              Browse all case studies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <TestimonialSlider testimonials={testimonials} />

      {/* ── Lead magnets: chatbot + visualizer ─────────────────────── */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rubber-700">
              Try before you commit
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Tools that prove we speak tire
            </h2>
            <p className="mt-4 text-lg text-graphite">
              Free chatbot and a live wheel visualizer demo — built the way we build for retailer
              storefronts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <article
              id="fitment-chatbot"
              className="flex flex-col overflow-hidden rounded-2xl border border-rubber-700/15 bg-rubber-950 text-white"
            >
              <div className="relative aspect-[16/9]">
                <Image
                  src={images.sectionChat.src}
                  alt={images.sectionChat.alt}
                  fill
                  className="object-cover opacity-80"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950 via-rubber-950/40 to-transparent" />
                <span className="absolute left-5 top-5 rounded-md bg-chrome px-3 py-1 text-xs font-bold uppercase tracking-wide text-chrome-ink">
                  Free
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <h3 className="text-2xl font-bold">Fitment chatbot for your store</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  Answers &ldquo;what tire fits my vehicle?&rdquo; on Shopify, Woo, and BigCommerce —
                  cutting wrong-fit orders while you sample Edatix quality.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-graphite">
                  {[
                    "YMM + trim lookup",
                    "Installs in under 10 minutes",
                    "No contract, no credit card",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rim" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/fitment-chatbot"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-md bg-chrome px-5 py-2.5 text-sm font-semibold text-chrome-ink transition-colors hover:bg-white"
                >
                  Get the free chatbot <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>

            <article
              id="wheel-visualizer"
              className="flex flex-col overflow-hidden rounded-2xl border border-rubber-700/15 bg-surface"
            >
              <div className="relative aspect-[16/9] bg-rubber-900">
                <Image
                  src={images.demoVehicle.src}
                  alt={images.demoVehicle.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/70 via-transparent to-transparent" />
                <span className="absolute left-5 top-5 rounded-md border border-rubber-700 bg-rubber-950/80 px-3 py-1 text-xs font-bold uppercase tracking-wide text-rim backdrop-blur-sm">
                  Live demo
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <h3 className="text-2xl font-bold text-ink">Wheel visualizer for client stores</h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  Let shoppers preview rims on a real vehicle photo. We design the UX and wire the
                  fitment data layer retailers need to convert with confidence.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-ink/80">
                  {[
                    "One-car photo plate + rim overlays",
                    "Plus-sizing & shareable URLs",
                    "Built for Shopify / Woo / custom",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rubber-700" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/wheel-visualizer"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-md bg-rubber-950 px-5 py-2.5 text-sm font-semibold text-chrome transition-colors hover:bg-rubber-900"
                >
                  Try the interactive demo <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Catalog health ─────────────────────────────────────────── */}
      <section id="catalog-health" className="border-t border-rubber-700/10 bg-surface py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="relative mb-8 aspect-[16/10] overflow-hidden rounded-2xl border border-rubber-700/15">
                <Image
                  src={images.sectionFreight.src}
                  alt={images.sectionFreight.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/60 to-transparent" />
              </div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rubber-700">
                Free, no obligation
              </p>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
                Get your Tire Catalog Health Check
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-graphite">
                Tell us your platforms, SKU scale, and biggest data headache. We reply with where
                revenue is leaking — and what to fix first.
              </p>
              <ul className="mt-8 space-y-4">
                {[
                  {
                    heading: "Catalog error scan",
                    body: "Fitment gaps, title drift, and suppression risk — surfaced before marketplaces punish you.",
                  },
                  {
                    heading: "Revenue leak analysis",
                    body: "MAP gaps, freight overcharges, and stale feeds quantified in plain language.",
                  },
                  {
                    heading: "Prioritized action list",
                    body: "Not a generic PDF. The highest-ROI fixes for your catalog and channels.",
                  },
                ].map((item) => (
                  <li key={item.heading} className="flex gap-3 border-l-2 border-rim/40 pl-4">
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.heading}</p>
                      <p className="mt-0.5 text-sm text-graphite">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-ink/80">
                <span className="font-semibold">Reply within 1 business day.</span> Findings first —
                pitch optional.
              </p>
            </div>

            <div className="rounded-2xl border border-rubber-700/20 bg-white p-7 shadow-[0_20px_50px_rgba(11,11,12,0.06)] md:p-8">
              <h3 className="mb-6 text-lg font-bold text-ink">Request your health check</h3>
              <CatalogHealthForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── Who we serve ───────────────────────────────────────────── */}
      <section id="who-we-serve" className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rubber-700">
              Who we serve
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Built for how tire &amp; wheel businesses actually sell
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {audiences.map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-rubber-700/15 bg-surface transition-all hover:border-rim/50 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-rubber-900">
                  <Image
                    src={a.image.src}
                    alt={a.image.alt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/55 to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold text-ink">{a.label}</h3>
                  <p className="mt-2 text-sm text-graphite">{a.description}</p>
                  <ul className="mt-4 space-y-2">
                    {a.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-ink/80">
                        <span className="mt-0.5 font-bold text-rim" aria-hidden="true">
                          ✓
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-all group-hover:gap-2.5 group-hover:text-rubber-700">
                    See how we help <span aria-hidden="true" className="text-rim">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        heading="Your catalog is leaking money every week."
        subtext="Book a free 30-minute audit. We'll show you what's wrong, what it's costing, and what we'd fix first — no obligation."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Explore services", href: "/services" }}
      />
    </>
  );
}
