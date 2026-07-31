import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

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
    <section className="relative overflow-hidden border-y border-rubber-800 bg-rubber-atmosphere py-16 md:py-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(196,198,204,0.18), transparent 55%)",
        }}
      />
      <Container narrow className="relative text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-rim">
          Next step
        </p>
        <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">{heading}</h2>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-graphite">{subtext}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href={primaryCta.href} size="lg">
            {primaryCta.label}
          </Button>
          {secondaryCta && (
            <Button href={secondaryCta.href} variant="rim" size="lg">
              {secondaryCta.label}
            </Button>
          )}
        </div>
      </Container>
    </section>
  );
}
