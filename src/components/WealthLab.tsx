"use client";

import { AnimatePresence, motion } from "motion/react";
import { useApp, type LabTab } from "@/components/AppProvider";
import { GoalsPanel } from "@/components/lab/GoalsPanel";
import { LoanPanel } from "@/components/lab/LoanPanel";
import { ProtectionPanel } from "@/components/lab/ProtectionPanel";
import { SimulatorPanel } from "@/components/lab/SimulatorPanel";
import { TabBar } from "@/components/lab/controls";
import { EASE_LUXURY, Section, SectionHeader } from "@/components/ui";

const TABS: { value: LabTab; label: string }[] = [
  { value: "simulator", label: "Future Wealth" },
  { value: "goals", label: "Goal Planner" },
  { value: "loans", label: "Loan EMI" },
  { value: "protection", label: "Protection Check" },
];

/** Wealth Lab (id "wealth-lab"). Four interactive planning tools with smooth animated panel transitions. */
export function WealthLab() {
  const { labTab, setLabTab } = useApp();

  return (
    <Section id="wealth-lab" ariaLabel="Interactive Wealth Lab" tone="canvas">
      <SectionHeader
        eyebrow="Interactive Wealth Lab"
        title={
          <>
            See the numbers <span className="gold-text">before</span> you commit
          </>
        }
        subtitle="Move the sliders to model compounding, goals, EMIs, and protection gaps — then hand your plan straight to an advisor."
      />

      <div className="mt-10">
        <TabBar tabs={TABS} value={labTab} onChange={setLabTab} idPrefix="wealth-lab" label="Wealth Lab tools" />

        <div
          role="tabpanel"
          id={`wealth-lab-panel-${labTab}`}
          aria-labelledby={`wealth-lab-tab-${labTab}`}
          tabIndex={0}
          className="mt-6 rounded-[2rem] border border-hairline bg-surface-subtle/60 p-4 outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-6 lg:p-7"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={labTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_LUXURY }}
            >
              {labTab === "simulator" ? <SimulatorPanel /> : null}
              {labTab === "goals" ? (
                <div id="goals" className="scroll-mt-24">
                  <GoalsPanel />
                </div>
              ) : null}
              {labTab === "loans" ? <LoanPanel /> : null}
              {labTab === "protection" ? <ProtectionPanel /> : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
