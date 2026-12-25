"use client";

import { useState } from "react";
import { motion } from "motion/react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <>
      <div className="space-y-3">
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-2xl border-2 transition-colors duration-150 ${
                isOpen
                  ? "border-as-ink bg-as-surface as-print-shadow-sm"
                  : "border-as-line bg-as-surface/80 hover:border-as-ink"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-as-brand-cobalt cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-as-line bg-as-well font-mono text-xs font-bold text-as-text-faint">
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold text-as-text-strong sm:text-base">
                    {item.q}
                  </span>
                </div>

                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg font-mono text-base font-bold text-white transition-colors duration-200 ${
                    isOpen ? "bg-as-brand-red" : "bg-as-brand-cobalt"
                  }`}
                >
                  +
                </motion.span>
              </button>

              {/* Smooth GPU-friendly grid-rows expand/collapse (no height: auto layout thrash) */}
              <div
                className={`grid transition-[grid-template-rows] duration-220 ease-[var(--ease-emphasized)] motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div
                  className={`overflow-hidden transition-[opacity,transform] duration-200 ease-[var(--ease-emphasized)] motion-reduce:transition-none ${
                    isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
                  }`}
                >
                  <p className="pb-5 pl-14.5 pr-12 text-sm leading-relaxed text-as-text">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center text-xs text-as-text-faint">
        <p>Have any other questions?</p>
        <a
          href="https://github.com/holyarsenic/AniStix/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1 rounded-sm font-semibold text-as-text-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt"
        >
          <span>Ask on GitHub</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </>
  );
}
