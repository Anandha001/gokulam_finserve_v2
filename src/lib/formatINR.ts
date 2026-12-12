/**
 * Indian currency formatting plus investment, loan and protection math.
 *
 * Conventions:
 * - Money values are plain rupees as `number`.
 * - Rates are annual percentages (12 means 12% p.a.).
 * - Monthly compounding at annualRate / 12 for every product (matches common SIP calculators).
 * - Projections are illustrative only, not guaranteed returns.
 */

export const RUPEE = "₹";
export const LAKH = 1_00_000;
export const CRORE = 1_00_00_000;

/** Group integer digits Indian style: "12345678" -> "1,23,45,678". */
function groupIndian(intDigits: string): string {
  if (intDigits.length <= 3) return intDigits;
  const last3 = intDigits.slice(-3);
  const rest = intDigits.slice(0, -3);
  const grouped = rest.replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${grouped},${last3}`;
}

/** Full rupee amount with Indian grouping: 150000 -> "₹1,50,000". */
export function formatINR(value: number, options: { decimals?: number } = {}): string {
  const { decimals = 0 } = options;
  if (!Number.isFinite(value)) return `${RUPEE}0`;
  const negative = value < 0;
  const fixed = Math.abs(value).toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");
  const body = groupIndian(intPart) + (decPart ? `.${decPart}` : "");
  return `${negative ? "-" : ""}${RUPEE}${body}`;
}

/** Same grouping without the rupee sign: 150000 -> "1,50,000". */
export function formatNumber(value: number, decimals = 0): string {
  return formatINR(value, { decimals }).replace(RUPEE, "");
}

/** Trim a fixed-2 decimal string: "48.50" -> "48.5", "50.00" -> "50". */
function trimDecimals(n: number): string {
  return n.toFixed(2).replace(/\.?0+$/, "");
}

/**
 * Compact summary for large projections:
 * 4850000 -> "₹48.5 Lakh", 23400000 -> "₹2.34 Cr", 9999 -> "₹9,999".
 */
export function formatCompactINR(value: number): string {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= CRORE) return `${sign}${RUPEE}${trimDecimals(abs / CRORE)} Cr`;
  if (abs >= LAKH) return `${sign}${RUPEE}${trimDecimals(abs / LAKH)} Lakh`;
  return formatINR(value);
}

/** Percent with fixed decimals: 12.345 -> "12.3%". */
export function formatPercent(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return "0%";
  return `${value.toFixed(decimals)}%`;
}

/** Multiplier badge text: 3.456 -> "3.5x". */
export function formatMultiplier(value: number): string {
  if (!Number.isFinite(value)) return "0x";
  return `${value.toFixed(1)}x`;
}

/* -------------------------------------------------------------------------- */
/*                           Investment growth math                           */
/* -------------------------------------------------------------------------- */

export type InvestmentMode = "sip" | "lumpsum" | "stepup";

export interface GrowthPoint {
  year: number;
  invested: number;
  value: number;
}

export interface GrowthResult {
  points: GrowthPoint[];
  invested: number;
  futureValue: number;
  gained: number;
  multiplier: number;
}

export interface GrowthParams {
  mode: InvestmentMode;
  /** Monthly amount for SIP / step-up SIP, one-time amount for lumpsum. */
  amount: number;
  /** Whole years, 1 to 30. */
  years: number;
  /** Annual return in percent, e.g. 12. */
  annualRate: number;
  /** Yearly step-up for step-up SIP, percent. Defaults to 10. */
  stepUpPct?: number;
}

/**
 * Year-by-year growth for SIP, step-up SIP and lumpsum.
 * SIP contributions are paid at the start of each month.
 */
export function simulateGrowth(params: GrowthParams): GrowthResult {
  const { mode, amount, annualRate } = params;
  const years = Math.max(1, Math.round(params.years));
  const stepUpPct = params.stepUpPct ?? 10;
  const monthlyRate = annualRate / 100 / 12;
  const points: GrowthPoint[] = [{ year: 0, invested: 0, value: 0 }];

  if (mode === "lumpsum") {
    for (let y = 1; y <= years; y++) {
      points.push({
        year: y,
        invested: amount,
        value: amount * Math.pow(1 + monthlyRate, y * 12),
      });
    }
  } else {
    let balance = 0;
    let invested = 0;
    const totalMonths = years * 12;
    for (let m = 1; m <= totalMonths; m++) {
      const yearIndex = Math.floor((m - 1) / 12);
      const contribution =
        mode === "stepup" ? amount * Math.pow(1 + stepUpPct / 100, yearIndex) : amount;
      balance = (balance + contribution) * (1 + monthlyRate);
      invested += contribution;
      if (m % 12 === 0) {
        points.push({ year: m / 12, invested, value: balance });
      }
    }
  }

  const last = points[points.length - 1];
  const invested = last.invested;
  const futureValue = last.value;
  const gained = futureValue - invested;
  return {
    points,
    invested,
    futureValue,
    gained,
    multiplier: invested > 0 ? futureValue / invested : 0,
  };
}

/** Monthly SIP needed today to reach a target in `years` at `annualRate`. */
export function requiredMonthlySIP(target: number, annualRate: number, years: number): number {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  if (r === 0) return target / n;
  return (target * r) / ((Math.pow(1 + r, n) - 1) * (1 + r));
}

/** One-time amount needed today to reach a target in `years` at `annualRate`. */
export function requiredLumpsum(target: number, annualRate: number, years: number): number {
  const n = Math.max(1, Math.round(years * 12));
  const r = annualRate / 100 / 12;
  return target / Math.pow(1 + r, n);
}

/* -------------------------------------------------------------------------- */
/*                                Loan (EMI) math                             */
/* -------------------------------------------------------------------------- */

/** Equated monthly instalment. */
export function computeEMI(principal: number, annualRate: number, months: number): number {
  const n = Math.max(1, Math.round(months));
  const r = annualRate / 100 / 12;
  if (r === 0) return principal / n;
  const f = Math.pow(1 + r, n);
  return (principal * r * f) / (f - 1);
}

export interface LoanSummary {
  emi: number;
  months: number;
  totalPayable: number;
  totalInterest: number;
}

export function loanSummary(principal: number, annualRate: number, years: number): LoanSummary {
  const months = Math.max(1, Math.round(years * 12));
  const emi = computeEMI(principal, annualRate, months);
  const totalPayable = emi * months;
  return {
    emi,
    months,
    totalPayable,
    totalInterest: totalPayable - principal,
  };
}

/**
 * Savings from paying an extra amount once every 12 months (for example one extra EMI a year).
 * Returns interest saved in rupees and months cut from the tenure.
 */
export function prepaymentSavings(
  principal: number,
  annualRate: number,
  years: number,
  extraYearly: number,
): { interestSaved: number; monthsSaved: number } {
  const base = loanSummary(principal, annualRate, years);
  const emi = base.emi;
  const r = annualRate / 100 / 12;
  let balance = principal;
  let totalPaid = 0;
  let months = 0;
  const maxMonths = base.months * 2;

  while (balance > 0.5 && months < maxMonths) {
    months += 1;
    const interest = balance * r;
    const payment = Math.min(emi, balance + interest);
    balance = balance + interest - payment;
    totalPaid += payment;
    if (months % 12 === 0 && balance > 0.5) {
      const extra = Math.min(extraYearly, balance);
      balance -= extra;
      totalPaid += extra;
    }
  }

  const interestWithPrepay = totalPaid - principal;
  return {
    interestSaved: Math.max(0, base.totalInterest - interestWithPrepay),
    monthsSaved: Math.max(0, base.months - months),
  };
}

/* -------------------------------------------------------------------------- */
/*                            Protection (insurance) math                     */
/* -------------------------------------------------------------------------- */

/** Illustrative term cover band: 10x to 15x annual income. */
export function termCoverRange(annualIncome: number): { min: number; max: number } {
  return { min: annualIncome * 10, max: annualIncome * 15 };
}

export interface HealthTier {
  name: string;
  cover: number;
  note: string;
}

/** Illustrative family health cover tier from household size and income. */
export function healthCoverTier(dependents: number, annualIncome: number): HealthTier {
  if (dependents >= 3 || annualIncome >= 3_000_000) {
    return {
      name: "Comprehensive floater + super top-up",
      cover: 2_500_000,
      note: "Large family or high income: floater with a super top-up for big hospital bills.",
    };
  }
  if (dependents >= 1 || annualIncome >= 1_000_000) {
    return {
      name: "Family floater",
      cover: 1_000_000,
      note: "Shared cover for your household with cashless claim support.",
    };
  }
  return {
    name: "Individual essential",
    cover: 500_000,
    note: "Solo cover now. Add family floater cover as your household grows.",
  };
}
