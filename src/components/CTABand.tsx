import Link from "next/link";

interface CTABandProps {
  heading?: string;
  subtext?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function CTABand({
  heading = "Ready to clean up your tire catalog?",
  subtext = "Book a free audit call. No obligation — we'll show you exactly where your data is costing you money.",
  primaryCta = { label: "Book a Free Audit", href: "/contact" },
  secondaryCta,
}: CTABandProps) {
  return (
    <section className="bg-orange-500 py-14 md:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">{heading}</h2>
        <p className="text-orange-100 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">{subtext}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={primaryCta.href}
            className="bg-white text-orange-600 hover:bg-orange-50 font-semibold px-7 py-3 rounded-md transition-colors text-base"
          >
            {primaryCta.label}
          </Link>
          {secondaryCta && (
            <Link
              href={secondaryCta.href}
              className="border-2 border-white text-white hover:bg-orange-600 font-semibold px-7 py-3 rounded-md transition-colors text-base"
            >
              {secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
