"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

interface Stage {
  heading: string;
  body: string;
  metric: string;
  metricLabel: string;
}

interface TabDef {
  id: string;
  label: string;
  shortLabel: string;
  blurb: string;
  stages: [Stage, Stage, Stage];
}

const TABS: TabDef[] = [
  {
    id: "wrong-fitment",
    label: "Wrong-fit orders",
    shortLabel: "Fitment",
    blurb: "Shoppers buy the wrong size — returns and suppression follow.",
    stages: [
      {
        heading: "What breaks",
        body: "A listing says it fits. It doesn’t. You pay outbound freight, inbound return freight, and a one-star review. Marketplaces notice — and start throttling visibility.",
        metric: "Silent",
        metricLabel: "until the return hits",
      },
      {
        heading: "What Edatix does",
        body: "Every SKU validated against ACES/PIES — year, make, model, trim. Re-checked when manufacturer feeds change so fitment never goes stale after launch.",
        metric: "ACES/PIES",
        metricLabel: "on every active SKU",
      },
      {
        heading: "What you get",
        body: "Fewer wrong-fit orders, cleaner marketplace standing, and buyers who trust your fitment the first time.",
        metric: "94%",
        metricLabel: "errors caught before go-live",
      },
    ],
  },
  {
    id: "map-violations",
    label: "MAP breaches",
    shortLabel: "MAP",
    blurb: "One undercut triggers partner retaliation and margin collapse.",
    stages: [
      {
        heading: "What breaks",
        body: "A bot dips below MAP on one channel. Competitors match. Your floor collapses across hundreds of SKUs before anyone on your team notices.",
        metric: "Days",
        metricLabel: "of silent margin bleed",
      },
      {
        heading: "What Edatix does",
        body: "Daily MAP sweeps across Amazon, eBay, Walmart, Google Shopping, and DTC. Violations flagged fast — every active SKU in scope, not a sample.",
        metric: "24h",
        metricLabel: "typical flag window",
      },
      {
        heading: "What you get",
        body: "Protected floors, intact manufacturer relationships, and pricing that stays competitive without constant fire drills.",
        metric: "100%",
        metricLabel: "SKUs monitored for MAP",
      },
    ],
  },
  {
    id: "freight-costs",
    label: "Freight leakage",
    shortLabel: "Freight",
    blurb: "Oversized LTL rules eat margin on every tire and wheel shipment.",
    stages: [
      {
        heading: "What breaks",
        body: "Tires and wheels ship oversized. Dim-weight rules differ by carrier and platform. Most catalogs never price that correctly — so you subsidize every order.",
        metric: "Hidden",
        metricLabel: "on every LTL shipment",
      },
      {
        heading: "What Edatix does",
        body: "We audit 6–12 months of shipping history, recover waste in carrier programs, and set order-planning rules that protect margin before the label prints.",
        metric: "Audit",
        metricLabel: "carriers + dim weight",
      },
      {
        heading: "What you get",
        body: "Freight stops being a black box. Recoverable dollars become a tracked line item — not an annual surprise.",
        metric: "$40K+",
        metricLabel: "savings found in portfolio",
      },
    ],
  },
  {
    id: "product-data",
    label: "Catalog grind",
    shortLabel: "Catalog",
    blurb: "Weekly manufacturer changes burn staff hours and create errors.",
    stages: [
      {
        heading: "What breaks",
        body: "Launches, discontinuations, and image updates hit every week. Someone on your team is still uploading, renaming, and chasing attributes that should already be clean.",
        metric: "Weekly",
        metricLabel: "manual maintenance tax",
      },
      {
        heading: "What Edatix does",
        body: "We own the maintenance loop — feeds, launches, discontinuations, channel normalization. Your team sells. We keep the catalog current.",
        metric: "Owned",
        metricLabel: "end-to-end catalog ops",
      },
      {
        heading: "What you get",
        body: "Update cycles that keep pace with manufacturers — without three days a month of hand-fixes.",
        metric: "3×",
        metricLabel: "faster catalog cycles",
      },
    ],
  },
];

const STAGE_TONE = [
  { rail: "border-rubber-700", metric: "text-graphite", label: "text-graphite" },
  { rail: "border-rim", metric: "text-ink", label: "text-rubber-700" },
  { rail: "border-chrome", metric: "text-ink", label: "text-rubber-700" },
];

export default function DiagnosisModule() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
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
    <section
      id="diagnosis"
      className="border-y border-rubber-800 bg-rubber-atmosphere py-20 md:py-28"
      aria-labelledby="diagnosis-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center md:mb-14">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-rim">
            Revenue leaks we fix
          </p>
          <h2
            id="diagnosis-heading"
            className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl"
          >
            Pick the leak that matches your week
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-graphite">
            Four patterns we see across tire &amp; wheel catalogs. Select one — see the break, the
            fix, and the outcome.
          </p>
        </div>

        {/* Issue picker */}
        <div
          role="tablist"
          aria-label="Revenue leak categories"
          aria-orientation="horizontal"
          className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
        >
          {TABS.map((t, i) => {
            const selected = active === i;
            return (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`diag-tab-${t.id}`}
                aria-selected={selected}
                aria-controls={`diag-panel-${t.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => changeTab(i)}
                onKeyDown={(e) => handleKeyDown(e, i)}
                className={`rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rim md:p-5 ${
                  selected
                    ? "border-rim bg-chrome text-chrome-ink shadow-[0_0_0_1px_rgba(197,201,206,0.4)]"
                    : "border-rubber-700 bg-rubber-900/80 text-chrome hover:border-rim/50 hover:bg-rubber-800"
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold uppercase tracking-widest ${
                    selected ? "text-rubber-700" : "text-rim"
                  }`}
                >
                  0{i + 1} · {t.shortLabel}
                </span>
                <span className="mt-2 block text-sm font-bold md:text-base">{t.label}</span>
                <span
                  className={`mt-1.5 block text-xs leading-relaxed ${
                    selected ? "text-rubber-700" : "text-graphite"
                  }`}
                >
                  {t.blurb}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div
          role="tabpanel"
          id={`diag-panel-${tab.id}`}
          aria-labelledby={`diag-tab-${tab.id}`}
          key={tab.id}
          className="overflow-hidden rounded-2xl border border-rubber-700 bg-white stage-in"
        >
          <div className="border-b border-rubber-700/10 bg-surface px-6 py-5 md:px-8 md:py-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-rubber-700">
              Deep dive
            </p>
            <h3 className="mt-1 text-xl font-bold text-ink md:text-2xl">{tab.label}</h3>
            <p className="mt-1 text-sm text-graphite">{tab.blurb}</p>
          </div>

          <div className="grid grid-cols-1 divide-y divide-rubber-700/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {tab.stages.map((stage, si) => (
              <div
                key={stage.heading}
                className={`border-t-4 p-6 md:border-t-0 md:border-l-4 md:p-7 ${STAGE_TONE[si].rail} stage-in`}
                style={{ animationDelay: `${si * 80}ms` }}
              >
                <p
                  className={`text-xs font-bold uppercase tracking-widest ${STAGE_TONE[si].label}`}
                >
                  {stage.heading}
                </p>
                <p
                  className={`mt-4 text-3xl font-bold tracking-tight ${STAGE_TONE[si].metric}`}
                >
                  {stage.metric}
                </p>
                <p className="mt-1 text-xs font-medium text-graphite">{stage.metricLabel}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink/80">{stage.body}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-rubber-700/10 bg-surface px-6 py-5 sm:flex-row sm:items-center md:px-8">
            <p className="text-sm text-graphite">
              Sound familiar? A free audit maps this leak to your catalog and channels.
            </p>
            <Button href="/contact" size="sm" trackEvent="book_audit_click" trackLabel="diagnosis">
              Fix this leak →
            </Button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-graphite">
          Prefer to browse services first?{" "}
          <Link href="/services" className="font-semibold text-rim hover:text-chrome">
            See how we work →
          </Link>
        </p>
      </div>
    </section>
  );
}
