"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "sending" | "success" | "error";

const PLATFORMS = [
  "Amazon",
  "eBay Motors",
  "Walmart",
  "Google Shopping",
  "Shopify",
  "WooCommerce",
  "BigCommerce",
  "Other",
];

const SKU_RANGES = [
  "Under 500 SKUs",
  "500 – 2,000 SKUs",
  "2,000 – 10,000 SKUs",
  "10,000 – 50,000 SKUs",
  "50,000+ SKUs",
];

export default function CatalogHealthForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const togglePlatform = (p: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    data.platforms = selectedPlatforms.join(", ");

    try {
      const res = await fetch("/api/catalog-health", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        trackEvent("catalog_health_submit");
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-orange-50 border border-orange-200 rounded-xl p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center mx-auto mb-4">
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 mb-2">Request received.</h3>
        <p className="text-slate-600 text-sm">
          We&rsquo;ll review your details and send your Catalog Health Check within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="chf-name" className="block text-sm font-medium text-slate-700 mb-1.5">
            Your name <span className="text-orange-500">*</span>
          </label>
          <input
            id="chf-name"
            name="name"
            type="text"
            required
            placeholder="Jane Smith"
            className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
        <div>
          <label htmlFor="chf-email" className="block text-sm font-medium text-slate-700 mb-1.5">
            Work email <span className="text-orange-500">*</span>
          </label>
          <input
            id="chf-email"
            name="email"
            type="email"
            required
            placeholder="jane@yourcompany.com"
            className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Platforms */}
      <div>
        <p className="block text-sm font-medium text-slate-700 mb-2">
          Platforms you sell on <span className="text-slate-400 font-normal">(select all that apply)</span>
        </p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Platform selection">
          {PLATFORMS.map((p) => {
            const active = selectedPlatforms.includes(p);
            return (
              <button
                key={p}
                type="button"
                onClick={() => togglePlatform(p)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${
                  active
                    ? "bg-orange-500 border-orange-500 text-white"
                    : "bg-white border-slate-300 text-slate-600 hover:border-orange-400"
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>
      </div>

      {/* SKU count */}
      <div>
        <label htmlFor="chf-skus" className="block text-sm font-medium text-slate-700 mb-1.5">
          Approximate SKU count <span className="text-orange-500">*</span>
        </label>
        <select
          id="chf-skus"
          name="sku_count"
          required
          className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <option value="">Select a range</option>
          {SKU_RANGES.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      {/* Biggest blocker */}
      <div>
        <label htmlFor="chf-blocker" className="block text-sm font-medium text-slate-700 mb-1.5">
          Biggest data or ops challenge right now <span className="text-orange-500">*</span>
        </label>
        <textarea
          id="chf-blocker"
          name="biggest_blocker"
          required
          rows={3}
          placeholder="e.g. Fitment errors causing returns, MAP violations, hours spent on catalog updates…"
          className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold px-6 py-3.5 rounded-md transition-colors text-base"
      >
        {status === "sending" ? "Sending…" : "Send my free Catalog Health Check →"}
      </button>

      {status === "error" && (
        <p className="text-red-600 text-sm text-center">
          Something went wrong. Email us at{" "}
          <a href="mailto:info@edatix.com" className="underline">
            info@edatix.com
          </a>
        </p>
      )}

      <p className="text-slate-400 text-xs text-center">We reply within 1 business day. No pitch, just findings.</p>
    </form>
  );
}
