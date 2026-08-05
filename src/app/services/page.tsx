import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CTABand from "@/components/sections/CTABand";
import ServicesExplorer from "@/components/sections/ServicesExplorer";
import { serviceCategories } from "@/lib/service-categories";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Tire & Wheel E-Commerce Services — Catalog, Pricing, Freight & More | Edatix",
  description:
    "Catalog management, MAP compliance, LTL shipping ops, and storefront tools — built exclusively for tire and wheel e-commerce. Four services, one niche.",
  alternates: { canonical: "/services" },
};

const breadcrumb = breadcrumbLd([{ name: "Services", url: "/services" }]);

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <section className="relative overflow-hidden bg-rubber-950 pt-20 pb-20 md:pt-28 md:pb-24">
        <Image
          src={images.servicesHero.src}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-rubber-950 via-rubber-950/90 to-rubber-950/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(197,201,206,0.2) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-rim">What we do</p>
            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
              Four services.
              <br />
              One niche.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">
              Every service is purpose-built for tire and wheel e-commerce. No generalist work —
              only the industry we know inside out.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="rounded-md bg-chrome px-6 py-3 text-sm font-semibold text-chrome-ink shadow-lg shadow-chrome/10 transition-colors hover:bg-white"
              >
                Book a Free Audit
              </Link>
              <Link
                href="/who-we-serve"
                className="rounded-md border border-rubber-700 px-6 py-3 text-sm font-semibold text-chrome transition-colors hover:border-rim hover:text-white"
              >
                Who We Serve
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServicesExplorer categories={serviceCategories} />

      <section className="bg-rubber-950 py-14 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3 md:gap-12">
            <div className="md:col-span-2">
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rim">
                Why we only work in this niche
              </p>
              <p className="max-w-2xl text-lg leading-relaxed text-silver">
                Tire fitment specs, MAP policies, LTL freight rules, ACES/PIES data standards —
                this industry has complexity that generalist agencies miss every time. We built our
                entire practice here. We don&apos;t miss it.
              </p>
            </div>
            <div className="flex md:justify-end">
              <Link
                href="/about"
                className="flex-shrink-0 rounded-md border border-rubber-700 px-6 py-3 text-sm font-semibold text-fog transition-colors hover:border-chrome hover:text-white"
              >
                Our background →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        heading="Not sure which service fits?"
        subtext="Book a free 30-minute audit. We'll review your store and tell you exactly where to start — and what it'll cost if you don't."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
        secondaryCta={{ label: "Who We Serve", href: "/who-we-serve" }}
      />
    </>
  );
}
