export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

/**
 * Shared FAQ content rendered both in the visible FAQ section and in the
 * FAQPage JSON-LD structured data so search engines and users see identical answers.
 */
export const FAQS: FaqItem[] = [
  {
    category: "Advisory",
    question: "How does Gokulam Finserve's single-window advisory across 13 verticals work?",
    answer:
      "Instead of coordinating separate mutual fund agents, insurance brokers, bond desks, and loan officers, one dedicated team maps your goals, risk profile, cash flow, and existing holdings first. We then shortlist suitable options across four pillars — Wealth & Equity, Fixed Income, Protection & Insurance, and Loans & Credit — and support execution, annual rebalancing, and claims.",
  },
  {
    category: "Wealth",
    question: "Should I choose a regular SIP, Step-Up SIP, or Lumpsum in Mutual Funds?",
    answer:
      "A regular SIP builds discipline from ₹500/month and averages purchase cost across market cycles. A Step-Up SIP increases your contribution automatically (for example 10% every year) as your income grows, accelerating compounding significantly over 10–20 years. Lumpsum investing suits surplus capital deployed into staggered or long-horizon equity/hybrid strategies aligned with your timeline.",
  },
  {
    category: "Alternates",
    question: "What are the differences and minimum tickets for SIF, PMS, and AIF?",
    answer:
      "Specialized Investment Funds (SIF) are SEBI-regulated strategies positioned between mutual funds and PMS, starting at ₹10 Lakh for focused mandates. Portfolio Management Services (PMS) hold bespoke equity portfolios directly in your name with a ₹50 Lakh minimum. Alternative Investment Funds (AIF) cover Category I, II, and III private-market or sophisticated strategies starting at ₹1 Crore with multi-year lock-ins.",
  },
  {
    category: "Fixed Income",
    question: "How do Bonds, Secured NCDs, and Corporate FDs compare with standard bank FDs?",
    answer:
      "Government and PSU bonds prioritize capital safety and predictable coupon ladders. Credit-vetted Secured NCDs are backed by specific issuer assets and often pay higher fixed coupons than standard bank deposits, while carrying credit risk. High-rated AAA/AA+ Corporate FDs offer straightforward fixed-return structures with flexible payout schedules for conservative savers and retirees.",
  },
  {
    category: "Protection",
    question: "How much Term Life Insurance and Health Insurance does my family actually need?",
    answer:
      "A widely used starting benchmark for pure term life cover is 12x to 15x your annual income (adjusted for outstanding loans and dependents) until retirement age. For health insurance, young solo earners typically start with ₹5 Lakh cover, households with dependents consider ₹10 Lakh family floaters, and larger families or high-income households often layer a super top-up reaching ₹25 Lakh+.",
  },
  {
    category: "Insurance",
    question: "How do LIC legacy plans differ from pure Term Life Insurance?",
    answer:
      "Pure term life plans provide high income-replacement protection at a very low premium with no maturity payout. LIC savings, endowment, pension, and child plans combine structured milestone-based savings with built-in life protection over 10–20 year horizons. Many families pair a pure term plan for full income protection with targeted legacy or retirement plans where suitable.",
  },
  {
    category: "Loans",
    question: "How can a Home Loan balance transfer or 1 extra EMI per year reduce interest cost?",
    answer:
      "A Home Loan balance transfer shifts your remaining principal to a lender offering a lower reducing-balance rate, reducing your monthly EMI or total interest outgo. Even without refinancing, making just one extra EMI prepayment every 12 months cuts directly into principal, shaving years off a 20-year tenure and saving lakhs in cumulative interest. Try the toggle in our Loan EMI calculator above.",
  },
  {
    category: "Regulation",
    question: "Are the products regulated, and how transparent are fees and risks?",
    answer:
      "Every product vertical operates under India's regulatory frameworks — SEBI for market-linked investments (Mutual Funds, SIF, PMS, AIF), IRDAI for life, health, and general insurance, and RBI-regulated banks and HFCs for loans. Market-linked returns are never guaranteed, all illustrative calculations on this site are clearly labeled, and product terms, risks, and eligibility are disclosed before you commit.",
  },
];
