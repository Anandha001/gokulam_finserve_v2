"use client";

import { useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { SPRING_SNAPPY } from "@/components/ui/MotionPrimitives";
import { SLIDER_GRADIENTS } from "@/lib/theme";

export interface TabOption<T extends string> {
  value: T;
  label: string;
}

/**
 * Accessible tab list for the Wealth Lab. Arrow keys, Home and End move between tabs.
 * The sliding pill uses a shared layout spring animation in Deep Oxford Navy.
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
      className="flex gap-1 overflow-x-auto rounded-2xl border border-hairline bg-white p-1.5 shadow-[0_4px_18px_-10px_rgba(11,31,58,0.1)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
            className={`relative shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ${
              selected ? "text-white" : "text-ink-muted hover:text-navy"
            }`}
          >
            {selected ? (
              <motion.span
                layoutId={`${uid}-tab-pill`}
                className="pointer-events-none absolute inset-0 rounded-xl bg-[linear-gradient(135deg,#0B1F3A,#14325B)] shadow-[0_10px_22px_-12px_rgba(11,31,58,0.75)]"
                transition={SPRING_SNAPPY}
              />
            ) : null}
            <span className="relative">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Pill-style option group for modes and comparison views with spring-animated indicator. */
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
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap gap-1.5 rounded-2xl border border-hairline bg-surface-subtle p-1.5"
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(opt.value)}
            className={`relative flex-1 rounded-xl px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
              selected ? "text-white" : "text-ink-muted hover:text-navy"
            }`}
          >
            {selected ? (
              <motion.span
                layoutId={`${uid}-seg-pill`}
                className="pointer-events-none absolute inset-0 rounded-xl bg-navy shadow-[0_8px_18px_-10px_rgba(11,31,58,0.7)]"
                transition={SPRING_SNAPPY}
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
  unit?: string;
  format?: (value: number) => string;
  colors?: readonly [string, string];
}

/**
 * Labelled number input paired with a branded range slider.
 * Number box commits on Enter or blur and clamps to field limits.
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
  colors = SLIDER_GRADIENTS.gold,
}: RangeFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState(String(value));
  const [synced, setSynced] = useState(value);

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
        <label htmlFor={id} className="text-sm font-semibold text-ink">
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
            className="w-28 rounded-lg border border-hairline bg-canvas px-2.5 py-1.5 text-right text-sm font-semibold text-navy tabular-nums transition-colors focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/25 focus:outline-none"
          />
          {unit ? <span className="min-w-6 text-xs font-medium text-ink-muted">{unit}</span> : null}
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
        className="range-slider mt-4 w-full"
      />
      <div className="mt-2 flex justify-between text-[11px] font-medium text-ink-muted tabular-nums">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
