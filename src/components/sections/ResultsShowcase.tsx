"use client";

import { useRef, useState } from "react";

import type { SiteImage } from "@/lib/images";
import Image from "next/image";

export interface ResultCase {
  id: string;
  label: string;
  headline: string;
  story: string;
  metrics: { value: string; label: string }[];
  quote: string;
  quoteAuthor: string;
  image: SiteImage;
}

interface ResultsShowcaseProps {
  cases: ResultCase[];
}

export default function ResultsShowcase({ cases }: ResultsShowcaseProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const changeTab = (i: number) => setActive(i);
  const prev = () => changeTab(active === 0 ? cases.length - 1 : active - 1);
  const next = () => changeTab(active === cases.length - 1 ? 0 : active + 1);

  const c = cases[active];

  return (
    <section className="bg-surface py-16 md:py-24" aria-labelledby="results-showcase-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rim">Case files</p>
          <h2 id="results-showcase-heading" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Work we can talk about
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Case studies"
          className="scrollbar-none mb-8 flex justify-center gap-3 overflow-x-auto pb-1"
        >
          {cases.map((item, i) => {
            const selected = active === i;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => changeTab(i)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rim ${
                  selected
                    ? "bg-rubber-950 text-white shadow-lg"
                    : "border border-rubber-700/25 bg-white text-muted hover:border-rim hover:text-ink"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          key={c.id}
          className="stage-in overflow-hidden rounded-3xl border border-rubber-700/15 bg-white shadow-xl shadow-rubber-950/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="relative min-h-[220px] border-b border-rubber-700/10 lg:col-span-2 lg:min-h-[420px] lg:border-b-0 lg:border-r">
              <Image
                src={c.image.src}
                alt={c.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority={active === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rubber-950 via-rubber-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-rubber-950/30 lg:to-rubber-950/90" />
              <div className="absolute inset-x-0 bottom-0 p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-rim">{c.label}</p>
                <p className="mt-3 text-2xl font-bold leading-snug text-white">{c.headline}</p>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-2xl font-black tabular-nums text-chrome">{m.value}</p>
                      <p className="mt-1 text-xs leading-snug text-muted">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 lg:col-span-3 lg:p-10">
              <p className="text-muted leading-relaxed">{c.story}</p>
              <blockquote className="mt-8 border-l-2 border-rim pl-5">
                <p className="text-lg font-medium leading-relaxed text-ink">&ldquo;{c.quote}&rdquo;</p>
                <cite className="mt-3 block text-sm not-italic text-muted">— {c.quoteAuthor}</cite>
              </blockquote>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-rubber-700/30 text-muted transition-colors hover:border-rim hover:text-ink"
            aria-label="Previous case study"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="flex gap-2">
            {cases.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => changeTab(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-rubber-950" : "w-2 bg-rubber-700/40 hover:bg-graphite"
                }`}
                aria-label={`Go to ${item.label}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-rubber-700/30 text-muted transition-colors hover:border-rim hover:text-ink"
            aria-label="Next case study"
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
