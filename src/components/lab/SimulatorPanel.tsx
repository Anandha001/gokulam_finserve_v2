"use client";

import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { GrowthChart } from "@/components/charts/GrowthChart";
import { RangeField, Segmented } from "@/components/lab/controls";
import { BTN_GOLD } from "@/components/ui";
import type { ServiceId } from "@/data/services";
import { CRORE, formatCompactINR, formatINR, formatMultiplier, simulateGrowth, type InvestmentMode } from "@/lib/formatINR";

const SAVINGS_RATE = 3.5;

const MODE_OPTIONS: { value: InvestmentMode; label: string }[] = [
  { value: "sip", label: "Monthly SIP" },
  { value: "lumpsum", label: "One-Time Lumpsum" },
  { value: "stepup", label: "Step-Up SIP +10%/yr" },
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

/** Quick return presets. Each one suggests the matching services in the consultation form. */
const PRESETS: { label: string; rate: number }[] = [
  { label: "Corporate FD / Bonds", rate: 8 },
  { label: "Balanced MF", rate: 11 },
  { label: "Equity MF", rate: 13 },
  { label: "SIF / PMS / AIF", rate: 15 },
];

function suggestedServices(rate: number): ServiceId[] {
  if (rate <= 8) return ["corporate-fd", "bonds"];
  if (rate <= 13) return ["mutual-funds"];
  return ["sif", "pms", "aif"];
}

/** Future Wealth Simulator: mode, amount, horizon and return sliders feed the growth chart and KPI cards. */
export function SimulatorPanel() {
  const { simSeed, prefillContact, navigateTo } = useApp();
  const [mode, setMode] = useState<InvestmentMode>("sip");
  const [amounts, setAmounts] = useState<Record<InvestmentMode, number>>(DEFAULT_AMOUNTS);
  const [years, setYears] = useState(15);
  const [rate, setRate] = useState(12);
  const [showSavings, setShowSavings] = useState(false);
  const [appliedSeed, setAppliedSeed] = useState<number | null>(null);

  // Apply values sent from the hero card once per seed. Setting state during render avoids an extra effect pass.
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
  const modeLabel = MODE_OPTIONS.find((o) => o.value === mode)?.label ?? "";

  function planWithAdvisor() {
    prefillContact({
      services: suggestedServices(rate),
      amountNote: `${modeLabel}: ${formatINR(amount)}${mode === "lumpsum" ? "" : " per month"} for ${years} years at ${rate}% p.a.`,
    });
    navigateTo("contact");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-7 rounded-3xl border border-hairline bg-white p-6 sm:p-7 lg:col-span-5">
        <div>
          <p className="mb-3 text-sm font-semibold text-espresso">Investment style</p>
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
          format={(v) => formatCompactINR(v)}
          colors={["#B8821D", "#E8B84B"]}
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
          colors={["#4A0E1F", "#8B2A4A"]}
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
          colors={["#0E7A4D", "#2BB37A"]}
        />

        <div>
          <p className="mb-3 text-sm font-semibold text-espresso">Quick presets</p>
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => {
              const selected = preset.rate === rate;
              return (
                <button
                  key={preset.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setRate(preset.rate)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-300 ${
                    selected
                      ? "bg-emerald-jewel text-cream shadow-[0_8px_18px_-10px_rgba(14,122,77,0.9)]"
                      : "border border-hairline bg-white text-espresso hover:border-emerald-jewel/50 hover:bg-emerald-wash"
                  }`}
                >
                  {preset.label} · {preset.rate}%
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-6 lg:col-span-7">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-burgundy p-5 text-cream">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-blush uppercase">Total Invested</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums">{formatCompactINR(growth.invested)}</p>
          </div>
          <div className="rounded-2xl bg-[linear-gradient(135deg,#0E7A4D,#0F6B75)] p-5 text-cream">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-wash uppercase">Projected Value</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums">{formatCompactINR(growth.futureValue)}</p>
            <p className="mt-1 text-xs font-semibold text-gold-bright tabular-nums">
              {formatMultiplier(growth.multiplier)} multiplier!
            </p>
          </div>
          <div className="rounded-2xl bg-[linear-gradient(135deg,#D49B2A,#E8B84B)] p-5 text-wine">
            <p className="text-[11px] font-semibold tracking-[0.16em] uppercase">Wealth Gained</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums">{formatCompactINR(Math.max(0, growth.gained))}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-hairline bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-lg font-bold text-burgundy">Growth over {years} years</p>
            <button
              type="button"
              aria-pressed={showSavings}
              onClick={() => setShowSavings((v) => !v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-300 ${
                showSavings
                  ? "bg-emerald-wash text-emerald-jewel ring-1 ring-emerald-jewel/40"
                  : "border border-hairline text-espresso-soft hover:border-burgundy/40"
              }`}
            >
              {showSavings ? "Hide" : "Compare with"} 3.5% savings account
            </button>
          </div>

          <div className="mt-5">
            <GrowthChart
              points={growth.points}
              comparison={showSavings ? { label: "Savings account (3.5%)", points: savings.points } : undefined}
            />
          </div>

          {showSavings ? (
            <p className="mt-5 rounded-xl bg-emerald-wash px-4 py-3 text-sm leading-relaxed text-emerald-jewel">
              Compounding at {rate}% could add <span className="font-semibold tabular-nums">{formatCompactINR(extra)}</span>{" "}
              extra wealth versus a 3.5% savings account.
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-xs leading-relaxed text-espresso-soft">
            Illustrative only: assumes {rate}% p.a. compounded monthly{mode === "stepup" ? " with a 10% yearly step-up" : ""}.
            Market returns are not guaranteed.
          </p>
          <button type="button" onClick={planWithAdvisor} className={`${BTN_GOLD} shrink-0`}>
            Plan This Amount With an Advisor →
          </button>
        </div>
      </div>
    </div>
  );
}
