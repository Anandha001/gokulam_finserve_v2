"use client";

import type { MouseEvent } from "react";
import { ArrowUp } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { BrandLogo } from "@/components/BrandLogo";
import { CONTAINER } from "@/components/ui";
import { SITE } from "@/data/site";
import { PILLARS, SERVICES, type PillarId, type Service } from "@/data/services";

const EXPLORE: { label: string; target: string; href: string; tab?: "goals" }[] = [
  { label: "Simulator", target: "wealth-lab", href: "#wealth-lab" },
  { label: "Goal Planner", target: "goals", href: "#goals", tab: "goals" },
  { label: "Services", target: "services", href: "#services" },
  { label: "Compare", target: "compare", href: "#compare" },
  { label: "FAQ", target: "faq", href: "#faq" },
  { label: "Contact", target: "contact", href: "#contact" },
];

const SERVICE_GROUPS: { title: string; pillars: PillarId[] }[] = [
  { title: "Wealth & Fixed Income", pillars: ["wealth", "fixed"] },
  { title: "Insurance & Loans", pillars: ["protection", "credit"] },
];

/** Footer: brand and contact, crawlable anchor links, all 13 services, regulatory disclosures, and back-to-top. */
export function Footer() {
  const { navigateTo, openService } = useApp();
  const year = new Date().getFullYear();

  const groupServices = (pillars: PillarId[]): Service[] => SERVICES.filter((s) => pillars.includes(s.pillar));

  const onExploreClick = (e: MouseEvent<HTMLAnchorElement>, target: string, tab?: "goals") => {
    e.preventDefault();
    navigateTo(target, tab ? { tab } : undefined);
  };

  return (
    <footer className="relative bg-navy-deep text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#C6922E,#E3B857,#C6922E,transparent)]"
      />

      <div className={`${CONTAINER} py-14 lg:py-16`}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-mist">
              Plan, protect and grow across 13 regulated financial solutions with one trusted private-banking partner.
            </p>
            {/* TODO: Replace the placeholder contact details in src/data/site.ts before launch. */}
            <ul className="space-y-1.5 text-sm text-mist">
              <li className="font-semibold text-white">{SITE.advisorName}</li>
              <li className="text-xs text-mist/85">{SITE.advisorDesignation}</li>
              <li className="flex flex-wrap items-center gap-x-2 pt-1">
                <a href={SITE.phoneHref} className="transition-colors hover:text-gold-bright">
                  {SITE.phoneDisplay}
                </a>
                <span className="text-mist/40" aria-hidden="true">|</span>
                <a href={SITE.secondaryPhoneHref} className="transition-colors hover:text-gold-bright">
                  {SITE.secondaryPhoneDisplay}
                </a>
              </li>
              <li>
                <a href={SITE.emailHref} className="transition-colors hover:text-gold-bright">
                  {SITE.emailDisplay}
                </a>
              </li>
              <li>{SITE.officeAddress}</li>
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => onExploreClick(e, link.target, link.tab)}
                    className="inline-block text-mist transition-colors duration-200 hover:text-gold-bright"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {SERVICE_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-semibold tracking-[0.18em] text-gold-bright uppercase">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {groupServices(group.pillars).map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => openService(service.id)}
                      className="flex cursor-pointer items-center gap-2 text-left text-sm text-mist transition-colors duration-200 hover:text-gold-bright"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: PILLARS[service.pillar].color }}
                        aria-hidden="true"
                      />
                      {service.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* TODO: Have compliance review this disclosure text and the registration placeholders before launch. */}
        <div className="mt-12 space-y-3 border-t border-gold/20 pt-7 text-xs leading-relaxed text-mist/80">
          <p>
            <span className="font-semibold text-gold-bright">Registrations:</span> {SITE.amfiArn} · {SITE.irdaiLicense} ·{" "}
            {SITE.sebiRegistration}
          </p>
          <p>
            Mutual fund and market-linked investments are subject to market risks. Read all scheme and product documents
            carefully before investing. Past performance is not indicative of future returns. SEBI-regulated products are
            offered only through registered intermediaries.
          </p>
          <p>
            Insurance is the subject matter of solicitation. Read the sales brochure carefully before concluding a sale.
            Projections, EMI and cover figures on this site are illustrative and not guaranteed. Loan approval is subject
            to the lender&apos;s policy.
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 text-xs text-mist/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE.legalName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <p>Advice-led planning across wealth, protection and credit.</p>
            <button
              type="button"
              onClick={() => navigateTo("hero")}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-mist transition-colors hover:border-gold-bright/50 hover:text-gold-bright"
            >
              Top
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
