"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PILLARS, type Service, type ServiceId } from "@/data/services";
import { PillarBadge } from "@/components/ui/Badge";
import { EASE_LUXURY } from "@/components/ui/MotionPrimitives";

/**
 * Animated product card shared across the 13-service catalog grid.
 * Pillar accent stripe, tinted category pill, micro-spec grid, and crisp arrow reveal.
 */
export function ServiceCard({
  service,
  onSelect,
}: {
  service: Service;
  onSelect: (id: ServiceId) => void;
}) {
  const pillar = PILLARS[service.pillar];

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 8 }}
      transition={{ duration: 0.34, ease: EASE_LUXURY }}
      className="h-full"
    >
      <article
        onClick={() => onSelect(service.id)}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-[0_4px_20px_-10px_rgba(11,31,58,0.08)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-navy/25 hover:shadow-[0_22px_40px_-20px_rgba(11,31,58,0.22)]"
      >
        <div
          aria-hidden="true"
          className="h-[3px] w-full transition-all duration-300 group-hover:h-1"
          style={{ background: `linear-gradient(90deg, ${pillar.color}, ${pillar.deep})` }}
        />
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <PillarBadge pillarId={service.pillar} />
          </div>

          <h3 className="mt-4 font-display text-lg leading-snug font-bold text-navy transition-colors duration-200 group-hover:text-navy-mid">
            {service.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{service.summary}</p>

          <dl className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-hairline/70 bg-surface-subtle/80 p-3">
            {service.specs.map((spec) => (
              <div key={spec.label} className="min-w-0">
                <dt className="text-[10px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                  {spec.label}
                </dt>
                <dd className="mt-0.5 truncate text-sm font-semibold text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-auto pt-5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(service.id);
              }}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-navy transition-colors duration-200 hover:text-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              Full Specs &amp; Benefits
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                aria-hidden="true"
              />
              <span className="sr-only">: {service.name}</span>
            </button>
          </div>
        </div>
      </article>
    </motion.li>
  );
}
