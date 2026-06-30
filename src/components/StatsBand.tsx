"use client";

import { useEffect, useRef, useState } from "react";

interface StatDef {
  target: number;
  prefix: string;
  suffix: string;
  label: string;
}

const STATS: StatDef[] = [
  { target: 12000, prefix: "", suffix: "+", label: "SKUs managed monthly" },
  { target: 94,    prefix: "", suffix: "%", label: "average error reduction" },
  { target: 40,    prefix: "$", suffix: "K+", label: "freight savings identified" },
  { target: 3,     prefix: "", suffix: "×", label: "faster catalog cycles" },
];

const DURATION_MS = 2200;

function easeOut(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function fmt(stat: StatDef, n: number) {
  return stat.target >= 1000
    ? `${stat.prefix}${n.toLocaleString()}${stat.suffix}`
    : `${stat.prefix}${n}${stat.suffix}`;
}

export default function StatsBand() {
  const ref = useRef<HTMLElement>(null);
  // SSR fallback: initialize to final values so search engines and no-JS users see real numbers
  const [counts, setCounts] = useState<number[]>(() => STATS.map((s) => s.target));
  const animated = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return; // Already showing final values — no animation needed

    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;
        obs.disconnect();

        // Reset to 0, then let one paint flush before starting the animation
        setCounts(STATS.map(() => 0));
        requestAnimationFrame(() => {
          requestAnimationFrame((startTs) => {
            const tick = (ts: number) => {
              const progress = Math.min((ts - startTs) / DURATION_MS, 1);
              setCounts(STATS.map((s) => Math.round(s.target * easeOut(progress))));
              if (progress < 1) {
                rafId = requestAnimationFrame(tick);
              } else {
                setCounts(STATS.map((s) => s.target));
              }
            };
            rafId = requestAnimationFrame(tick);
          });
        });
      },
      { threshold: 0.15 }
    );

    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="bg-slate-900 border-y border-slate-800 py-12"
      aria-label="Key results"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={i} className="text-center">
              <div
                className="text-3xl sm:text-4xl font-bold text-orange-500 tabular-nums"
                aria-label={`${fmt(stat, stat.target)} ${stat.label}`}
              >
                {fmt(stat, counts[i])}
              </div>
              <div className="mt-1.5 text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
