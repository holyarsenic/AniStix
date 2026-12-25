"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <>
      <div className="space-y-3.5">
        {items.map((item, index) => {
          const isOpen = openIndex === index;
          const isRedAccent = index % 2 === 1;

          return (
            <div
              key={item.q}
              className={`overflow-hidden rounded-xl border transition-[border-color,background-color,box-shadow] duration-180 ${
                isOpen
                  ? isRedAccent
                    ? "border-as-brand-red/65 bg-as-surface shadow-[0_0_24px_-12px_rgba(220,38,38,0.45)] in-[.dark]:bg-[#101017]"
                    : "border-as-brand-cobalt/65 bg-as-surface shadow-[0_0_24px_-12px_rgba(37,99,235,0.45)] in-[.dark]:bg-[#0e121e]"
                  : isRedAccent
                    ? "border-as-line bg-as-surface/80 hover:border-as-brand-red/45 in-[.dark]:border-white/14 in-[.dark]:bg-[#101015]/85"
                    : "border-as-line bg-as-surface/80 hover:border-as-brand-cobalt/45 in-[.dark]:border-white/14 in-[.dark]:bg-[#101015]/85"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-as-brand-cobalt cursor-pointer"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`inline-flex size-6.5 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold transition-colors duration-150 ${
                      isOpen
                        ? isRedAccent
                          ? "border-as-brand-red/60 bg-as-brand-red/12 text-as-brand-red in-[.dark]:text-red-300"
                          : "border-as-brand-cobalt/60 bg-as-brand-cobalt/12 text-as-brand-cobalt in-[.dark]:text-blue-300"
                        : "border-as-line bg-as-well text-as-text-faint in-[.dark]:border-white/15 in-[.dark]:bg-[#171720]"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold leading-snug text-as-text-strong sm:text-[15px]">
                    {item.q}
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex size-8 shrink-0 items-center justify-center rounded-lg text-white transition-[background-color,box-shadow] duration-200 ${
                    isOpen
                      ? "bg-as-brand-red shadow-[0_0_16px_-4px_rgba(220,38,38,0.65)]"
                      : "bg-as-brand-cobalt shadow-[0_0_14px_-5px_rgba(37,99,235,0.55)]"
                  }`}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {isOpen ? (
                      <motion.span
                        key="minus"
                        initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex"
                      >
                        <Minus className="size-4" strokeWidth={2.5} />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="plus"
                        initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                        animate={{ rotate: 0, opacity: 1, scale: 1 }}
                        exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                        transition={{ duration: 0.14, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex"
                      >
                        <Plus className="size-4" strokeWidth={2.5} />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>

              {/* Smooth GPU-friendly grid-rows expand/collapse */}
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
                  <p className="pb-5 pl-15 pr-12 text-sm leading-relaxed text-as-text">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-9 text-center text-xs text-as-text-faint">
        <p>Have any other questions?</p>
        <a
          href="https://github.com/holyarsenic/AniStix/issues"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1.5 inline-flex items-center gap-1 rounded-sm font-semibold text-as-text-strong transition-colors duration-150 hover:text-as-brand-cobalt hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-as-brand-cobalt"
        >
          <span>Ask on GitHub</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </>
  );
}
