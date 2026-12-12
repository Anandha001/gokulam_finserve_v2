import { Eye, Layers, RefreshCcw, Scale, type LucideIcon } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { CONTAINER } from "@/components/ui";

const REASONS: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "13 Verticals Under One Roof",
    body: "Mutual funds, bonds, insurance and loans managed in one joined-up plan, so you deal with one team instead of five.",
    icon: Layers,
  },
  {
    title: "Unbiased Multi-Institution Access",
    body: "We compare products across fund houses, insurers and lenders and recommend what fits your goal, not what pays us most.",
    icon: Scale,
  },
  {
    title: "Visual Clarity Before You Invest",
    body: "See projected growth, loan splits and cover gaps in plain numbers before you commit a single rupee.",
    icon: Eye,
  },
  {
    title: "Lifelong Rebalancing & Claim Support",
    body: "Your plan is reviewed as life changes. When a claim is needed, we help you through the paperwork.",
    icon: RefreshCcw,
  },
];

/** Why-us band (id "why-us"). Burgundy background, two brand images and four gold-bordered reason cards. */
export function WhyGokulam() {
  return (
    <section id="why-us" aria-label="Why Gokulam Finserve" className="scroll-mt-24 relative overflow-hidden bg-[linear-gradient(160deg,#6B1A33_0%,#4A0E1F_55%,#2C0712_100%)] py-20 text-cream sm:py-28">
      <div aria-hidden="true" className="gridlines-gold pointer-events-none absolute inset-0 opacity-30" />

      <div className={`${CONTAINER} relative`}>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <span className="inline-flex rounded-full border border-gold-bright/40 bg-gold-bright/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-gold-bright uppercase">
              Why Gokulam Finserve
            </span>
            <h2 className="font-display text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-5xl">
              Advice you can see, <span className="gold-text">trust</span> and build on
            </h2>
            <p className="text-base leading-relaxed text-blush sm:text-lg">
              Financial planning should be clear, independent and long-lasting. We pair one dedicated team with a full
              product shelf and show you every number before you decide.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <figure className="overflow-hidden rounded-2xl border border-gold-bright/40">
                <div className="relative aspect-[4/3]">
                  <SafeImage
                    src="/images/family-legacy.png"
                    alt="Multi-generation family sharing a warm moment in a sunlit living room"
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                    fallback={<ImageFallback label="Family legacy" />}
                  />
                </div>
              </figure>
              <figure className="overflow-hidden rounded-2xl border border-gold-bright/40">
                <div className="relative aspect-[4/3]">
                  <SafeImage
                    src="/images/wealth-strategy.png"
                    alt="Advisor and client reviewing a wealth plan chart together on a tablet"
                    fill
                    sizes="(min-width: 1024px) 22vw, 45vw"
                    className="object-cover"
                    fallback={<ImageFallback label="Wealth strategy" />}
                  />
                </div>
              </figure>
            </div>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <li
                  key={reason.title}
                  className="rounded-2xl border border-gold-bright/45 bg-white/[0.04] p-6 transition-colors duration-300 hover:bg-white/[0.08]"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[linear-gradient(135deg,#D49B2A,#E8B84B)] text-wine">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl leading-snug font-bold text-cream">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-blush">{reason.body}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ImageFallback({ label }: { label: string }) {
  return (
    <div className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,#6B1A33,#2C0712)] p-4 text-center">
      <p className="font-display text-sm font-bold tracking-[0.12em] text-gold-bright uppercase">{label}</p>
    </div>
  );
}
