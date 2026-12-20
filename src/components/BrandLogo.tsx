import { SafeImage } from "@/components/SafeImage";
import { THEME_COLORS } from "@/lib/theme";

/** Inline crest used when /images/logo-crest.svg is unavailable. Solid bullion gold, no gradient ids. */
function CrestFallback({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 208 212" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill={THEME_COLORS.gold}
        d="M36 0H172L208 36V130L130 212H78L0 130V36L36 0ZM41 12L12 41V125L83 200H125L196 125V41L167 12H41Z"
      />
      <path
        fill={THEME_COLORS.goldBright}
        transform="translate(49 45) scale(0.86)"
        d="M33 0H92L118 26H89L82 19H42L21 40V78L42 99H82L97 84V79H60V60H78V48H97V36H118V92L92 118H33L0 85V33L33 0Z"
      />
    </svg>
  );
}

/**
 * Brand lockup: geometric crest plus two-tier wordmark.
 * GOKULAM in Playfair Display bold; FINSERVE in Plus Jakarta Sans uppercase bullion gold.
 */
export function BrandLogo({ variant = "light" }: { variant?: "light" | "dark" }) {
  const isDark = variant === "dark";
  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative block h-10 w-9 shrink-0 sm:h-11 sm:w-10">
        <SafeImage
          src="/images/logo-crest.svg"
          alt=""
          width={40}
          height={43}
          unoptimized
          className="h-full w-full object-contain"
          fallback={<CrestFallback className="h-full w-full" />}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[17px] font-bold tracking-[0.14em] sm:text-lg ${
            isDark ? "text-white" : "text-navy"
          }`}
        >
          GOKULAM
        </span>
        <span
          className={`mt-1.5 text-[10px] font-semibold tracking-[0.32em] uppercase sm:text-[11px] ${
            isDark ? "text-gold-bright" : "text-gold-deep"
          }`}
        >
          FINSERVE
        </span>
      </span>
    </span>
  );
}
