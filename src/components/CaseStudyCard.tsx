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
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="border-l-4 border-orange-500 p-6 md:p-8">
        <span className="inline-block bg-orange-100 text-orange-700 text-xs font-semibold px-3 py-1 rounded-full mb-5">
          {clientType}
        </span>

        {/* Metrics row */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          {metrics.map((metric, i) => (
            <div key={i}>
              <div className="text-2xl sm:text-3xl font-bold text-orange-500">{metric.value}</div>
              <div className="text-xs text-slate-500 mt-1 leading-snug">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-3 mb-5">
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Challenge</span>
            <p className="text-slate-700 text-sm mt-1 leading-relaxed">{challenge}</p>
          </div>
          <div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Outcome</span>
            <p className="text-slate-700 text-sm mt-1 leading-relaxed">{outcome}</p>
          </div>
        </div>

        {quote && (
          <blockquote className="mt-4 pl-4 border-l-2 border-slate-200 italic text-slate-600 text-sm leading-relaxed">
            &ldquo;{quote}&rdquo;
            {quoteAuthor && (
              <cite className="block mt-2 not-italic font-semibold text-slate-700 text-xs">
                — {quoteAuthor}
              </cite>
            )}
          </blockquote>
        )}
      </div>
    </div>
  );
}
