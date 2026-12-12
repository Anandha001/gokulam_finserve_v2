"use client";

import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { EmiDonut } from "@/components/charts/EmiDonut";
import { RangeField, Segmented } from "@/components/lab/controls";
import { BTN_GOLD } from "@/components/ui";
import type { ServiceId } from "@/data/services";
import { CRORE, LAKH, formatCompactINR, formatINR, loanSummary, prepaymentSavings } from "@/lib/formatINR";

type LoanType = "home" | "personal";

interface LoanInputs {
  principal: number;
  rate: number;
  years: number;
}

const LOAN_TYPE_OPTIONS: { value: LoanType; label: string }[] = [
  { value: "home", label: "Home Loan" },
  { value: "personal", label: "Personal Loan" },
];

const LOAN_DEFAULTS: Record<LoanType, LoanInputs> = {
  home: { principal: 50 * LAKH, rate: 8.5, years: 20 },
  personal: { principal: 5 * LAKH, rate: 12, years: 5 },
};

const LOAN_LIMITS: Record<LoanType, { principal: [number, number]; rateMax: number; yearsMax: number; service: ServiceId; label: string }> = {
  home: { principal: [5 * LAKH, 5 * CRORE], rateMax: 14, yearsMax: 30, service: "home-loan", label: "Home loan" },
  personal: { principal: [50_000, 50 * LAKH], rateMax: 24, yearsMax: 7, service: "personal-loan", label: "Personal loan" },
};

function formatTenure(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  if (years === 0) return `${rest} months`;
  if (rest === 0) return `${years} yrs`;
  return `${years} yrs ${rest} mo`;
}

/** Loan EMI Visualizer: principal vs interest split plus the saving from one extra EMI a year. */
export function LoanPanel() {
  const { prefillContact, navigateTo } = useApp();
  const [type, setType] = useState<LoanType>("home");
  const [inputs, setInputs] = useState<Record<LoanType, LoanInputs>>(LOAN_DEFAULTS);

  const limits = LOAN_LIMITS[type];
  const current = inputs[type];
  const setField = (key: keyof LoanInputs, value: number) =>
    setInputs((all) => ({ ...all, [type]: { ...all[type], [key]: value } }));

  const summary = loanSummary(current.principal, current.rate, current.years);
  const prepay = prepaymentSavings(current.principal, current.rate, current.years, summary.emi);

  function discuss() {
    prefillContact({
      services: [limits.service],
      amountNote: `${limits.label} of ${formatINR(current.principal)} at ${current.rate}% for ${current.years} years`,
    });
    navigateTo("contact");
  }

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-7 rounded-3xl border border-hairline bg-white p-6 sm:p-7 lg:col-span-5">
        <div>
          <p className="mb-3 text-sm font-semibold text-espresso">Loan type</p>
          <Segmented options={LOAN_TYPE_OPTIONS} value={type} onChange={setType} label="Loan type" />
        </div>

        <RangeField
          label="Loan amount"
          value={current.principal}
          min={limits.principal[0]}
          max={limits.principal[1]}
          step={10_000}
          onChange={(v) => setField("principal", v)}
          unit="₹"
          format={(v) => formatCompactINR(v)}
          colors={["#B8821D", "#E8B84B"]}
        />

        <RangeField
          label="Interest rate"
          value={current.rate}
          min={6}
          max={limits.rateMax}
          step={0.1}
          onChange={(v) => setField("rate", v)}
          unit="% p.a."
          format={(v) => `${v}%`}
          colors={["#C47F17", "#E8B84B"]}
        />

        <RangeField
          label="Tenure"
          value={current.years}
          min={1}
          max={limits.yearsMax}
          step={1}
          onChange={(v) => setField("years", v)}
          unit="yrs"
          format={(v) => `${v} yrs`}
          colors={["#4A0E1F", "#8B2A4A"]}
        />
      </div>

      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-3xl border border-hairline bg-white p-6 sm:p-7">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <EmiDonut
              principal={current.principal}
              totalInterest={summary.totalInterest}
              emi={summary.emi}
              className="w-full"
            />
          </div>
          <div className="mt-6 grid gap-3 border-t border-hairline pt-5 sm:grid-cols-2">
            <p className="text-sm text-espresso-soft">
              Total payable: <span className="font-semibold text-espresso tabular-nums">{formatINR(Math.round(summary.totalPayable))}</span>
            </p>
            <p className="text-sm text-espresso-soft sm:text-right">
              Tenure: <span className="font-semibold text-espresso">{formatTenure(summary.months)}</span>
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-jewel/25 bg-emerald-wash p-5">
          <p className="text-xs font-semibold tracking-[0.16em] text-emerald-jewel uppercase">Prepayment tip</p>
          <p className="mt-2 text-sm leading-relaxed text-espresso">
            Paying one extra EMI ({formatINR(Math.round(summary.emi))}) every year could save{" "}
            <span className="font-semibold tabular-nums">{formatCompactINR(Math.round(prepay.interestSaved))}</span> in interest
            {prepay.monthsSaved > 0 ? (
              <>
                {" "}and close the loan <span className="font-semibold">{formatTenure(prepay.monthsSaved)}</span> sooner
              </>
            ) : null}
            .
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-xs leading-relaxed text-espresso-soft">
            Indicative EMI on a reducing balance. Final rate and eligibility depend on the lender&apos;s assessment.
          </p>
          <button type="button" onClick={discuss} className={`${BTN_GOLD} shrink-0`}>
            Discuss This Loan With an Advisor →
          </button>
        </div>
      </div>
    </div>
  );
}
