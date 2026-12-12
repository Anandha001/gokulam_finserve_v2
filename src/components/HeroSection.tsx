"use client";

import { useState } from "react";
import { Compass, Headset, Layers, ShieldCheck, type LucideIcon } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { HeroWealthCard, HERO_RATE } from "@/components/HeroWealthCard";
import { SafeImage } from "@/components/SafeImage";
import { BTN_GOLD, BTN_OUTLINE_GOLD, CONTAINER } from "@/components/ui";

const TRUST_ITEMS: { label: string; icon: LucideIcon }[] = [
  { label: "13 Financial Verticals", icon: Layers },
  { label: "360° Portfolio View", icon: Compass },
  { label: "Dedicated RM Support", icon: Headset },
  { label: "Claim & Loan Assistance", icon: ShieldCheck },
];

export function HeroSection() {
  const { openLab, navigateTo } = useApp();
  const [amount, setAmount] = useState<number>(25_000);
  const [years, setYears] = useState<number>(15);

  return (
    <section id="hero" className="relative overflow-hidden bg-[linear-gradient(160deg,#4A0E1F_0%,#2C0712_100%)] text-cream">
      <div aria-hidden="true" className="gridlines-gold pointer-events-none absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,black_70%,transparent)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-gold/15 blur-3xl" />

      <div className={`${CONTAINER} relative grid items-center gap-14 pt-14 pb-20 lg:grid-cols-12 lg:gap-12 lg:pt-20 lg:pb-28`}>
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-bright/40 bg-gold-bright/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-gold-bright uppercase">
            13 Financial Solutions • Wealth • Protection • Credit
          </span>

          <h1 className="mt-7 font-display text-4xl leading-[1.1] font-bold tracking-tight text-balance text-cream sm:text-5xl lg:text-[3.6rem]">
            Grow Your Wealth With Purpose. Protect It For <span className="gold-text">Generations.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-blush sm:text-lg">
            One trusted partner across four pillars: Wealth &amp; Equity, Fixed Income, Protection &amp; Insurance, and Loans
            &amp; Credit. Plan your growth, shield your family and fund your goals in one joined-up strategy.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openLab({ mode: "sip", amount, years, rate: HERO_RATE })}
              className={BTN_GOLD}
            >
              Simulate Your Future Wealth
            </button>
            <button type="button" onClick={() => navigateTo("services")} className={BTN_OUTLINE_GOLD}>
              Explore All 13 Services
            </button>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-xl border border-gold-bright/25 bg-white/[0.04] px-3.5 py-3 text-xs font-medium text-cream"
                >
                  <Icon className="h-4 w-4 shrink-0 text-gold-bright" aria-hidden="true" />
                  {item.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-2 border-gold-bright/60 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)]">
              <SafeImage
                src="/images/hero-wealth.png"
                alt="Sunlit architectural glass office overlooking an Indian metro skyline at golden hour"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                fallback={<ImageFallback />}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(44,7,18,0.55),transparent_55%)]" />
            </div>

            <HeroWealthCard
              amount={amount}
              years={years}
              onAmountChange={setAmount}
              onYearsChange={setYears}
              className="relative z-10 -mt-16 mx-3 sm:mx-10 lg:-mt-24 lg:mx-6"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageFallback() {
  return (
    <div className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,#6B1A33,#2C0712_60%,#D49B2A_160%)]">
      <p className="font-display text-2xl font-bold tracking-[0.14em] text-gold-bright">GOKULAM FINSERVE</p>
    </div>
  );
}
