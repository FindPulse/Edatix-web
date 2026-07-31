interface Metric {
  value: string;
  label: string;
}

interface CaseStudyCardProps {
  clientType: string;
  challenge: string;
  outcome: string;
  metrics: Metric[];
  quote?: string;
  quoteAuthor?: string;
}

export default function CaseStudyCard({
  clientType,
  challenge,
  outcome,
  metrics,
  quote,
  quoteAuthor,
}: CaseStudyCardProps) {
  return (
    <div className="bg-white border border-rubber-700/20 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="border-l-4 border-rim p-6 md:p-8">
        <span className="mb-5 inline-block rounded-md bg-rubber-950 px-3 py-1 text-xs font-semibold text-rim">
          {clientType}
        </span>

        {/* Metrics row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          {metrics.map((metric, i) => (
            <div key={i}>
              <div className="text-2xl font-bold text-ink sm:text-3xl">{metric.value}</div>
              <div className="mt-1 text-xs leading-snug text-ink/70">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-3 mb-5">
          <div>
            <span className="text-xs font-semibold text-graphite uppercase tracking-wider">Challenge</span>
            <p className="text-ink/80 text-sm mt-1 leading-relaxed">{challenge}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-graphite uppercase tracking-wider">Outcome</span>
            <p className="text-ink/80 text-sm mt-1 leading-relaxed">{outcome}</p>
          </div>
        </div>

        {quote && (
          <blockquote className="mt-4 pl-4 border-l-2 border-rubber-700/20 italic text-graphite text-sm leading-relaxed">
            &ldquo;{quote}&rdquo;
            {quoteAuthor && (
              <cite className="block mt-2 not-italic font-semibold text-ink/80 text-xs">
                — {quoteAuthor}
              </cite>
            )}
          </blockquote>
        )}
      </div>
    </div>
  );
}
