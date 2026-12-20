"use client";

import { useMemo } from "react";
import { ArrowRight } from "lucide-react";
import { AnimatedNumber, Badge, Button, PillButton } from "@/components/ui";
import { formatCompactINR, formatINR, formatMultiplier, simulateGrowth } from "@/lib/formatINR";

export const HERO_RATE = 12;
export const HERO_SIP_OPTIONS = [
  { value: 5_000, label: "₹5K" },
  { value: 15_000, label: "₹15K" },
  { value: 25_000, label: "₹25K" },
  { value: 50_000, label: "₹50K" },
  { value: 1_00_000, label: "₹1L" },
] as const;
export const HERO_HORIZON_OPTIONS = [5, 10, 15, 20] as const;

interface HeroWealthCardProps {
  amount: number;
  years: number;
  onAmountChange: (amount: number) => void;
  onYearsChange: (years: number) => void;
  /** Sends the current SIP and horizon into the full Wealth Lab. */
  onCustomize: () => void;
  className?: string;
}

/** Quick Future Wealth calculator seamlessly docked beneath the hero photograph. */
export function HeroWealthCard({
  amount,
  years,
  onAmountChange,
  onYearsChange,
  onCustomize,
  className = "",
}: HeroWealthCardProps) {
  const growth = useMemo(
    () => simulateGrowth({ mode: "sip", amount, years, annualRate: HERO_RATE }),
    [amount, years],
  );

  const investedShare = growth.futureValue > 0 ? (growth.invested / growth.futureValue) * 100 : 0;
  const gainShare = 100 - investedShare;

  return (
    <div className={`bg-white px-6 pt-5 pb-6 text-ink sm:px-7 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-bold text-navy">Quick Future Wealth</h2>
        <Badge variant="emerald">{HERO_RATE}% p.a. illustrative</Badge>
      </div>

      <div className="mt-5 grid gap-4">
        <fieldset>
          <legend className="mb-2 text-xs font-semibold tracking-wide text-ink-muted">Monthly SIP</legend>
          <div className="flex flex-wrap gap-2">
            {HERO_SIP_OPTIONS.map((option) => (
              <PillButton
                key={option.value}
                selected={option.value === amount}
                tone="gold"
                size="sm"
                onClick={() => onAmountChange(option.value)}
                className="px-3.5 py-1.5 text-sm"
              >
                {option.label}
              </PillButton>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold tracking-wide text-ink-muted">Time horizon</legend>
          <div className="flex flex-wrap gap-2">
            {HERO_HORIZON_OPTIONS.map((option) => (
              <PillButton
                key={option}
                selected={option === years}
                tone="navy"
                size="sm"
                onClick={() => onYearsChange(option)}
                className="px-3.5 py-1.5 text-sm"
              >
                {option} Yr
              </PillButton>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="mt-5 rounded-2xl border border-hairline bg-canvas p-5">
        <p className="text-sm leading-relaxed text-ink-muted">
          <span className="font-semibold text-ink tabular-nums">{formatINR(amount)}/mo</span> for{" "}
          <span className="font-semibold text-ink tabular-nums">{years} yrs</span> could grow to
        </p>
        <p className="mt-1.5 font-display text-4xl leading-none font-bold text-navy tabular-nums sm:text-5xl">
          <AnimatedNumber value={growth.futureValue} format={formatCompactINR} />
        </p>

        <div
          className="mt-5 flex h-2.5 w-full overflow-hidden rounded-full bg-surface-subtle"
          role="img"
          aria-label={`Total invested ${formatCompactINR(growth.invested)} and compounding gains ${formatCompactINR(Math.max(0, growth.gained))}`}
        >
          <div
            className="h-full bg-navy transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${investedShare}%` }}
          />
          <div
            className="h-full bg-emerald transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${gainShare}%` }}
          />
        </div>

        <div className="mt-3 flex items-start justify-between gap-3 text-sm">
          <div>
            <p className="flex items-center gap-2 text-xs text-ink-muted">
              <span className="h-2 w-2 rounded-full bg-navy" aria-hidden="true" /> Invested
            </p>
            <p className="mt-0.5 font-semibold text-ink tabular-nums">
              <AnimatedNumber value={growth.invested} format={formatCompactINR} />
            </p>
          </div>
          <div className="text-right">
            <p className="flex items-center justify-end gap-2 text-xs text-ink-muted">
              Gain <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" />
            </p>
            <p className="mt-0.5 font-semibold text-emerald-deep tabular-nums">
              <AnimatedNumber value={Math.max(0, growth.gained)} format={formatCompactINR} />
            </p>
          </div>
        </div>

        <p className="mt-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(135deg,#057A55,#0F766E)] px-3.5 py-1 text-xs font-semibold text-white tabular-nums shadow-xs">
            <AnimatedNumber value={growth.multiplier} format={formatMultiplier} /> Wealth Multiplier
          </span>
        </p>
      </div>

      <Button variant="primary" fullWidth onClick={onCustomize} className="mt-5">
        Customize in Full Lab
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
      <p className="mt-3 text-center text-[11px] leading-relaxed text-ink-muted">
        Illustrative only. Market-linked returns are not guaranteed.
      </p>
    </div>
  );
}
