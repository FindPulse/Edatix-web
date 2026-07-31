import type { Metadata } from "next";
import ContactForm from "@/components/sections/ContactForm";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Book a Free Tire & Wheel Catalog Audit - Edatix",
  description:
    "Book a free 30-minute audit with Edatix. We'll review your tire and wheel e-commerce catalog, pricing, and operations - no obligation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-surface">
      <div className="bg-rubber-atmosphere text-white py-16 md:py-20">
        <Container>
          <p className="text-rim text-sm font-semibold uppercase tracking-widest mb-3">
            Let&apos;s talk
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
            Book a free audit.
          </h1>
          <p className="text-graphite text-lg max-w-xl leading-relaxed">
            30 minutes. No obligation. We&apos;ll review your catalog, pricing, and operations and
            tell you exactly where your data is costing you money.
          </p>
        </Container>
      </div>

      <Container className="py-14 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <div className="bg-white border border-rubber-700/15 rounded-2xl p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
          <aside className="lg:col-span-2 space-y-6">
            <div className="rounded-xl border border-rubber-700/15 bg-white p-6">
              <h2 className="font-bold text-ink mb-3">What happens next</h2>
              <ol className="space-y-3 text-sm text-graphite">
                <li className="flex gap-3">
                  <span className="flex-none w-6 h-6 rounded-full bg-chrome text-chrome-ink text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  You submit the form — we reply within one business day.
                </li>
                <li className="flex gap-3">
                  <span className="flex-none w-6 h-6 rounded-full bg-chrome text-chrome-ink text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  We schedule a 30-minute audit call around your catalog and channels.
                </li>
                <li className="flex gap-3">
                  <span className="flex-none w-6 h-6 rounded-full bg-chrome text-chrome-ink text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  You get a clear picture of what&apos;s leaking revenue — and what we&apos;d fix first.
                </li>
              </ol>
            </div>
            <div className="rounded-xl border border-rubber-800 bg-rubber-950 p-6 text-white">
              <h2 className="font-bold mb-2">Prefer email?</h2>
              <a
                href="mailto:info@edatix.com"
                className="text-rim hover:text-chrome transition-colors break-all"
              >
                info@edatix.com
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </div>
  );
}
