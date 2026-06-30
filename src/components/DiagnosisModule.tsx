"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface Stage {
  heading: string;
  body: string;
  chips: string[];
}

interface TabDef {
  id: string;
  label: string;
  shortLabel: string;
  stages: [Stage, Stage, Stage];
}

// TODO: Replace problem-stage chip copy with verified client metrics.
//       Result-stage chips (94%, $40K+, 3×, 100%) are confirmed real numbers.
const TABS: TabDef[] = [
  {
    id: "wrong-fitment",
    label: "Wrong fitment data",
    shortLabel: "Fitment",
    stages: [
      {
        heading: "The Problem",
        body: "A customer orders tires that don't fit their vehicle. Wrong-fit freight, negative reviews, and marketplace suppression notices all compound. Fitment errors are silent — until the return lands.",
        chips: [
          "One wrong-fit order costs more than just the return freight",
          "Fitment errors quietly erode marketplace rankings over time",
        ],
      },
      {
        heading: "What We Do",
        body: "We validate every SKU against ACES/PIES fitment standards — year, make, model, submodel, engine. Every product is cross-checked before publishing and re-validated when manufacturer data changes.",
        chips: [
          "ACES/PIES validation on every active SKU",
          "Fitment re-checked on every product update",
        ],
      },
      {
        heading: "The Result",
        body: "Fewer wrong-fit orders. Lower return rates. Better marketplace standing. Customers who actually come back.",
        chips: [
          "94% of errors caught before a listing goes live",
          "Return rates from fitment errors drop measurably",
        ],
      },
    ],
  },
  {
    id: "map-violations",
    label: "MAP violations",
    shortLabel: "MAP",
    stages: [
      {
        heading: "The Problem",
        body: "One repricing bot goes below MAP and triggers a chain reaction — partners retaliate, your price floor collapses, and margins disappear across hundreds of SKUs. Manual checks don't scale.",
        chips: [
          "MAP violations go undetected for days, eroding margin silently",
          "Manual monitoring doesn't scale past a few hundred SKUs",
        ],
      },
      {
        heading: "What We Do",
        body: "We monitor your full channel price surface for MAP compliance — daily checks across Amazon, eBay, Walmart, and Google Shopping. Violations flagged within 24 hours. Every active SKU tracked.",
        chips: [
          "Daily MAP monitoring across all active channels",
          "100% of active SKUs in scope",
        ],
      },
      {
        heading: "The Result",
        body: "Stable channel pricing. Protected margins. Manufacturer relationships intact — without daily monitoring stress on your team.",
        chips: [
          "100% MAP compliance maintained",
          "Violations flagged within 24 hours of detection",
        ],
      },
    ],
  },
  {
    id: "freight-costs",
    label: "Freight eating margins",
    shortLabel: "Freight",
    stages: [
      {
        heading: "The Problem",
        body: "Tires and wheels ship as oversized freight — different dimensional weight rules, carrier programs, and most platforms don't price this correctly by default. Costs compound quietly on every shipment.",
        chips: [
          "Oversized LTL is priced differently by every carrier and platform",
          "Most sellers leave recoverable freight dollars on the table",
        ],
      },
      {
        heading: "What We Do",
        body: "We analyze 6–12 months of your shipping history, identify cost recovery opportunities, audit carrier programs, and build order-planning rules that protect your margin on every shipment.",
        chips: [
          "Full freight cost analysis on engagement start",
          "Carrier program audit included",
        ],
      },
      {
        heading: "The Result",
        body: "Real margin recovery — tracked in dollars, not percentages. Freight stops being a black box eating your bottom line.",
        chips: [
          "$40K+ freight savings identified across our client portfolio",
          "Freight cost visibility on every shipment going forward",
        ],
      },
    ],
  },
  {
    id: "product-data",
    label: "Hours on product data",
    shortLabel: "Data Ops",
    stages: [
      {
        heading: "The Problem",
        body: "Manufacturers launch products, discontinue lines, and update images every week — without fail. Someone on your team is spending hours correcting, re-uploading, and chasing data that should just be there.",
        chips: [
          "Catalog maintenance is a weekly grind for growing tire sellers",
          "Manual data work = high error rate and wasted staff time",
        ],
      },
      {
        heading: "What We Do",
        body: "We own the entire catalog maintenance loop — monitoring manufacturer feeds, applying new launches, flagging discontinuations, normalizing data across all your channels. Your team does zero catalog maintenance.",
        chips: [
          "Weekly manufacturer feed monitoring",
          "End-to-end catalog ownership — we manage, not just fix",
        ],
      },
      {
        heading: "The Result",
        body: "Three days of manual work per month, gone. The catalog stays current without your team touching it.",
        chips: [
          "3× faster catalog update cycles",
          "Team time on catalog maintenance drops to zero",
        ],
      },
    ],
  },
];

const STAGE_STYLES = [
  { border: "border-slate-200",  badge: "bg-slate-600 text-white",  label: "text-slate-500 uppercase tracking-widest" },
  { border: "border-orange-200", badge: "bg-orange-500 text-white", label: "text-orange-600 uppercase tracking-widest" },
  { border: "border-green-200",  badge: "bg-green-600 text-white",  label: "text-green-700 uppercase tracking-widest"  },
];

export default function DiagnosisModule() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const idx = TABS.findIndex((t) => t.id === hash);
    if (idx !== -1) setActive(idx);
  }, []);

  const changeTab = (i: number) => {
    setActive(i);
    history.replaceState(null, "", `#${TABS[i].id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = (i + 1) % TABS.length;
      e.preventDefault();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = (i - 1 + TABS.length) % TABS.length;
      e.preventDefault();
    } else if (e.key === "Home") {
      next = 0;
      e.preventDefault();
    } else if (e.key === "End") {
      next = TABS.length - 1;
      e.preventDefault();
    }
    if (next !== i) {
      changeTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const tab = TABS[active];

  return (
    <section id="diagnosis" className="py-20 md:py-28 bg-slate-50" aria-labelledby="diagnosis-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-orange-500 text-sm font-semibold uppercase tracking-widest mb-3">
            Identify your leak
          </p>
          <h2 id="diagnosis-heading" className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
            What&rsquo;s costing you money right now?
          </h2>
          <p className="mt-4 text-slate-600">
            Click the issue that sounds most familiar — see exactly what&rsquo;s happening, what we
            do about it, and what changes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 lg:gap-8">
          {/* Tab list */}
          <div
            role="tablist"
            aria-label="Pain point categories"
            aria-orientation="vertical"
            className="lg:col-span-2 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0"
          >
            {TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => { tabRefs.current[i] = el; }}
                role="tab"
                id={`diag-tab-${t.id}`}
                aria-selected={active === i}
                aria-controls={`diag-panel-${t.id}`}
                tabIndex={active === i ? 0 : -1}
                onClick={() => changeTab(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`flex-none lg:flex-auto text-left flex items-center gap-3 px-4 py-3.5 rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                  active === i
                    ? "bg-white border-orange-200 shadow-sm lg:border-l-4 lg:border-l-orange-500 text-slate-900"
                    : "bg-white/60 border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-white hover:border-slate-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                    active === i ? "bg-orange-500 text-white" : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="font-medium text-sm">
                  <span className="lg:hidden">{t.shortLabel}</span>
                  <span className="hidden lg:inline">{t.label}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Panel */}
          <div
            role="tabpanel"
            id={`diag-panel-${tab.id}`}
            aria-labelledby={`diag-tab-${tab.id}`}
            key={tab.id}
            className="lg:col-span-3 flex flex-col gap-3"
          >
            {tab.stages.map((stage, si) => (
              <div
                key={si}
                className={`bg-white rounded-xl p-5 border ${STAGE_STYLES[si].border} stage-in`}
                style={{ animationDelay: `${si * 90}ms` }}
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${STAGE_STYLES[si].badge}`}
                  >
                    {si + 1}
                  </span>
                  <h3 className={`text-xs font-bold ${STAGE_STYLES[si].label}`}>{stage.heading}</h3>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed mb-3">{stage.body}</p>
                <div className="flex flex-wrap gap-2">
                  {stage.chips.map((chip, ci) => (
                    <span
                      key={ci}
                      className="inline-block bg-slate-50 border border-slate-200 text-slate-600 text-xs font-medium px-2.5 py-1 rounded-md"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex justify-end pt-1">
              <Link
                href="/contact"
                className="text-orange-500 hover:text-orange-600 text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                Get this fixed <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
