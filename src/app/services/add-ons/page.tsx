import type { Metadata } from "next";
import Link from "next/link";
import ServicePageTemplate, { type ServicePageData } from "@/components/sections/ServicePageTemplate";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Add-ons & Flexible Plans for Tire Data Services — Edatix",
  description:
    "Start free with our tire fitment chatbot, scale with pay-as-you-go catalog data work, or add storefront design help. Flexible engagements for tire and wheel sellers.",
  alternates: { canonical: "/services/add-ons" },
};

const data: ServicePageData = {
  serviceId: "addons",
  eyebrow: "Storefront tools",
  heading: "Start small. Scale when you're ready.",
  subheading:
    "Not every tire seller needs a full engagement from day one. Start with the free fitment chatbot, add pay-as-you-go data work, and layer in storefront design when the time is right.",
  heroImage: images.servicesAddons,

  problemHeading: "Not every situation needs a full retainer",
  problemPoints: [
    {
      title: "Not ready to commit to a full engagement",
      description:
        "You know you have data problems, but you want to see results before signing a contract. We get it — that's exactly why we have a free entry point and flexible billing.",
    },
    {
      title: "Project-based needs with no ongoing requirement",
      description:
        "Sometimes you just need help with a specific task: a catalog upload, a one-time price audit, a seasonal data refresh. Pay-as-you-go covers exactly that.",
    },
    {
      title: "Store UX is hurting conversions but you don't know where to start",
      description:
        "Customers arriving on your store and leaving without buying often signals a UX problem, not a product problem. Our optional design help is specifically for tire and wheel storefronts.",
    },
    {
      title: "Fitment questions driving customers away before they buy",
      description:
        "'Will this fit my car?' is the question that kills tire and wheel conversions. Without an answer on the page, customers leave and find a competitor who has one.",
    },
  ],

  includedHeading: "Three ways to engage — from free to full service.",
  includedItems: [
    {
      title: "Free Fitment Chatbot",
      description:
        "A free chatbot for your store that answers 'what tire or wheel fits my vehicle?' — reducing returns, improving conversion, and giving customers the confidence to buy.",
      bullets: [
        "No account required — gets you started immediately",
        "Answers year / make / model / trim fitment questions",
        "Reduces wrong-fit orders and returns",
        "Works on Shopify, WooCommerce, and most platforms",
        "A real sample of what our data work looks like",
      ],
    },
    {
      title: "Data Management Augmentation",
      description:
        "Extra hands on your catalog, pricing, or operations work — billed as you use it, with no retainer required. Use us for a specific project or as overflow capacity.",
      bullets: [
        "Hourly or project-based billing — no monthly commitment",
        "Catalog builds, cleanups, and corrections",
        "One-time pricing audits or MAP reviews",
        "Seasonal data refreshes",
        "Overflow support during high-demand periods",
      ],
    },
    {
      title: "UI/UX Design (Optional Add-on)",
      description:
        "Storefront design help for tire and wheel sellers — built around the way tire buyers actually browse and buy, not generic e-commerce templates.",
      bullets: [
        "Storefront layout and navigation optimization",
        "Fitment selector UX design",
        "Product page design for tire and wheel listings",
        "Conversion-focused landing pages",
        "Works alongside your existing dev team",
      ],
    },
  ],

  processHeading: "How most clients start and scale with us",
  processSteps: [
    {
      title: "Start Free",
      description:
        "Install the fitment chatbot on your store at no cost. See the immediate impact on customer questions and wrong-fit returns.",
    },
    {
      title: "Try Pay-as-You-Go",
      description:
        "Use our data augmentation for a specific project — a catalog cleanup, a pricing audit, a seasonal refresh. No commitment required.",
    },
    {
      title: "Scale to Managed",
      description:
        "When you're ready for ongoing support, we transition you to a managed service plan covering catalog, pricing, and operations.",
    },
    {
      title: "Add Design Help",
      description:
        "Layer in UI/UX work when storefront conversions become the next lever — always optional, always specific to tire and wheel.",
    },
  ],

  nicheHeading: "Flexibility built around how tire sellers actually grow.",
  nicheBody:
    "Some of our best long-term clients started with just the free chatbot. Others came in for a one-time catalog cleanup and never needed ongoing help. We don't require long contracts because we believe in earning the relationship — and because the tire and wheel industry has seasonal rhythms that don't always fit neatly into retainer models.",
  nicheFacts: [
    {
      label: "Fitment chatbot integration",
      detail:
        "The chatbot is built around real tire fitment data — year/make/model/trim lookup with accurate application data behind it. Not a generic AI that guesses.",
    },
    {
      label: "Pay-as-you-go flexibility",
      detail:
        "Use us for exactly what you need. A three-hour project. A week-long catalog build. A single MAP audit. No minimum, no contract.",
    },
    {
      label: "Tire/wheel UX patterns",
      detail:
        "Fitment selectors, size finders, and vehicle-based browsing are specific UX patterns that most design agencies get wrong. We've designed for tire buyers specifically.",
    },
    {
      label: "Low-risk trial",
      detail:
        "The free chatbot and pay-as-you-go model exist so you can see the quality of our work before committing to anything. Most clients upgrade after the first project.",
    },
  ],

  resultStat: "Free",
  resultStatLabel: "to get started — no account, no commitment",
  resultStory:
    "The fitment chatbot installs in minutes and immediately starts answering the question that stops most tire and wheel buyers from completing a purchase. It's the lowest-risk way to experience what accurate fitment data does for your conversion rate — and a genuine sample of our broader data work.",

  faqItems: [
    {
      question: "Is the fitment chatbot really free?",
      answer:
        "Yes. No account, no credit card, no time limit. It's free because we want you to experience the quality of our data work firsthand — and because fitment accuracy is one of the most important things we can give back to the tire and wheel industry.",
    },
    {
      question: "How does pay-as-you-go billing work?",
      answer:
        "You pay for the time or project scope we agree on upfront. No subscriptions, no auto-renewal, no surprise invoices. When the work is done, we invoice you for what was agreed.",
    },
    {
      question: "Can I do one project and then stop?",
      answer:
        "Absolutely. Many clients work with us on a single project and that's it. If you need more help later, you can come back — no relationship maintenance required.",
    },
    {
      question: "What platforms does the fitment chatbot work on?",
      answer:
        "It works on Shopify, WooCommerce, BigCommerce, and most custom storefronts. If you're on a different platform, tell us — integration is usually straightforward.",
    },
  ],

  ctaHeading: "Start with the free chatbot. Upgrade when you're ready.",
  ctaSubtext:
    "No commitment required. Get the fitment chatbot on your store today, and talk to us when you want to go further.",
};

const breadcrumb = breadcrumbLd([
  { name: "Services", url: "/services" },
  { name: "Add-ons & Flexible Plans", url: "/services/add-ons" },
]);

export default function AddOnsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ServicePageTemplate data={data} />
      {/* Extra "get the chatbot" band above the footer */}
      <section className="bg-surface py-10 border-t border-rubber-700/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-muted text-sm mb-3">Want to try the free fitment chatbot right now?</p>
          <Link
            href="/fitment-chatbot"
            className="inline-flex items-center gap-2 bg-chrome hover:bg-white text-chrome-ink font-semibold px-6 py-3 rounded-md transition-colors"
          >
            Get the free chatbot <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
