import Image from "next/image";

const specChips = [
  { label: "235/55R17 99H", position: "top-[4%] left-1/2 -translate-x-1/2", accent: true },
  { label: "ACES / PIES", position: "top-[28%] -left-[2%]", accent: false },
  { label: "5×114.3", position: "top-[42%] -right-[4%]", accent: false },
  { label: "MAP OK", position: "bottom-[18%] -left-[1%]", accent: true },
  { label: "Fitment ✓", position: "bottom-[8%] right-[2%]", accent: false },
];

/**
 * Hero visual: photorealistic spinning wheel with data-layer chips.
 * Metaphor — physical tire/wheel product + Edatix catalog/fitment data overlay.
 */
export default function HeroWheel({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`relative w-full aspect-square mx-auto ${compact ? "max-w-[280px]" : "max-w-[460px]"}`}
      aria-hidden="true"
    >
      <div
        className="hero-breathe absolute inset-[-4%] rounded-full blur-2xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(197,201,206,0.38) 0%, rgba(197,201,206,0.08) 45%, transparent 70%)",
        }}
      />

      <div className="hero-wheel-spin-reverse absolute inset-[1%] rounded-full border border-dashed border-rim/30 pointer-events-none" />

      <div className="absolute inset-[8%] rounded-full overflow-hidden hero-wheel-spin shadow-[0_0_60px_rgba(0,0,0,0.55)] ring-1 ring-white/10">
        <Image
          src="/images/hero-wheel.png"
          alt=""
          fill
          priority={!compact}
          sizes={compact ? "280px" : "(max-width: 768px) 320px, 460px"}
          className="object-cover scale-[1.08]"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, transparent 52%, rgba(15,23,42,0.55) 100%)",
          }}
        />
      </div>

      <div className="absolute inset-[8%] rounded-full overflow-hidden pointer-events-none">
        <div
          className="hero-wheel-spin-fast absolute inset-0 origin-center"
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0deg, rgba(197,201,206,0.28) 28deg, transparent 70deg)",
          }}
        />
      </div>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-chrome shadow-[0_0_16px_rgba(197,201,206,0.9)] pointer-events-none" />

      {!compact &&
        specChips.map((chip) => (
          <div
            key={chip.label}
            className={`absolute ${chip.position} z-10 font-mono text-[11px] px-2.5 py-1 rounded-full backdrop-blur-md border shadow-lg shadow-black/20 ${
              chip.accent
                ? "text-rim bg-rubber-950/80 border-rim/40"
                : "text-chrome bg-rubber-950/75 border-rubber-700/40"
            }`}
          >
            {chip.label}
          </div>
        ))}
    </div>
  );
}
