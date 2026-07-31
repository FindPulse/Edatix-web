/** Central image registry — use these keys instead of hardcoding paths. */

export type SiteImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

export const images = {
  heroWheel: {
    src: "/images/hero-wheel.png",
    alt: "Premium alloy wheel and tire assembly",
    width: 800,
    height: 800,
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
  atmosphereShop: {
    src: "/images/atmosphere-shop.jpg",
    alt: "Automotive workshop and service bay",
    width: 1600,
    height: 1067,
  },
  atmosphereGarage: {
    src: "/images/atmosphere-garage.jpg",
    alt: "Performance car in a garage bay",
    width: 1600,
    height: 1067,
  },
  atmosphereWheels: {
    src: "/images/atmosphere-wheels.jpg",
    alt: "Alloy wheels and tire detail",
    width: 1600,
    height: 1067,
  },
  sectionCatalog: {
    src: "/images/section-catalog.jpg",
    alt: "Premium sedan with performance wheels — catalog-ready product context",
    width: 1600,
    height: 1067,
  },
  sectionPricing: {
    src: "/images/section-pricing.jpg",
    alt: "Performance coupe on dark alloy wheels — pricing and MAP context",
    width: 1600,
    height: 1067,
  },
  sectionFreight: {
    src: "/images/section-freight.jpg",
    alt: "Warehouse shipping and freight operations",
    width: 1600,
    height: 1067,
  },
  sectionAddons: {
    src: "/images/section-addons.jpg",
    alt: "Performance car ready for storefront visualization",
    width: 1600,
    height: 1067,
  },
  sectionRetail: {
    src: "/images/section-retail.jpg",
    alt: "Premium vehicle on the road — retail seller context",
    width: 1600,
    height: 1067,
  },
  sectionWholesale: {
    src: "/images/section-wholesale.jpg",
    alt: "Warehouse aisle with inventory ready for distribution",
    width: 1600,
    height: 1067,
  },
  sectionOps: {
    src: "/images/section-ops.jpg",
    alt: "Operations dashboard and analytics on a laptop",
    width: 1600,
    height: 1067,
  },
  sectionChat: {
    src: "/images/section-chat.jpg",
    alt: "Performance car at dusk — shopper fitment and storefront experience",
    width: 1600,
    height: 1067,
  },
} as const satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
