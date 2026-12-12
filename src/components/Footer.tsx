"use client";

import { useApp } from "@/components/AppProvider";
import { BrandLogo } from "@/components/BrandLogo";
import { CONTAINER } from "@/components/ui";
import { SITE } from "@/data/site";
import { PILLAR_ORDER, PILLARS, servicesInPillar } from "@/data/services";

const QUICK_LINKS: { label: string; target: string; tab?: "goals" }[] = [
  { label: "Wealth Calculator", target: "wealth-lab" },
  { label: "Life Goals", target: "goals", tab: "goals" },
  { label: "Services", target: "services" },
  { label: "Why Us", target: "why-us" },
  { label: "How It Works", target: "process" },
  { label: "Contact", target: "contact" },
];

/** Site footer: brand, quick links, all 13 services by pillar, contact placeholders and regulatory disclosures. */
export function Footer() {
  const { navigateTo, openService } = useApp();

  return (
    <footer className="relative bg-wine text-cream">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#D49B2A,transparent)]" />

      <div className={`${CONTAINER} py-16 sm:py-20`}>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="max-w-sm text-sm leading-relaxed text-blush">
              Plan, protect and grow across 13 financial solutions with one trusted partner.
            </p>
            {/* TODO: Replace the placeholder contact details in src/data/site.ts before launch. */}
            <ul className="space-y-2 text-sm text-blush">
              <li>
                <a href={SITE.phoneHref} className="hover:text-gold-bright">
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className="hover:text-gold-bright">
                  {SITE.emailDisplay}
                </a>
              </li>
              <li>{SITE.officeAddress}</li>
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">Explore</p>
            <ul className="mt-5 space-y-3 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => navigateTo(link.target, link.tab ? { tab: link.tab } : undefined)}
                    className="text-left text-blush transition-colors duration-300 hover:text-gold-bright"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">All 13 services</p>
            <div className="mt-5 grid gap-8 sm:grid-cols-2">
              {PILLAR_ORDER.map((pillarId) => {
                const pillar = PILLARS[pillarId];
                return (
                  <div key={pillarId}>
                    <p className="text-sm font-semibold text-cream">{pillar.label}</p>
                    <ul className="mt-3 space-y-2">
                      {servicesInPillar(pillarId).map((service) => (
                        <li key={service.id}>
                          <button
                            type="button"
                            onClick={() => openService(service.id)}
                            className="text-left text-sm text-blush transition-colors duration-300 hover:text-gold-bright"
                          >
                            {service.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* TODO: Have compliance review this disclosure text and the registration placeholders before launch. */}
        <div className="mt-14 space-y-4 border-t border-gold/25 pt-8 text-xs leading-relaxed text-blush/85">
          <p>
            <span className="font-semibold text-gold-bright">Registrations:</span> {SITE.amfiArn} · {SITE.irdaiLicense}
          </p>
          <p>
            Mutual fund investments are subject to market risks. Read all scheme related documents carefully before investing.
            Past performance is not indicative of future returns.
          </p>
          <p>
            Insurance is the subject matter of solicitation. Please read the sales brochure carefully before concluding a sale.
          </p>
          <p>
            Projections, EMI figures and cover estimates on this website are illustrative and not guaranteed. Loan approval is
            subject to the lender&apos;s policy and eligibility checks.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-blush/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© Gokulam Finserve. All rights reserved.</p>
          <p>Advice-led planning across wealth, protection and credit.</p>
        </div>
      </div>
    </footer>
  );
}
