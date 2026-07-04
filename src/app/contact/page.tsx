import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Book a Free Tire & Wheel Catalog Audit — Edatix",
  description:
    "Book a free 30-minute audit with Edatix. We'll review your tire and wheel e-commerce catalog, pricing, and operations — no obligation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Page header */}
      <div className="bg-slate-900 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange-400 text-sm font-semibold uppercase tracking-widest mb-3">
            Let&apos;s talk
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Book a free audit.
          </h1>
          <p className="text-slate-300 text-lg max-w-xl leading-relaxed">
            30 minutes. No obligation. We&apos;ll review your catalog, pricing, and operations and
            tell you exactly where your data is costing you money.
          </p>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Left: Form */}
          <div className="lg:col-span-3">
            <h2 className="text-xl font-bold text-slate-900 mb-6">Send us a message</h2>
            <ContactForm />
          </div>

          {/* Right: Booking + contact info */}
          <div className="lg:col-span-2 space-y-8">

            {/* Calendly embed placeholder */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden">
              <div className="bg-slate-50 border-b border-slate-200 px-5 py-4">
                <h3 className="font-semibold text-slate-900">Book a time directly</h3>
                <p className="text-slate-500 text-sm mt-0.5">Pick a slot that works for you</p>
              </div>
              {/*
                CALENDLY / CAL.COM EMBED
                To add a booking calendar:
                1. Sign up at calendly.com (free) or cal.com (free + open source)
                2. Create a 30-minute "Free Audit" event type
                3. Replace the placeholder div below with your embed code:

                Calendly inline widget:
                <div
                  className="calendly-inline-widget"
                  data-url="https://calendly.com/YOUR_USERNAME/free-audit"
                  style={{ minWidth: "320px", height: "630px" }}
                />
                <script src="https://assets.calendly.com/assets/external/widget.js" async />

                Or use the Cal.com embed for an open-source option.
              */}
              <div className="bg-white p-8 text-center min-h-[280px] flex flex-col items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5m-9-6h.008v.008H12V12zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM12 15h.008v.008H12V15zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zM9.75 15h.008v.008H9.75V15zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-slate-700 font-medium text-sm mb-1">Calendar booking coming soon</p>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-[220px]">
                    Use the form to reach us and we&apos;ll reply within 1 business day to schedule your audit.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="space-y-4">
              <h3 className="font-semibold text-slate-900">Other ways to reach us</h3>
              <div className="flex items-center gap-3 text-sm">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                </div>
                <a
                  href="mailto:info@edatix.com"
                  className="text-slate-700 hover:text-orange-500 transition-colors break-all"
                >
                  info@edatix.com
                </a>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-slate-600">We reply within 1 business day.</span>
              </div>
            </div>

            {/* What to expect */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
              <h3 className="font-semibold text-slate-900 text-sm mb-3">What happens after you reach out</h3>
              <ol className="space-y-2">
                {[
                  "We reply within 1 business day to schedule the audit",
                  "30-minute call â€” we review your catalog, pricing, and ops",
                  "We share a clear picture of what we found and what we'd do",
                  "No pressure, no pitch â€” just a frank assessment",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-600 text-xs leading-relaxed">
                    <span className="flex-shrink-0 w-4 h-4 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center font-bold mt-0.5">
                      {i + 1}
                    </span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
