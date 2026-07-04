const CENTER = 130;
const LUG_RADIUS = 40;
const SPOKE_RADIUS = 78;
const LUG_COUNT = 5;

function polar(angleDeg: number, radius: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: CENTER + radius * Math.cos(rad), y: CENTER + radius * Math.sin(rad) };
}

const specChips = [
  { label: "235/55R17", position: "top-[2%] left-1/2 -translate-x-1/2", accent: true },
  { label: "5×114.3", position: "top-[44%] -right-[4%]", accent: false },
  { label: "MAP →", position: "bottom-[6%] left-[2%]", accent: false },
];

/**
 * Decorative hero graphic: a schematic wheel with a slow-spinning tire/rim,
 * a fast counter-rotating data-scan sweep, and orbiting spec-data chips.
 * Pure CSS animation (see .hero-wheel-* in globals.css) — no client JS needed.
 */
export default function HeroWheel() {
  return (
    <div className="relative w-full max-w-[420px] aspect-square" aria-hidden="true">
      <div
        className="hero-breathe absolute inset-[6%] rounded-full blur-md"
        style={{ background: "radial-gradient(circle, rgba(249,115,22,0.32), transparent 66%)" }}
      />

      <svg viewBox="0 0 260 260" className="relative w-full h-full overflow-visible">
        {/* Tire tread, sidewall, and rim — slow continuous spin */}
        <g className="hero-wheel-spin" style={{ transformOrigin: "130px 130px" }}>
          <circle cx={CENTER} cy={CENTER} r={118} fill="none" stroke="#1e293b" strokeWidth={22} />
          <circle cx={CENTER} cy={CENTER} r={118} fill="none" stroke="#334155" strokeWidth={22} strokeDasharray="6 7" />
          <circle cx={CENTER} cy={CENTER} r={104} fill="none" stroke="#0f172a" strokeWidth={6} />
          <circle cx={CENTER} cy={CENTER} r={100} fill="none" stroke="#475569" strokeWidth={1} />
          <circle cx={CENTER} cy={CENTER} r={88} fill="#0c1220" stroke="#64748b" strokeWidth={2} />
          <circle cx={CENTER} cy={CENTER} r={80} fill="none" stroke="#334155" strokeWidth={1} />

          {Array.from({ length: LUG_COUNT }, (_, i) => {
            const { x, y } = polar(-90 + 36 + i * 72, SPOKE_RADIUS);
            const inner = polar(-90 + 36 + i * 72, 20);
            return (
              <line
                key={`spoke-${i}`}
                x1={inner.x}
                y1={inner.y}
                x2={x}
                y2={y}
                stroke="#475569"
                strokeWidth={9}
                strokeLinecap="round"
              />
            );
          })}

          <circle cx={CENTER} cy={CENTER} r={LUG_RADIUS} fill="none" stroke="#334155" strokeWidth={1} strokeDasharray="2 4" />

          {Array.from({ length: LUG_COUNT }, (_, i) => {
            const { x, y } = polar(-90 + i * 72, LUG_RADIUS);
            return (
              <circle key={`lug-${i}`} cx={x} cy={y} r={5} fill="#0a0e17" stroke="#64748b" strokeWidth={1.5} />
            );
          })}

          <circle cx={CENTER} cy={CENTER} r={20} fill="#0a0e17" stroke="#f97316" strokeWidth={2} />
          <circle cx={CENTER} cy={CENTER} r={8} fill="#f97316" />
        </g>

        {/* Data-scan sweep — fast counter-spin */}
        <g className="hero-wheel-spin-fast" style={{ transformOrigin: "130px 130px" }}>
          <path d="M130 130 L130 12 A118 118 0 0 1 218 52 Z" fill="url(#hero-wheel-sweep)" />
        </g>

        {/* Outer ranging ring — slow counter-spin */}
        <g className="hero-wheel-spin-reverse" style={{ transformOrigin: "130px 130px" }}>
          <circle
            cx={CENTER}
            cy={CENTER}
            r={128}
            fill="none"
            stroke="rgba(249,115,22,0.35)"
            strokeWidth={1}
            strokeDasharray="1 10"
            strokeLinecap="round"
          />
        </g>

        <defs>
          <linearGradient id="hero-wheel-sweep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(249,115,22,0.45)" />
            <stop offset="100%" stopColor="rgba(249,115,22,0)" />
          </linearGradient>
        </defs>
      </svg>

      {specChips.map((chip) => (
        <div
          key={chip.label}
          className={`absolute ${chip.position} font-mono text-[11px] px-2.5 py-1 rounded-full backdrop-blur-sm border ${
            chip.accent
              ? "text-orange-400 bg-slate-950/70 border-orange-500/30"
              : "text-slate-300 bg-slate-900/75 border-slate-600/40"
          }`}
        >
          {chip.label}
        </div>
      ))}
    </div>
  );
}
