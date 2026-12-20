"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { SafeImage } from "@/components/SafeImage";
import { Segmented } from "@/components/lab/controls";
import { Button, EASE_LUXURY, Reveal, Section, SectionHeader } from "@/components/ui";
import { PILLARS, SERVICES, type PillarId, type Service } from "@/data/services";

type View = "investments" | "insurance-loans";

const PILLAR_IN_VIEW: Record<View, PillarId[]> = {
  investments: ["wealth", "fixed"],
  "insurance-loans": ["protection", "credit"],
};

const countIn = (view: View) => SERVICES.filter((s) => PILLAR_IN_VIEW[view].includes(s.pillar)).length;

const VIEW_OPTIONS: { value: View; label: string }[] = [
  { value: "investments", label: `Investments (${countIn("investments")})` },
  { value: "insurance-loans", label: `Insurance & Loans (${countIn("insurance-loans")})` },
];

const STEPS = [
  {
    no: "01",
    title: "Audit Goals & Risk",
    body: "Map your timeline, monthly cash flow, existing policies, and comfort with volatility.",
  },
  {
    no: "02",
    title: "Multi-AMC / Insurer Shortlist",
    body: "Compare options across fund houses, AAA bond issuers, insurers, and lenders side by side.",
  },
  {
    no: "03",
    title: "Execution, Rebalancing & Claims",
    body: "Seamless onboarding, annual portfolio reviews, and dedicated claim assistance when it matters.",
  },
];

/**
 * Compare section (id "compare"). Scannable product matrix paired with a luxury
 * Deep Oxford Navy proof strip featuring finance-palette imagery and 3-step process.
 */
export function CompareSection() {
  const { openService } = useApp();
  const [view, setView] = useState<View>("investments");

  const rows: Service[] = SERVICES.filter((s) => PILLAR_IN_VIEW[view].includes(s.pillar));

  return (
    <Section id="compare" ariaLabel="Compare financial options" tone="canvas">
      <SectionHeader
        eyebrow="Compare Options"
        title={
          <>
            Compare <span className="gold-text">investment</span> and credit options
          </>
        }
        subtitle="Typical entry tickets, risk profile, liquidity and ideal horizons side by side. Select any row for full details."
      />

      <div className="mt-10 flex justify-center">
        <Segmented options={VIEW_OPTIONS} value={view} onChange={setView} label="Comparison view" />
      </div>

      {/* relative keeps the sr-only caption inside the horizontal scroll container on mobile. */}
      <div className="relative mt-6 overflow-x-auto rounded-2xl border border-hairline bg-white shadow-[0_8px_30px_-16px_rgba(11,31,58,0.12)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <caption className="sr-only">Product comparison: typical ticket, risk, liquidity and horizon</caption>
          <thead className="bg-surface-subtle text-[11px] font-semibold tracking-[0.14em] text-ink-muted uppercase">
            <tr>
              <th scope="col" className="px-5 py-4">Product</th>
              <th scope="col" className="px-5 py-4">Typical min. ticket</th>
              <th scope="col" className="px-5 py-4">Risk profile</th>
              <th scope="col" className="px-5 py-4">Liquidity</th>
              <th scope="col" className="px-5 py-4">Ideal horizon</th>
              <th scope="col" className="px-5 py-4">
                <span className="sr-only">Action</span>
              </th>
            </tr>
          </thead>
          <AnimatePresence mode="wait">
            <motion.tbody
              key={view}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_LUXURY }}
            >
              {rows.map((service) => {
                const pillar = PILLARS[service.pillar];
                return (
                  <tr
                    key={service.id}
                    onClick={() => openService(service.id)}
                    className="group cursor-pointer border-t border-hairline transition-colors duration-200 hover:bg-navy-wash/60"
                  >
                    <th scope="row" className="px-5 py-4 font-semibold text-navy">
                      <span className="flex items-center gap-3">
                        <span
                          className="h-6 w-1 shrink-0 rounded-full transition-transform duration-200 group-hover:scale-y-125"
                          style={{ backgroundColor: pillar.color }}
                          aria-hidden="true"
                        />
                        {service.name}
                      </span>
                    </th>
                    <td className="px-5 py-4 font-medium text-ink tabular-nums">{service.compare.minTicket}</td>
                    <td className="px-5 py-4 text-ink-muted">{service.compare.risk}</td>
                    <td className="px-5 py-4 text-ink-muted">{service.compare.liquidity}</td>
                    <td className="px-5 py-4 text-ink-muted">{service.compare.horizon}</td>
                    <td className="px-5 py-4 text-right">
                      <Button
                        variant="outline-light"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          openService(service.id);
                        }}
                      >
                        Details
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </motion.tbody>
          </AnimatePresence>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-ink-muted">
        Indicative figures for comparison. Minimum tickets, rates and lock-ins vary by provider and market. Confirm
        before you invest.
      </p>

      <Reveal className="mt-14">
        <div className="grid overflow-hidden rounded-3xl border border-gold-bright/20 bg-[linear-gradient(155deg,#102A4C_0%,#0B1F3A_55%,#061326_100%)] text-white shadow-[0_32px_70px_-32px_rgba(6,19,38,0.65)] lg:grid-cols-2">
          <div className="grid min-h-72 grid-cols-2 gap-px bg-gold-bright/25">
            <figure className="relative min-h-72 overflow-hidden bg-navy-deep">
              <SafeImage
                src="/images/family-legacy.png"
                alt="Multi-generational Indian family in cream, slate blue and navy attire browsing a photo album in a sunlit living room"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                fallback={<ImageFallback label="Family legacy" />}
              />
            </figure>
            <figure className="relative min-h-72 overflow-hidden bg-navy-deep">
              <SafeImage
                src="/images/wealth-strategy.png"
                alt="Ascending brushed bullion gold and frosted architectural glass bars resting on white Carrara marble against a deep Oxford navy backdrop"
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
                fallback={<ImageFallback label="Wealth strategy" />}
              />
            </figure>
          </div>

          <ol className="flex flex-col justify-center gap-7 p-6 sm:p-9 lg:p-11">
            {STEPS.map((step) => (
              <li key={step.no} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold-bright/35 bg-gold-bright/10 font-display text-lg font-bold text-gold-bright tabular-nums">
                  {step.no}
                </span>
                <div>
                  <p className="font-display text-lg font-bold text-white">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>
    </Section>
  );
}

function ImageFallback({ label }: { label: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,#14325B,#061326)] p-3 text-center">
      <p className="font-display text-xs font-bold tracking-[0.12em] text-gold-bright uppercase">{label}</p>
    </div>
  );
}
