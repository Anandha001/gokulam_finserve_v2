import { CalendarCheck, ClipboardList, Compass, Handshake } from "lucide-react";
import { CONTAINER, SectionTitle } from "@/components/ui";

const STEPS = [
  {
    no: "01",
    title: "Financial Discovery",
    body: "A free call maps your income, goals, obligations and comfort with risk. Nothing is recommended before we understand you.",
    icon: Compass,
  },
  {
    no: "02",
    title: "Custom 360° Blueprint",
    body: "One written plan covers investments, protection and loans, with projections you can test by changing the assumptions.",
    icon: ClipboardList,
  },
  {
    no: "03",
    title: "Seamless Execution",
    body: "KYC, paperwork, insurance medicals and product set-up are handled step by step, with a clear checklist at every stage.",
    icon: Handshake,
  },
  {
    no: "04",
    title: "Ongoing Reviews & Claim Support",
    body: "Regular reviews, rebalancing as life changes and hands-on help whenever a claim or loan needs attention.",
    icon: CalendarCheck,
  },
];

/** Four-step process (id "process"). Static content, so nothing starts hidden. */
export function WealthJourney() {
  return (
    <section id="process" aria-label="How it works" className="scroll-mt-24 bg-ivory py-20 sm:py-28">
      <div className={CONTAINER}>
        <SectionTitle
          eyebrow="Your Wealth Journey"
          title={
            <>
              From first call to <span className="gold-text">lifelong</span> planning
            </>
          }
          subtitle="A simple four-step process. You always know what happens next and why."
        />

        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute top-7 right-[12%] left-[12%] hidden h-px bg-[linear-gradient(90deg,transparent,#D49B2A_15%,#D49B2A_85%,transparent)] lg:block"
          />
          <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <li key={step.no} className="flex flex-col items-start lg:items-center lg:text-center">
                  <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border-2 border-gold bg-white text-burgundy shadow-[0_12px_24px_-14px_rgba(184,130,29,0.9)]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-gold-deep tabular-nums">STEP {step.no}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug font-bold text-burgundy">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-espresso-soft">{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
