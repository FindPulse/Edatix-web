import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/lib/images";

interface PageHeroProps {
  eyebrow: string;
  heading: React.ReactNode;
  subheading: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image: SiteImage;
}

export default function PageHero({
  eyebrow,
  heading,
  subheading,
  primaryCta,
  secondaryCta,
  image,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-rubber-950 pt-20 pb-20 md:pt-28 md:pb-24">
        <Image
          src={image.src}
          alt=""
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
          aria-hidden="true"
        />
      <div
        className="absolute inset-0 bg-gradient-to-r from-rubber-950 via-rubber-950/90 to-rubber-950/50"
        aria-hidden="true"
      />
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
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-rim">{eyebrow}</p>
          <h1 className="text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl">
            {heading}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">{subheading}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={primaryCta.href}
              className="rounded-md bg-chrome px-6 py-3 text-sm font-semibold text-chrome-ink shadow-lg shadow-chrome/10 transition-colors hover:bg-white"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="rounded-md border border-rubber-700 px-6 py-3 text-sm font-semibold text-chrome transition-colors hover:border-rim hover:text-white"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
