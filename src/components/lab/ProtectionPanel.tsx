"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { RangeField } from "@/components/lab/controls";
import { AnimatedNumber, Button, LabPanelLayout, SurfaceCard } from "@/components/ui";
import { CRORE, LAKH, formatCompactINR, healthCoverTier, termCoverRange } from "@/lib/formatINR";
import { SLIDER_GRADIENTS } from "@/lib/theme";

const RETIREMENT_AGE = 60;

/** Protection Check tab: recommended term life cover band, health tier, and existing-cover gap analysis. */
export function ProtectionPanel() {
  const { openService } = useApp();
  const [income, setIncome] = useState(12 * LAKH);
  const [age, setAge] = useState(32);
  const [dependents, setDependents] = useState(2);
  const [existingCover, setExistingCover] = useState(0);

  const term = termCoverRange(income);
  const gap = Math.max(0, term.min - existingCover);
  const health = healthCoverTier(dependents, income);
  const coverYears = Math.max(0, RETIREMENT_AGE - age);

  const scale = Math.max(term.max, existingCover, 1) * 1.1;
  const bandLeft = (term.min / scale) * 100;
  const bandWidth = ((term.max - term.min) / scale) * 100;
  const markerLeft = Math.min(100, (existingCover / scale) * 100);

  return (
    <LabPanelLayout
      controls={
        <>
          <RangeField
            label="Annual income"
            value={income}
            min={3 * LAKH}
            max={3 * CRORE}
            step={50_000}
            onChange={setIncome}
            unit="₹"
            format={formatCompactINR}
            colors={SLIDER_GRADIENTS.sapphire}
          />

          <RangeField
            label="Age"
            value={age}
            min={18}
            max={70}
            step={1}
            onChange={setAge}
            unit="yrs"
            format={(v) => `${v} yrs`}
            colors={SLIDER_GRADIENTS.teal}
          />

          <RangeField
            label="Dependents"
            value={dependents}
            min={0}
            max={6}
            step={1}
            onChange={setDependents}
            unit="people"
            format={(v) => `${v}`}
            colors={SLIDER_GRADIENTS.navy}
          />

          <RangeField
            label="Existing term cover"
            value={existingCover}
            min={0}
            max={5 * CRORE}
            step={1_00_000}
            onChange={setExistingCover}
            unit="₹"
            format={formatCompactINR}
            colors={SLIDER_GRADIENTS.emerald}
          />
        </>
      }
      results={
        <>
          <SurfaceCard variant="elevated" padding="md" className="rounded-3xl">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] text-sapphire-deep uppercase">
                  Term life cover band
                </p>
                <p className="mt-1.5 font-display text-2xl font-bold text-navy tabular-nums">
                  <AnimatedNumber value={term.min} format={formatCompactINR} /> –{" "}
                  <AnimatedNumber value={term.max} format={formatCompactINR} />
                </p>
              </div>
              <p className="text-xs text-ink-muted">
                12x–15x income · cover till age {RETIREMENT_AGE}:{" "}
                <span className="font-semibold text-ink">{coverYears} yrs</span>
              </p>
            </div>

            <div
              className="relative mt-5 h-4"
              role="img"
              aria-label={`Recommended term cover ${formatCompactINR(term.min)} to ${formatCompactINR(term.max)}. Existing cover ${formatCompactINR(existingCover)}.`}
            >
              <div className="pointer-events-none absolute inset-0 rounded-full bg-surface-subtle" />
              <div
                className="absolute inset-y-0 rounded-full bg-[linear-gradient(90deg,#1E3A8A,#3B82F6)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }}
              />
              <div
                className="absolute -top-1.5 -bottom-1.5 w-1.5 rounded-full bg-navy ring-2 ring-white transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ left: `calc(${markerLeft}% - 3px)` }}
              />
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>
                Existing cover: <span className="font-semibold text-ink tabular-nums">{formatCompactINR(existingCover)}</span>
              </span>
              {gap > 0 ? (
                <span className="inline-flex items-center gap-1.5 font-semibold text-danger">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Gap of about {formatCompactINR(gap)}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-deep">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Meets the 12x minimum
                </span>
              )}
            </div>
          </SurfaceCard>

          <SurfaceCard variant="elevated" padding="md" className="rounded-3xl">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-teal-deep uppercase">Family health cover</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
              <div className="max-w-md">
                <p className="font-display text-xl font-bold text-navy">{health.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-muted">{health.note}</p>
              </div>
              <p className="font-display text-3xl font-bold text-navy tabular-nums">
                <AnimatedNumber value={health.cover} format={formatCompactINR} />
              </p>
            </div>
          </SurfaceCard>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline-light" onClick={() => openService("life-insurance")}>
              Enquire About Life Insurance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="outline-light" onClick={() => openService("health-insurance")}>
              Enquire About Health Insurance
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </>
      }
      disclaimer="Indicative only. Premiums and final cover depend on age, health and underwriting, and are confirmed during your call."
    />
  );
}
