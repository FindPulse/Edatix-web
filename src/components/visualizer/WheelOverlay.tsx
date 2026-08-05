"use client";

import Image from "next/image";
import type { WheelOption } from "@/lib/wheel-visualizer-data";
import WheelRimSvg from "./WheelRimSvg";

interface WheelOverlayProps {
  wheel: WheelOption;
  /** Diameter as % of vehicle plate width */
  sizePercent: number;
  /** Left % */
  xPercent: number;
  /** Top % */
  yPercent: number;
  scale?: number;
}

/** Circular wheel overlay on a photo plate — photo preferred, SVG fallback. */
export default function WheelOverlay({
  wheel,
  sizePercent,
  xPercent,
  yPercent,
  scale = 1,
}: WheelOverlayProps) {
  const size = sizePercent * scale;

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.45)] ring-1 ring-black/40"
      style={{
        left: `${xPercent}%`,
        top: `${yPercent}%`,
        width: `${size}%`,
        aspectRatio: "1",
      }}
      aria-hidden="true"
    >
      {wheel.imageSrc ? (
        <Image
          src={wheel.imageSrc}
          alt=""
          fill
          className="object-cover scale-110"
          sizes="160px"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-rubber-950">
          <WheelRimSvg wheel={wheel} size={120} className="w-full h-full" />
        </div>
      )}
    </div>
  );
}
