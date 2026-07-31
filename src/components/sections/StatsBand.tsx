"use client";

import { useEffect, useRef, useState } from "react";

interface StatDef {
  target: number;
  prefix: string;
  suffix: string;
  label: string;
  detail: string;
}

const STATS: StatDef[] = [
  {
    target: 12000,
    prefix: "",
    suffix: "+",
    label: "SKUs under management",
    detail: "Active listings kept current across channels",
  },
  {
    target: 94,
    prefix: "",
    suffix: "%",
    label: "catalog error reduction",
    detail: "Measured after first managed cleanup cycle",
  },
  {
    target: 40,
    prefix: "$",
    suffix: "K+",
    label: "freight savings found",
    detail: "Recoverable LTL and dimensional-weight waste",
  },
  {
    target: 3,
    prefix: "",
    suffix: "×",
    label: "faster update cycles",
    detail: "From manufacturer change to live listing",
  },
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
  const [counts, setCounts] = useState<number[]>(() => STATS.map((s) => s.target));
  const animated = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || animated.current) return;
        animated.current = true;
        obs.disconnect();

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
      className="relative overflow-hidden border-b border-rubber-700/10 bg-white py-16 md:py-20"
      aria-label="Key results"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rubber-700">
            Proof in the numbers
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Outcomes tire &amp; wheel sellers actually feel
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-rubber-700/15 bg-surface p-5 text-center md:p-6"
            >
              <div
                className="text-3xl font-bold tabular-nums text-rubber-950 sm:text-4xl"
                aria-label={`${fmt(stat, stat.target)} ${stat.label}`}
              >
                {fmt(stat, counts[i])}
              </div>
              <div className="mt-2 text-sm font-semibold text-ink">{stat.label}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-graphite">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
