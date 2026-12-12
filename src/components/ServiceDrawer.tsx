"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { BTN_GOLD } from "@/components/ui";
import { PILLARS, getService, type Service, type ServiceId } from "@/data/services";

/**
 * Service detail drawer. It slides in from the right, locks page scroll, and closes on Escape,
 * backdrop click or the close button. "Enquire" pre-selects this service in the contact form.
 */
export function ServiceDrawer() {
  const { activeService, closeService, prefillContact, navigateTo } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);
  // Keep the last opened service so the drawer still shows its content while it slides out.
  const [shown, setShown] = useState<ServiceId | null>(null);
  if (activeService && activeService !== shown) setShown(activeService);

  const isOpen = activeService !== null;
  const service = shown ? getService(shown) : null;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeService();
    }
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeService]);

  function enquire(id: ServiceId) {
    closeService();
    prefillContact({ services: [id] });
    navigateTo("contact");
  }

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="service-backdrop"
            aria-hidden="true"
            onClick={closeService}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-wine/65 backdrop-blur-[2px]"
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && service ? (
          <motion.aside
            key="service-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeOut" }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-xl flex-col overflow-y-auto bg-ivory shadow-[-30px_0_60px_-30px_rgba(44,7,18,0.6)]"
          >
            <DrawerBody
              service={service}
              closeRef={closeRef}
              onClose={closeService}
              onEnquire={() => enquire(service.id)}
            />
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}

function DrawerBody({
  service,
  closeRef,
  onClose,
  onEnquire,
}: {
  service: Service;
  closeRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onEnquire: () => void;
}) {
  const pillar = PILLARS[service.pillar];
  const Icon = service.icon;

  return (
    <>
      <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: pillar.color }} aria-hidden="true" />

      <div className="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5 sm:px-8">
        <span
          className="rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase"
          style={{ backgroundColor: pillar.tint, color: pillar.ink }}
        >
          {pillar.label}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-hairline bg-white text-burgundy transition-colors duration-300 hover:border-gold hover:bg-gold-wash focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-8 px-6 py-8 sm:px-8">
        <div className="flex items-start gap-4">
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl"
            style={{ backgroundColor: pillar.tint, color: pillar.ink }}
          >
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <h2 id="service-drawer-title" className="font-display text-2xl leading-tight font-bold text-burgundy">
              {service.name}
            </h2>
            <p className="mt-2 inline-flex rounded-full bg-gold-wash px-3 py-1 text-xs font-semibold text-gold-deep">
              {service.highlight}
            </p>
          </div>
        </div>

        <p className="text-base leading-relaxed text-espresso-soft">{service.overview}</p>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-espresso uppercase">Who should choose this?</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {service.idealFor.map((item) => (
              <li key={item} className="rounded-full border border-hairline bg-white px-3 py-1.5 text-xs font-medium text-espresso">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-espresso uppercase">What you get</h3>
          <ul className="mt-4 space-y-3">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 rounded-xl border border-hairline bg-white p-4 text-sm text-espresso">
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                  style={{ backgroundColor: pillar.color }}
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 text-cream" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto space-y-4 pt-4">
          <button type="button" onClick={onEnquire} className={`${BTN_GOLD} w-full`}>
            Enquire About {service.name}
          </button>
          <p className="text-center text-[11px] leading-relaxed text-espresso-soft">
            Product features, eligibility and returns depend on the provider and market conditions. Read the scheme or policy document before you invest.
          </p>
        </div>
      </div>
    </>
  );
}
