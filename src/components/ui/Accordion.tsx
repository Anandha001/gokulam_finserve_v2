"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";
import { EASE_LUXURY } from "@/components/ui/MotionPrimitives";

/** Accessible animated FAQ accordion with smooth height/opacity transitions. */
export function Accordion({
  items,
  defaultOpenIndex = 0,
  className = "",
}: {
  items: FaqItem[];
  defaultOpenIndex?: number | null;
  className?: string;
}) {
  const uid = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const triggerId = `${uid}-trigger-${i}`;
        const panelId = `${uid}-panel-${i}`;

        return (
          <div
            key={item.question}
            className={`overflow-hidden rounded-2xl border transition-colors duration-300 ${
              isOpen
                ? "border-gold/55 bg-white shadow-[0_14px_34px_-18px_rgba(11,31,58,0.16)]"
                : "border-hairline bg-white hover:border-navy/25"
            }`}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : i)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="flex flex-col gap-1">
                  <span className="text-[10px] font-semibold tracking-[0.16em] text-gold-deep uppercase">
                    {item.category}
                  </span>
                  <span className="font-display text-base leading-snug font-bold text-navy sm:text-lg">
                    {item.question}
                  </span>
                </span>
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-200 ${
                    isOpen
                      ? "border-gold bg-gold-wash text-navy"
                      : "border-hairline bg-surface-subtle text-navy"
                  }`}
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: EASE_LUXURY }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-hairline/70 px-5 pt-4 pb-5 text-sm leading-relaxed text-ink-muted sm:px-6 sm:text-[15px]">
                    {item.answer}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
