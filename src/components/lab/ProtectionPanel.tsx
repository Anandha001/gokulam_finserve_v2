"use client";

import { useState } from "react";
import { useApp } from "@/components/AppProvider";
import { RangeField } from "@/components/lab/controls";
import { BTN_OUTLINE_LIGHT } from "@/components/ui";
import { CRORE, LAKH, formatCompactINR, healthCoverTier, termCoverRange } from "@/lib/formatINR";

/** Smart Protection Check: term cover band from income, health tier from household, and gap against existing cover. */
export function ProtectionPanel() {
  const { openService } = useApp();
  const [income, setIncome] = useState(12 * LAKH);
  const [dependents, setDependents] = useState(2);
  const [existingCover, setExistingCover] = useState(0);

  const term = termCoverRange(income);
  const gap = Math.max(0, term.min - existingCover);
  const health = healthCoverTier(dependents, income);

  // Scale the band to the larger of the recommended max and the existing cover, so the marker always fits.
  const scale = Math.max(term.max, existingCover, 1) * 1.1;
  const bandLeft = (term.min / scale) * 100;
  const bandWidth = ((term.max - term.min) / scale) * 100;
  const markerLeft = Math.min(100, (existingCover / scale) * 100);

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-7 rounded-3xl border border-hairline bg-white p-6 sm:p-7 lg:col-span-5">
        <RangeField
          label="Annual income"
          value={income}
          min={3 * LAKH}
          max={3 * CRORE}
          step={50_000}
          onChange={setIncome}
          unit="₹"
          format={(v) => formatCompactINR(v)}
          colors={["#A61C4D", "#D4577F"]}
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
          colors={["#4A0E1F", "#8B2A4A"]}
        />

        <RangeField
          label="Existing term cover"
          value={existingCover}
          min={0}
          max={5 * CRORE}
          step={1_00_000}
          onChange={setExistingCover}
          unit="₹"
          format={(v) => formatCompactINR(v)}
          colors={["#0F6B75", "#3FA6B0"]}
        />
      </div>

      <div className="space-y-6 lg:col-span-7">
        <div className="rounded-3xl border border-hairline bg-white p-6 sm:p-7">
          <p className="text-xs font-semibold tracking-[0.16em] text-crimson-jewel uppercase">Term life cover band</p>
          <p className="mt-2 font-display text-2xl font-bold text-burgundy tabular-nums">
            {formatCompactINR(term.min)} – {formatCompactINR(term.max)}
          </p>
          <p className="mt-1 text-sm text-espresso-soft">Illustrative 10x to 15x annual income.</p>

          <div className="relative mt-6 h-4" role="img" aria-label={`Recommended term cover ${formatCompactINR(term.min)} to ${formatCompactINR(term.max)}. Existing cover ${formatCompactINR(existingCover)}.`}>
            <div className="absolute inset-0 rounded-full bg-champagne" />
            <div
              className="absolute inset-y-0 rounded-full bg-[linear-gradient(90deg,#A61C4D,#D4577F)]"
              style={{ left: `${bandLeft}%`, width: `${bandWidth}%` }}
            />
            <div
              className="absolute -top-1.5 -bottom-1.5 w-1 rounded-full bg-burgundy"
              style={{ left: `calc(${markerLeft}% - 2px)` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-espresso-soft">
            <span>Existing cover: <span className="font-semibold text-espresso tabular-nums">{formatCompactINR(existingCover)}</span></span>
            <span className={gap > 0 ? "font-semibold text-crimson-jewel" : "font-semibold text-emerald-jewel"}>
              {gap > 0 ? `Gap of about ${formatCompactINR(gap)}` : "Meets the 10x minimum"}
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-hairline bg-white p-6 sm:p-7">
          <p className="text-xs font-semibold tracking-[0.16em] text-peacock-jewel uppercase">Suggested health cover</p>
          <p className="mt-2 font-display text-xl font-bold text-burgundy">{health.name}</p>
          <p className="mt-1 font-display text-3xl font-bold text-burgundy tabular-nums">{formatCompactINR(health.cover)}</p>
          <p className="mt-2 text-sm leading-relaxed text-espresso-soft">{health.note}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={() => openService("life-insurance")} className={BTN_OUTLINE_LIGHT}>
            Enquire About Life Insurance
          </button>
          <button type="button" onClick={() => openService("health-insurance")} className={BTN_OUTLINE_LIGHT}>
            Enquire About Health Insurance
          </button>
        </div>
        <p className="text-xs leading-relaxed text-espresso-soft">
          Indicative only. Premiums and final cover depend on age, health and underwriting, and are confirmed during your call.
        </p>
      </div>
    </div>
  );
}
