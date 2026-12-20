"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { HeroWealthCard, HERO_RATE } from "@/components/HeroWealthCard";
import { SafeImage } from "@/components/SafeImage";
import { Badge, Button, CONTAINER, EASE_LUXURY } from "@/components/ui";

const METRICS: { value: string; label: string }[] = [
  { value: "13", label: "Regulated verticals" },
  { value: "₹500", label: "Min. SIP start" },
  { value: "₹10L+", label: "SIF / HNI desk" },
  { value: "360°", label: "Tax, claim & loan desk" },
];

/**
 * Hero (id "hero"). Deep Oxford Navy private-banking canvas with crisp gridlines,
 * immediate LCP hero photograph, orchestrated copy entrance, and docked Quick Future Wealth card.
 */
export function HeroSection() {
  const { openLab, navigateTo } = useApp();
  const [amount, setAmount] = useState<number>(25_000);
  const [years, setYears] = useState<number>(15);

  const sendToLab = () => openLab({ mode: "sip", amount, years, rate: HERO_RATE });

  return (
    <section
      id="hero"
      className="relative scroll-mt-20 overflow-hidden bg-[linear-gradient(150deg,#061326_0%,#0B1F3A_55%,#112A4C_100%)] text-white"
    >
      <div
        aria-hidden="true"
        className="gridlines-finance pointer-events-none absolute inset-0 opacity-55 [mask-image:linear-gradient(to_bottom,black,black_70%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[28rem] w-[28rem] rounded-full bg-gold/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-emerald/12 blur-3xl"
      />

      <div className={`${CONTAINER} relative grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16`}>
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_LUXURY }}
          >
            <Badge variant="dark-gold" dot>
              GOKULAM FINSERVE • 13 Financial Verticals
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_LUXURY }}
            className="mt-6 font-display text-4xl leading-[1.08] font-bold tracking-tight text-balance text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Structured Wealth. <span className="gold-text-dark">Protected Legacy.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: EASE_LUXURY }}
            className="mt-5 max-w-xl text-base leading-relaxed text-mist sm:text-[17px]"
          >
            Single-window financial advisory across Equity &amp; Alternates (Mutual Funds, SIF, PMS, AIF), Fixed Income
            (Bonds, NCDs, Corporate FDs), Insurance (LIC, Term, Health, General), and Loans.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24, ease: EASE_LUXURY }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button variant="primary" size="lg" onClick={sendToLab}>
              Run Wealth Simulator
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="outline-dark" size="lg" onClick={() => navigateTo("compare")}>
              Compare All 13 Products
            </Button>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: EASE_LUXURY }}
            className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col-reverse rounded-2xl border border-gold-bright/20 bg-white/[0.045] px-4 py-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-gold-bright/45 hover:bg-white/[0.08]"
              >
                <dt className="mt-1 text-xs leading-snug text-mist">{metric.label}</dt>
                <dd className="font-display text-2xl font-bold text-gold-bright tabular-nums">{metric.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-gold-bright/35 shadow-[0_32px_70px_-28px_rgba(0,0,0,0.65)]">
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-navy-deep">
              <SafeImage
                src="/images/hero-wealth.png"
                alt="Multi-generational Indian family reviewing their wealth plan with a private advisor in a sunlit navy-and-marble lounge overlooking a city skyline"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03]"
                fallback={<ImageFallback />}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(6,19,38,0.42),transparent_55%)]"
              />
            </div>

            <HeroWealthCard
              amount={amount}
              years={years}
              onAmountChange={setAmount}
              onYearsChange={setYears}
              onCustomize={sendToLab}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ImageFallback() {
  return (
    <div className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,#14325B,#061326_65%,#C6922E_180%)]">
      <p className="font-display text-2xl font-bold tracking-[0.14em] text-gold-bright">GOKULAM FINSERVE</p>
    </div>
  );
}
