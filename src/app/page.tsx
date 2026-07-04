import type { Metadata } from "next";
import Link from "next/link";
import ServiceCard from "@/components/ServiceCard";
import ProcessSteps from "@/components/ProcessSteps";
import TestimonialSlider from "@/components/TestimonialSlider";
import CTABand from "@/components/CTABand";
import CaseStudyCard from "@/components/CaseStudyCard";
import HeroWheel from "@/components/HeroWheel";
import StatsBand from "@/components/StatsBand";
import DiagnosisModule from "@/components/DiagnosisModule";
import PlatformStrip from "@/components/PlatformStrip";
import CatalogHealthForm from "@/components/CatalogHealthForm";

export const metadata: Metadata = {
  title: {
    absolute: "Tire & Wheel E-Commerce Catalog Management & Data Services | Edatix",
  },
  description:
    "Done-for-you catalog management, MAP compliance, fitment data, and freight ops — built exclusively for tire & wheel businesses.",
  alternates: { canonical: "/" },
};

/* ── Icons ───────────────────────────────────────────────────────── */

function IconCatalog() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
    </svg>
  );
}

function IconPricing() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
  );
}

function IconTruck() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
    </svg>
  );
}

function IconPuzzle() {
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437l1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008z" />
    </svg>
  );
}

/* ── Page data ────────────────────────────────────────────────────── */

const services = [
  {
    icon: <IconCatalog />,
    title: "Product Listings & Catalog Data",
    description:
      "We build and maintain every SKU — new launches, discontinued products, data mismatches, and size-specific images. Your catalog, always current.",
    href: "/services/product-listings",
  },
  {
    icon: <IconPricing />,
    title: "Pricing Management",
    description:
      "Day-to-day price maintenance, rebate pricing, and MAP compliance — so you stay competitive without risking manufacturer relationships.",
    href: "/services/pricing",
  },
  {
    icon: <IconTruck />,
    title: "Orders & Shipping Operations",
    description:
      "We analyze your freight costs and help plan orders — protecting your margins on every oversized tire and wheel shipment.",
    href: "/services/orders-shipping",
  },
  {
    icon: <IconPuzzle />,
    title: "Add-ons & Flexible Plans",
    description:
      "Start free with our fitment chatbot. Scale up with pay-as-you-go data augmentation or optional storefront design help.",
    href: "/services/add-ons",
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
    title: "Tire size specs",
    detail: "Width / aspect ratio / rim diameter, load index, speed rating, UTQG — we read it fluently.",
  },
  {
    title: "Fitment accuracy",
    detail: "Year / make / model / trim fitment data that prevents wrong orders and bad reviews.",
  },
  {
    title: "MAP & rebate rules",
    detail: "Manufacturer pricing policies enforced automatically across your entire catalog.",
  },
  {
    title: "Oversized freight",
    detail: "Tire & wheel LTL rules that most platforms and carriers handle differently — we know where the money hides.",
  },
];

const steps = [
  {
    title: "Free Audit",
    description: "We review your catalog, pricing, and ops to identify exactly where data is costing you money.",
  },
  {
    title: "Custom Plan",
    description: "We scope a plan specific to your platforms, SKU count, and every problem found in the audit.",
  },
  {
    title: "We Execute",
    description: "Our team handles the work — cleaning, building, correcting, and managing your data end to end.",
  },
  {
    title: "Ongoing Optimization",
    description: "We monitor manufacturer launches, pricing shifts, and data drift so you never fall behind again.",
  },
];

// Card 1: real, anonymized. Cards 2 & 3: un-comment and fill in real data before publishing.
// TODO (owner): provide challenge, outcome, and a second metric for cards 2 & 3.
const caseStudies = [
  {
    clientType: "Regional Tire Retailer",
    challenge:
      "Catalog riddled with fitment errors causing wrong-fit returns and marketplace suppression notices. Team spending three days per month manually correcting data.",
    outcome:
      "Catalog cleaned, validated against ACES/PIES standards, and put on an ongoing managed update cycle. Zero suppression notices in 6+ months since.",
    metrics: [
      { value: "94%", label: "reduction in catalog errors" },
      { value: "0", label: "suppression notices in 6 months" },
    ],
    quote:
      "We went from spending three days a month fixing listing errors to zero. The catalog is always current with manufacturer updates now.",
    quoteAuthor: "Operations Manager, Regional Tire Retailer",
  },
  // {
  //   clientType: "Wheel Distributor",
  //   challenge: "TODO: owner to provide real challenge copy",
  //   outcome: "TODO: owner to provide real outcome copy",
  //   metrics: [
  //     { value: "100%", label: "MAP compliance maintained" },
  //     { value: "TODO", label: "TODO: second confirmed metric" },
  //   ],
  //   quote: "MAP pricing compliance was a constant headache. Now it's fully handled and we haven't had a single manufacturer complaint in six months.",
  //   quoteAuthor: "E-commerce Director, Wheel Distributor",
  // },
  // {
  //   clientType: "Online Tire Retailer",
  //   challenge: "TODO: owner to provide real challenge copy",
  //   outcome: "TODO: owner to provide real outcome copy",
  //   metrics: [
  //     { value: "$40K+", label: "annual freight savings identified" },
  //     { value: "TODO", label: "TODO: second confirmed metric" },
  //   ],
  //   quote: "The fitment accuracy improvement alone reduced our return rate significantly in the first quarter. We should have done this years ago.",
  //   quoteAuthor: "Owner, Online Tire Retailer",
  // },
];

// TODO (owner): Add 2 more unique client testimonials. Do not reuse quotes from case study cards above.
const testimonials = [
  {
    quote:
      "We went from spending three days a month fixing listing errors to zero. The catalog is always current with manufacturer updates now.",
    author: "Anonymized",
    role: "Operations Manager",
    company: "Regional Tire Retailer",
  },
  // { quote: "TODO: real client quote 2", author: "Anonymized", role: "...", company: "..." },
  // { quote: "TODO: real client quote 3", author: "Anonymized", role: "...", company: "..." },
];

const audiences = [
  {
    label: "Retailers",
    description: "Selling direct-to-consumer on your own store or marketplaces.",
    points: ["Clean listings that convert", "Fitment accuracy that stops returns", "MAP compliance on every channel"],
    href: "/who-we-serve",
  },
  {
    label: "Wholesalers",
    description: "Managing massive SKU counts and complex tiered pricing for dealers.",
    points: ["Bulk catalog management at scale", "Tiered & dealer pricing logic", "Manufacturer feed integration"],
    href: "/who-we-serve",
  },
  {
    label: "Distributors",
    description: "Syndicating data across channels, brands, and fulfillment partners.",
    points: ["Multi-channel data consistency", "Inventory & shipping operations", "Flexible, scalable engagement"],
    href: "/who-we-serve",
  },
];

/* ── Page ─────────────────────────────────────────────────────────── */

export default function HomePage() {
  return (
    <>
      {/* ── 1. Hero ────────────────────────────────────────────────── */}
      <section
        className="relative bg-slate-900 text-white py-20 md:py-28 overflow-hidden"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(100,116,139,0.18) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" aria-hidden="true" />

        {/* Ambient orange glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(60% 60% at 78% 35%, rgba(249,115,22,0.14) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />

        {/* Decorative scrolling spec-code columns (desktop only) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none hidden lg:block"
          style={{
            opacity: 0.5,
            maskImage: "linear-gradient(180deg, transparent, #000 20%, #000 75%, transparent)",
            WebkitMaskImage: "linear-gradient(180deg, transparent, #000 20%, #000 75%, transparent)",
          }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 flex justify-end gap-10 pr-8 lg:pr-16">
            {specColumns.map((lines, i) => (
              <div
                key={i}
                className="hero-code-scroll font-mono text-sm leading-[2.6] text-slate-600 whitespace-nowrap"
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: text */}
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/25 text-orange-400 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-7 tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" aria-hidden="true" />
                Exclusively for tire &amp; wheel businesses
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.06] tracking-tight">
                Tire &amp; Wheel E-Commerce{" "}
                <span className="text-orange-400">Catalog Management &amp; Data Services</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-xl">
                We handle your catalog, pricing, and operations end-to-end — so you can focus on
                selling, not spreadsheets. No generic agency. We speak tire.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  data-track-event="book_audit_click"
                  data-track-label="hero"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded-md transition-colors text-base shadow-lg shadow-orange-500/25"
                >
                  Book a Free Audit
                </Link>
                <Link
                  href="/services"
                  className="border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold px-7 py-3.5 rounded-md transition-colors text-base"
                >
                  See Our Services
                </Link>
              </div>

              {/* Stat pills */}
              <div className="mt-10 flex flex-wrap gap-3">
                {[
                  { value: "12,000+", label: "SKUs managed" },
                  { value: "94%", label: "error reduction" },
                  { value: "$40K+", label: "freight savings" },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="flex items-center gap-2.5 bg-slate-800/80 border border-slate-700 rounded-full px-4 py-2 text-sm backdrop-blur-sm"
                  >
                    <span className="text-orange-400 font-bold">{m.value}</span>
                    <span className="text-slate-400">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: wheel visual (hidden below lg — mobile hero is text-only) */}
            <div className="hidden lg:flex justify-center">
              <HeroWheel />
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Platform strip ──────────────────────────────────────── */}
      <PlatformStrip />

      {/* ── 3. Stats band (count-up on scroll) ─────────────────────── */}
      <StatsBand />

      {/* ── 4. Diagnosis module ────────────────────────────────────── */}
      <DiagnosisModule />

      {/* ── 5. Services grid ───────────────────────────────────────── */}
      <section id="services" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">What we do</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Four service areas. One niche.
            </h2>
            <p className="mt-4 text-slate-600 text-lg">
              Everything we offer is purpose-built for tire &amp; wheel — nothing generic.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {services.map((s) => (
              <ServiceCard key={s.href} {...s} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
            >
              View all services <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 6. Why niche matters ───────────────────────────────────── */}
      <section id="why-niche" className="bg-slate-900 py-20 md:py-28 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-4">
                Why niche matters
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight mb-6">
                A generic agency doesn&apos;t know what a{" "}
                <span className="text-orange-400">235/55R17</span> is.
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed mb-6">
                Tire and wheel e-commerce has its own language — width, aspect ratio, rim diameter,
                load index, speed rating, UTQG grades, fitment rules, MAP policies, and oversized
                freight. We live in that world. Your competitors&apos; agencies don&apos;t.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                {["ACES/PIES fitment", "MAP enforcement", "LTL freight rules", "Manufacturer feeds"].map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-800 border border-slate-700 text-slate-300 text-xs font-medium px-3 py-1.5 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-orange-400 hover:text-orange-300 font-semibold text-sm transition-colors"
              >
                Our background in the industry <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {nichePoints.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-800 rounded-xl p-5 border border-slate-700 hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" aria-hidden="true" />
                    <span className="text-white font-semibold text-sm">{item.title}</span>
                  </div>
                  <p className="text-slate-400 text-xs leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. How it works ────────────────────────────────────────── */}
      <ProcessSteps
        heading="From messy to managed in four steps"
        subheading="We don't do a one-time cleanup and disappear. We stay on and keep your data sharp."
        steps={steps}
      />

      {/* ── 8. Social proof: case studies ──────────────────────────── */}
      <section id="results" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
              Client results
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Real outcomes for tire &amp; wheel businesses
            </h2>
            <p className="mt-4 text-slate-600">
              Anonymized to protect our clients. Real numbers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <CaseStudyCard key={i} {...cs} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/results"
              className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
            >
              See full case studies <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 9. Testimonials ────────────────────────────────────────── */}
      <TestimonialSlider testimonials={testimonials} />

      {/* ── 10. Free fitment chatbot (elevated) ────────────────────── */}
      <section id="fitment-chatbot" className="py-20 md:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-slate-900 overflow-hidden border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Text */}
              <div className="lg:col-span-3 p-8 md:p-12">
                <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-6">
                  Free — no account needed
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                  Fitment chatbot for your store
                </h2>
                <p className="text-slate-300 text-lg leading-relaxed mb-6">
                  A free chatbot that answers &ldquo;what tire fits my vehicle?&rdquo; for your
                  customers — reducing returns, improving conversions, and giving you a taste of what
                  we do.
                </p>
                <ul className="space-y-2 mb-8">
                  {[
                    "Works on Shopify, WooCommerce, BigCommerce",
                    "Year / make / model / trim fitment lookup",
                    "Installs in under 10 minutes",
                    "No contract, no credit card",
                  ].map((point) => (
                    <li key={point} className="flex items-center gap-2.5 text-slate-300 text-sm">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-4">
                  <Link
                    href="/fitment-chatbot"
                    className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors"
                  >
                    Get it free <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 border border-slate-600 hover:border-slate-400 text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-md transition-colors"
                  >
                    Talk about full services
                  </Link>
                </div>
              </div>

              {/* Decorative: tire size codes */}
              <div className="lg:col-span-2 flex items-center justify-center p-8 md:p-12 border-t lg:border-t-0 lg:border-l border-slate-800" aria-hidden="true">
                <div className="font-mono text-sm leading-8 select-none pointer-events-none space-y-1">
                  {[
                    { code: "235/55R17 99H",     dim: false },
                    { code: "P265/70R17 113S",   dim: true  },
                    { code: "LT285/75R16 126Q",  dim: false },
                    { code: "215/65R16 98T",     dim: true  },
                    { code: "275/60R20 115T",    dim: false },
                    { code: "255/45R19 104Y XL", dim: true  },
                    { code: "195/65R15 91H",     dim: false },
                  ].map((item) => (
                    <div key={item.code} className={item.dim ? "text-slate-700" : "text-slate-500"}>
                      {item.code}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 11. Catalog Health Check lead capture ──────────────────── */}
      <section id="catalog-health" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            {/* Left: value prop */}
            <div className="lg:pt-2">
              <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-4">
                Free, no obligation
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
                Get your free Tire Catalog Health Check
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Tell us about your catalog, platforms, and biggest data challenge. We&rsquo;ll come
                back with a clear picture of where your data is leaking revenue — and a prioritized
                list of what to fix first.
              </p>

              <ul className="space-y-4 mb-8">
                {[
                  {
                    icon: "🔍",
                    heading: "Catalog error scan",
                    body: "We identify fitment gaps, title inconsistencies, and suppressed listing risk.",
                  },
                  {
                    icon: "💰",
                    heading: "Revenue leak analysis",
                    body: "MAP gaps, freight overcharges, and catalog drift — quantified.",
                  },
                  {
                    icon: "📋",
                    heading: "Prioritized action list",
                    body: "Not a generic checklist. What to fix first for your specific catalog and channels.",
                  },
                ].map((item) => (
                  <li key={item.heading} className="flex items-start gap-4">
                    <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{item.heading}</p>
                      <p className="text-slate-500 text-sm mt-0.5">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-3 p-4 bg-orange-50 rounded-lg border border-orange-100">
                <span className="text-orange-500 flex-shrink-0" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </span>
                <p className="text-sm text-slate-700">
                  <span className="font-semibold">Reply within 1 business day.</span> No pitch, just findings.
                </p>
              </div>
            </div>

            {/* Right: form */}
            <div className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm">
              <CatalogHealthForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── 12. Who we serve ───────────────────────────────────────── */}
      <section id="who-we-serve" className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">Who we serve</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Retailers, wholesalers, and distributors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((a, i) => (
              <div
                key={a.label}
                className="group relative border border-slate-200 bg-white rounded-xl p-7 hover:border-orange-300 hover:shadow-lg transition-all overflow-hidden"
              >
                <div className="absolute -top-4 -right-2 text-8xl font-black text-slate-50 select-none pointer-events-none leading-none" aria-hidden="true">
                  {i + 1}
                </div>
                <h3 className="text-slate-900 font-bold text-2xl mb-2 relative">{a.label}</h3>
                <p className="text-slate-500 text-sm mb-5 relative">{a.description}</p>
                <ul className="space-y-2 mb-6 relative">
                  {a.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-slate-700 text-sm">
                      <span className="text-orange-500 font-bold mt-0.5 flex-shrink-0" aria-hidden="true">✓</span>
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  href={a.href}
                  className="relative text-orange-500 hover:text-orange-600 text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  See how we help <span aria-hidden="true">→</span>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/who-we-serve"
              className="inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
            >
              Explore by business type <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── 13. Final CTA ──────────────────────────────────────────── */}
      <CTABand
        heading="Your catalog is losing you money right now."
        subtext="Book a free 30-minute audit. We'll show you exactly what's wrong and what it's costing you — no obligation."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}
