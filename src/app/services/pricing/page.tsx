import type { Metadata } from "next";
import ServicePageTemplate, { type ServicePageData } from "@/components/sections/ServicePageTemplate";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "MAP Compliance Monitoring & Pricing Management — Edatix",
  description:
    "Day-to-day price maintenance, rebate pricing, and MAP compliance monitoring for tire and wheel e-commerce — automated so you never risk a manufacturer relationship.",
  alternates: { canonical: "/services/pricing" },
};

const data: ServicePageData = {
  serviceId: "pricing",
  eyebrow: "Pricing & MAP",
  heading: "Pricing that stays competitive and compliant.",
  subheading:
    "Day-to-day price maintenance, rebate management, and MAP monitoring — managed end-to-end so you're never caught with the wrong price on the wrong channel.",
  heroImage: images.servicesPricing,

  problemHeading: "Pricing mistakes in tire e-commerce are expensive",
  problemPoints: [
    {
      title: "MAP violations threatening manufacturer relationships",
      description:
        "Minimum Advertised Price rules are strict, and manufacturers do monitor. One sustained violation can mean loss of account, cut off from product lines, or being blacklisted from deals and rebates.",
    },
    {
      title: "Manual price management doesn't scale",
      description:
        "Checking prices manually across hundreds of SKUs on multiple channels is error-prone and exhausting. One missed update and you're either leaving money on the table or in violation.",
    },
    {
      title: "Rebates applied incorrectly — or not at all",
      description:
        "Manufacturer rebate pricing programs have specific rules and windows. Applied wrong, you either underprice and erode margin or overprice and lose sales to compliant competitors.",
    },
    {
      title: "Competitor price moves you never catch in time",
      description:
        "Tire and wheel pricing is competitive and moves fast. Without regular monitoring and a process to respond, you're always reacting — never ahead.",
    },
  ],

  includedHeading: "Complete pricing management for tire and wheel sellers.",
  includedItems: [
    {
      title: "Inventory & Daily Pricing Management",
      description:
        "We maintain your prices day-to-day across all your channels — adjusting for inventory changes, cost fluctuations, and competitive signals on a regular cadence.",
      bullets: [
        "Multi-channel price consistency",
        "Inventory-aware pricing (adjust as stock changes)",
        "Regular pricing review cycles",
        "Margin-floor guardrails to prevent accidental underpricing",
      ],
    },
    {
      title: "Rebate Pricing Management",
      description:
        "We track manufacturer rebate programs and ensure the correct rebate pricing is applied to the right SKUs in the right window — no missed opportunities, no violations.",
      bullets: [
        "Rebate program tracking per brand",
        "Eligibility mapping to your SKU catalog",
        "Timely application and removal as programs start/end",
      ],
    },
    {
      title: "MAP Compliance Enforcement",
      description:
        "We configure and enforce Minimum Advertised Price rules across all channels where you sell — preventing violations before they happen and flagging exceptions for review.",
      bullets: [
        "MAP rule mapping per brand and product line",
        "Automated compliance checks on all listed prices",
        "Exception reporting for manual review",
        "Channel-specific MAP configuration (Amazon, eBay, Shopify, etc.)",
      ],
    },
  ],

  processHeading: "How we set up and manage your pricing",
  processSteps: [
    {
      title: "Pricing Audit",
      description:
        "We review your current prices, identify MAP violations, and find any active rebate programs you may be missing or misapplying.",
    },
    {
      title: "Rules Setup",
      description:
        "We configure MAP rules per brand, rebate windows, margin floors, and channel-specific pricing logic based on what we found.",
    },
    {
      title: "Ongoing Management",
      description:
        "We maintain your prices on a regular cadence — adjusting for cost changes, promotions, and competitive signals.",
    },
    {
      title: "Reporting & Exceptions",
      description:
        "You receive regular reports on pricing status, MAP compliance, and any exceptions that need your decision.",
    },
  ],

  nicheHeading: "Tire and wheel pricing rules are more complex than most industries.",
  nicheBody:
    "MAP policies in the tire and wheel space are enforced by manufacturers who actively monitor marketplace listings. Rebate structures differ by brand, product line, and purchase volume. Pricing on tires also intersects with fitment — the same SKU can have different market prices based on vehicle application. We understand all of this and manage accordingly.",
  nicheFacts: [
    {
      label: "MAP policy complexity",
      detail:
        "Major tire and wheel brands enforce MAP across Amazon, eBay, Walmart, and direct sites. Policies vary by channel and some have time-of-day rules. We keep track of all of it.",
    },
    {
      label: "Rebate program structures",
      detail:
        "Manufacturer rebates in this industry are tiered, time-limited, and often SKU-specific. Missing a window or misapplying a rate directly impacts your margin.",
    },
    {
      label: "Multi-channel pricing consistency",
      detail:
        "Selling on Amazon, eBay, Walmart, and your own site simultaneously? MAP rules apply differently per channel. We manage consistency without triggering violations.",
    },
    {
      label: "Competitive pricing dynamics",
      detail:
        "The tire market is price-sensitive and monitored. We track competitive pricing signals and help you respond within MAP boundaries — not just react blindly.",
    },
  ],

  resultStat: "100%",
  resultStatLabel: "MAP compliance rate maintained for clients on our pricing plan",
  resultStory:
    "Clients who move to our managed pricing service go from sporadic MAP violations and manual spot-checks to full compliance maintained continuously. Zero violations in six-plus months is the standard outcome — not a best case.",

  faqItems: [
    {
      question: "How often do you update prices?",
      answer:
        "It depends on your catalog size and the service tier. Most clients are on weekly or twice-weekly update cycles, with immediate updates for MAP violation corrections. We agree on the cadence during setup.",
    },
    {
      question: "Which channels do you manage pricing on?",
      answer:
        "Amazon, eBay Motors, Walmart, Google Shopping, Shopify, and WooCommerce. If you sell on another platform, let us know — we've likely worked with it or can adapt.",
    },
    {
      question: "What happens if a MAP violation is detected?",
      answer:
        "We correct it immediately as part of our standard process. For gray areas or edge cases, we flag it to you with context so you can make the final call before correction.",
    },
    {
      question: "Do you track competitor prices?",
      answer:
        "Yes, as part of the ongoing pricing management service. We monitor key competitors on your highest-volume SKUs and factor that into pricing recommendations — always within your MAP floors.",
    },
  ],

  ctaHeading: "Stop managing prices manually.",
  ctaSubtext:
    "Book a free audit and we'll review your current pricing setup, identify any MAP violations, and show you what a managed approach looks like.",
};

const breadcrumb = breadcrumbLd([
  { name: "Services", url: "/services" },
  { name: "Pricing Management & MAP Compliance", url: "/services/pricing" },
]);

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <ServicePageTemplate data={data} />
    </>
  );
}
