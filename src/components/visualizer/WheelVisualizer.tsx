"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Button from "@/components/ui/Button";
import VehiclePlate from "./VehiclePlate";
import WheelRimSvg from "./WheelRimSvg";
import {
  demoVehicle,
  effectiveWheelDiameter,
  fitmentLevels,
  getWheelById,
  parseTireDiameter,
  wheelCatalog,
  type FitmentLevel,
  type WheelOption,
} from "@/lib/wheel-visualizer-data";

const DEFAULT = {
  tiresize: demoVehicle.defaultTire,
  fitmentlevel: "original" as FitmentLevel,
  wheelId: wheelCatalog[0].id,
};

function parseSearchParams(params: URLSearchParams): typeof DEFAULT {
  const urlTire = params.get("tiresize");
  const urlFit = params.get("fitmentlevel") as FitmentLevel | null;
  const urlWheel = params.get("wheel");

  return {
    tiresize:
      urlTire && demoVehicle.tireSizes.includes(decodeURIComponent(urlTire))
        ? decodeURIComponent(urlTire)
        : DEFAULT.tiresize,
    fitmentlevel:
      urlFit && fitmentLevels.some((f) => f.id === urlFit) ? urlFit : DEFAULT.fitmentlevel,
    wheelId:
      urlWheel && wheelCatalog.some((w) => w.id === urlWheel) ? urlWheel : DEFAULT.wheelId,
  };
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-graphite mb-1.5 block">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-rubber-700/30 bg-white px-3 py-2.5 text-sm text-ink focus:border-rim focus:ring-2 focus:ring-rim/30"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function WheelVisualizer() {
  const searchParams = useSearchParams();
  const initial = useMemo(() => parseSearchParams(searchParams), [searchParams]);

  const [tireSize, setTireSize] = useState(initial.tiresize);
  const [fitmentLevel, setFitmentLevel] = useState<FitmentLevel>(initial.fitmentlevel);
  const [selectedWheelId, setSelectedWheelId] = useState(initial.wheelId);

  const selectedWheel = getWheelById(selectedWheelId);
  const oemDiameter = parseTireDiameter(tireSize);
  const displayDiameter = effectiveWheelDiameter(selectedWheel, fitmentLevel);
  const wheelScale = 0.92 + (displayDiameter - 17) * 0.035;

  useEffect(() => {
    const params = new URLSearchParams({
      vehicle: demoVehicle.id,
      tiresize: tireSize,
      fitmentlevel: fitmentLevel,
      wheel: selectedWheelId,
    });
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [tireSize, fitmentLevel, selectedWheelId]);

  const fitmentNote = fitmentLevels.find((f) => f.id === fitmentLevel)?.note ?? "";

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
      <aside className="xl:col-span-4 space-y-6">
        <div className="rounded-2xl border border-rubber-700/20 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-chrome text-chrome-ink text-xs font-bold">
              1
            </span>
            <h2 className="font-bold text-ink">Demo vehicle</h2>
          </div>
          <p className="text-sm text-graphite leading-relaxed mb-4">
            This demo runs on one calibrated car photo — the production pattern we build for
            retailers (EVOX plates × your rim catalog × ACES fitment).
          </p>
          <div className="rounded-xl border border-rubber-700/20 bg-surface px-4 py-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-rubber-700 mb-1">
              Fixed demo YMM
            </p>
            <p className="font-bold text-ink">{demoVehicle.label}</p>
            <p className="text-xs text-graphite mt-1">
              {demoVehicle.boltPattern} · OEM {demoVehicle.oemWheel}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-rubber-700/20 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-chrome text-chrome-ink text-xs font-bold">
              2
            </span>
            <h2 className="font-bold text-ink">Tire &amp; fitment</h2>
          </div>
          <div className="space-y-3">
            <SelectField
              label="Tire size"
              value={tireSize}
              options={demoVehicle.tireSizes}
              onChange={setTireSize}
            />
            <fieldset>
              <legend className="text-xs font-semibold uppercase tracking-wider text-graphite mb-2">
                Fitment level
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {fitmentLevels.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFitmentLevel(f.id)}
                    className={`rounded-lg border px-3 py-2 text-left text-sm transition-all ${
                      fitmentLevel === f.id
                        ? "border-rim bg-surface text-ink font-semibold ring-2 ring-rim/30"
                        : "border-rubber-700/20 text-graphite hover:border-rim/50"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-graphite">{fitmentNote}</p>
            </fieldset>
          </div>
        </div>

        <div className="rounded-2xl border border-rubber-700/20 bg-white p-6">
          <div className="flex items-center gap-2 mb-5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-chrome text-chrome-ink text-xs font-bold">
              3
            </span>
            <h2 className="font-bold text-ink">Choose a wheel</h2>
          </div>
          <div className="grid grid-cols-2 gap-3 max-h-[360px] overflow-y-auto pr-1">
            {wheelCatalog.map((w) => (
              <WheelCard
                key={w.id}
                wheel={w}
                selected={selectedWheelId === w.id}
                onSelect={() => setSelectedWheelId(w.id)}
              />
            ))}
          </div>
        </div>
      </aside>

      <div className="xl:col-span-8">
        <div className="rounded-2xl border border-rubber-700/20 bg-surface overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rubber-700/15 bg-white px-6 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-rubber-700">
                Live preview
              </p>
              <h3 className="text-lg font-bold text-ink">{demoVehicle.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              <SpecBadge label="Bolt pattern" value={demoVehicle.boltPattern} />
              <SpecBadge label="OEM wheel" value={demoVehicle.oemWheel} />
              <SpecBadge label="Display size" value={`${displayDiameter}"`} accent />
            </div>
          </div>

          <div className="relative p-4 md:p-6">
            <VehiclePlate vehicle={demoVehicle} wheel={selectedWheel} wheelScale={wheelScale} />
          </div>

          <div className="border-t border-rubber-700/15 bg-white px-6 py-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-4">
                {selectedWheel.imageSrc ? (
                  <div className="relative h-16 w-16 rounded-full overflow-hidden bg-surface ring-1 ring-rubber-700/20">
                    <Image
                      src={selectedWheel.imageSrc}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                ) : (
                  <WheelRimSvg wheel={selectedWheel} size={64} />
                )}
                <div>
                  <p className="font-bold text-ink">
                    {selectedWheel.brand} {selectedWheel.model}
                  </p>
                  <p className="text-sm text-graphite">
                    {selectedWheel.finish} · {selectedWheel.diameter}×{selectedWheel.width} · ET
                    {selectedWheel.offset > 0 ? "+" : ""}
                    {selectedWheel.offset}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded-md bg-surface px-3 py-1.5 text-graphite">
                  Tire: {tireSize}
                </span>
                <span className="rounded-md bg-surface px-3 py-1.5 text-graphite">
                  OE rim: {oemDiameter}&Prime;
                </span>
                <span className="rounded-md bg-rubber-900 px-3 py-1.5 text-rim font-medium">
                  {fitmentLevels.find((f) => f.id === fitmentLevel)?.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-rubber-700/25 bg-rubber-950 p-5">
          <p className="text-sm text-graphite leading-relaxed">
            <span className="font-semibold text-chrome">One-car photo demo.</span> Production
            visualizers use licensed vehicle photography (e.g. EVOX) plus transparent rim PNGs —
            composited with fitment APIs. Edatix builds and integrates these for tire &amp; wheel
            retailers.
          </p>
          <Button
            href="/contact"
            size="sm"
            className="mt-4"
            trackEvent="book_audit_click"
            trackLabel="wheel_visualizer_demo"
          >
            Talk to us about building yours →
          </Button>
        </div>
      </div>
    </div>
  );
}

function SpecBadge({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <span
      className={`inline-flex flex-col rounded-lg px-3 py-1.5 text-xs ${
        accent ? "bg-rubber-900 text-rim" : "bg-surface text-graphite"
      }`}
    >
      <span className="font-medium opacity-70">{label}</span>
      <span className="font-bold">{value}</span>
    </span>
  );
}

function WheelCard({
  wheel,
  selected,
  onSelect,
}: {
  wheel: WheelOption;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`rounded-xl border p-3 text-left transition-all ${
        selected
          ? "border-rim bg-surface ring-2 ring-rim/30"
          : "border-rubber-700/20 bg-white hover:border-rim/40"
      }`}
    >
      <div className="flex justify-center mb-2">
        {wheel.imageSrc ? (
          <div className="relative h-14 w-14 rounded-full overflow-hidden bg-surface">
            <Image src={wheel.imageSrc} alt="" fill className="object-cover" sizes="56px" />
          </div>
        ) : (
          <WheelRimSvg wheel={wheel} size={56} />
        )}
      </div>
      <p className="text-xs font-bold text-ink truncate">
        {wheel.brand} {wheel.model}
      </p>
      <p className="text-[10px] text-graphite truncate">{wheel.finish}</p>
      <p className="text-[10px] text-graphite/70 mt-0.5">
        {wheel.diameter}×{wheel.width} ET{wheel.offset > 0 ? "+" : ""}
        {wheel.offset}
      </p>
    </button>
  );
}
