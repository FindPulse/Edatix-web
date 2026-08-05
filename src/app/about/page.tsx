import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import CTABand from "@/components/sections/CTABand";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Edatix — Tire & Wheel E-Commerce Data Specialists",
  description:
    "Edatix is a done-for-you data and ops partner built only for tire and wheel e-commerce. Catalog, fitment, MAP, freight — we live in this lane.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    num: "01",
    title: "Get it right, then move on",
    body: "Bad data doesn't show up the day you publish it. It shows up when the return lands or the listing gets suppressed. We'd rather take an extra day upfront than fix the same SKU twice.",
  },
  {
    num: "02",
    title: "Stay in the lane",
    body: "We don't do apparel, supplements, or home goods. Tire and wheel has its own specs, feeds, and freight rules — and going deep on one industry beats going shallow on ten.",
  },
  {
    num: "03",
    title: "Measure what changed",
    body: "Hours logged don't matter. Fewer wrong-fit orders, clean MAP, lower freight per unit — that's what we track. If the numbers aren't moving, we're not done.",
  },
];

const breadcrumb = breadcrumbLd([{ name: "About", url: "/about" }]);

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <PageHero
        eyebrow="About Edatix"
        heading={
          <>
            We only do tires
            <br />
            and wheels.
          </>
        }
        subheading="That's not a limitation — it's why our clients don't have to explain what ACES/PIES means or why a 235/55R17 field matters on a marketplace listing."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
        image={images.pageAboutHero}
      />

      {/* Origin — one section, two columns */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p className="mb-4 text-xs font-bold uppercase tracking-widest text-rim">Why we exist</p>
              <h2 className="text-3xl font-bold leading-tight text-ink sm:text-4xl">
                Generalist agencies keep getting tire catalogs wrong.
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
                <p>
                  We started Edatix after watching the same pattern repeat: a retailer hires a
                  capable e-commerce shop, spends six months onboarding them on fitment and MAP, and
                  still ends up fixing listings on Sunday night.
                </p>
                <p>
                  Tire data isn&apos;t harder than other categories — it&apos;s just different.
                  Load indexes, bolt patterns, rebate windows, dim-weight shipping. You either know
                  it or you learn on your client&apos;s dime.
                </p>
                <p>
                  We chose the lane on purpose. Retailers, wholesalers, distributors — if you sell
                  rubber online, we&apos;re built for you. Everyone else, we&apos;ll point you
                  somewhere else.
                </p>
              </div>
            </div>

            <div className="space-y-5 lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src={images.pageAboutStory.src}
                  alt={images.pageAboutStory.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/50 via-transparent to-transparent" />
              </div>
              <div className="rounded-2xl border border-rubber-700/20 bg-rubber-950 p-8 text-white shadow-xl">
                <p className="text-xs font-bold uppercase tracking-widest text-rim">What we handle</p>
                <ul className="mt-6 space-y-4">
                  {[
                    "ACES / PIES catalog structure",
                    "YMM fitment validation",
                    "MAP & rebate pricing",
                    "Marketplace listing rules",
                    "Oversized LTL freight analysis",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-chrome" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-rubber-700 pt-6">
                  <p className="text-sm leading-relaxed text-fog">
                    Every engagement starts with a free audit. Thirty minutes, your channels and SKU
                    count, no deck. If we&apos;re not the right fit, we&apos;ll say so.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-rim transition-colors hover:text-chrome"
                  >
                    Book a free audit <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values — dark band, three cards */}
      <section className="border-y border-rubber-800 bg-rubber-atmosphere py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-10 text-center text-xs font-bold uppercase tracking-widest text-rim">
            How we work
          </p>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {values.map((v) => (
              <article
                key={v.num}
                className="rounded-2xl border border-rubber-700 bg-rubber-900/60 p-7 transition-colors hover:border-rim/40"
              >
                <span className="font-mono text-2xl font-black text-rubber-700">{v.num}</span>
                <h3 className="mt-4 text-lg font-bold text-white">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-fog">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        heading="Curious if we're a fit?"
        subtext="Bring your messiest catalog problem to a free audit. We'll tell you what we'd fix first — and what it'd cost if you don't."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "See Our Services", href: "/services" }}
      />
    </>
  );
}
