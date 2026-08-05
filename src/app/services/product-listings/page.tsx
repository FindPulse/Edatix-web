import type { Metadata } from "next";
import ServicePageTemplate, { type ServicePageData } from "@/components/sections/ServicePageTemplate";
import { breadcrumbLd } from "@/lib/site";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Tire Catalog Management Service — Product Listings & Data",
  description:
    "We build and maintain tire and wheel product catalogs — new listings, manufacturer launches, discontinued products, ACES/PIES data mismatches, and size-specific images.",
  alternates: { canonical: "/services/product-listings" },
};

const breadcrumb = breadcrumbLd([
  { name: "Services", url: "/services" },
  { name: "Product Listings & Catalog Data", url: "/services/product-listings" },
]);

const data: ServicePageData = {
  serviceId: "catalog",
  eyebrow: "Catalog ops",
  heading: "Your catalog, always complete and correct.",
  subheading:
    "New launches, discontinued products, data mismatches, size-specific images — we handle every SKU so your store stops lying to shoppers.",
  heroImage: images.servicesCatalog,

  problemHeading: "What happens when catalog data goes wrong",
  problemPoints: [
    {
      title: "Marketplace suppression from bad data",
      description:
        "Amazon, Walmart, and eBay will suppress or penalize listings with mismatched specs, wrong fitment data, or missing required fields — removing your products from search.",
    },
    {
      title: "Returns and negative reviews from wrong-fit orders",
      description:
        "A single fitment error means a customer receives tires or wheels that don't fit their vehicle. The return ships at your cost. The review stays forever.",
    },
    {
      title: "Manufacturer launches that nobody captures",
      description:
        "Tire and wheel brands release new products constantly. If your catalog team isn't watching, those SKUs sit unlisted while competitors get the first-mover sales.",
    },
    {
      title: "Ghost SKUs clogging your catalog",
      description:
        "Discontinued products that stay live confuse customers, trigger 'item unavailable' errors, and waste your listing budget. Manual cleanup never keeps pace.",
    },
  ],

  includedHeading: "Every part of your product catalog, covered.",
  includedItems: [
    {
      title: "New Product Listings",
      description:
        "We build listings from scratch — correctly structured, fully attributed, and optimized for the marketplaces and platforms you sell on.",
      bullets: [
        "Title, description, and attribute mapping",
        "Fitment data (year/make/model/trim)",
        "Spec fields: size, load index, speed rating, UTQG",
        "Category and taxonomy mapping per marketplace",
      ],
    },
    {
      title: "Manufacturer Launch Tracking",
      description:
        "We monitor tire and wheel brand release calendars and data feeds so new products are listed the moment they become available — not weeks later.",
      bullets: [
        "New SKU detection from manufacturer feeds",
        "Rapid listing build for newly released products",
        "Cross-channel launch coordination",
      ],
    },
    {
      title: "Discontinued Product Management",
      description:
        "We flag, hide, or delist products that manufacturers have discontinued — keeping your catalog clean and preventing frustrated customers from hitting dead ends.",
      bullets: [
        "Discontinued flag detection from feeds",
        "Listing suppression or removal workflows",
        "Replacement SKU mapping where applicable",
      ],
    },
    {
      title: "Data Mismatch Correction",
      description:
        "Wrong dimensions, mismatched part numbers, incorrect load ratings — we audit your catalog systematically and correct errors before they cost you sales or penalties.",
      bullets: [
        "Cross-source data validation (manufacturer vs. listing)",
        "Fitment accuracy checks",
        "Attribute consistency enforcement",
      ],
    },
    {
      title: "Product Images (Size-Specific)",
      description:
        "Tire and wheel images need to match the exact size variant. We source, organize, and apply the correct images for every SKU — no mismatched visuals.",
      bullets: [
        "Size-specific image sourcing and mapping",
        "Marketplace image spec compliance",
        "Bulk image upload and assignment",
      ],
    },
  ],

  processHeading: "How we clean and maintain your catalog",
  processSteps: [
    {
      title: "Catalog Audit",
      description:
        "We pull your full catalog and run a structured audit — finding errors, gaps, suppressed listings, and missing data fields.",
    },
    {
      title: "Data Mapping",
      description:
        "We map your data against manufacturer sources, ACES/PIES standards, and marketplace requirements to build a correction plan.",
    },
    {
      title: "Build & Correct",
      description:
        "We execute the corrections and build any missing listings — working through your catalog systematically until it's clean.",
    },
    {
      title: "Ongoing Monitoring",
      description:
        "We stay on, watching manufacturer feeds for launches and discontinuations so your catalog never drifts again.",
    },
  ],

  nicheHeading: "Tire catalog data is not like other product data.",
  nicheBody:
    "A 235/55R17 isn't just a product name — it's a structured spec that determines fitment, load capacity, speed safety, and marketplace eligibility. Getting it wrong has real consequences. We understand ACES fitment data, PIES product attributes, load index tables, and speed rating standards. That knowledge is why our corrections stick.",
  nicheFacts: [
    {
      label: "ACES / PIES standards",
      detail:
        "The Auto Care Association's data standards for fitment (ACES) and product specs (PIES) — we structure your data to these specs for maximum marketplace compatibility.",
    },
    {
      label: "Tire size nomenclature",
      detail:
        "Width / aspect ratio / rim diameter / load index / speed rating — every field matters. We don't guess; we validate against manufacturer source data.",
    },
    {
      label: "Fitment data accuracy",
      detail:
        "Year / make / model / trim fitment is the most critical data for tire and wheel listings. Wrong fitment = wrong orders. We verify against industry fitment databases.",
    },
    {
      label: "Marketplace listing rules",
      detail:
        "Amazon, eBay Motors, Walmart, and Google Shopping each have specific requirements for auto parts. We know which fields are required, restricted, and penalized.",
    },
  ],

  resultStat: "94%",
  resultStatLabel: "reduction in catalog data errors",
  resultStory:
    "For one regional tire retailer, we audited 8,000+ SKUs and systematically corrected data that had been drifting for years — cutting data-related listing errors and wrong-fit returns by 94% in the first three months.",

  faqItems: [
    {
      question: "How long does an initial catalog cleanup take?",
      answer:
        "It depends on SKU count and the state of your current data. A 2,000–5,000 SKU catalog typically takes 2–4 weeks for an initial cleanup. We'll give you a specific estimate after the free audit.",
    },
    {
      question: "What data sources do you use?",
      answer:
        "We use manufacturer data feeds, ACES/PIES industry databases, and marketplace-specific data requirements. We cross-reference multiple sources to validate accuracy rather than relying on a single feed.",
    },
    {
      question: "Can you work with our existing spreadsheets or PIM system?",
      answer:
        "Yes. We've worked with flat-file spreadsheets, Salsify, Akeneo, and custom PIM setups. We adapt to whatever system you have — or help you set one up if you don't have one yet.",
    },
    {
      question: "Do you handle marketplace-specific listing requirements?",
      answer:
        "Yes. Amazon, eBay Motors, Walmart, Google Shopping, and Shopify/WooCommerce each have different requirements for auto parts listings. We know these rules and structure your data accordingly.",
    },
    {
      question: "What happens after the initial cleanup?",
      answer:
        "Most clients move to an ongoing monitoring retainer. We watch manufacturer feeds for new launches and discontinuations, and correct any data drift that appears — so you never have to do another big cleanup.",
    },
  ],

  ctaHeading: "Ready to clean up your catalog?",
  ctaSubtext:
    "Book a free audit and we'll review your current catalog, identify the errors, and tell you exactly what it's costing you.",
};

export default function ProductListingsPage() {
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
