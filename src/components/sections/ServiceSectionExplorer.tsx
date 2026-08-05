"use client";

import { useRef, useState } from "react";

export interface ExplorerItem {
  id: string;
  title: string;
  description: string;
  bullets?: string[];
}

interface ServiceSectionExplorerProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  items: ExplorerItem[];
  theme?: "light" | "dark";
  panelLabel?: string;
}

export default function ServiceSectionExplorer({
  eyebrow,
  heading,
  subheading,
  items,
  theme = "light",
  panelLabel = "Detail",
}: ServiceSectionExplorerProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isDark = theme === "dark";

  const changeTab = (i: number) => setActive(i);

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (i + 1) % items.length;
      e.preventDefault();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (i - 1 + items.length) % items.length;
      e.preventDefault();
    } else if (e.key === "Home") {
      next = 0;
      e.preventDefault();
    } else if (e.key === "End") {
      next = items.length - 1;
      e.preventDefault();
    }
    if (next !== i) {
      changeTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const prev = () => changeTab(active === 0 ? items.length - 1 : active - 1);
  const next = () => changeTab(active === items.length - 1 ? 0 : active + 1);

  const item = items[active];

  const sectionClass = isDark
    ? "border-y border-rubber-800 bg-rubber-atmosphere py-16 text-white md:py-24"
    : "bg-surface py-16 md:py-24";

  const headingClass = isDark ? "text-white" : "text-ink";
  const subClass = isDark ? "text-silver" : "text-muted";
  const eyebrowClass = isDark ? "text-rim" : "text-rubber-700";

  const tabSelected = isDark
    ? "border-rim bg-chrome text-chrome-ink shadow-[0_0_0_1px_rgba(197,201,206,0.4)]"
    : "border-rubber-950 bg-rubber-950 text-white shadow-lg shadow-rubber-950/20";

  const tabIdle = isDark
    ? "border-rubber-700 bg-rubber-900/80 text-chrome hover:border-rim/50 hover:bg-rubber-800"
    : "border-rubber-700/20 bg-white text-ink hover:border-rim/40 hover:shadow-md";

  const controlBorder = isDark
    ? "border-rubber-700 text-steel hover:border-chrome hover:text-white"
    : "border-rubber-700/30 text-muted hover:border-rim hover:text-ink";

  const dotActive = isDark ? "bg-chrome" : "bg-rubber-950";
  const dotIdle = isDark ? "bg-rubber-700 hover:bg-steel" : "bg-rubber-700/40 hover:bg-subtle";

  return (
    <section className={sectionClass}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <p className={`mb-3 text-xs font-bold uppercase tracking-widest ${eyebrowClass}`}>
            {eyebrow}
          </p>
          <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${headingClass}`}>
            {heading}
          </h2>
          {subheading && <p className={`mt-4 text-lg leading-relaxed ${subClass}`}>{subheading}</p>}
        </div>

        <div
          role="tablist"
          aria-label={heading}
          aria-orientation="horizontal"
          className={`scrollbar-none mb-8 flex gap-3 overflow-x-auto pb-1 ${
            items.length <= 3 ? "md:grid md:grid-cols-3 md:gap-4" : "md:grid md:grid-cols-4 md:gap-4"
          } md:overflow-visible`}
        >
          {items.map((t, i) => {
            const selected = active === i;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`explore-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`explore-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => changeTab(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`min-w-[10.5rem] shrink-0 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rim md:min-w-0 md:p-5 ${
                  selected ? tabSelected : tabIdle
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                    selected
                      ? isDark
                        ? "text-rubber-700"
                        : "text-rim"
                      : isDark
                        ? "text-rim"
                        : "text-muted"
                  }`}
                >
                  0{i + 1}
                </span>
                <span className="mt-2 block text-sm font-bold leading-snug md:text-base">
                  {t.title}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`explore-panel-${item.id}`}
          aria-labelledby={`explore-tab-${item.id}`}
          key={item.id}
          className="stage-in overflow-hidden rounded-2xl border border-rubber-700/15 bg-white shadow-xl shadow-rubber-950/5"
        >
          <div className="border-b border-rubber-700/10 bg-surface px-6 py-5 md:px-8 md:py-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-rubber-700">
              {panelLabel}
            </p>
            <h3 className="mt-1 text-xl font-bold text-ink md:text-2xl">{item.title}</h3>
          </div>
          <div className="p-6 md:p-8">
            <p className="text-muted leading-relaxed">{item.description}</p>
            {item.bullets && item.bullets.length > 0 && (
              <ul className="mt-6 space-y-2.5 border-t border-rubber-700/10 pt-6">
                {item.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-ink/85">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rim" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {items.length > 1 && (
          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${controlBorder}`}
              aria-label="Previous item"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-2">
              {items.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => changeTab(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === active ? `w-6 ${dotActive}` : `w-2 ${dotIdle}`
                  }`}
                  aria-label={`Go to ${t.title}`}
                  aria-current={i === active ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={next}
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${controlBorder}`}
              aria-label="Next item"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
