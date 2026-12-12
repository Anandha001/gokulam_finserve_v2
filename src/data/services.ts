import {
  BadgePercent,
  Banknote,
  Briefcase,
  Building2,
  Crown,
  Gem,
  HeartPulse,
  Home,
  Landmark,
  type LucideIcon,
  PiggyBank,
  Scroll,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Umbrella,
  Users,
  Wallet,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type PillarId = "wealth" | "fixed" | "protection" | "credit";

export interface Pillar {
  id: PillarId;
  /** Full pillar name used in headings. */
  label: string;
  /** Short label for filter pills. */
  filterLabel: string;
  /** Primary jewel tone. */
  color: string;
  /** Deeper shade for gradients and header bands. */
  deep: string;
  /** Text colour readable on light surfaces. */
  ink: string;
  /** Soft tint for light surfaces. */
  tint: string;
  icon: LucideIcon;
}

export const PILLARS: Record<PillarId, Pillar> = {
  wealth: {
    id: "wealth",
    label: "Wealth & Equity",
    filterLabel: "Wealth & Equity",
    color: "#0E7A4D",
    deep: "#0A5A38",
    ink: "#0A5A38",
    tint: "#E9F7F1",
    icon: TrendingUp,
  },
  fixed: {
    id: "fixed",
    label: "Fixed Income",
    filterLabel: "Fixed Income",
    color: "#C47F17",
    deep: "#8E5A0E",
    ink: "#8E5A0E",
    tint: "#FEF5E7",
    icon: Landmark,
  },
  protection: {
    id: "protection",
    label: "Protection & Insurance",
    filterLabel: "Insurance",
    color: "#A61C4D",
    deep: "#7B1237",
    ink: "#7B1237",
    tint: "#FCECF2",
    icon: ShieldCheck,
  },
  credit: {
    id: "credit",
    label: "Loans & Credit",
    filterLabel: "Loans",
    color: "#0F6B75",
    deep: "#0A4C54",
    ink: "#0A4C54",
    tint: "#E8F6F8",
    icon: Banknote,
  },
};

export const PILLAR_ORDER: PillarId[] = ["wealth", "fixed", "protection", "credit"];

export type ServiceId =
  | "mutual-funds"
  | "sif"
  | "aif"
  | "pms"
  | "ncd"
  | "bonds"
  | "corporate-fd"
  | "lic"
  | "life-insurance"
  | "health-insurance"
  | "general-insurance"
  | "personal-loan"
  | "home-loan";

export interface Service {
  id: ServiceId;
  name: string;
  pillar: PillarId;
  icon: LucideIcon;
  /** Two-line benefit copy shown on the card. */
  summary: string;
  /** Quick benefit tag shown on the card. */
  highlight: string;
  overview: string;
  /** "Who should choose this?" chips. */
  idealFor: string[];
  /** Exactly four concrete benefits. */
  benefits: [string, string, string, string];
}

/* -------------------------------------------------------------------------- */
/*                               The 13 services                              */
/* -------------------------------------------------------------------------- */

export const SERVICES: Service[] = [
  /* ----------------------------- Wealth & Equity ---------------------------- */
  {
    id: "mutual-funds",
    name: "Mutual Funds",
    pillar: "wealth",
    icon: PiggyBank,
    summary: "Goal-based SIP and lumpsum portfolios across equity, hybrid and debt funds.",
    highlight: "Compounding Power",
    overview:
      "Pooled investments run by professional fund managers. We build a diversified portfolio that matches your goal, risk appetite and timeline, then rebalance it as your life changes.",
    idealFor: ["Salaried professionals", "Goal-driven families", "First-time investors", "Long-horizon savers"],
    benefits: [
      "SIP from ₹500 a month, or a one-time lumpsum",
      "Equity, hybrid and debt funds in one plan",
      "Professional fund management and research",
      "Flexible top-ups, pauses and switches",
    ],
  },
  {
    id: "sif",
    name: "SIF – Specialized Investment Fund",
    pillar: "wealth",
    icon: SlidersHorizontal,
    summary: "SEBI-regulated strategies bridging Mutual Funds and PMS, for the ₹10L+ tier.",
    highlight: "SEBI Regulated ₹10L+",
    overview:
      "Specialized Investment Funds sit between mutual funds and PMS. They run focused strategies under SEBI oversight with a higher minimum ticket, for investors who want more concentration than a general fund.",
    idealFor: ["Investors with ₹10L+ to deploy", "Those wanting more focus than a general fund", "Diversifiers moving beyond mutual funds"],
    benefits: [
      "SEBI-regulated category with defined mandates",
      "Focused strategies from a ₹10L+ entry point",
      "Clearer strategy mandate than a general fund",
      "Regular reporting and advisor reviews",
    ],
  },
  {
    id: "aif",
    name: "AIF – Alternative Investment Fund",
    pillar: "wealth",
    icon: Gem,
    summary: "Category I, II and III institutional-grade HNI strategies beyond listed markets.",
    highlight: "Institutional Grade",
    overview:
      "Alternative Investment Funds pool capital from qualified investors into strategies beyond listed markets. Category I, II and III funds differ in strategy and carry multi-year lock-ins, so they suit long-horizon HNI and institutional portfolios.",
    idealFor: ["HNI and institutional investors", "Diversifiers seeking non-market-linked strategies", "Long-horizon investors comfortable with lock-ins"],
    benefits: [
      "Category I, II and III strategies under one roof",
      "Access to private-market opportunities",
      "Diversification beyond stocks and bonds",
      "SEBI-regulated structure and reporting",
    ],
  },
  {
    id: "pms",
    name: "PMS – Portfolio Management Services",
    pillar: "wealth",
    icon: Briefcase,
    summary: "Actively managed, bespoke equity portfolios built around high-conviction ideas.",
    highlight: "Concentrated Conviction",
    overview:
      "Portfolio Management Services build a bespoke, directly held equity portfolio run by a SEBI-registered manager and tailored to your risk profile and tax position.",
    idealFor: ["High-net-worth investors", "Those wanting direct stock ownership", "Investors seeking high-conviction bets"],
    benefits: [
      "Bespoke, directly held portfolio in your name",
      "Active management by SEBI-registered managers",
      "Full holdings transparency",
      "Rebalancing planned around your tax position",
    ],
  },

  /* ------------------------------ Fixed Income ------------------------------ */
  {
    id: "ncd",
    name: "NCD – Non-Convertible Debentures",
    pillar: "fixed",
    icon: Building2,
    summary: "Credit-vetted secured and high-yield corporate debentures with fixed coupons.",
    highlight: "Credit-Vetted Yield",
    overview:
      "Non-convertible debentures are corporate debt instruments that pay fixed coupons. Secured NCDs are backed by specific assets. We credit-vet every issuer before we recommend it.",
    idealFor: ["Investors seeking higher fixed yield", "Income-focused portfolios", "Those comfortable with credit risk"],
    benefits: [
      "Secured options backed by specific assets",
      "Credit-vetted issuers only",
      "Monthly, quarterly or maturity payouts",
      "Higher coupons than many bank deposits",
    ],
  },
  {
    id: "bonds",
    name: "Bonds",
    pillar: "fixed",
    icon: Scroll,
    summary: "Government, sovereign, PSU and AAA corporate bonds for predictable cash flows.",
    highlight: "Predictable Yield",
    overview:
      "Bonds are loans to governments or companies that pay regular coupons and return principal at maturity. A ladder of bonds can match cash flows to your future needs.",
    idealFor: ["Retirees needing regular income", "Conservative investors", "Those matching cash flows to future goals"],
    benefits: [
      "Regular coupon income",
      "Government, sovereign and PSU options",
      "Maturity ladder for predictable cash flow",
      "Lower volatility than equity",
    ],
  },
  {
    id: "corporate-fd",
    name: "Corporate FD",
    pillar: "fixed",
    icon: BadgePercent,
    summary: "High-rated corporate fixed deposits with superior yields over standard bank FDs.",
    highlight: "AAA / AA+ Rated",
    overview:
      "Corporate fixed deposits from highly rated companies can offer better yields than standard bank FDs. We shortlist only AAA and AA+ rated issuers for conservative investors.",
    idealFor: ["Conservative savers", "Senior citizens", "Short-to-medium term parking of funds"],
    benefits: [
      "AAA and AA+ rated issuers",
      "Higher yields than standard bank FDs",
      "Flexible tenures and payout options",
      "Simple, fixed-return structure",
    ],
  },

  /* ------------------------- Protection & Insurance ------------------------- */
  {
    id: "lic",
    name: "LIC",
    pillar: "protection",
    icon: Crown,
    summary: "Legacy savings, pension and guaranteed plans from the Life Insurance Corporation.",
    highlight: "Trusted Legacy Plans",
    overview:
      "LIC offers long-standing savings-cum-protection plans: endowment, money-back, pension and child plans. Benefits are structured around milestones and follow the terms of each plan.",
    idealFor: ["Parents planning for child milestones", "Retirement savers wanting structured payouts", "Families building a legacy"],
    benefits: [
      "Government-owned insurer with a long track record",
      "Plans for savings, pension and child milestones",
      "Benefits as per plan terms",
      "Family protection built into the plan",
    ],
  },
  {
    id: "life-insurance",
    name: "Life Insurance",
    pillar: "protection",
    icon: Users,
    summary: "Pure term and family wealth shield at affordable premiums.",
    highlight: "Tax & Family Shield",
    overview:
      "Pure term plans give high life cover at low premiums. Choose a sum assured that replaces your income for your family, plus riders for critical illness or accident.",
    idealFor: ["Earning members with dependents", "Home-loan borrowers", "Anyone replacing income for family"],
    benefits: [
      "High cover at a low premium",
      "Riders for critical illness and accident",
      "Income-replacement planning",
      "Tax benefits as per prevailing law",
    ],
  },
  {
    id: "health-insurance",
    name: "Health Insurance",
    pillar: "protection",
    icon: HeartPulse,
    summary: "Family floaters, super top-ups and seamless claim guidance.",
    highlight: "Cashless Claim Support",
    overview:
      "Health cover that protects your savings from hospital bills. Choose a family floater, add a super top-up for large claims, or add critical illness cover for major diagnoses.",
    idealFor: ["Young families", "Parents with senior dependents", "Anyone without employer cover"],
    benefits: [
      "Family floater shared across members",
      "Super top-up for high hospital bills",
      "Critical illness lump-sum benefit",
      "Hands-on claim assistance from our team",
    ],
  },
  {
    id: "general-insurance",
    name: "General Insurance",
    pillar: "protection",
    icon: Umbrella,
    summary: "Motor, home, travel and business asset protection.",
    highlight: "Asset Protection",
    overview:
      "Protect what you own. Motor, home, travel and business policies cover damage, liability and business interruption, sized to your asset values.",
    idealFor: ["Car and two-wheeler owners", "Homeowners", "Business owners and shop floors"],
    benefits: [
      "Motor, home, travel and commercial covers",
      "Add-ons such as zero depreciation",
      "Renewal reminders and claim help",
      "One advisor for every policy",
    ],
  },

  /* ------------------------------ Loans & Credit ---------------------------- */
  {
    id: "personal-loan",
    name: "Personal Loan",
    pillar: "credit",
    icon: Wallet,
    summary: "Fast, transparent unsecured funding for urgent and lifestyle needs.",
    highlight: "Quick Disbursal",
    overview:
      "Unsecured personal loans for medical, travel, education or lifestyle needs. Terms are transparent, no collateral is needed, and you see the EMI before you commit.",
    idealFor: ["Salaried borrowers needing quick funds", "Urgent medical or family expenses", "Planned lifestyle purchases"],
    benefits: [
      "No collateral needed",
      "Transparent EMI before you apply",
      "Quick digital processing",
      "Flexible tenure options",
    ],
  },
  {
    id: "home-loan",
    name: "Home Loan",
    pillar: "credit",
    icon: Home,
    summary: "Competitive rates, balance transfers and fast sanction across banks and HFCs.",
    highlight: "Fast Sanction",
    overview:
      "Compare home loan offers from leading banks and housing finance companies. We handle eligibility, documentation and balance transfers to lower your EMI.",
    idealFor: ["First-time home buyers", "Borrowers wanting a lower rate", "Those planning a balance transfer"],
    benefits: [
      "Multiple banks and HFCs compared",
      "Balance transfer to cut interest cost",
      "Fast sanction support",
      "Documentation handled step by step",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                   Helpers                                  */
/* -------------------------------------------------------------------------- */

const SERVICE_BY_ID = Object.fromEntries(SERVICES.map((s) => [s.id, s])) as Record<ServiceId, Service>;

export function getService(id: ServiceId): Service {
  return SERVICE_BY_ID[id];
}

export function servicesInPillar(pillar: PillarId): Service[] {
  return SERVICES.filter((service) => service.pillar === pillar);
}
