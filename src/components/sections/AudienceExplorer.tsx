"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { SiteImage } from "@/lib/images";

export interface AudienceDef {
  id: string;
  label: string;
  hook: string;
  story: string;
  pains: string[];
  services: { title: string; href: string }[];
  image: SiteImage;
}

interface AudienceExplorerProps {
  audiences: AudienceDef[];
}

export default function AudienceExplorer({ audiences }: AudienceExplorerProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const changeTab = (i: number) => setActive(i);

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      next = (i + 1) % audiences.length;
      e.preventDefault();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      next = (i - 1 + audiences.length) % audiences.length;
      e.preventDefault();
    }
    if (next !== i) {
      changeTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const a = audiences[active];

  return (
    <section className="bg-surface py-16 md:py-24" aria-labelledby="audience-explorer-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center md:mb-12">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-rim">Pick your lane</p>
          <h2
            id="audience-explorer-heading"
            className="text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            Same industry. Different problems.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            Retailers, wholesalers, and distributors all sell rubber — but the data work looks nothing
            alike.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Business types"
          className="scrollbar-none mb-8 flex gap-3 overflow-x-auto pb-1 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible"
        >
          {audiences.map((item, i) => {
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
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`min-w-[10rem] shrink-0 rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rim md:min-w-0 md:p-5 ${
                  selected
                    ? "border-rubber-950 bg-rubber-950 text-white shadow-lg"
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
                <span className="mt-2 block text-sm font-bold md:text-base">{item.label}</span>
                <span
                  className={`mt-1.5 block text-xs leading-relaxed ${
                    selected ? "text-fog" : "text-subtle"
                  }`}
                >
                  {item.hook}
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          key={a.id}
          className="stage-in overflow-hidden rounded-2xl border border-rubber-700/15 bg-white shadow-xl shadow-rubber-950/5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[400px]">
              <Image
                src={a.image.src}
                alt={a.image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={active === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rubber-950/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-rubber-950/30" />
            </div>

            <div className="flex flex-col justify-center p-6 md:p-8 lg:p-10">
              <p className="text-xs font-bold uppercase tracking-widest text-rim">{a.label}</p>
              <p className="mt-4 text-lg leading-relaxed text-ink">{a.story}</p>
              <ul className="mt-6 space-y-3">
                {a.pains.map((pain) => (
                  <li key={pain} className="flex items-start gap-3 text-sm text-muted">
                    <span className="mt-2 h-1 w-4 flex-shrink-0 bg-rim" aria-hidden="true" />
                    {pain}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-2">
                {a.services.map((s) => (
                  <Link
                    key={s.href}
                    href={s.href}
                    className="rounded-full border border-rubber-700/25 bg-surface px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-rim hover:bg-white"
                  >
                    {s.title} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Wear more than one hat?{" "}
          <Link href="/contact" className="font-semibold text-rim hover:text-ink">
            Start with a free audit
          </Link>{" "}
          — we&apos;ll figure out where you actually need help.
        </p>
      </div>
    </section>
  );
}
