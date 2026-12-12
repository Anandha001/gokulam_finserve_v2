"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { useApp, type LabTab } from "@/components/AppProvider";
import { BrandLogo } from "@/components/BrandLogo";
import { BTN_GOLD, CONTAINER } from "@/components/ui";
import { PILLAR_ORDER, PILLARS, servicesInPillar, type ServiceId } from "@/data/services";

interface NavItem {
  label: string;
  target: string;
  tab?: LabTab;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Wealth Calculator", target: "wealth-lab" },
  { label: "Life Goals", target: "goals", tab: "goals" },
  { label: "Why Us", target: "why-us" },
  { label: "Contact", target: "contact" },
];

const LINK_CLASS =
  "rounded-full px-3.5 py-2 text-sm font-medium text-espresso transition-colors duration-200 hover:bg-gold-wash hover:text-burgundy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

export function Navbar() {
  const { navigateTo, openService } = useApp();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close the mega-menu on outside click or Escape.
  useEffect(() => {
    if (!megaOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMegaOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [megaOpen]);

  // Mobile drawer: lock page scroll and close on Escape.
  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const go = (target: string, tab?: LabTab) => {
    setMegaOpen(false);
    setMobileOpen(false);
    navigateTo(target, tab ? { tab } : undefined);
  };

  const pickService = (id: ServiceId) => {
    setMegaOpen(false);
    setMobileOpen(false);
    navigateTo("services");
    openService(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-ivory/95 backdrop-blur-md">
      <div className={`${CONTAINER} flex h-20 items-center justify-between gap-6`}>
        <button
          type="button"
          onClick={() => go("hero")}
          aria-label="GOKULAM FINSERVE, back to top"
          className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <BrandLogo variant="light" />
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {/* Services mega-menu. Static wrapper so the panel spans the full header width. */}
          <div ref={menuRef} className="static">
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={megaOpen}
              aria-controls="services-mega"
              onClick={() => setMegaOpen((open) => !open)}
              className={`${LINK_CLASS} inline-flex items-center gap-1.5`}
            >
              Services
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`} aria-hidden="true" />
            </button>

            {megaOpen ? (
              <div
                id="services-mega"
                role="region"
                aria-label="All 13 services by pillar"
                className="absolute inset-x-0 top-full border-b border-hairline bg-ivory shadow-[0_30px_60px_-24px_rgba(44,7,18,0.35)]"
              >
                <div className={`${CONTAINER} grid grid-cols-4 gap-4 py-6`}>
                  {PILLAR_ORDER.map((pillarId) => {
                    const pillar = PILLARS[pillarId];
                    const Icon = pillar.icon;
                    return (
                      <div key={pillarId} className="overflow-hidden rounded-2xl border border-hairline bg-white">
                        <div className="h-1" style={{ background: `linear-gradient(90deg, ${pillar.color}, ${pillar.deep})` }} />
                        <div className="p-4">
                          <p className="flex items-center gap-2.5 text-sm font-semibold text-espresso">
                            <span
                              className="grid h-8 w-8 place-items-center rounded-lg text-cream"
                              style={{ background: `linear-gradient(135deg, ${pillar.color}, ${pillar.deep})` }}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            {pillar.label}
                          </p>
                          <ul className="mt-3 space-y-0.5">
                            {servicesInPillar(pillarId).map((service) => (
                              <li key={service.id}>
                                <button
                                  type="button"
                                  onClick={() => pickService(service.id)}
                                  className="flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[13px] text-espresso transition-colors duration-200 hover:bg-gold-wash hover:text-burgundy"
                                >
                                  <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: pillar.color }} aria-hidden="true" />
                                  {service.name}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className={`${CONTAINER} flex items-center justify-between pb-5 text-xs text-espresso-soft`}>
                  <span>Select any service to open its benefits and enquire.</span>
                  <button
                    type="button"
                    onClick={() => go("services")}
                    className="font-semibold text-gold-deep transition-colors hover:text-burgundy"
                  >
                    View all 13 services →
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {NAV_ITEMS.map((item) => (
            <button key={item.target} type="button" onClick={() => go(item.target, item.tab)} className={LINK_CLASS}>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex">
            <button type="button" onClick={() => go("contact")} className={`${BTN_GOLD} px-5 py-2.5 whitespace-nowrap`}>
              Free Consultation
            </button>
          </span>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((open) => !open)}
            className="grid h-11 w-11 place-items-center rounded-full border border-hairline bg-white text-burgundy transition-colors hover:border-gold lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div key="mobile-nav" id="mobile-nav" className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 bg-wine/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-ivory shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
                <BrandLogo variant="light" />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="grid h-10 w-10 place-items-center rounded-full border border-hairline bg-white text-burgundy"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-1 px-4 py-5">
                <button
                  type="button"
                  onClick={() => go("services")}
                  className="block w-full rounded-xl px-4 py-3 text-left text-base font-semibold text-burgundy hover:bg-gold-wash"
                >
                  Services (all 13)
                </button>
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => go(item.target, item.tab)}
                    className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-espresso hover:bg-gold-wash"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="space-y-5 px-4 pb-6">
                {PILLAR_ORDER.map((pillarId) => {
                  const pillar = PILLARS[pillarId];
                  return (
                    <div key={pillarId}>
                      <p className="px-4 text-[11px] font-semibold tracking-[0.16em] uppercase" style={{ color: pillar.ink }}>
                        {pillar.label}
                      </p>
                      <ul className="mt-2 grid grid-cols-1 gap-1">
                        {servicesInPillar(pillarId).map((service) => (
                          <li key={service.id}>
                            <button
                              type="button"
                              onClick={() => pickService(service.id)}
                              className="w-full rounded-lg border border-hairline bg-white px-4 py-2.5 text-left text-sm text-espresso"
                              style={{ borderLeft: `3px solid ${pillar.color}` }}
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

              <div className="mt-auto border-t border-hairline p-6">
                <button type="button" onClick={() => go("contact")} className={`${BTN_GOLD} w-full`}>
                  Free Consultation
                </button>
              </div>
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
