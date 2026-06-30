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
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => STATS.map(() => 0));
  const prefersReduced = useRef(false);

  useEffect(() => {
    prefersReduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (prefersReduced.current) {
      setCounts(STATS.map((s) => s.target));
      return;
    }
    let raf: number;
    let t0: number | null = null;
    const animate = (ts: number) => {
      if (!t0) t0 = ts;
      const progress = Math.min((ts - t0) / DURATION_MS, 1);
      const eased = easeOut(progress);
      setCounts(STATS.map((s) => Math.round(s.target * eased)));
      if (progress < 1) raf = requestAnimationFrame(animate);
      else setCounts(STATS.map((s) => s.target));
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [started]);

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
                aria-label={`${fmt(stat, STATS[i].target)} ${stat.label}`}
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
