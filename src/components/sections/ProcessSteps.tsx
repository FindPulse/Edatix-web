import Link from "next/link";
import Button from "@/components/ui/Button";

interface Step {
  title: string;
  description: string;
  outcome?: string;
}

interface ProcessStepsProps {
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  steps: Step[];
  showCta?: boolean;
}

export default function ProcessSteps({
  eyebrow = "How engagement works",
  heading = "How it works",
  subheading,
  steps,
  showCta = true,
}: ProcessStepsProps) {
  return (
    <section className="relative overflow-hidden border-y border-rubber-800 bg-rubber-atmosphere py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(197,201,206,0.12) 1px, transparent 0)",
          backgroundSize: "28px 28px",
          maskImage: "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rim">
            {eyebrow}
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{heading}</h2>
          {subheading && (
            <p className="mt-4 text-lg leading-relaxed text-graphite">{subheading}</p>
          )}
        </div>

        <ol className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {/* Desktop connector line */}
          <div
            className="pointer-events-none absolute left-[12%] right-[12%] top-10 hidden h-px bg-gradient-to-r from-transparent via-rim/40 to-transparent lg:block"
            aria-hidden="true"
          />

          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative flex flex-col rounded-2xl border border-rubber-700 bg-rubber-900/90 p-6 backdrop-blur-sm md:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-rim/40 bg-rubber-950 font-mono text-sm font-bold text-chrome">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {step.outcome && (
                  <span className="rounded-md border border-rubber-700 bg-rubber-950 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-rim">
                    {step.outcome}
                  </span>
                )}
              </div>
              <h3 className="text-lg font-bold text-white">{step.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-graphite">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <span
                  className="mt-5 hidden text-xs font-medium text-rubber-700 sm:block lg:hidden"
                  aria-hidden="true"
                >
                  Next →
                </span>
              )}
            </li>
          ))}
        </ol>

        {showCta && (
          <div className="mt-12 flex flex-col items-center justify-center gap-4 text-center sm:flex-row">
            <Button href="/contact" trackEvent="book_audit_click" trackLabel="process_steps">
              Start with a free audit
            </Button>
            <Link
              href="/services"
              className="text-sm font-semibold text-rim transition-colors hover:text-chrome"
            >
              Or browse services →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
