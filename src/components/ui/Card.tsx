import type { ReactNode } from "react";

export type CardVariant = "elevated" | "subtle" | "dark" | "glass";
export type CardPadding = "none" | "sm" | "md" | "lg";

const VARIANTS: Record<CardVariant, string> = {
  elevated: "border border-hairline bg-white shadow-[0_4px_20px_-8px_rgba(11,31,58,0.08)]",
  subtle: "border border-hairline bg-surface-subtle/70",
  dark: "border border-gold-bright/20 bg-[linear-gradient(155deg,#102A4C_0%,#0B1F3A_55%,#061326_100%)] text-white shadow-[0_24px_60px_-28px_rgba(6,19,38,0.65)]",
  glass: "border border-white/15 bg-white/[0.06] text-white backdrop-blur-md",
};

const PADDINGS: Record<CardPadding, string> = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function SurfaceCard({
  children,
  variant = "elevated",
  padding = "md",
  className = "",
}: {
  children: ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl ${VARIANTS[variant]} ${PADDINGS[padding]} ${className}`}>
      {children}
    </div>
  );
}

export type MetricTone = "navy" | "emerald" | "gold" | "light" | "glass" | "amber";

const METRIC_TONES: Record<
  MetricTone,
  { wrap: string; label: string; value: string; sub: string }
> = {
  navy: {
    wrap: "bg-[linear-gradient(135deg,#0B1F3A_0%,#14325B_100%)] text-white shadow-[0_12px_28px_-14px_rgba(11,31,58,0.6)]",
    label: "text-mist",
    value: "text-white",
    sub: "text-mist/90",
  },
  emerald: {
    wrap: "bg-[linear-gradient(135deg,#057A55_0%,#0F766E_100%)] text-white shadow-[0_12px_28px_-14px_rgba(5,122,85,0.55)]",
    label: "text-emerald-wash",
    value: "text-white",
    sub: "text-gold-bright",
  },
  gold: {
    wrap: "bg-[linear-gradient(135deg,#C6922E_0%,#E3B857_100%)] text-navy-deep shadow-[0_12px_28px_-14px_rgba(198,146,46,0.6)]",
    label: "text-navy-deep/80",
    value: "text-navy-deep",
    sub: "text-navy-deep/85",
  },
  light: {
    wrap: "border border-hairline bg-white text-ink shadow-[0_2px_10px_-4px_rgba(11,31,58,0.06)]",
    label: "text-ink-muted",
    value: "text-navy",
    sub: "text-ink-muted",
  },
  glass: {
    wrap: "border border-gold-bright/25 bg-white/[0.05] text-white backdrop-blur-sm",
    label: "text-mist",
    value: "text-gold-bright",
    sub: "text-mist",
  },
  amber: {
    wrap: "border border-amber-jewel/30 bg-amber-wash text-ink",
    label: "text-amber-deep",
    value: "text-danger",
    sub: "text-ink",
  },
};

export function MetricTile({
  tone = "light",
  label,
  value,
  subtext,
  className = "",
  valueClassName = "text-2xl sm:text-[1.7rem]",
}: {
  tone?: MetricTone;
  label: string;
  value: ReactNode;
  subtext?: ReactNode;
  className?: string;
  valueClassName?: string;
}) {
  const styles = METRIC_TONES[tone];
  return (
    <div className={`rounded-2xl p-4 sm:p-5 transition-shadow duration-300 ${styles.wrap} ${className}`}>
      <p className={`text-[11px] font-semibold tracking-[0.15em] uppercase ${styles.label}`}>
        {label}
      </p>
      <p className={`mt-1.5 font-display leading-tight font-bold tabular-nums ${styles.value} ${valueClassName}`}>
        {value}
      </p>
      {subtext ? <p className={`mt-1 text-xs font-medium ${styles.sub}`}>{subtext}</p> : null}
    </div>
  );
}
