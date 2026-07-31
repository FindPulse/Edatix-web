import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import FAQAccordion from "@/components/sections/FAQAccordion";
import CTABand from "@/components/sections/CTABand";
import { breadcrumbLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ — ACES/PIES Fitment Data, MAP Compliance & Tire E-Commerce",
  description:
    "Answers to common questions about Edatix — ACES/PIES fitment data, MAP compliance monitoring, oversized freight, how we work, and how to get started.",
  alternates: { canonical: "/faq" },
};

const sections = [
  {
    heading: "Getting started",
    items: [
      {
        question: "How do I get started with Edatix?",
        answer:
          "Book a free 30-minute audit at edatix.com/contact. We'll review your catalog, pricing, and operations — then give you a clear picture of where data is costing you money and what we'd do about it. No obligation.",
      },
      {
        question: "What does the free audit cover?",
        answer:
          "We review your current product catalog quality, pricing compliance (MAP, rebates), and shipping operations. We look for suppressed listings, data errors, pricing violations, and freight cost leaks — then share what we found in plain language.",
      },
      {
        question: "How quickly can you start after we agree to work together?",
        answer:
          "For most engagements we can begin within one week of signing. Catalog projects start with a data pull and audit phase; pricing management can often go live faster.",
      },
      {
        question: "Do you require long-term contracts?",
        answer:
          "No. Ongoing services are monthly with 30 days notice to cancel. Project work is scoped and billed per project. The free fitment chatbot has no contract at all.",
      },
    ],
  },
  {
    heading: "Services & process",
    items: [
      {
        question: "What information do I need to provide to get started?",
        answer:
          "For catalog work: a data export of your current catalog (spreadsheet or PIM export is fine). For pricing: your current channel price lists and any MAP agreements you have. For shipping: 6–12 months of shipping history from your carrier or platform. We'll walk you through exactly what to pull on the audit call.",
      },
      {
        question: "Do you work with my existing tools and platforms?",
        answer:
          "Yes. We adapt to whatever you're using — Shopify, WooCommerce, Salsify, Akeneo, flat-file spreadsheets, or custom systems. We don't require you to switch platforms or buy new software.",
      },
      {
        question: "How do you handle ongoing catalog changes (new launches, discontinuations)?",
        answer:
          "For clients on ongoing retainers, we monitor manufacturer data feeds and apply new launches and discontinuation flags on your agreed-upon cadence. Most clients are on weekly update cycles.",
      },
      {
        question: "Which marketplaces and channels do you support?",
        answer:
          "Amazon, eBay Motors, Walmart Marketplace, Google Shopping, Shopify, WooCommerce, and BigCommerce. If you sell on another platform, let us know — we've worked with most major options.",
      },
      {
        question: "Can I use just one service, or do I need to use all of them?",
        answer:
          "You can use any one service independently. Many clients start with catalog data only, then add pricing management once the catalog is clean. There's no requirement to bundle.",
      },
    ],
  },
  {
    heading: "Pricing & billing",
    items: [
      {
        question: "How much does it cost?",
        answer:
          "Pricing depends on your SKU count, channels, and scope of work. We don't publish a rate card because the right answer varies too much by client. The free audit is where we scope the work and give you a specific quote — no surprises.",
      },
      {
        question: "Is there a minimum engagement size?",
        answer:
          "For ongoing managed services, we typically work with clients managing 1,000+ SKUs. For project work and pay-as-you-go, there's no minimum. The free fitment chatbot has no engagement requirement at all.",
      },
    ],
  },
  {
    heading: "Free fitment chatbot",
    items: [
      {
        question: "Is the fitment chatbot really free?",
        answer:
          "Yes — no account, no credit card, no time limit. Submit your store details on the fitment chatbot page and we'll send you the setup files within one business day.",
      },
      {
        question: "How does the fitment chatbot work?",
        answer:
          "The chatbot sits on your store and answers 'what tire or wheel fits my vehicle?' using year / make / model / trim lookup backed by real fitment data. Customers get an accurate answer before checkout — reducing wrong-fit orders and returns.",
      },
      {
        question: "Which platforms does the chatbot work on?",
        answer:
          "Shopify, WooCommerce, BigCommerce, and most custom storefronts. Standard installs take under 10 minutes. We'll help with anything more complex.",
      },
    ],
  },
  {
    heading: "Tire & wheel data specifics",
    items: [
      {
        question: "What is ACES/PIES data and why does it matter for tire sellers?",
        answer:
          "ACES (Aftermarket Catalog Exchange Standard) is the industry format for vehicle fitment data — it defines which tires and wheels fit which year/make/model/trim combinations. PIES (Product Information Exchange Standard) covers product data like dimensions, images, and descriptions. Both are maintained by the Auto Care Association. When your catalog is validated against ACES/PIES, you catch fitment errors before they cause wrong-fit orders. Most generic e-commerce agencies have never heard of these standards — we work with them every day.",
      },
      {
        question: "How do you handle fitment data when the same tire fits 200 vehicles but not 5 similar ones?",
        answer:
          "That's exactly the kind of precision fitment work we do. We map fitment at the submodel and engine level, not just year/make/model. A 235/65R17 might fit a 2019 Ford Explorer XLT but not the Explorer Sport — they have different wheel offsets. We catch those edge cases because we know the data, not just the format.",
      },
      {
        question: "What's the difference between MAP and MSRP?",
        answer:
          "MSRP (Manufacturer's Suggested Retail Price) is a suggested selling price — it's non-binding. MAP (Minimum Advertised Price) is the lowest price you're allowed to advertise publicly, as set by the manufacturer in their MAP policy. You can sell below MAP (in some cases), but you generally can't advertise below it. Violating MAP puts your brand relationship and co-op advertising at risk. We monitor your advertised prices across all your channels to keep you compliant.",
      },
      {
        question: "How does oversized freight work differently for tires versus wheels?",
        answer:
          "Tires and wheels both ship as oversized freight, but they're often classified differently by carriers. Tires are typically classified under NMFC codes based on whether they're mounted or unmounted, their stacking efficiency, and weight. Wheels (especially cast aluminum) add complexity because of weight-to-dimensional ratios. We know these classifications well — and we know where billing errors happen most frequently.",
      },
      {
        question: "Do you work with manufacturer data feeds directly?",
        answer:
          "Yes. Many major tire and wheel manufacturers publish data feeds — product specifications, fitment data, images, and pricing. We monitor these feeds and apply updates to your catalog on your agreed-upon schedule (most clients are on weekly cycles). This is how your catalog stays current with new launches and discontinuations without your team manually tracking everything.",
      },
      {
        question: "How do you stay current with new model year fitment data?",
        answer:
          "New model year vehicles are released on an ongoing basis, and fitment data for them filters through manufacturer and aftermarket fitment databases throughout the year. We monitor these updates and apply new fitment records to your catalog as they become available. This is part of ongoing managed service — it's not a one-time cleanup.",
      },
    ],
  },
];

// FAQ JSON-LD structured data — includes all Q&As for search engines
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: sections.flatMap((section) =>
    section.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }))
  ),
};

const breadcrumb = breadcrumbLd([{ name: "FAQ", url: "/faq" }]);

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero
        eyebrow="FAQ"
        heading="Common questions, answered."
        subheading="Can't find what you're looking for? Email us at info@edatix.com and we'll reply within one business day."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
      />

      <div className="py-16 md:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xl font-bold text-ink mb-6 pb-3 border-b border-rubber-700/20">
                {section.heading}
              </h2>
              <FAQAccordion items={section.items} heading="" sectionClassName="" inset />
            </div>
          ))}
        </div>
      </div>

      <CTABand
        heading="Still have questions?"
        subtext="Book a free audit call — it's the fastest way to get answers specific to your operation."
        primaryCta={{ label: "Book a Free Audit", href: "/contact" }}
      />
    </>
  );
}
