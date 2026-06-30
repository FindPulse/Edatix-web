import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/Hero";
import CTABand from "@/components/CTABand";

export const metadata: Metadata = {
  title: "Free Tire Fitment Tool for Your Store — Edatix",
  description:
    "A free tire and wheel fitment chatbot for Shopify, WooCommerce, and BigCommerce. Answers 'what tire fits my vehicle?' — reducing wrong-fit returns.",
  alternates: { canonical: "/fitment-chatbot" },
};

const features = [
  {
    title: "Answers the question that kills conversions",
    description:
      "'Will this fit my car?' is the most common reason tire and wheel shoppers leave without buying. The chatbot answers it on the spot — year, make, model, and trim — so customers buy with confidence.",
  },
  {
    title: "Reduces wrong-fit orders and returns",
    description:
      "When customers get the right fitment answer before checkout, wrong-fit orders drop. Fewer returns means less freight cost, fewer bad reviews, and better margins.",
  },
  {
    title: "Works on your existing store",
    description:
      "Compatible with Shopify, WooCommerce, BigCommerce, and most custom storefronts. No developer needed for standard installations.",
  },
];

const steps = [
  {
    step: "1",
    title: "Submit the form below",
    description: "Tell us your store URL and the platform you're on. Takes 60 seconds.",
  },
  {
    step: "2",
    title: "We send you the setup files",
    description:
      "We'll email you the chatbot snippet and installation instructions specific to your platform.",
  },
  {
    step: "3",
    title: "Install and go live",
    description:
      "Paste the snippet into your theme. Most installs take under 10 minutes. We'll help if you get stuck.",
  },
];

export default function FitmentChatbotPage() {
  return (
    <>
      <Hero
        eyebrow="Free tool — no account needed"
        heading="Fitment chatbot for your tire & wheel store."
        subheading="A free chatbot that answers 'what fits my vehicle?' for your customers — reducing returns, improving conversions, and giving you a taste of what accurate fitment data actually does."
        primaryCta={{ label: "Get it free below", href: "#get-chatbot" }}
        secondaryCta={{ label: "Talk about full services", href: "/contact" }}
      />

      {/* What it does */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
              What it does
            </p>
            <h2 className="text-3xl font-bold text-slate-900">
              The question your customers ask before every purchase.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="border border-slate-200 rounded-xl p-6">
                <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
              How to get it
            </p>
            <h2 className="text-3xl font-bold text-slate-900">Up and running in three steps.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s) => (
              <div key={s.step} className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-orange-500 text-white font-bold text-xl flex items-center justify-center mb-4 shadow-lg shadow-orange-500/25">
                  {s.step}
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">{s.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get it free form */}
      <section id="get-chatbot" className="py-16 md:py-20 bg-white scroll-mt-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-4">
              Free — no credit card
            </span>
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Get the free chatbot</h2>
            <p className="text-slate-600">
              Fill in your store details and we&apos;ll send you the chatbot snippet and installation
              guide within one business day.
            </p>
          </div>

          <form
            action="https://formspree.io/f/YOUR_FORM_ID"
            method="POST"
            className="space-y-5"
          >
            <input type="hidden" name="_subject" value="Free Fitment Chatbot Request" />
            <input type="hidden" name="_next" value="/thank-you" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Your name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="Jane Smith"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="jane@yourstore.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="store_url" className="block text-sm font-medium text-slate-700 mb-1.5">
                Store URL
              </label>
              <input
                type="url"
                id="store_url"
                name="store_url"
                required
                className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                placeholder="https://yourstore.com"
              />
            </div>

            <div>
              <label htmlFor="platform" className="block text-sm font-medium text-slate-700 mb-1.5">
                Your platform
              </label>
              <select
                id="platform"
                name="platform"
                required
                className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="">Select your platform</option>
                <option value="shopify">Shopify</option>
                <option value="woocommerce">WooCommerce</option>
                <option value="bigcommerce">BigCommerce</option>
                <option value="custom">Custom / Other</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-md transition-colors text-base"
            >
              Send me the free chatbot
            </button>

            <p className="text-center text-slate-500 text-xs">
              No spam. We&apos;ll reply within one business day with your setup files.
            </p>
          </form>
        </div>
      </section>

      {/* Why it's free */}
      <section className="py-14 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Why is it free?</h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            The fitment chatbot is a genuine sample of what we do — connecting accurate tire and wheel
            fitment data to a customer-facing tool. We offer it for free because we believe the
            industry deserves better data, and because most clients who see it working on their store
            want to know what else we can do for them.
          </p>
          <p className="text-slate-600 leading-relaxed">
            There&apos;s no obligation. Use the chatbot forever, or use it as your first look at our
            work before exploring our paid services.
          </p>
          <Link
            href="/services"
            className="mt-6 inline-flex items-center gap-1.5 text-orange-500 hover:text-orange-600 font-semibold text-sm transition-colors"
          >
            See what else we do <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <CTABand
        heading="Ready for the full service?"
        subtext="The chatbot is just the start. Book a free audit to see what managed catalog, pricing, and operations support looks like for your store."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
      />
    </>
  );
}
