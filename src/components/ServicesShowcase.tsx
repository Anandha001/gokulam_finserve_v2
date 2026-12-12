"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { CONTAINER, SectionTitle } from "@/components/ui";
import { PILLAR_ORDER, PILLARS, SERVICES, servicesInPillar, type PillarId, type Service } from "@/data/services";

type Filter = "all" | PillarId;

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All 13" },
  ...PILLAR_ORDER.map((id) => ({
    value: id,
    label: `${PILLARS[id].filterLabel} (${servicesInPillar(id).length})`,
  })),
];

/** The 13 services (id "services"). Pillar filter plus a card grid that opens the service drawer. */
export function ServicesShowcase() {
  const { openService } = useApp();
  const [filter, setFilter] = useState<Filter>("all");

  const visible: Service[] = filter === "all" ? SERVICES : servicesInPillar(filter);

  return (
    <section id="services" aria-label="Our 13 services" className="scroll-mt-24 bg-champagne py-20 sm:py-28">
      <div className={CONTAINER}>
        <SectionTitle
          eyebrow="13 Financial Solutions"
          title={
            <>
              One partner for <span className="gold-text">every</span> financial need
            </>
          }
          subtitle="Four pillars, thirteen products. Filter by pillar, then open any service to see what it covers and who it suits."
        />

        <div role="group" aria-label="Filter services by pillar" className="mt-12 flex flex-wrap justify-center gap-2.5">
          {FILTERS.map((f) => {
            const selected = f.value === filter;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(f.value)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  selected
                    ? "bg-burgundy text-cream shadow-[0_10px_22px_-12px_rgba(74,14,31,0.9)]"
                    : "border border-hairline bg-white text-espresso hover:border-burgundy/40"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-espresso-soft" aria-live="polite">
          Showing <span className="font-semibold text-espresso tabular-nums">{visible.length}</span> of {SERVICES.length} services
        </p>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((service) => {
            const pillar = PILLARS[service.pillar];
            const Icon = service.icon;
            return (
              <li key={service.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-hairline bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <div className="h-1 w-full" style={{ backgroundColor: pillar.color }} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-xl"
                        style={{ backgroundColor: pillar.tint, color: pillar.ink }}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span
                        className="rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase"
                        style={{ backgroundColor: pillar.tint, color: pillar.ink }}
                      >
                        {pillar.filterLabel}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl leading-snug font-bold text-burgundy">{service.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-espresso-soft">{service.summary}</p>

                    <p className="mt-4 inline-flex w-fit items-center rounded-full bg-gold-wash px-3 py-1 text-xs font-semibold text-gold-deep">
                      {service.highlight}
                    </p>

                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => openService(service.id)}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy transition-colors duration-300 hover:text-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
                      >
                        View Benefits
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                        <span className="sr-only">: {service.name}</span>
                      </button>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
