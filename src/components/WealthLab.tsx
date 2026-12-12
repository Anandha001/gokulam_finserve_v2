"use client";

import { useApp, type LabTab } from "@/components/AppProvider";
import { GoalsPanel } from "@/components/lab/GoalsPanel";
import { LoanPanel } from "@/components/lab/LoanPanel";
import { ProtectionPanel } from "@/components/lab/ProtectionPanel";
import { SimulatorPanel } from "@/components/lab/SimulatorPanel";
import { TabBar } from "@/components/lab/controls";
import { CONTAINER, SectionTitle } from "@/components/ui";

const TABS: { value: LabTab; label: string }[] = [
  { value: "simulator", label: "Future Wealth Simulator" },
  { value: "goals", label: "Life-Goal Planner" },
  { value: "loans", label: "Loan EMI Visualizer" },
  { value: "protection", label: "Smart Protection Check" },
];

/** Interactive tools section (id "wealth-lab"). Each tab is a panel with its own sliders and outputs. */
export function WealthLab() {
  const { labTab, setLabTab } = useApp();

  return (
    <section id="wealth-lab" aria-label="Wealth Lab" className="scroll-mt-24 bg-ivory py-20 sm:py-28">
      <div className={CONTAINER}>
        <SectionTitle
          eyebrow="Interactive Wealth Lab"
          title={
            <>
              See the numbers <span className="gold-text">before</span> you commit
            </>
          }
          subtitle="Move the sliders and watch your plan change in real time. Every projection is illustrative, and you can take any result straight to an advisor."
        />

        <div className="mt-12">
          <TabBar tabs={TABS} value={labTab} onChange={setLabTab} idPrefix="wealth-lab" label="Wealth Lab tools" />

          <div
            role="tabpanel"
            id={`wealth-lab-panel-${labTab}`}
            aria-labelledby={`wealth-lab-tab-${labTab}`}
            tabIndex={0}
            className="mt-8 rounded-[2rem] border border-hairline bg-champagne/40 p-4 sm:p-6 lg:p-8"
          >
            {labTab === "simulator" ? <SimulatorPanel /> : null}
            {labTab === "goals" ? (
              <div id="goals" className="scroll-mt-28">
                <GoalsPanel />
              </div>
            ) : null}
            {labTab === "loans" ? <LoanPanel /> : null}
            {labTab === "protection" ? <ProtectionPanel /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
