"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { GrowthChart } from "@/components/charts/GrowthChart";
import { RangeField, Segmented } from "@/components/lab/controls";
import {
  AnimatedNumber,
  Button,
  EASE_LUXURY,
  LabPanelLayout,
  MetricTile,
  PillButton,
  SurfaceCard,
} from "@/components/ui";
import type { ServiceId } from "@/data/services";
import {
  CRORE,
  formatCompactINR,
  formatINR,
  formatMultiplier,
  simulateGrowth,
  type InvestmentMode,
} from "@/lib/formatINR";
import { SLIDER_GRADIENTS } from "@/lib/theme";

const SAVINGS_RATE = 3.5;

const MODE_OPTIONS: { value: InvestmentMode; label: string }[] = [
  { value: "sip", label: "SIP" },
  { value: "lumpsum", label: "Lumpsum" },
  { value: "stepup", label: "Step-Up +10%/yr" },
];

const MODE_LIMITS: Record<InvestmentMode, { min: number; max: number; step: number }> = {
  sip: { min: 500, max: 100_000, step: 500 },
  stepup: { min: 500, max: 100_000, step: 500 },
  lumpsum: { min: 10_000, max: CRORE, step: 10_000 },
};

const DEFAULT_AMOUNTS: Record<InvestmentMode, number> = {
  sip: 25_000,
  stepup: 25_000,
  lumpsum: 5_00_000,
};

const PRESETS: { label: string; rate: number }[] = [
  { label: "Corp FD/Bonds", rate: 8 },
  { label: "Hybrid MF", rate: 11 },
  { label: "Equity MF", rate: 13 },
  { label: "SIF/PMS/AIF", rate: 15 },
];

function suggestedServices(rate: number): ServiceId[] {
  if (rate <= 8) return ["corporate-fd", "bonds"];
  if (rate <= 13) return ["mutual-funds"];
  return ["sif", "pms", "aif"];
}

/** Future Wealth tab: mode, amount, horizon and expected return drive animated KPI tiles and growth chart. */
export function SimulatorPanel() {
  const { simSeed, prefillContact, navigateTo } = useApp();
  const [mode, setMode] = useState<InvestmentMode>("sip");
  const [amounts, setAmounts] = useState<Record<InvestmentMode, number>>(DEFAULT_AMOUNTS);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);
  const [showSavings, setShowSavings] = useState(false);
  const [appliedSeed, setAppliedSeed] = useState<number | null>(null);

  if (simSeed && simSeed.id !== appliedSeed) {
    const { id, mode: seedMode, amount: seedAmount, years: seedYears, rate: seedRate } = simSeed;
    const targetMode = seedMode ?? mode;
    setAppliedSeed(id);
    if (seedMode) setMode(seedMode);
    if (seedAmount !== undefined) setAmounts((a) => ({ ...a, [targetMode]: seedAmount }));
    if (seedYears !== undefined) setYears(seedYears);
    if (seedRate !== undefined) setRate(seedRate);
  }

  const limits = MODE_LIMITS[mode];
  const amount = amounts[mode];
  const setAmount = (value: number) => setAmounts((a) => ({ ...a, [mode]: value }));

  const growth = simulateGrowth({ mode, amount, years, annualRate: rate });
  const savings = simulateGrowth({ mode, amount, years, annualRate: SAVINGS_RATE });
  const extra = Math.max(0, growth.futureValue - savings.futureValue);

  const planLabel =
    mode === "lumpsum"
      ? `${formatINR(amount)} lumpsum for ${years} yrs`
      : `${formatINR(amount)}/mo ${mode === "stepup" ? "step-up SIP" : "SIP"} for ${years} yrs`;

  function discussPlan() {
    prefillContact({
      services: suggestedServices(rate),
      amountNote: `Interested in ${planLabel} targeting ${formatCompactINR(growth.futureValue)}`,
    });
    navigateTo("contact");
  }

  return (
    <LabPanelLayout
      controls={
        <>
          <div>
            <p className="mb-2.5 text-sm font-semibold text-ink">Investment style</p>
            <Segmented options={MODE_OPTIONS} value={mode} onChange={setMode} label="Investment style" />
          </div>

          <RangeField
            label={mode === "lumpsum" ? "One-time amount" : "Monthly amount"}
            value={amount}
            min={limits.min}
            max={limits.max}
            step={limits.step}
            onChange={setAmount}
            unit="₹"
            format={formatCompactINR}
            colors={SLIDER_GRADIENTS.gold}
          />

          <RangeField
            label="Time horizon"
            value={years}
            min={1}
            max={30}
            step={1}
            onChange={setYears}
            unit="yrs"
            format={(v) => `${v} yrs`}
            colors={SLIDER_GRADIENTS.navy}
          />

          <RangeField
            label="Expected return"
            value={rate}
            min={6}
            max={20}
            step={0.5}
            onChange={setRate}
            unit="% p.a."
            format={(v) => `${v}%`}
            colors={SLIDER_GRADIENTS.emerald}
          />

          <div>
            <p className="mb-2.5 text-sm font-semibold text-ink">Strategy presets</p>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <PillButton
                  key={preset.label}
                  selected={preset.rate === rate}
                  tone="emerald"
                  onClick={() => setRate(preset.rate)}
                  className="px-3.5 py-2"
                >
                  {preset.label} {preset.rate}%
                </PillButton>
              ))}
            </div>
          </div>
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-3">
            <MetricTile
              tone="navy"
              label="Invested"
              value={<AnimatedNumber value={growth.invested} format={formatCompactINR} />}
            />
            <MetricTile
              tone="emerald"
              label="Projected value"
              value={<AnimatedNumber value={growth.futureValue} format={formatCompactINR} />}
              subtext={
                <span className="tabular-nums">
                  <AnimatedNumber value={growth.multiplier} format={formatMultiplier} /> multiplier
                </span>
              }
            />
            <MetricTile
              tone="gold"
              label="Wealth gained"
              value={<AnimatedNumber value={Math.max(0, growth.gained)} format={formatCompactINR} />}
            />
          </div>

          <SurfaceCard variant="elevated" padding="md" className="rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-lg font-bold text-navy">Growth over {years} years</p>
              <PillButton
                selected={showSavings}
                tone="emerald"
                onClick={() => setShowSavings((v) => !v)}
                className="px-3.5 py-1.5"
              >
                {showSavings ? "Hide" : "Compare vs."} Savings Bank (3.5%)
              </PillButton>
            </div>

            <div className="mt-4">
              <GrowthChart
                points={growth.points}
                comparison={showSavings ? { label: "Savings Bank (3.5%)", points: savings.points } : undefined}
              />
            </div>

            <AnimatePresence>
              {showSavings ? (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: EASE_LUXURY }}
                  className="mt-4 overflow-hidden rounded-xl border border-emerald/20 bg-emerald-wash px-4 py-3 text-sm leading-relaxed text-emerald-deep"
                >
                  At {rate}% p.a., disciplined compounding could add{" "}
                  <span className="font-semibold tabular-nums">{formatCompactINR(extra)}</span> extra wealth versus a
                  3.5% savings account.
                </motion.p>
              ) : null}
            </AnimatePresence>
          </SurfaceCard>
        </>
      }
      disclaimer={
        <>
          Illustrative: {rate}% p.a., compounded monthly
          {mode === "stepup" ? ", with a 10% yearly step-up" : ""}. Returns are not guaranteed.
        </>
      }
      action={
        <Button variant="primary" onClick={discussPlan}>
          Discuss This Plan
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      }
    />
  );
}
