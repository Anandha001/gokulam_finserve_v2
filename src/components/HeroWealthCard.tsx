"use client";

import { useMemo } from "react";
import { formatCompactINR, formatINR, formatMultiplier, simulateGrowth } from "@/lib/formatINR";

export const HERO_RATE = 12;
export const HERO_SIP_OPTIONS = [5_000, 15_000, 25_000, 50_000, 1_00_000] as const;
export const HERO_HORIZON_OPTIONS = [5, 10, 15, 20] as const;

interface HeroWealthCardProps {
  amount: number;
  years: number;
  onAmountChange: (amount: number) => void;
  onYearsChange: (years: number) => void;
  className?: string;
}

/** Warm Ivory "See Your Money Grow" card: quick-tap SIP and horizon pills with a live projection. */
export function HeroWealthCard({ amount, years, onAmountChange, onYearsChange, className = "" }: HeroWealthCardProps) {
  const growth = useMemo(
    () => simulateGrowth({ mode: "sip", amount, years, annualRate: HERO_RATE }),
    [amount, years],
  );

  const investedShare = growth.futureValue > 0 ? (growth.invested / growth.futureValue) * 100 : 0;
  const gainShare = 100 - investedShare;

  return (
    <div className={`rounded-3xl border border-hairline bg-ivory p-6 shadow-[0_30px_60px_-24px_rgba(44,7,18,0.45)] sm:p-8 ${className}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-gold-deep uppercase">Live projection</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-burgundy">See Your Money Grow</h3>
        </div>
        <span className="rounded-full bg-emerald-wash px-3 py-1 text-[11px] font-semibold text-emerald-jewel">
          {HERO_RATE}% p.a. illustrative
        </span>
      </div>

      <fieldset className="mt-6">
        <legend className="mb-2.5 text-xs font-semibold text-espresso-soft">Monthly SIP</legend>
        <div className="flex flex-wrap gap-2">
          {HERO_SIP_OPTIONS.map((option) => {
            const selected = option === amount;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => onAmountChange(option)}
                className={`rounded-full px-4 py-2 text-sm font-semibold tabular-nums transition-all duration-300 ${
                  selected
                    ? "bg-[linear-gradient(135deg,#D49B2A,#E8B84B)] text-wine shadow-[0_8px_20px_-8px_rgba(212,155,42,0.8)]"
                    : "border border-hairline bg-white text-espresso hover:border-gold hover:bg-gold-wash"
                }`}
              >
                {formatINR(option)}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="mb-2.5 text-xs font-semibold text-espresso-soft">Time horizon</legend>
        <div className="flex flex-wrap gap-2">
          {HERO_HORIZON_OPTIONS.map((option) => {
            const selected = option === years;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => onYearsChange(option)}
                className={`rounded-full px-4 py-2 text-sm font-semibold tabular-nums transition-all duration-300 ${
                  selected
                    ? "bg-burgundy text-cream shadow-[0_8px_20px_-8px_rgba(74,14,31,0.7)]"
                    : "border border-hairline bg-white text-espresso hover:border-burgundy/40 hover:bg-champagne"
                }`}
              >
                {option} Yrs
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7 rounded-2xl border border-hairline bg-white p-5">
        <p className="text-sm leading-relaxed text-espresso-soft">
          In <span className="font-semibold text-espresso tabular-nums">{years} years</span> at{" "}
          <span className="font-semibold text-espresso">{HERO_RATE}% p.a.</span>, your{" "}
          <span className="font-semibold text-espresso tabular-nums">{formatINR(amount)}/mo</span> could grow to
        </p>
        <p className="mt-2 font-display text-5xl leading-none font-bold text-burgundy tabular-nums sm:text-6xl">
          {formatCompactINR(growth.futureValue)}
        </p>

        <div className="mt-6">
          <div
            className="flex h-3 w-full overflow-hidden rounded-full bg-champagne"
            role="img"
            aria-label={`Total invested ${formatCompactINR(growth.invested)} and compounding gains ${formatCompactINR(Math.max(0, growth.gained))}`}
          >
            <div className="h-full bg-burgundy transition-all duration-500" style={{ width: `${investedShare}%` }} />
            <div className="h-full bg-emerald-jewel transition-all duration-500" style={{ width: `${gainShare}%` }} />
          </div>
          <div className="mt-3 flex items-start justify-between gap-3 text-sm">
            <div>
              <p className="flex items-center gap-2 text-xs text-espresso-soft">
                <span className="h-2 w-2 rounded-full bg-burgundy" /> Total Invested
              </p>
              <p className="mt-0.5 font-semibold text-espresso tabular-nums">{formatCompactINR(growth.invested)}</p>
            </div>
            <div className="text-right">
              <p className="flex items-center justify-end gap-2 text-xs text-espresso-soft">
                Compounding Gains <span className="h-2 w-2 rounded-full bg-emerald-jewel" />
              </p>
              <p className="mt-0.5 font-semibold text-emerald-jewel tabular-nums">
                {formatCompactINR(Math.max(0, growth.gained))}
              </p>
            </div>
          </div>
          <div className="mt-4 flex justify-center">
            <span className="rounded-full bg-[linear-gradient(135deg,#0E7A4D,#0F6B75)] px-4 py-1.5 text-xs font-semibold text-cream tabular-nums">
              {formatMultiplier(growth.multiplier)} Wealth Multiplier
            </span>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[11px] leading-relaxed text-espresso-soft">
        Illustrative projection for educational planning. Market-linked returns are not guaranteed.
      </p>
    </div>
  );
}
