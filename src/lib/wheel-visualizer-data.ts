import { images } from "@/lib/images";

export type FitmentLevel = "original" | "plus-zero" | "plus-one" | "plus-two";

/** Percent-based wheel well positions on demo-vehicle.jpg — tune for future multi-car. */
export interface WheelSlot {
  /** Left % of plate */
  x: number;
  /** Top % of plate */
  y: number;
  /** Diameter as % of plate width */
  size: number;
}

export interface DemoVehicle {
  id: string;
  year: string;
  make: string;
  model: string;
  trim: string;
  label: string;
  tireSizes: string[];
  defaultTire: string;
  boltPattern: string;
  oemWheel: string;
  imageSrc: string;
  imageAlt: string;
  /** Calibrated for Unsplash side-profile sedan */
  wheelSlots: { front: WheelSlot; rear: WheelSlot };
}

export interface WheelOption {
  id: string;
  brand: string;
  model: string;
  finish: string;
  diameter: number;
  width: number;
  offset: number;
  spokeStyle: "5-spoke" | "multi-spoke" | "mesh" | "deep-dish";
  /** Photo overlay when available; SVG fallback otherwise */
  imageSrc?: string;
  colors: {
    rim: string;
    rimAccent: string;
    tire: string;
  };
}

/** Single-car demo — production would load ACES/PIES YMM + EVOX plates. */
export const demoVehicle: DemoVehicle = {
  id: "demo-sedan-2020",
  year: "2020",
  make: "Demo",
  model: "Sedan",
  trim: "Sport",
  label: "2020 Demo Sedan — Sport",
  tireSizes: ["235/40R18", "225/45R17", "245/35R19", "255/30R20"],
  defaultTire: "235/40R18",
  boltPattern: "5×114.3",
  oemWheel: "18×8",
  imageSrc: images.demoVehicle.src,
  imageAlt: images.demoVehicle.alt,
  // Approximate wheel wells for a typical side-profile sedan shot
  wheelSlots: {
    front: { x: 22, y: 58, size: 14 },
    rear: { x: 68, y: 58, size: 14 },
  },
};

export const wheelCatalog: WheelOption[] = [
  {
    id: "element-el006",
    brand: "Element",
    model: "EL006",
    finish: "Black / Machined",
    diameter: 20,
    width: 8.5,
    offset: 35,
    spokeStyle: "mesh",
    imageSrc: images.elementRim.src,
    colors: { rim: "#c5c9ce", rimAccent: "#1a1a1a", tire: "#0b0b0c" },
  },
  {
    id: "eldorado-htx",
    brand: "Eldorado",
    model: "HTX Sport",
    finish: "Silver Alloy",
    diameter: 18,
    width: 8,
    offset: 35,
    spokeStyle: "5-spoke",
    imageSrc: images.eldoradoSide.src,
    colors: { rim: "#a8adb3", rimAccent: "#6b7076", tire: "#0b0b0c" },
  },
  {
    id: "chrome-mesh",
    brand: "Edatix Demo",
    model: "Mesh Chrome",
    finish: "Brushed Aluminum",
    diameter: 19,
    width: 8.5,
    offset: 38,
    spokeStyle: "mesh",
    colors: { rim: "#e8eaed", rimAccent: "#9a9aa3", tire: "#0b0b0c" },
  },
  {
    id: "graphite-5",
    brand: "Edatix Demo",
    model: "5-Spoke Graphite",
    finish: "Satin Graphite",
    diameter: 18,
    width: 8,
    offset: 35,
    spokeStyle: "5-spoke",
    colors: { rim: "#4a4a50", rimAccent: "#c5c9ce", tire: "#0b0b0c" },
  },
  {
    id: "deep-dish-black",
    brand: "Edatix Demo",
    model: "Deep Dish",
    finish: "Gloss Black",
    diameter: 20,
    width: 9,
    offset: 25,
    spokeStyle: "deep-dish",
    colors: { rim: "#1a1a1a", rimAccent: "#e8eaed", tire: "#0b0b0c" },
  },
  {
    id: "multi-spoke-silver",
    brand: "Edatix Demo",
    model: "Multi-Spoke",
    finish: "Polished Silver",
    diameter: 19,
    width: 8.5,
    offset: 40,
    spokeStyle: "multi-spoke",
    colors: { rim: "#d4d8dc", rimAccent: "#8a8e94", tire: "#0b0b0c" },
  },
];

export const fitmentLevels: { id: FitmentLevel; label: string; note: string; diameterDelta: number }[] =
  [
    { id: "original", label: "Original", note: "OEM diameter", diameterDelta: 0 },
    { id: "plus-zero", label: "Plus 0", note: "Same diameter, different tire", diameterDelta: 0 },
    { id: "plus-one", label: "Plus 1", note: "+1\" wheel diameter", diameterDelta: 1 },
    { id: "plus-two", label: "Plus 2", note: "+2\" wheel diameter", diameterDelta: 2 },
  ];

export function parseTireDiameter(tireSize: string): number {
  const match = tireSize.match(/R(\d+)/i);
  return match ? parseInt(match[1], 10) : 18;
}

export function effectiveWheelDiameter(wheel: WheelOption, fitment: FitmentLevel): number {
  const delta = fitmentLevels.find((f) => f.id === fitment)?.diameterDelta ?? 0;
  return wheel.diameter + delta;
}

export function getWheelById(id: string): WheelOption {
  return wheelCatalog.find((w) => w.id === id) ?? wheelCatalog[0];
}
