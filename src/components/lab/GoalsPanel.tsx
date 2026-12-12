"use client";

import { useState } from "react";
import { Armchair, Crown, GraduationCap, Home, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { RangeField } from "@/components/lab/controls";
import { BTN_GOLD } from "@/components/ui";
import { CRORE, LAKH, formatCompactINR, formatINR, requiredLumpsum, requiredMonthlySIP } from "@/lib/formatINR";

const GOAL_RATE = 12;
const WAIT_YEARS = 3;

interface Goal {
  name: string;
  target: number;
  years: number;
  icon: LucideIcon;
  blurb: string;
}

const GOALS: Goal[] = [
  { name: "Dream Home", target: 1.5 * CRORE, years: 10, icon: Home, blurb: "Buy the home with invested money, not just a loan." },
  { name: "Child's Higher Education", target: 40 * LAKH, years: 12, icon: GraduationCap, blurb: "Fund a degree in India or abroad without a last-minute scramble." },
  { name: "Early Retirement", target: 5 * CRORE, years: 20, icon: Armchair, blurb: "Step back from full-time work on your own schedule." },
  { name: "Generational Legacy", target: 10 * CRORE, years: 25, icon: Crown, blurb: "Build a lasting asset base for the next generation." },
];

/** Life-Goal Planner: pick a goal, see the monthly SIP or lumpsum it needs, and the cost of waiting. */
export function GoalsPanel() {
  const { prefillContact, navigateTo } = useApp();
  const [index, setIndex] = useState(0);
  const [years, setYears] = useState(GOALS[0].years);
  const goal = GOALS[index];

  const monthly = requiredMonthlySIP(goal.target, GOAL_RATE, years);
  const lumpsum = requiredLumpsum(goal.target, GOAL_RATE, years);
  const laterMonthly = requiredMonthlySIP(goal.target, GOAL_RATE, Math.max(1, years - WAIT_YEARS));
  const extraPerMonth = Math.max(0, laterMonthly - monthly);
  const extraPct = monthly > 0 ? (extraPerMonth / monthly) * 100 : 0;

  function selectGoal(i: number) {
    setIndex(i);
    setYears(GOALS[i].years);
  }

  function planGoal() {
    prefillContact({
      services: ["mutual-funds"],
      amountNote: `${goal.name}: target ${formatCompactINR(goal.target)} in ${years} years at ${GOAL_RATE}% p.a.`,
    });
    navigateTo("contact");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="mb-4 text-sm font-semibold text-espresso">Choose a life goal</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {GOALS.map((g, i) => {
            const Icon = g.icon;
            const selected = i === index;
            return (
              <button
                key={g.name}
                type="button"
                aria-pressed={selected}
                onClick={() => selectGoal(i)}
                className={`group rounded-2xl border p-5 text-left transition-all duration-300 ${
                  selected
                    ? "border-gold bg-gold-wash shadow-[0_14px_30px_-18px_rgba(184,130,29,0.8)]"
                    : "border-hairline bg-white hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md"
                }`}
              >
                <span
                  className={`grid h-10 w-10 place-items-center rounded-xl ${
                    selected ? "bg-burgundy text-gold-bright" : "bg-champagne text-burgundy"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-burgundy">{g.name}</p>
                <p className="mt-1 text-xs text-espresso-soft tabular-nums">
                  {formatCompactINR(g.target)} · {g.years} yrs
                </p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6 rounded-3xl border border-hairline bg-white p-6 sm:p-7 lg:col-span-7">
        <div>
          <p className="text-xs font-semibold tracking-[0.16em] text-gold-deep uppercase">Selected goal</p>
          <h3 className="mt-1 font-display text-2xl font-bold text-burgundy">{goal.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-espresso-soft">{goal.blurb}</p>
        </div>

        <RangeField
          label="Years to goal"
          value={years}
          min={WAIT_YEARS + 1}
          max={30}
          step={1}
          onChange={setYears}
          unit="yrs"
          format={(v) => `${v} yrs`}
          colors={["#4A0E1F", "#8B2A4A"]}
        />

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-burgundy p-5 text-cream">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-blush uppercase">Monthly SIP needed</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums">{formatINR(Math.round(monthly))}</p>
            <p className="mt-1 text-xs text-blush">At {GOAL_RATE}% p.a. for {years} years</p>
          </div>
          <div className="rounded-2xl bg-[linear-gradient(135deg,#0E7A4D,#0F6B75)] p-5 text-cream">
            <p className="text-[11px] font-semibold tracking-[0.16em] text-emerald-wash uppercase">Or one-time today</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums">{formatINR(Math.round(lumpsum))}</p>
            <p className="mt-1 text-xs text-emerald-wash">Lumpsum invested now</p>
          </div>
        </div>

        <div className="rounded-2xl border border-amber-jewel/30 bg-amber-wash p-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-amber-jewel uppercase">Cost of waiting {WAIT_YEARS} years</p>
          <p className="mt-2 text-sm leading-relaxed text-espresso">
            Starting {WAIT_YEARS} years later, for the same target date, lifts your monthly SIP to{" "}
            <span className="font-semibold tabular-nums">{formatINR(Math.round(laterMonthly))}</span>. That is{" "}
            <span className="font-semibold text-crimson-jewel tabular-nums">
              {formatINR(Math.round(extraPerMonth))} more every month
            </span>{" "}
            ({Math.round(extraPct)}% higher).
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-sm text-xs leading-relaxed text-espresso-soft">
            Illustrative planning figures. Returns are not guaranteed and inflation is not included.
          </p>
          <button type="button" onClick={planGoal} className={`${BTN_GOLD} shrink-0`}>
            Plan This Goal With an Advisor →
          </button>
        </div>
      </div>
    </div>
  );
}
