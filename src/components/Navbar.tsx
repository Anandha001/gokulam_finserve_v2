"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useApp, type LabTab } from "@/components/AppProvider";
import { BrandLogo } from "@/components/BrandLogo";
import { Button, CONTAINER, Drawer, EASE_LUXURY, SPRING_SNAPPY } from "@/components/ui";
import { PILLAR_ORDER, PILLARS, getService, servicesInPillar, type ServiceId } from "@/data/services";

interface NavItem {
  label: string;
  target: string;
  href: string;
  tab?: LabTab;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Simulator", target: "wealth-lab", href: "#wealth-lab", tab: "simulator" },
  { label: "Compare", target: "compare", href: "#compare" },
  { label: "FAQ", target: "faq", href: "#faq" },
  { label: "Contact", target: "contact", href: "#contact" },
];

const OBSERVED_SECTIONS = ["hero", "wealth-lab", "services", "compare", "faq", "contact"] as const;

/**
 * Sticky header with scroll-depth elevation, active-section underline indicator,
 * animated Services mega-menu, and shared mobile Drawer sibling (so backdrop-filter never clips it).
 */
export function Navbar() {
  const { navigateTo, openService, setServicesFilter } = useApp();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);

  // Subtle header elevation on scroll.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track which primary section is in view for the sliding nav underline.
  useEffect(() => {
    const elements = OBSERVED_SECTIONS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Mega-menu closes on outside pointer down or Escape.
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

  const go = (target: string, tab?: LabTab) => {
    setMegaOpen(false);
    setMobileOpen(false);
    navigateTo(target, tab ? { tab } : undefined);
  };

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, target: string, tab?: LabTab) => {
    event.preventDefault();
    go(target, tab);
  };

  const pickService = (id: ServiceId) => {
    setMegaOpen(false);
    setMobileOpen(false);
    setServicesFilter(getService(id).pillar);
    navigateTo("services");
    openService(id);
  };

  const showAllServices = () => {
    setServicesFilter("all");
    go("services");
  };

  const linkClass = (isActive: boolean) =>
    `relative cursor-pointer rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
      isActive ? "text-navy" : "text-ink-muted hover:text-navy"
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-hairline bg-white/95 shadow-[0_8px_28px_-18px_rgba(11,31,58,0.28)] backdrop-blur-md"
            : "border-hairline/70 bg-white/90 backdrop-blur-md"
        }`}
      >
        <div className={`${CONTAINER} flex h-20 items-center justify-between gap-6`}>
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "hero")}
            aria-label="GOKULAM FINSERVE, back to top"
            className="shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <BrandLogo variant="light" />
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            <a
              href={NAV_ITEMS[0].href}
              onClick={(e) => handleNavClick(e, NAV_ITEMS[0].target, NAV_ITEMS[0].tab)}
              className={linkClass(activeSection === "wealth-lab")}
            >
              {NAV_ITEMS[0].label}
              {activeSection === "wealth-lab" ? (
                <motion.span
                  layoutId="nav-active-underline"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gold"
                />
              ) : null}
            </a>

            {/* Services mega-menu. Static wrapper lets the panel span the full header width. */}
            <div ref={menuRef} className="static">
              <button
                ref={toggleRef}
                type="button"
                aria-expanded={megaOpen}
                aria-controls="services-mega"
                onClick={() => setMegaOpen((open) => !open)}
                className={`${linkClass(activeSection === "services" || megaOpen)} inline-flex items-center gap-1.5`}
              >
                Services
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
                {activeSection === "services" && !megaOpen ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={SPRING_SNAPPY}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gold"
                  />
                ) : null}
              </button>

              <AnimatePresence>
                {megaOpen ? (
                  <motion.div
                    key="mega-panel"
                    id="services-mega"
                    role="region"
                    aria-label="All 13 services by pillar"
                    initial={{ opacity: 0, y: -8, scale: 0.99 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.99 }}
                    transition={{ duration: 0.24, ease: EASE_LUXURY }}
                    className="absolute inset-x-0 top-full z-50 border-b border-hairline bg-white shadow-[0_32px_64px_-24px_rgba(6,19,38,0.28)]"
                  >
                    <div className={`${CONTAINER} grid grid-cols-4 gap-4 py-6`}>
                      {PILLAR_ORDER.map((pillarId) => {
                        const pillar = PILLARS[pillarId];
                        const Icon = pillar.icon;
                        return (
                          <div
                            key={pillarId}
                            className="overflow-hidden rounded-2xl border border-hairline bg-canvas/70 transition-colors hover:border-navy/20"
                          >
                            <div
                              className="h-[3px]"
                              style={{ background: `linear-gradient(90deg, ${pillar.color}, ${pillar.deep})` }}
                            />
                            <div className="p-4">
                              <p className="flex items-center gap-2.5 text-sm font-semibold text-navy">
                                <span
                                  className="grid h-8 w-8 place-items-center rounded-lg text-white"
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
                                      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-[13px] text-ink transition-colors duration-200 hover:bg-white hover:text-navy hover:shadow-xs"
                                    >
                                      <span
                                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                                        style={{ background: pillar.color }}
                                        aria-hidden="true"
                                      />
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
                    <div className={`${CONTAINER} flex items-center justify-between border-t border-hairline/70 py-4 text-xs text-ink-muted`}>
                      <span>Select any solution to inspect full specs, eligibility and enquire.</span>
                      <a
                        href="#services"
                        onClick={(e) => {
                          e.preventDefault();
                          showAllServices();
                        }}
                        className="inline-flex items-center gap-1.5 font-semibold text-gold-deep transition-colors hover:text-navy"
                      >
                        View all 13 services
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {NAV_ITEMS.slice(1).map((item) => {
              const isActive = activeSection === item.target;
              return (
                <a
                  key={item.target}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.target, item.tab)}
                  className={linkClass(isActive)}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gold"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex">
              <Button variant="primary" size="md" onClick={() => go("contact")} className="px-5 py-2.5 whitespace-nowrap">
                Free Consultation
              </Button>
            </span>
            <Button
              variant="icon"
              size="lg"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen((open) => !open)}
              className="lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        id="mobile-nav"
        ariaLabel="Site navigation"
        maxWidth="sm"
        initialFocusRef={mobileCloseRef}
        className="lg:hidden"
      >
        <div className="flex items-center justify-between border-b border-hairline bg-white px-6 py-5">
          <BrandLogo variant="light" />
          <Button
            ref={mobileCloseRef}
            variant="icon"
            size="md"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </Button>
        </div>

        <nav aria-label="Mobile" className="space-y-1 px-4 py-5">
          {NAV_ITEMS.slice(0, 1).map((item) => (
            <a
              key={item.target}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.target, item.tab)}
              className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-ink transition-colors hover:bg-navy-wash hover:text-navy"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              showAllServices();
            }}
            className="block w-full rounded-xl px-4 py-3 text-left text-base font-semibold text-navy transition-colors hover:bg-gold-wash"
          >
            Services (all 13)
          </a>
          {NAV_ITEMS.slice(1).map((item) => (
            <a
              key={item.target}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.target, item.tab)}
              className="block w-full rounded-xl px-4 py-3 text-left text-base font-medium text-ink transition-colors hover:bg-navy-wash hover:text-navy"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="space-y-5 px-4 pb-6">
          {PILLAR_ORDER.map((pillarId) => {
            const pillar = PILLARS[pillarId];
            return (
              <div key={pillarId}>
                <p
                  className="px-4 text-[11px] font-semibold tracking-[0.16em] uppercase"
                  style={{ color: pillar.ink }}
                >
                  {pillar.label}
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1">
                  {servicesInPillar(pillarId).map((service) => (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() => pickService(service.id)}
                        className="w-full cursor-pointer rounded-lg border border-hairline bg-white px-4 py-2.5 text-left text-sm text-ink transition-colors hover:border-navy/25 hover:bg-navy-wash/40"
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

        <div className="mt-auto border-t border-hairline bg-white p-6">
          <Button variant="primary" fullWidth onClick={() => go("contact")}>
            Free Consultation
          </Button>
        </div>
      </Drawer>
    </>
  );
}
