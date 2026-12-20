import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/MotionPrimitives";

/** Page container: crisp balanced margins at every breakpoint. */
export const CONTAINER = "mx-auto w-full max-w-7xl px-6 lg:px-10";

export type SectionTone = "canvas" | "subtle" | "navy" | "white";

const SECTION_TONES: Record<SectionTone, string> = {
  canvas: "bg-canvas text-ink",
  subtle: "bg-surface-subtle text-ink",
  white: "bg-white text-ink",
  navy: "bg-[linear-gradient(155deg,#0B1F3A_0%,#061326_100%)] text-white",
};

export function Section({
  id,
  ariaLabel,
  tone = "canvas",
  className = "",
  children,
}: {
  id: string;
  ariaLabel?: string;
  tone?: SectionTone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`scroll-mt-20 py-16 lg:py-24 ${SECTION_TONES[tone]} ${className}`}
    >
      <div className={CONTAINER}>{children}</div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "center",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: "light" | "dark";
  align?: "center" | "left";
  className?: string;
}) {
  const dark = tone === "dark";
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}>
      <Badge variant={dark ? "dark-gold" : "gold"}>{eyebrow}</Badge>
      <h2
        className={`mt-5 font-display text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          dark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      <div
        aria-hidden="true"
        className={`mt-5 h-[2px] w-14 rounded-full bg-[linear-gradient(90deg,#C6922E,#E3B857)] ${
          centered ? "mx-auto" : ""
        }`}
      />
      {subtitle ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            dark ? "text-mist" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
