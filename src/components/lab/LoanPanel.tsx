"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { EmiDonut } from "@/components/charts/EmiDonut";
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
import { CRORE, LAKH, formatCompactINR, formatINR, loanSummary, prepaymentSavings } from "@/lib/formatINR";
import { SLIDER_GRADIENTS } from "@/lib/theme";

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

const LOAN_LIMITS: Record<
  LoanType,
  { principal: [number, number]; rateMax: number; yearsMax: number; service: ServiceId; label: string }
> = {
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

/** Loan EMI tab: principal vs interest donut plus one-extra-EMI-per-year savings simulator. */
export function LoanPanel() {
  const { prefillContact, navigateTo } = useApp();
  const [type, setType] = useState<LoanType>("home");
  const [inputs, setInputs] = useState<Record<LoanType, LoanInputs>>(LOAN_DEFAULTS);
  const [extraEmi, setExtraEmi] = useState(false);

  const limits = LOAN_LIMITS[type];
  const current = inputs[type];
  const setField = (key: keyof LoanInputs, value: number) =>
    setInputs((all) => ({ ...all, [type]: { ...all[type], [key]: value } }));

  const summary = loanSummary(current.principal, current.rate, current.years);
  const prepay = prepaymentSavings(current.principal, current.rate, current.years, summary.emi);

  function discussLoan() {
    prefillContact({
      services: [limits.service],
      amountNote: `${limits.label} of ${formatINR(current.principal)} at ${current.rate}% for ${current.years} yrs, EMI ${formatINR(Math.round(summary.emi))}`,
    });
    navigateTo("contact");
  }

  return (
    <LabPanelLayout
      controls={
        <>
          <div>
            <p className="mb-2.5 text-sm font-semibold text-ink">Loan type</p>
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
            format={formatCompactINR}
            colors={SLIDER_GRADIENTS.gold}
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
            colors={SLIDER_GRADIENTS.teal}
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
            colors={SLIDER_GRADIENTS.navy}
          />
        </>
      }
      results={
        <>
          <SurfaceCard variant="elevated" padding="md" className="rounded-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-display text-lg font-bold text-navy">Monthly EMI breakdown</p>
              <PillButton
                selected={extraEmi}
                tone="emerald"
                onClick={() => setExtraEmi((v) => !v)}
                className="px-3.5 py-1.5"
              >
                {extraEmi ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : null}
                Pay 1 Extra EMI/yr
              </PillButton>
            </div>

            <div className="mt-5">
              <EmiDonut principal={current.principal} totalInterest={summary.totalInterest} emi={summary.emi} />
            </div>
          </SurfaceCard>

          <AnimatePresence mode="wait">
            {extraEmi ? (
              <motion.div
                key="prepay"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_LUXURY }}
                className="grid gap-3 sm:grid-cols-2"
              >
                <MetricTile
                  tone="emerald"
                  label="Interest saved"
                  valueClassName="text-3xl"
                  value={<AnimatedNumber value={Math.round(prepay.interestSaved)} format={(n) => formatCompactINR(Math.round(n))} />}
                />
                <MetricTile
                  tone="navy"
                  label="Loan ends sooner by"
                  valueClassName="text-3xl"
                  value={formatTenure(prepay.monthsSaved)}
                />
              </motion.div>
            ) : (
              <motion.div
                key="standard"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_LUXURY }}
                className="grid gap-3 sm:grid-cols-2"
              >
                <MetricTile
                  tone="navy"
                  label="Total interest"
                  valueClassName="text-3xl"
                  value={<AnimatedNumber value={Math.round(summary.totalInterest)} format={(n) => formatCompactINR(Math.round(n))} />}
                />
                <MetricTile
                  tone="light"
                  label="Total payable · tenure"
                  valueClassName="text-2xl"
                  value={<AnimatedNumber value={Math.round(summary.totalPayable)} format={(n) => formatCompactINR(Math.round(n))} />}
                  subtext={formatTenure(summary.months)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </>
      }
      disclaimer="Indicative EMI on a reducing balance. Final rate and eligibility depend on the lender's assessment."
      action={
        <Button variant="primary" onClick={discussLoan}>
          Discuss This Loan
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      }
    />
  );
}
