import type { ButtonHTMLAttributes, ReactNode } from "react";

export type PillTone = "navy" | "gold" | "emerald" | "dark-gold";
export type PillSize = "sm" | "md";

const TONE_SELECTED: Record<PillTone, string> = {
  navy: "border-navy bg-navy text-white shadow-[0_8px_20px_-10px_rgba(11,31,58,0.65)]",
  gold: "border-transparent bg-[linear-gradient(135deg,#C6922E,#E3B857)] text-navy-deep shadow-[0_8px_20px_-10px_rgba(198,146,46,0.75)]",
  emerald: "border-emerald bg-emerald text-white shadow-[0_8px_20px_-10px_rgba(5,122,85,0.65)]",
  "dark-gold":
    "border-transparent bg-[linear-gradient(135deg,#C6922E,#E3B857)] text-navy-deep shadow-[0_10px_22px_-10px_rgba(227,184,87,0.75)]",
};

const TONE_IDLE: Record<PillTone, string> = {
  navy: "border-hairline bg-white text-ink hover:border-navy/40 hover:bg-navy-wash/60",
  gold: "border-hairline bg-white text-ink hover:border-gold hover:bg-gold-wash/70",
  emerald: "border-hairline bg-white text-ink hover:border-emerald/50 hover:bg-emerald-wash/70",
  "dark-gold": "border-gold-bright/35 bg-white/[0.05] text-white hover:border-gold-bright hover:bg-white/[0.11]",
};

const SIZES: Record<PillSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
};

export interface PillButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected: boolean;
  tone?: PillTone;
  size?: PillSize;
  children: ReactNode;
}

/** Selectable toggle pill used across calculators, filters, goal matchers, and consultation chips. */
export function PillButton({
  selected,
  tone = "navy",
  size = "sm",
  className = "",
  type = "button",
  children,
  ...rest
}: PillButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border font-semibold tabular-nums transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${SIZES[size]} ${selected ? TONE_SELECTED[tone] : TONE_IDLE[tone]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
