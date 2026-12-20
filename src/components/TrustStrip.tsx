"use client";

import { Building2, HeartHandshake, Landmark, ShieldCheck } from "lucide-react";
import { CONTAINER, StaggerGroup, StaggerItem } from "@/components/ui";

const TRUST_PILLARS = [
  {
    icon: ShieldCheck,
    title: "SEBI-Regulated Products",
    detail: "Mutual Funds, SIF, PMS & AIF with full scheme transparency.",
    tint: "bg-emerald-wash text-emerald-deep",
  },
  {
    icon: Landmark,
    title: "Multi-AMC & Bond Desk",
    detail: "Shortlist across fund houses, sovereign bonds & AAA deposits.",
    tint: "bg-amber-wash text-amber-deep",
  },
  {
    icon: HeartHandshake,
    title: "IRDAI-Aligned Support",
    detail: "Unbiased cover sizing and hands-on claim assistance.",
    tint: "bg-sapphire-wash text-sapphire-deep",
  },
  {
    icon: Building2,
    title: "Multi-Bank Loan Desk",
    detail: "Compare banks & HFCs plus balance transfer savings.",
    tint: "bg-teal-wash text-teal-deep",
  },
] as const;

/** Institutional credibility band anchoring the transition between the dark navy hero and light workspace. */
export function TrustStrip() {
  return (
    <section aria-label="Regulatory and advisory trust pillars" className="border-b border-hairline bg-white py-8">
      <div className={CONTAINER}>
        <StaggerGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {TRUST_PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} className="flex items-start gap-3.5">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${item.tint}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-navy">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">{item.detail}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
