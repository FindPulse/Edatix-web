import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You — Edatix",
  description: "Message received. We'll be in touch within one business day.",
};

export default function ThankYouPage() {
  return (
    <div className="bg-white min-h-[70vh] flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-6">
          <svg
            className="w-8 h-8 text-orange-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>

        <h1 className="text-4xl font-bold text-slate-900 mb-4">Message received.</h1>
        <p className="text-slate-600 text-lg leading-relaxed mb-8">
          Thanks for reaching out. We&apos;ll review your message and reply within one business
          day to schedule your free audit.
        </p>

        <div className="bg-slate-50 rounded-xl p-6 mb-8 text-left border border-slate-200">
          <h2 className="font-semibold text-slate-900 mb-3 text-sm">What happens next</h2>
          <ol className="space-y-2">
            {[
              "We'll email you within 1 business day to confirm and schedule",
              "30-minute audit call — we review your catalog, pricing, and ops",
              "You get a clear picture of what we found and what we'd do",
              "No obligation — just a frank assessment",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-slate-600 text-sm leading-relaxed">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold mt-0.5">
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Back to home
          </Link>
          <Link
            href="/services"
            className="border border-slate-300 hover:border-slate-500 text-slate-700 font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Browse our services
          </Link>
        </div>
      </div>
    </div>
  );
}
