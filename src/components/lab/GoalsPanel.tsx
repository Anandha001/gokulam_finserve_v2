"use client";

import { useState } from "react";
import { AlertTriangle, Armchair, ArrowRight, Crown, GraduationCap, Home, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { RangeField } from "@/components/lab/controls";
import { AnimatedNumber, Button, LabPanelLayout, MetricTile } from "@/components/ui";
import { CRORE, LAKH, formatCompactINR, formatINR, requiredLumpsum, requiredMonthlySIP } from "@/lib/formatINR";
import { SLIDER_GRADIENTS } from "@/lib/theme";

const GOAL_RATE = 12;
const WAIT_YEARS = 3;

interface GoalPreset {
  name: string;
  target: number;
  years: number;
  icon: LucideIcon;
}

const PRESETS: GoalPreset[] = [
  { name: "Home", target: 1.5 * CRORE, years: 10, icon: Home },
  { name: "Child Education", target: 40 * LAKH, years: 12, icon: GraduationCap },
  { name: "Retirement", target: 5 * CRORE, years: 20, icon: Armchair },
  { name: "Legacy", target: 10 * CRORE, years: 25, icon: Crown },
];

/** Goal Planner (id "goals"): computes monthly SIP or lumpsum needed plus the cost of delaying. */
export function GoalsPanel() {
  const { prefillContact, navigateTo } = useApp();
  const [index, setIndex] = useState(0);
  const [target, setTarget] = useState(PRESETS[0].target);
  const [years, setYears] = useState(PRESETS[0].years);
  const preset = PRESETS[index];

  const monthly = requiredMonthlySIP(target, GOAL_RATE, years);
  const lumpsum = requiredLumpsum(target, GOAL_RATE, years);
  const laterMonthly = requiredMonthlySIP(target, GOAL_RATE, Math.max(1, years - WAIT_YEARS));
  const extraPerMonth = Math.max(0, laterMonthly - monthly);

  function selectPreset(i: number) {
    setIndex(i);
    setTarget(PRESETS[i].target);
    setYears(PRESETS[i].years);
  }

  function discussGoal() {
    prefillContact({
      services: ["mutual-funds"],
      amountNote: `Goal: ${preset.name}, ${formatCompactINR(target)} in ${years} yrs, needs ${formatINR(Math.round(monthly))}/mo SIP`,
    });
    navigateTo("contact");
  }

  return (
    <LabPanelLayout
      controls={
        <>
          <div>
            <p className="mb-2.5 text-sm font-semibold text-ink">Select goal</p>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((p, i) => {
                const Icon = p.icon;
                const selected = i === index;
                return (
                  <button
                    key={p.name}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => selectPreset(i)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-all duration-200 ${
                      selected
                        ? "border-gold bg-gold-wash text-navy shadow-xs"
                        : "border-hairline bg-white text-ink hover:border-gold/60 hover:bg-canvas"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${selected ? "text-gold-deep" : "text-navy"}`}
                      aria-hidden="true"
                    />
                    {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          <RangeField
            label="Target amount"
            value={target}
            min={10 * LAKH}
            max={10 * CRORE}
            step={LAKH}
            onChange={setTarget}
            unit="₹"
            format={formatCompactINR}
            colors={SLIDER_GRADIENTS.gold}
          />

          <RangeField
            label="Years to goal"
            value={years}
            min={WAIT_YEARS + 1}
            max={30}
            step={1}
            onChange={setYears}
            unit="yrs"
            format={(v) => `${v} yrs`}
            colors={SLIDER_GRADIENTS.navy}
          />
        </>
      }
      results={
        <>
          <div className="grid gap-3 sm:grid-cols-2">
            <MetricTile
              tone="navy"
              label="Monthly SIP needed"
              valueClassName="text-3xl"
              value={<AnimatedNumber value={Math.round(monthly)} format={(n) => formatINR(Math.round(n))} />}
              subtext={`At ${GOAL_RATE}% p.a. for ${years} yrs`}
            />
            <MetricTile
              tone="emerald"
              label="Or one-time today"
              valueClassName="text-3xl"
              value={<AnimatedNumber value={Math.round(lumpsum)} format={(n) => formatINR(Math.round(n))} />}
              subtext="Lumpsum invested now"
            />
          </div>

          <div className="rounded-2xl border border-amber-jewel/35 bg-amber-wash p-5">
            <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-amber-deep uppercase">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Cost of delaying {WAIT_YEARS} yrs
            </p>
            <p className="mt-2 font-display text-3xl font-bold text-danger tabular-nums">
              +<AnimatedNumber value={Math.round(extraPerMonth)} format={(n) => formatINR(Math.round(n))} />
              <span className="text-base font-semibold text-ink-muted"> /mo</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink">
              Starting {WAIT_YEARS} years later for the same target date lifts the required SIP to{" "}
              <span className="font-semibold tabular-nums">{formatINR(Math.round(laterMonthly))}</span> per month.
            </p>
          </div>
        </>
      }
      disclaimer="Illustrative. Returns are not guaranteed and inflation is not included."
      action={
        <Button variant="primary" onClick={discussGoal}>
          Discuss This Plan
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      }
    />
  );
}
