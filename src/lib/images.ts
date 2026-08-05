/** Central image registry — use these keys instead of hardcoding paths. */

export type SiteImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

/** Owner-provided product & demo assets — do not replace with stock. */
const products = {
  heroWheel: {
    src: "/images/hero-wheel.png",
    alt: "Premium alloy wheel and tire assembly",
    width: 800,
    height: 800,
  },
  cursorWheel: {
    src: "/images/site/cursor-wheel.jpg",
    alt: "Shiny silver alloy wheel with tire — custom cursor",
    width: 1200,
    height: 1200,
  },
  eldoradoSide: {
    src: "/images/eldorado-htx-sport-side.jpg",
    alt: "Eldorado HTX Sport tire and wheel — straight-on product view",
    width: 800,
    height: 800,
  },
  eldoradoAngle: {
    src: "/images/eldorado-htx-sport-angle.jpg",
    alt: "Eldorado HTX Sport tire on silver alloy — three-quarter view",
    width: 800,
    height: 800,
  },
  eldoradoTread: {
    src: "/images/eldorado-htx-sport-tread.jpg",
    alt: "Eldorado HTX Sport tread pattern close-up",
    width: 800,
    height: 800,
  },
  elementRim: {
    src: "/images/element-el006-rim.jpg",
    alt: "Element EL006 multi-spoke wheel in black and machined silver",
    width: 800,
    height: 800,
  },
  demoVehicle: {
    src: "/images/visualizer/demo-vehicle.jpg",
    alt: "Demo sedan side profile for wheel visualizer",
    width: 1920,
    height: 1080,
  },
} as const satisfies Record<string, SiteImage>;

/** Stock marketing photos — tire industry, warehouse, ops (Unsplash + Pexels). */
const site = {
  // Who we serve
  pageWhoHero: {
    src: "/images/site/who-hero.jpg",
    alt: "Tire shop interior with stacked tires and rims",
    width: 1920,
    height: 1280,
  },
  pageWhoRetail: {
    src: "/images/site/who-retail.jpg",
    alt: "Tire shop storefront with stacked inventory",
    width: 1600,
    height: 1067,
  },
  pageWhoWholesale: {
    src: "/images/site/who-wholesale.jpg",
    alt: "Bulk tire inventory stacked in a yard",
    width: 1600,
    height: 1067,
  },
  pageWhoDistributor: {
    src: "/images/site/who-distributor.jpg",
    alt: "Warehouse worker with shipping boxes — distribution logistics",
    width: 1600,
    height: 1067,
  },
  // Services hub + detail heroes
  servicesHero: {
    src: "/images/site/services-hero.jpg",
    alt: "Tire service shop with stacked tires and rims",
    width: 1920,
    height: 1280,
  },
  servicesCatalog: {
    src: "/images/site/services-catalog.jpg",
    alt: "Automotive parts inventory on warehouse shelves",
    width: 1600,
    height: 1067,
  },
  servicesPricing: {
    src: "/images/site/services-pricing.jpg",
    alt: "Business analytics and pricing dashboard on laptop",
    width: 1600,
    height: 1067,
  },
  servicesFreight: {
    src: "/images/site/services-freight.jpg",
    alt: "Warehouse aisle with inventory and shipping operations",
    width: 1600,
    height: 1067,
  },
  servicesAddons: {
    src: "/images/site/services-addons.jpg",
    alt: "Online shopping on laptop — storefront and ecommerce tools",
    width: 1600,
    height: 1067,
  },
  // Homepage sections
  homeNiche: {
    src: "/images/site/home-niche.jpg",
    alt: "Stacked tire inventory — tire and wheel industry focus",
    width: 1600,
    height: 1067,
  },
  homeAudienceRetail: {
    src: "/images/site/home-audience-retail.jpg",
    alt: "Local tire retail shop storefront",
    width: 1600,
    height: 1067,
  },
  homeAudienceWholesale: {
    src: "/images/site/home-audience-wholesale.jpg",
    alt: "Bulk tire stacks — wholesale inventory",
    width: 1600,
    height: 1067,
  },
  homeAudienceDistributor: {
    src: "/images/site/home-audience-distributor.jpg",
    alt: "Warehouse shipping and distribution",
    width: 1600,
    height: 1067,
  },
  homeChatbot: {
    src: "/images/site/home-chatbot.jpg",
    alt: "Mechanic working in a tire service bay",
    width: 1600,
    height: 1067,
  },
  homeCatalogHealth: {
    src: "/images/site/home-catalog-health.jpg",
    alt: "Warehouse inventory rows — catalog audit context",
    width: 1600,
    height: 1067,
  },
  homeResults: {
    src: "/images/site/home-results.jpg",
    alt: "Warehouse worker moving inventory — operational results",
    width: 1600,
    height: 1067,
  },
  homeServiceFreight: {
    src: "/images/site/home-service-freight.jpg",
    alt: "Warehouse freight and fulfillment operations",
    width: 1600,
    height: 1067,
  },
  homeServiceAddons: {
    src: "/images/site/home-service-addons.jpg",
    alt: "E-commerce shopping on a laptop",
    width: 1600,
    height: 1067,
  },
  // Results page
  pageResultsHero: {
    src: "/images/site/results-hero.jpg",
    alt: "Team collaboration over business data",
    width: 1920,
    height: 1280,
  },
  pageResultsRetail: {
    src: "/images/site/results-retail.jpg",
    alt: "Tire shop with stacked inventory — retail catalog cleanup",
    width: 1600,
    height: 1067,
  },
  pageResultsDistributor: {
    src: "/images/site/results-distributor.jpg",
    alt: "Warehouse team packing shipments",
    width: 1600,
    height: 1067,
  },
  pageResultsWholesale: {
    src: "/images/site/results-wholesale.jpg",
    alt: "Bulk tire inventory — wholesale freight savings",
    width: 1600,
    height: 1067,
  },
  // About page
  pageAboutHero: {
    src: "/images/site/about-hero.jpg",
    alt: "Tire technician working in a service shop",
    width: 1920,
    height: 1280,
  },
  pageAboutStory: {
    src: "/images/site/about-story.jpg",
    alt: "Tire service bay — hands-on industry work",
    width: 1600,
    height: 1067,
  },
} as const satisfies Record<string, SiteImage>;

export const images = { ...products, ...site } as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
