"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

type Status = "idle" | "sending" | "error";

const channels = ["Amazon", "eBay Motors", "Walmart", "Google Shopping", "Shopify", "WooCommerce", "BigCommerce", "Other"];

export default function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);

  const toggleChannel = (ch: string) => {
    setSelectedChannels((prev) =>
      prev.includes(ch) ? prev.filter((c) => c !== ch) : [...prev, ch]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("channels", selectedChannels.join(", "));

    try {
      // Replace YOUR_FORM_ID with your Formspree form ID
      // Sign up free at formspree.io, create a form, and paste the ID here
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        trackEvent("contact_form_submit", { event_label: "contact_page" });
        router.push("/thank-you");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name + Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1.5">
            Your name <span className="text-orange-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1.5">
            Company <span className="text-orange-500">*</span>
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="Acme Tire Co."
          />
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
            Email <span className="text-orange-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="jane@yourcompany.com"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
            Phone <span className="text-slate-400 font-normal">(optional)</span>
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            placeholder="+1 (555) 000-0000"
          />
        </div>
      </div>

      {/* Business type */}
      <div>
        <label htmlFor="business_type" className="block text-sm font-medium text-slate-700 mb-1.5">
          Business type <span className="text-orange-500">*</span>
        </label>
        <select
          id="business_type"
          name="business_type"
          required
          className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <option value="">Select one</option>
          <option value="retailer">Retailer (direct to consumer)</option>
          <option value="wholesaler">Wholesaler (selling to dealers)</option>
          <option value="distributor">Distributor</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Channels */}
      <div>
        <p className="block text-sm font-medium text-slate-700 mb-2">
          Channels you sell on <span className="text-slate-400 font-normal">(select all that apply)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {channels.map((ch) => {
            const active = selectedChannels.includes(ch);
            return (
              <button
                key={ch}
                type="button"
                onClick={() => toggleChannel(ch)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-all ${
                  active
                    ? "bg-orange-500 border-orange-500 text-white"
                    : "bg-white border-slate-300 text-slate-600 hover:border-orange-400"
                }`}
              >
                {ch}
              </button>
            );
          })}
        </div>
      </div>

      {/* Biggest challenge */}
      <div>
        <label htmlFor="challenge" className="block text-sm font-medium text-slate-700 mb-1.5">
          Biggest challenge right now <span className="text-orange-500">*</span>
        </label>
        <textarea
          id="challenge"
          name="challenge"
          required
          rows={4}
          className="w-full border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
          placeholder="e.g. Our catalog has a lot of errors and we're getting marketplace suppression notices..."
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold px-6 py-3.5 rounded-md transition-colors text-base"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      {status === "error" && (
        <p className="text-red-600 text-sm text-center">
          Something went wrong. Please email us directly at{" "}
          <a href="mailto:info@edatix.com" className="underline">
            info@edatix.com
          </a>
        </p>
      )}

      <p className="text-slate-400 text-xs text-center">
        We reply within 1 business day.
      </p>
    </form>
  );
}
