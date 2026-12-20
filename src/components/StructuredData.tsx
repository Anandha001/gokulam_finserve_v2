import { FAQS } from "@/data/faq";
import { PILLAR_ORDER, PILLARS, servicesInPillar } from "@/data/services";
import { SITE } from "@/data/site";

/**
 * Server-rendered JSON-LD structured data graph for Google Rich Results and AI search:
 * FinancialService (with all 4 pillar catalogs & 13 products), WebSite, WebApplication,
 * FAQPage (synced 1:1 with visible FAQ copy), and BreadcrumbList.
 */
export function StructuredData() {
  const baseUrl = SITE.url.replace(/\/$/, "");

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FinancialService",
        "@id": `${baseUrl}/#organization`,
        name: SITE.name,
        legalName: SITE.legalName,
        url: baseUrl,
        logo: `${baseUrl}/images/logo-crest.png`,
        image: [
          `${baseUrl}/images/hero-wealth.png`,
          `${baseUrl}/images/family-legacy.png`,
          `${baseUrl}/images/wealth-strategy.png`,
        ],
        description: SITE.seoDescription,
        areaServed: {
          "@type": "Country",
          name: SITE.areaServed,
        },
        currenciesAccepted: SITE.currency,
        email: SITE.emailDisplay,
        address: {
          "@type": "PostalAddress",
          addressCountry: SITE.country,
          streetAddress: SITE.officeAddress,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "13 Financial Solutions",
          itemListElement: PILLAR_ORDER.map((pillarId) => {
            const pillar = PILLARS[pillarId];
            return {
              "@type": "OfferCatalog",
              name: pillar.label,
              itemListElement: servicesInPillar(pillarId).map((service) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "FinancialProduct",
                  name: service.name,
                  description: service.overview,
                  category: pillar.label,
                },
              })),
            };
          }),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: SITE.name,
        description: SITE.shortDescription,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${baseUrl}/#organization`,
        },
      },
      {
        "@type": "WebApplication",
        "@id": `${baseUrl}/#wealth-lab`,
        name: `${SITE.legalName} Interactive Wealth Lab`,
        url: `${baseUrl}/#wealth-lab`,
        applicationCategory: "FinanceApplication",
        operatingSystem: "All",
        browserRequirements: "Requires JavaScript",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: SITE.currency,
        },
        featureList: [
          "Mutual Fund SIP, Step-Up SIP & Lumpsum Growth Simulator",
          "Financial Goal Planner with Cost of Delay Calculator",
          "Home & Personal Loan EMI Calculator with Prepayment Savings",
          "Term Life & Family Health Insurance Protection Check",
        ],
        provider: {
          "@id": `${baseUrl}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${baseUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Wealth Lab Calculators",
            item: `${baseUrl}/#wealth-lab`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "13 Financial Solutions",
            item: `${baseUrl}/#services`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Compare Products",
            item: `${baseUrl}/#compare`,
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "FAQ",
            item: `${baseUrl}/#faq`,
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
