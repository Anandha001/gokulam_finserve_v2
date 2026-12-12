import type { ReactNode } from "react";

/** Page container: balanced margins at every breakpoint. */
export const CONTAINER = "mx-auto w-full max-w-7xl px-6 lg:px-10";

/** Primary CTA: Burnished Mustard Gold to Radiant Gold, deepens to #B8821D on hover. */
export const BTN_GOLD =
  "inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#D49B2A,#E8B84B)] px-6 py-3 text-sm font-semibold text-wine shadow-[0_10px_26px_-10px_rgba(212,155,42,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[linear-gradient(135deg,#B8821D,#B8821D)] hover:text-cream hover:shadow-[0_14px_30px_-10px_rgba(184,130,29,0.8)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:cursor-not-allowed disabled:opacity-60";

/** Outlined gold CTA for dark burgundy surfaces. */
export const BTN_OUTLINE_GOLD =
  "inline-flex items-center justify-center gap-2 rounded-full border border-gold-bright/60 bg-transparent px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-bright hover:bg-gold-bright/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-bright";

/** Outlined gold CTA for warm ivory surfaces. */
export const BTN_OUTLINE_LIGHT =
  "inline-flex items-center justify-center gap-2 rounded-full border border-gold/60 bg-white px-5 py-2.5 text-sm font-semibold text-burgundy transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Warm Ivory card with a hairline border. */
export const CARD_LIGHT = "rounded-2xl border border-hairline bg-white shadow-sm";

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  align?: "center" | "left";
}) {
  const dark = tone === "dark";
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p
        className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] uppercase ${
          dark ? "border-gold-bright/35 bg-gold-bright/10 text-gold-bright" : "border-gold/40 bg-gold-wash text-gold-deep"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`mt-5 font-display text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl ${
          dark ? "text-cream" : "text-burgundy"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-blush" : "text-espresso-soft"}`}>{subtitle}</p>
      ) : null}
    </div>
  );
}
