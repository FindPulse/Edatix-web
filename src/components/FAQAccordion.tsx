"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  heading?: string;
  /** Override the outer <section> className (default: "py-16 md:py-20") */
  sectionClassName?: string;
  /** When true, renders items directly with no inner max-width wrapper — use when embedding inside an already-padded container */
  inset?: boolean;
}

export default function FAQAccordion({
  items,
  heading = "Frequently asked questions",
  sectionClassName = "py-16 md:py-20",
  inset = false,
}: FAQAccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndexes((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const body = (
    <>
      {heading && (
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-10">{heading}</h2>
      )}
      <div className="divide-y divide-slate-200 border-y border-slate-200">
        {items.map((item, index) => {
          const isOpen = openIndexes.has(index);
          return (
            <div key={index}>
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between py-5 text-left gap-4"
                aria-expanded={isOpen}
              >
                <span className="text-slate-900 font-medium text-base">{item.question}</span>
                <span
                  className={`flex-shrink-0 w-5 h-5 text-orange-500 transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </button>
              {isOpen && (
                <div className="pb-5 text-slate-600 text-sm leading-relaxed">{item.answer}</div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );

  return (
    <section className={sectionClassName}>
      {inset ? body : (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">{body}</div>
      )}
    </section>
  );
}
