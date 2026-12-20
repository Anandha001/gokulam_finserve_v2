"use client";

import { useRef, useState, type RefObject } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Badge, Button, Drawer, EASE_LUXURY, PillarBadge } from "@/components/ui";
import { PILLARS, getService, type Service, type ServiceId } from "@/data/services";

/**
 * Service detail drawer powered by the shared accessible <Drawer>.
 * Preserves the last opened service so its content remains visible during the slide-out animation.
 */
export function ServiceDrawer() {
  const { activeService, closeService, prefillContact, navigateTo } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [shown, setShown] = useState<ServiceId | null>(null);
  if (activeService && activeService !== shown) setShown(activeService);

  const isOpen = activeService !== null;
  const service = shown ? getService(shown) : null;
  const pillar = service ? PILLARS[service.pillar] : null;

  function enquire(id: ServiceId) {
    closeService();
    prefillContact({ services: [id] });
    navigateTo("contact");
  }

  return (
    <Drawer
      open={isOpen && Boolean(service)}
      onClose={closeService}
      titleId="service-drawer-title"
      maxWidth="xl"
      topAccentColor={pillar?.color}
      initialFocusRef={closeRef}
    >
      {service ? (
        <DrawerBody
          service={service}
          closeRef={closeRef}
          onClose={closeService}
          onEnquire={() => enquire(service.id)}
        />
      ) : null}
    </Drawer>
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
      <div className="flex items-start justify-between gap-4 border-b border-hairline bg-white px-6 py-5 sm:px-8">
        <PillarBadge pillarId={service.pillar} labelOverride={pillar.label} showIcon={false} className="px-3 py-1 text-[11px]" />
        <Button ref={closeRef} variant="icon" size="md" onClick={onClose} aria-label="Close service details">
          <X className="h-5 w-5" aria-hidden="true" />
        </Button>
      </div>

      <div className="flex flex-1 flex-col gap-7 px-6 py-8 sm:px-8">
        <div className="flex items-start gap-4">
          <span
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-hairline/60"
            style={{ backgroundColor: pillar.tint, color: pillar.ink }}
          >
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <div>
            <h2 id="service-drawer-title" className="font-display text-2xl leading-tight font-bold text-navy">
              {service.name}
            </h2>
            <Badge variant="gold" className="mt-2 tracking-[0.06em] normal-case">
              {service.highlight}
            </Badge>
          </div>
        </div>

        <p className="text-base leading-relaxed text-ink-muted">{service.overview}</p>

        <dl className="grid grid-cols-2 gap-3 rounded-2xl border border-hairline bg-white p-4">
          {service.specs.map((spec) => (
            <div key={spec.label}>
              <dt className="text-[10px] font-semibold tracking-[0.14em] text-ink-muted uppercase">{spec.label}</dt>
              <dd className="mt-1 font-display text-base font-bold text-navy">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-navy uppercase">Who should choose this?</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {service.idealFor.map((item) => (
              <li
                key={item}
                className="rounded-full border border-hairline bg-white px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold tracking-[0.16em] text-navy uppercase">What you get</h3>
          <ul className="mt-4 space-y-2.5">
            {service.benefits.map((benefit, i) => (
              <motion.li
                key={benefit}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.08 + i * 0.05, ease: EASE_LUXURY }}
                className="flex items-start gap-3 rounded-xl border border-hairline bg-white p-4 text-sm text-ink shadow-xs"
              >
                <span
                  className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                  style={{ backgroundColor: pillar.color }}
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3 text-white" />
                </span>
                {benefit}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-auto space-y-4 pt-4">
          <Button variant="primary" fullWidth onClick={onEnquire}>
            Enquire About {service.name}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <p className="text-center text-[11px] leading-relaxed text-ink-muted">
            Product features, eligibility and returns depend on the provider and market conditions. Read the scheme or
            policy document before you invest.
          </p>
        </div>
      </div>
    </>
  );
}
