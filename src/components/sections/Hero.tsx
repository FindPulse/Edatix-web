import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

interface HeroProps {
  eyebrow?: string;
  heading: string;
  subheading: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function Hero({
  eyebrow,
  heading,
  subheading,
  primaryCta,
  secondaryCta,
}: HeroProps) {
  return (
    <section className="bg-rubber-atmosphere text-white py-20 md:py-28">
      <Container>
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-4">
              {eyebrow}
            </p>
          )}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tight">
            {heading}
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-graphite leading-relaxed max-w-2xl">
            {subheading}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={primaryCta.href}>{primaryCta.label}</Button>
            {secondaryCta && (
              <Button href={secondaryCta.href} variant="ghost">
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
