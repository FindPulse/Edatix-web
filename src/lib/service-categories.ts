import { images } from "@/lib/images";
import type { ServiceCategory } from "@/components/sections/ServicesExplorer";

/** Shared service categories for /services and homepage ServicesExplorer. */
export const serviceCategories: ServiceCategory[] = [
  {
    id: "catalog",
    shortLabel: "Catalog ops",
    eyebrow: "Catalog ops",
    title: "The catalog team you didn't have to hire.",
    description:
      "New listings, manufacturer launches, discontinued products, ACES/PIES data mismatches — we handle every SKU so your store stops lying to shoppers and losing sales to bad data.",
    services: [
      "New product listings built from scratch",
      "Manufacturer launch & discontinuation tracking",
      "ACES/PIES fitment validation",
      "Data mismatch detection & correction",
      "Size-specific product images",
    ],
    href: "/services/product-listings",
    image: images.servicesCatalog,
  },
  {
    id: "pricing",
    shortLabel: "Pricing & MAP",
    eyebrow: "Pricing & MAP",
    title: "MAP compliance without the daily fire drill.",
    description:
      "Day-to-day price maintenance, rebate management, and MAP monitoring across Amazon, eBay, Walmart, and your DTC store. No floor collapses. No manufacturer friction. No 6am alerts.",
    services: [
      "Daily inventory & pricing upkeep",
      "Rebate pricing management",
      "MAP compliance enforcement across channels",
      "Violation flagging within 24 hours",
    ],
    href: "/services/pricing",
    image: images.servicesPricing,
  },
  {
    id: "freight",
    shortLabel: "Freight & orders",
    eyebrow: "Freight & orders",
    title: "Oversized shipping shouldn't eat your margin.",
    description:
      "Tires and wheels are heavy, oversized, and carrier-dependent. Dimensional weight rules differ by platform. We audit your freight spend, find the waste, and stop you from subsidizing every shipment.",
    services: [
      "Shipping cost analysis & savings identification",
      "Carrier + dim-weight audit",
      "Order planning augmentation",
      "Freight program optimization",
    ],
    href: "/services/orders-shipping",
    image: images.servicesFreight,
  },
  {
    id: "addons",
    shortLabel: "Storefront tools",
    eyebrow: "Storefront tools",
    title: "Start with the chatbot. Scale from there.",
    description:
      "Not ready for a full engagement? Start with our free fitment chatbot. Add pay-as-you-go data work, a wheel visualizer, or full storefront UX design when you're ready to move.",
    services: [
      "Free fitment chatbot (no account needed)",
      "Wheel visualizer integration",
      "Pay-as-you-go data augmentation",
      "Optional UI/UX design for your storefront",
    ],
    href: "/services/add-ons",
    image: images.servicesAddons,
  },
];
