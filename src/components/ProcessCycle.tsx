"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const STAGES = [
  {
    id: "audit",
    label: "Audit",
    detail: "Catalog, pricing & freight reviewed for errors and revenue leaks.",
  },
  {
    id: "clean",
    label: "Clean",
    detail: "Fitment validated. Titles normalized. Every error eliminated.",
  },
  {
    id: "manage",
    label: "Manage",
    detail: "Ongoing updates, MAP monitoring, and order ops — handled.",
  },
  {
    id: "optimize",
    label: "Optimize",
    detail: "Better data coverage, new channels, lower freight costs over time.",
  },
] as const;

const INTERVAL_MS = 3000;

export default function ProcessCycle() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const advance = useCallback(() => {
    setActive((prev) => (prev + 1) % STAGES.length);
  }, []);

  useEffect(() => {
    if (reducedMotion.current || paused) return;
    const id = setInterval(advance, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, advance]);

  const handleTabClick = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <div
      className="rounded-xl bg-slate-800/60 border border-slate-700 p-6 md:p-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Nodes + connectors */}
      <div
        role="tablist"
        aria-label="Edatix process stages"
        className="flex items-start"
      >
        {STAGES.map((stage, i) => (
          <div key={stage.id} className="flex items-center flex-1 last:flex-none">
            <button
              role="tab"
              id={`cycle-tab-${i}`}
              aria-selected={active === i}
              aria-controls={`cycle-panel-${i}`}
              onClick={() => handleTabClick(i)}
              className="flex flex-col items-center gap-1.5 focus-visible:outline-none group"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
                  active === i
                    ? "bg-orange-500 text-white ring-4 ring-orange-500/25 scale-110"
                    : "bg-slate-700 text-slate-400 group-hover:bg-slate-600"
                }`}
              >
                {i + 1}
              </div>
              <span
                className={`text-[11px] font-semibold transition-colors duration-300 ${
                  active === i ? "text-white" : "text-slate-500 group-hover:text-slate-400"
                }`}
              >
                {stage.label}
              </span>
            </button>

            {/* Connector line */}
            {i < STAGES.length - 1 && (
              <div className="flex-1 mx-1.5 mb-3 h-px bg-slate-700 relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-orange-500 transition-all duration-700"
                  style={{ width: active > i ? "100%" : "0%" }}
                  aria-hidden="true"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Stage description */}
      <div className="mt-4 min-h-[3rem]" aria-live="polite">
        {STAGES.map((stage, i) => (
          <div
            key={stage.id}
            role="tabpanel"
            id={`cycle-panel-${i}`}
            aria-labelledby={`cycle-tab-${i}`}
            hidden={active !== i}
            className="text-slate-400 text-sm leading-relaxed text-center"
          >
            <span className="text-orange-400 font-semibold">{stage.label}:</span>{" "}
            {stage.detail}
          </div>
        ))}
      </div>

      <p className="text-slate-700 text-xs text-center mt-3 select-none" aria-hidden="true">
        {paused ? "Paused — click any step" : "Auto-advancing every 3 s"}
      </p>
    </div>
  );
}
