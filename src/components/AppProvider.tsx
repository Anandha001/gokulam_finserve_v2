"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import type { ServiceId, ServicesFilter } from "@/data/services";
import type { InvestmentMode } from "@/lib/formatINR";

export type LabTab = "simulator" | "goals" | "loans" | "protection";

/** Values sent from the hero card into the Future Wealth simulator. */
export interface SimSeed {
  id: number;
  mode?: InvestmentMode;
  amount?: number;
  years?: number;
  rate?: number;
}

/** Values pre-filled into the consultation form. */
export interface ContactPrefill {
  id: number;
  services: ServiceId[];
  /** Plan summary from the Wealth Lab, shown as a preview card in the form. */
  amountNote?: string;
}

interface NavRequest {
  id: number;
  target: string;
}

interface AppContextValue {
  activeService: ServiceId | null;
  openService: (id: ServiceId) => void;
  closeService: () => void;

  /** Services grid filter. Shared so the navbar mega-menu can pre-select a pillar. */
  servicesFilter: ServicesFilter;
  setServicesFilter: (filter: ServicesFilter) => void;

  labTab: LabTab;
  setLabTab: (tab: LabTab) => void;
  simSeed: SimSeed | null;
  openLab: (seed?: Omit<SimSeed, "id">) => void;

  contactPrefill: ContactPrefill | null;
  prefillContact: (prefill: Omit<ContactPrefill, "id">) => void;
  clearContactPrefill: () => void;

  /** Smooth-scroll to a section id. Pass `tab` to switch the Wealth Lab tab first. */
  navigateTo: (target: string, options?: { tab?: LabTab }) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <FinserveApp>");
  return ctx;
}

/**
 * Single source of truth for cross-section state. Every interactive section reads and writes
 * through this context, so a click in one area (for example the hero) can drive another (the Wealth Lab).
 */
export function AppProvider({ children }: { children: ReactNode }) {
  const [activeService, setActiveService] = useState<ServiceId | null>(null);
  const [servicesFilter, setServicesFilter] = useState<ServicesFilter>("all");
  const [labTab, setLabTabState] = useState<LabTab>("simulator");
  const [simSeed, setSimSeed] = useState<SimSeed | null>(null);
  const [contactPrefill, setContactPrefill] = useState<ContactPrefill | null>(null);
  const [navRequest, setNavRequest] = useState<NavRequest | null>(null);
  const seq = useRef(0);

  const nextId = useCallback(() => {
    seq.current += 1;
    return seq.current;
  }, []);

  // Runs after the commit that applied any tab change, so the target element exists.
  useEffect(() => {
    if (!navRequest) return;
    const el = document.getElementById(navRequest.target);
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [navRequest]);

  const openService = useCallback((id: ServiceId) => setActiveService(id), []);
  const closeService = useCallback(() => setActiveService(null), []);

  const setLabTab = useCallback((tab: LabTab) => setLabTabState(tab), []);

  const navigateTo = useCallback(
    (target: string, options?: { tab?: LabTab }) => {
      if (options?.tab) setLabTabState(options.tab);
      setNavRequest({ id: nextId(), target });
    },
    [nextId],
  );

  const openLab = useCallback(
    (seed?: Omit<SimSeed, "id">) => {
      if (seed) setSimSeed({ id: nextId(), ...seed });
      navigateTo("wealth-lab", { tab: "simulator" });
    },
    [nextId, navigateTo],
  );

  const prefillContact = useCallback(
    (prefill: Omit<ContactPrefill, "id">) => {
      setContactPrefill({ id: nextId(), ...prefill });
    },
    [nextId],
  );

  const clearContactPrefill = useCallback(() => setContactPrefill(null), []);

  const value = useMemo<AppContextValue>(
    () => ({
      activeService,
      openService,
      closeService,
      servicesFilter,
      setServicesFilter,
      labTab,
      setLabTab,
      simSeed,
      openLab,
      contactPrefill,
      prefillContact,
      clearContactPrefill,
      navigateTo,
    }),
    [
      activeService,
      openService,
      closeService,
      servicesFilter,
      labTab,
      setLabTab,
      simSeed,
      openLab,
      contactPrefill,
      prefillContact,
      clearContactPrefill,
      navigateTo,
    ],
  );

  return (
    <AppContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppContext.Provider>
  );
}
