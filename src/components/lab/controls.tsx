"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion } from "motion/react";

const PILL_SPRING = { type: "spring", stiffness: 420, damping: 36 } as const;

export interface TabOption<T extends string> {
  value: T;
  label: string;
}

/**
 * Accessible tab list for the Wealth Lab. Arrow keys, Home and End move between tabs.
 * The sliding pill is a shared layout animation; the tab text itself is always visible.
 */
export function TabBar<T extends string>({
  tabs,
  value,
  onChange,
  idPrefix,
  label,
}: {
  tabs: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  idPrefix: string;
  label: string;
}) {
  const uid = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKey(e: KeyboardEvent<HTMLDivElement>) {
    const current = tabs.findIndex((t) => t.value === value);
    let next = -1;
    if (e.key === "ArrowRight") next = (current + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(tabs[next].value);
    buttons.current[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label={label}
      onKeyDown={handleKey}
      className="flex gap-1 overflow-x-auto rounded-2xl border border-hairline bg-white p-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab, i) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${tab.value}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel-${tab.value}`}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(tab.value)}
            className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-300 ${
              selected ? "text-cream" : "text-espresso-soft hover:text-burgundy"
            }`}
          >
            {selected ? (
              <motion.span
                layoutId={`${uid}-tab-pill`}
                className="absolute inset-0 rounded-xl bg-[linear-gradient(135deg,#4A0E1F,#6B1A33)] shadow-[0_8px_18px_-10px_rgba(74,14,31,0.9)]"
                transition={PILL_SPRING}
              />
            ) : null}
            <span className="relative">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Pill-style option group for modes and product types. Each option is a toggle button. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  const uid = useId();
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-1.5 rounded-2xl border border-hairline bg-champagne p-1.5">
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(opt.value)}
            className={`relative flex-1 rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-300 ${
              selected ? "text-cream" : "text-espresso-soft hover:text-burgundy"
            }`}
          >
            {selected ? (
              <motion.span
                layoutId={`${uid}-seg-pill`}
                className="absolute inset-0 rounded-xl bg-burgundy shadow-[0_8px_18px_-10px_rgba(74,14,31,0.9)]"
                transition={PILL_SPRING}
              />
            ) : null}
            <span className="relative">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

interface RangeFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  /** Short unit shown after the number box, for example "₹", "yrs" or "%". */
  unit?: string;
  /** Formats the min and max captions under the slider. */
  format?: (value: number) => string;
  /** Gradient stops for the filled part of the track. */
  colors?: [string, string];
}

/**
 * Labelled number box plus gold slider. The number box commits on Enter or blur, so typing
 * "6.5" never jumps. Out-of-range entries are clamped to the field limits.
 */
export function RangeField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  unit,
  format = (v: number) => String(v),
  colors = ["#B8821D", "#E8B84B"],
}: RangeFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const [synced, setSynced] = useState(value);

  // Re-sync the text box when the value changes from outside (slider, preset, seed).
  if (value !== synced) {
    setSynced(value);
    setDraft(String(value));
  }

  const pct = ((value - min) / (max - min)) * 100;
  const style = {
    "--fill": `${Math.min(100, Math.max(0, pct))}%`,
    "--c1": colors[0],
    "--c2": colors[1],
  } as CSSProperties;

  function commit() {
    const n = Number(draft);
    if (draft.trim() === "" || !Number.isFinite(n)) {
      setDraft(String(value));
      return;
    }
    const clamped = Math.min(max, Math.max(min, n));
    setDraft(String(clamped));
    if (clamped !== value) onChange(clamped);
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-semibold text-espresso">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <input
            id={id}
            type="number"
            inputMode="decimal"
            min={min}
            max={max}
            step={step}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commit();
            }}
            className="w-28 rounded-lg border border-hairline bg-white px-2.5 py-1.5 text-right text-sm font-semibold text-burgundy tabular-nums focus:border-gold focus:outline-none"
          />
          {unit ? <span className="min-w-6 text-xs text-espresso-soft">{unit}</span> : null}
        </div>
      </div>
      <input
        type="range"
        aria-label={`${label} slider`}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={style}
        className="range-gold mt-4 w-full"
      />
      <div className="mt-2 flex justify-between text-[11px] text-espresso-soft tabular-nums">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
