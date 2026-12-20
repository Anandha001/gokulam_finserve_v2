"use client";

import { ArrowRight, MessageSquareText } from "lucide-react";
import { useApp } from "@/components/AppProvider";
import { Accordion, Button, Reveal, Section, SectionHeader, SurfaceCard } from "@/components/ui";
import { FAQS } from "@/data/faq";

/**
 * FAQ section (id "faq"). Synced directly with FAQPage JSON-LD schema for maximum search visibility.
 */
export function FaqSection() {
  const { navigateTo } = useApp();

  return (
    <Section id="faq" ariaLabel="Frequently asked financial questions" tone="subtle">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            align="left"
            eyebrow="Knowledge Desk"
            title={
              <>
                Clear answers to your <span className="gold-text">finance</span> questions
              </>
            }
            subtitle="Straightforward explanations across mutual funds, SIF, PMS, AIF, bonds, insurance protection, and loan planning."
          />

          <Reveal delay={0.12} className="mt-8">
            <SurfaceCard variant="dark" padding="md" className="relative overflow-hidden rounded-2xl">
              <div aria-hidden="true" className="gridlines-finance pointer-events-none absolute inset-0 opacity-35" />
              <div className="relative">
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-gold-bright/30 bg-gold-bright/10 text-gold-bright">
                  <MessageSquareText className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-4 font-display text-lg font-bold text-white">Have a specific portfolio question?</p>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">
                  Speak directly with an advisor to review your goals, tax bracket, existing SIPs, or insurance cover.
                </p>
                <Button variant="primary" size="md" onClick={() => navigateTo("contact")} className="mt-5">
                  Ask an Advisor
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </SurfaceCard>
          </Reveal>
        </div>

        <Reveal delay={0.08} className="lg:col-span-7">
          <Accordion items={FAQS} defaultOpenIndex={0} />
        </Reveal>
      </div>
    </Section>
  );
}
