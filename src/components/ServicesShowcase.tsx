"use client";

import { AnimatePresence, motion } from "motion/react";
import { useApp } from "@/components/AppProvider";
import { EASE_LUXURY, PillButton, Section, SectionHeader, ServiceCard } from "@/components/ui";
import {
  GOAL_ORDER,
  GOALS,
  PILLAR_ORDER,
  PILLARS,
  SERVICES,
  isGoalKey,
  servicesForFilter,
  servicesInPillar,
  type GoalKey,
  type ServicesFilter,
} from "@/data/services";

const PILLAR_FILTERS: { value: ServicesFilter; label: string }[] = [
  { value: "all", label: "All 13" },
  ...PILLAR_ORDER.map((id) => ({
    value: id as ServicesFilter,
    label: `${PILLARS[id].filterLabel} · ${servicesInPillar(id).length}`,
  })),
];

/**
 * Services catalog (id "services"). Filter by pillar or goal with smooth animated layout transitions.
 * In the All 13 view the goal matcher spans two columns so 13 cards + matcher fill 5 rows cleanly.
 */
export function ServicesShowcase() {
  const { openService, servicesFilter, setServicesFilter } = useApp();

  const visible = servicesForFilter(servicesFilter);
  const showMatcher = servicesFilter === "all" || isGoalKey(servicesFilter);
  const countLabel = isGoalKey(servicesFilter)
    ? `Showing ${visible.length} for ${GOALS[servicesFilter].label}`
    : `Showing ${visible.length} of ${SERVICES.length} services`;

  return (
    <Section id="services" ariaLabel="Our 13 financial services" tone="subtle">
      <SectionHeader
        eyebrow="13 Financial Solutions"
        title={
          <>
            One partner for <span className="gold-text">every</span> financial need
          </>
        }
        subtitle="Four disciplined pillars, thirteen regulated verticals. Filter by pillar or goal, then inspect any card for full specifications."
      />

      <div role="group" aria-label="Filter services by pillar" className="mt-10 flex flex-wrap justify-center gap-2">
        {PILLAR_FILTERS.map((f) => (
          <PillButton
            key={f.value}
            selected={f.value === servicesFilter}
            tone="navy"
            size="md"
            onClick={() => setServicesFilter(f.value)}
          >
            {f.label}
          </PillButton>
        ))}
      </div>

      <p className="mt-4 text-center text-sm text-ink-muted" aria-live="polite">
        <span className="font-semibold text-ink tabular-nums">{countLabel}</span>
        {isGoalKey(servicesFilter) ? (
          <>
            {" · "}
            <button
              type="button"
              onClick={() => setServicesFilter("all")}
              className="cursor-pointer font-semibold text-gold-deep underline underline-offset-4 transition-colors hover:text-navy"
            >
              Show all 13
            </button>
          </>
        ) : null}
      </p>

      <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((service) => (
            <ServiceCard key={service.id} service={service} onSelect={openService} />
          ))}

          {showMatcher ? (
            <GoalMatcher
              key="goal-matcher"
              active={isGoalKey(servicesFilter) ? servicesFilter : null}
              onPick={setServicesFilter}
            />
          ) : null}
        </AnimatePresence>
      </motion.ul>
    </Section>
  );
}

function GoalMatcher({ active, onPick }: { active: GoalKey | null; onPick: (filter: ServicesFilter) => void }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.34, ease: EASE_LUXURY }}
      className="sm:col-span-2 lg:col-span-2"
    >
      <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl border border-gold-bright/25 bg-[linear-gradient(135deg,#0B1F3A_0%,#061326_100%)] p-6 text-white shadow-[0_24px_50px_-28px_rgba(6,19,38,0.65)] sm:p-8">
        <div
          aria-hidden="true"
          className="gridlines-finance pointer-events-none absolute inset-0 opacity-40"
        />
        <div className="relative">
          <p className="text-[11px] font-semibold tracking-[0.2em] text-gold-bright uppercase">
            Not sure which fits?
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-[1.75rem]">
            Pick your goal. We filter to the matching products.
          </h3>
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3">
            {GOAL_ORDER.map((key) => (
              <PillButton
                key={key}
                selected={key === active}
                tone="dark-gold"
                size="md"
                onClick={() => onPick(key)}
                className="justify-start rounded-xl px-4 py-3 text-left"
              >
                {GOALS[key].label}
              </PillButton>
            ))}
          </div>
        </div>
      </div>
    </motion.li>
  );
}
