"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/lib/images";

export interface ServiceCategory {
  id: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  services: string[];
  href: string;
  image: SiteImage;
}

interface ServicesExplorerProps {
  categories: ServiceCategory[];
}

export default function ServicesExplorer({ categories }: ServicesExplorerProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const changeTab = (i: number) => setActive(i);

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (i + 1) % categories.length;
      e.preventDefault();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (i - 1 + categories.length) % categories.length;
      e.preventDefault();
    } else if (e.key === "Home") {
      next = 0;
      e.preventDefault();
    } else if (e.key === "End") {
      next = categories.length - 1;
      e.preventDefault();
    }
    if (next !== i) {
      changeTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const prev = () => changeTab(active === 0 ? categories.length - 1 : active - 1);
  const next = () => changeTab(active === categories.length - 1 ? 0 : active + 1);

  const cat = categories[active];

  return (
    <section className="bg-surface py-16 md:py-24" aria-labelledby="services-explorer-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rim">Browse by service</p>
          <h2
            id="services-explorer-heading"
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Pick the lane you need
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Four services, one niche — tap a category to see what we handle.
          </p>
        </div>

        {/* Tab strip — 4 in a row on desktop, scroll on mobile */}
        <div
          role="tablist"
          aria-label="Service categories"
          aria-orientation="horizontal"
          className="scrollbar-none mb-8 flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible"
        >
          {categories.map((c, i) => {
            const selected = active === i;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`svc-tab-${c.id}`}
                aria-selected={selected}
                aria-controls={`svc-panel-${c.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => changeTab(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`min-w-[11.5rem] shrink-0 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rim md:min-w-0 md:p-5 ${
                  selected
                    ? "border-rubber-950 bg-rubber-950 text-white shadow-lg shadow-rubber-950/20"
                    : "border-rubber-700/20 bg-white text-ink hover:border-rim/40 hover:shadow-md"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-widest ${
                    selected ? "text-rim" : "text-muted"
                  }`}
                >
                  0{i + 1}
                </span>
                <span className="mt-2 block text-sm font-bold md:text-base">{c.shortLabel}</span>
                <span
                  className={`mt-1 block text-xs leading-relaxed ${
                    selected ? "text-fog" : "text-subtle"
                  }`}
                >
                  {c.eyebrow}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div
          role="tabpanel"
          id={`svc-panel-${cat.id}`}
          aria-labelledby={`svc-tab-${cat.id}`}
          key={cat.id}
          className="stage-in overflow-hidden rounded-2xl border border-rubber-700/15 bg-white shadow-xl shadow-rubber-950/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[420px]">
              <Image
                src={cat.image.src}
                alt={cat.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={active === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/60 via-rubber-950/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-rubber-950/20" />
              <div className="absolute bottom-4 left-4 right-4 lg:hidden">
                <p className="text-xs font-bold uppercase tracking-widest text-rim">{cat.eyebrow}</p>
                <p className="mt-1 text-lg font-bold text-white">{cat.title}</p>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
              <p className="hidden text-xs font-bold uppercase tracking-widest text-rim lg:block">
                {cat.eyebrow}
              </p>
              <h3 className="mt-2 hidden text-2xl font-bold leading-tight text-ink sm:text-3xl lg:block">
                {cat.title}
              </h3>
              <p className="mt-4 text-muted leading-relaxed">{cat.description}</p>
              <ul className="mt-6 space-y-2.5">
                {cat.services.map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-ink/85">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-rim" />
                    {s}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-2 rounded-md bg-chrome px-5 py-2.5 text-sm font-semibold text-chrome-ink transition-colors hover:bg-white"
                >
                  See how it works <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/contact"
                  className="text-sm font-semibold text-muted transition-colors hover:text-ink"
                >
                  Book a free audit
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slider controls */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-rubber-700/30 text-muted transition-colors hover:border-rim hover:text-ink"
            aria-label="Previous service"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {categories.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => changeTab(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-rubber-950" : "w-2 bg-rubber-700/40 hover:bg-graphite"
                }`}
                aria-label={`Go to ${c.shortLabel}`}
                aria-current={i === active ? "true" : undefined}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-rubber-700/30 text-muted transition-colors hover:border-rim hover:text-ink"
            aria-label="Next service"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
