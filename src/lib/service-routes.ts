/** Shared nav for /services hub and service detail pages. */

export const SERVICE_ROUTES = [
  {
    id: "catalog",
    shortLabel: "Catalog ops",
    eyebrow: "Catalog ops",
    href: "/services/product-listings",
  },
  {
    id: "pricing",
    shortLabel: "Pricing & MAP",
    eyebrow: "Pricing & MAP",
    href: "/services/pricing",
  },
  {
    id: "freight",
    shortLabel: "Freight & orders",
    eyebrow: "Freight & orders",
    href: "/services/orders-shipping",
  },
  {
    id: "addons",
    shortLabel: "Storefront tools",
    eyebrow: "Storefront tools",
    href: "/services/add-ons",
  },
] as const;

export type ServiceRouteId = (typeof SERVICE_ROUTES)[number]["id"];
