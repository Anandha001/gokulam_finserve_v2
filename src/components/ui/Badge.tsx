import type { ReactNode } from "react";
import { PILLARS, type PillarId } from "@/data/services";

export type BadgeVariant =
  | "gold"
  | "dark-gold"
  | "navy"
  | "emerald"
  | "sapphire"
  | "teal"
  | "neutral"
  | "danger";

const VARIANTS: Record<BadgeVariant, string> = {
  gold: "border-gold/40 bg-gold-wash text-gold-deep",
  "dark-gold": "border-gold-bright/35 bg-gold-bright/10 text-gold-bright",
  navy: "border-navy/15 bg-navy-wash text-navy",
  emerald: "border-emerald/25 bg-emerald-wash text-emerald-deep",
  sapphire: "border-sapphire/25 bg-sapphire-wash text-sapphire-deep",
  teal: "border-teal/25 bg-teal-wash text-teal-deep",
  neutral: "border-hairline bg-surface-subtle text-ink-muted",
  danger: "border-danger/25 bg-danger-wash text-danger",
};

const DOT_COLORS: Record<BadgeVariant, string> = {
  gold: "bg-gold",
  "dark-gold": "bg-gold-bright",
  navy: "bg-navy",
  emerald: "bg-emerald",
  sapphire: "bg-sapphire",
  teal: "bg-teal",
  neutral: "bg-ink-muted",
  danger: "bg-danger",
};

export function Badge({
  children,
  variant = "gold",
  dot = false,
  className = "",
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase ${VARIANTS[variant]} ${className}`}
    >
      {dot ? (
        <span
          aria-hidden="true"
          className={`animate-pulse-subtle h-1.5 w-1.5 rounded-full ${DOT_COLORS[variant]}`}
        />
      ) : null}
      {children}
    </span>
  );
}

/** Consistent tinted category badge mapped directly to the 4 Sovereign Finance pillars. */
export function PillarBadge({
  pillarId,
  showIcon = true,
  labelOverride,
  className = "",
}: {
  pillarId: PillarId;
  showIcon?: boolean;
  labelOverride?: string;
  className?: string;
}) {
  const pillar = PILLARS[pillarId];
  const Icon = pillar.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase ${className}`}
      style={{ backgroundColor: pillar.tint, color: pillar.ink }}
    >
      {showIcon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      {labelOverride ?? pillar.filterLabel}
    </span>
  );
}
