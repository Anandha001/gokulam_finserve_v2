/**
 * Site-wide contact details, SEO metadata constants, and regulatory placeholders.
 * TODO: Replace every placeholder below with the client's real details before launch.
 */
export const SITE = {
  name: "GOKULAM FINSERVE",
  legalName: "Gokulam Finserve",
  tagline: "13 Financial Solutions • One Trusted Partner",

  /** TODO: Set NEXT_PUBLIC_SITE_URL in production to match the live domain. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gokulamfinserve.com",

  /** Subpath prefix when deployed to GitHub Pages without a custom domain (e.g. "/gokulam_finserve_v2"). */
  basePath: (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, ""),

  shortDescription:
    "Wealth management, mutual funds, SIF, PMS, AIF, bonds, NCDs, corporate FDs, insurance and loans — unified advisory for Indian families and HNIs.",
  seoDescription:
    "Gokulam Finserve offers 13 regulated financial solutions across Wealth (Mutual Funds, SIF, PMS, AIF), Fixed Income (Bonds, NCDs, Corporate FDs), Insurance (LIC, Term Life, Health, General), and Loans (Home & Personal Loans). Use our free SIP, Goal, EMI and Protection calculators.",

  areaServed: "India",
  country: "IN",
  currency: "INR",
  locale: "en_IN",

  keywords: [
    "Gokulam Finserve",
    "financial advisor India",
    "wealth management India",
    "mutual funds SIP calculator",
    "step up SIP calculator",
    "SIF Specialized Investment Fund",
    "PMS Portfolio Management Services",
    "AIF Alternative Investment Fund",
    "corporate fixed deposit AAA",
    "non convertible debentures NCD",
    "government and corporate bonds India",
    "LIC plans advisor",
    "term life insurance India",
    "family floater health insurance",
    "general insurance motor home travel",
    "home loan EMI calculator",
    "home loan balance transfer",
    "personal loan India",
    "goal based financial planning",
    "financial protection check",
    "AMFI registered mutual fund distributor",
    "retirement planning India",
    "child education planning SIP",
  ],

  /** Advisor / distributor identity */
  advisorName: "VR ChinnaRaja",
  advisorDesignation: "AMFI Registered Mutual Fund Distributor",

  /** Primary & secondary phone numbers. Digits only for WhatsApp, country code first. */
  phoneDisplay: "+91 99406 50122",
  phoneHref: "tel:+919940650122",
  secondaryPhoneDisplay: "+91 93836 48939",
  secondaryPhoneHref: "tel:+919383648939",
  whatsappNumber: "919940650122",
  whatsappGreeting: "Hi Gokulam Finserve, I would like a free consultation about my financial plan.",

  emailDisplay: "gokulamfinserve@gmail.com",
  emailHref: "mailto:gokulamfinserve@gmail.com",

  officeAddress: "West Tambaram, Chennai - 600045",

  /** TODO: Replace with real regulatory identifiers. Keep the bracketed placeholders until then. */
  amfiArn: "AMFI Registered Mutual Fund Distributor",
  irdaiLicense: "[IRDAI License No.: to be added]",
  sebiRegistration: "[SEBI Registration No.: to be added]",
} as const;

/** Prefix root-relative local asset paths with `SITE.basePath` for GitHub Pages subpath hosting. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/") || !SITE.basePath || path.startsWith(`${SITE.basePath}/`)) {
    return path;
  }
  return `${SITE.basePath}${path}`;
}
