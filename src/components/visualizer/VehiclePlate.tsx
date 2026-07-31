"use client";

import Image from "next/image";
import type { DemoVehicle, WheelOption } from "@/lib/wheel-visualizer-data";
import WheelOverlay from "./WheelOverlay";

interface VehiclePlateProps {
  vehicle: DemoVehicle;
  wheel: WheelOption;
  wheelScale: number;
}

/** Photo-based vehicle plate with calibrated wheel overlays (one-car demo). */
export default function VehiclePlate({ vehicle, wheel, wheelScale }: VehiclePlateProps) {
  const { front, rear } = vehicle.wheelSlots;

  return (
    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-rubber-900">
      <Image
        src={vehicle.imageSrc}
        alt={vehicle.imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="(max-width: 1280px) 100vw, 900px"
      />
      {/* Soft vignette so overlays read clearly */}
      <div
        className="absolute inset-0 pointer-events-none bg-gradient-to-t from-rubber-950/40 via-transparent to-rubber-950/20"
        aria-hidden="true"
      />
      <WheelOverlay
        wheel={wheel}
        xPercent={front.x}
        yPercent={front.y}
        sizePercent={front.size}
        scale={wheelScale}
      />
      <WheelOverlay
        wheel={wheel}
        xPercent={rear.x}
        yPercent={rear.y}
        sizePercent={rear.size}
        scale={wheelScale}
      />
    </div>
  );
}
