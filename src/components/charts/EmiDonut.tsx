"use client";

import { formatINR, formatPercent } from "@/lib/formatINR";

const SIZE = 200;
const CENTER = SIZE / 2;
const RADIUS = 80;
const STROKE = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

interface EmiDonutProps {
  principal: number;
  totalInterest: number;
  emi: number;
  className?: string;
}

/**
 * Principal vs interest split for a loan, drawn as two SVG arcs starting at 12 o'clock.
 * The totals sit in the legend below the ring, so screen readers get the numbers as text.
 */
export function EmiDonut({ principal, totalInterest, emi, className = "" }: EmiDonutProps) {
  const total = Math.max(1, principal + totalInterest);
  const principalShare = principal / total;
  const principalLen = principalShare * CIRCUMFERENCE;
  const interestLen = CIRCUMFERENCE - principalLen;

  const principalPct = formatPercent(principalShare * 100, 0);
  const interestPct = formatPercent((1 - principalShare) * 100, 0);

  return (
    <div className={`flex flex-col items-center gap-6 sm:flex-row sm:items-center ${className}`}>
      <div className="relative shrink-0">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="h-52 w-52 -rotate-90"
          role="img"
          aria-label={`Loan split: ${principalPct} principal, ${interestPct} interest`}
        >
          <circle cx={CENTER} cy={CENTER} r={RADIUS} fill="none" stroke="#F4ECE0" strokeWidth={STROKE} />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="#4A0E1F"
            strokeWidth={STROKE}
            strokeDasharray={`${principalLen} ${CIRCUMFERENCE - principalLen}`}
            strokeDashoffset={0}
            className="transition-[stroke-dasharray] duration-700"
          />
          <circle
            cx={CENTER}
            cy={CENTER}
            r={RADIUS}
            fill="none"
            stroke="#D49B2A"
            strokeWidth={STROKE}
            strokeDasharray={`${interestLen} ${CIRCUMFERENCE - interestLen}`}
            strokeDashoffset={-principalLen}
            className="transition-[stroke-dasharray] duration-700"
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <p className="text-[11px] font-semibold tracking-[0.16em] text-espresso-soft uppercase">Monthly EMI</p>
          <p className="mt-1 font-display text-2xl font-bold text-burgundy tabular-nums">{formatINR(emi)}</p>
        </div>
      </div>

      <ul className="w-full max-w-xs space-y-3 text-sm">
        <li className="flex items-start justify-between gap-4 rounded-xl border border-hairline bg-white p-3.5">
          <span className="flex items-center gap-2 text-espresso-soft">
            <span className="h-3 w-3 rounded-full bg-burgundy" aria-hidden="true" /> Principal ({principalPct})
          </span>
          <span className="font-semibold text-espresso tabular-nums">{formatINR(principal)}</span>
        </li>
        <li className="flex items-start justify-between gap-4 rounded-xl border border-hairline bg-white p-3.5">
          <span className="flex items-center gap-2 text-espresso-soft">
            <span className="h-3 w-3 rounded-full bg-gold" aria-hidden="true" /> Interest ({interestPct})
          </span>
          <span className="font-semibold text-amber-jewel tabular-nums">{formatINR(totalInterest)}</span>
        </li>
      </ul>
    </div>
  );
}
