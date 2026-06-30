interface Step {
  title: string;
  description: string;
}

interface ProcessStepsProps {
  heading?: string;
  subheading?: string;
  steps: Step[];
}

export default function ProcessSteps({
  heading = "How it works",
  subheading,
  steps,
}: ProcessStepsProps) {
  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">{heading}</h2>
          {subheading && (
            <p className="mt-3 text-slate-600 text-lg max-w-2xl mx-auto">{subheading}</p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center">
              {/* Connecting line (desktop only, not on last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-5 left-1/2 w-full h-px bg-slate-200" aria-hidden="true" />
              )}
              <div className="relative w-10 h-10 rounded-full bg-orange-500 text-white font-bold text-lg flex items-center justify-center mb-4 z-10">
                {index + 1}
              </div>
              <h3 className="text-slate-900 font-semibold text-base mb-2">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
