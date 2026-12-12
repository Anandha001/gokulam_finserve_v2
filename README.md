# GOKULAM FINSERVE (gokulam_finserve_v2)

Single-page marketing and planning site for GOKULAM FINSERVE, a wealth and financial advisory firm covering 13 financial solutions across four pillars: Wealth & Equity, Fixed Income, Protection & Insurance, and Loans & Credit.

The site has interactive planning tools (future wealth simulator, life-goal planner, loan EMI visualizer, protection check), a service explorer with detail drawers, and a consultation request form.

> All projections on the site are illustrative. Returns are not guaranteed. Rates, minimum tickets, cover bands and registration details in the code are placeholders until the client and compliance team approve them.

---

## Table of contents

- [Page sections](#page-sections)
- [Tech stack](#tech-stack)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Brand assets](#brand-assets)
- [Architecture notes](#architecture-notes)
- [Financial math and assumptions](#financial-math-and-assumptions)
- [Content and placeholders to replace](#content-and-placeholders-to-replace)
- [Accessibility and motion](#accessibility-and-motion)
- [Verification](#verification)
- [Known limitations](#known-limitations)

---

## Page sections

Sections appear in this order. Each has a stable `id` used by the navigation.

| Order | Section | `id` | What it does |
| --- | --- | --- | --- |
| 0 | Navbar (sticky) | none | Logo, Services mega-menu, Wealth Calculator, Life Goals, Why Us, Contact, "Free Consultation" CTA. Mobile drawer below `lg`. |
| 1 | Hero | `hero` | Headline with gold accent, trust strip, brand image, and the "See Your Money Grow" card with SIP and horizon pills. |
| 2 | Wealth Lab | `wealth-lab` | Four tabs: Future Wealth Simulator, Life-Goal Planner (`goals`), Loan EMI Visualizer, Smart Protection Check. |
| 3 | Services | `services` | Pillar filter and the 13 service cards. "View Benefits" opens the drawer. |
| 4 | Why Us | `why-us` | Burgundy band with two brand images and four reason cards. |
| 5 | Process | `process` | Four-step journey: discovery, blueprint, execution, reviews and claim support. |
| 6 | Contact | `contact` | WhatsApp button, call and email placeholders, and the consultation form. |
| 7 | Footer | none | Quick links, all 13 services by pillar, placeholder contact details, registration placeholders and risk disclosures. |
| - | Service drawer | none | Overlay dialog with overview, "who should choose this", four benefits, and an "Enquire" action. |

### Navigation behaviour

All navigation goes through `navigateTo(target, { tab? })` in `src/components/AppProvider.tsx`. It sets the Wealth Lab tab (if given) and records a scroll request. An effect then scrolls to the element after the commit, so the target always exists. Section anchors use `scroll-mt-24` to clear the sticky header.

- **Services** in the navbar opens a mega-menu grouped by pillar. It closes on outside click, on Escape, or after a choice. Picking a service opens its drawer.
- **Life Goals** switches the Wealth Lab to the Life-Goal Planner tab and scrolls to `#goals`.
- The hero CTA **Simulate Your Future Wealth** sends its SIP and horizon into the simulator through a seed value.
- Enquiry actions in the drawer, simulator, goals, loans and protection tools pre-fill the contact form and scroll to `#contact`.

---

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) with React 19 and TypeScript 6 (strict)
- [Tailwind CSS v4](https://tailwindcss.com) with theme tokens in `src/app/globals.css`
- [motion](https://motion.dev) (`motion/react`) for the drawer, mobile menu and tab pill animations
- [lucide-react](https://lucide.dev) for icons
- `next/font/google`: Playfair Display (headings) and Plus Jakarta Sans (body)
- Custom SVG charts (no charting library)
- ESLint 9 flat config with `eslint-config-next`

## Requirements

- **Node.js 20.9 or newer.** Next 16 will not build on older versions. Node 22 is what this project was built and verified with.
- npm (ships with Node).

If you use nvm:

```bash
nvm install 22
nvm use 22
```

## Getting started

```bash
npm install
npm run dev        # development server on http://localhost:3000
```

Production check:

```bash
npm run build
npm run start      # serves the production build on http://localhost:3000
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Next.js development server |
| `npm run build` | Production build, including TypeScript and ESLint checks |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint over the project |
| `npm run typecheck` | `tsc --noEmit` |

## Project structure

```
src/
  app/
    layout.tsx            Root layout, fonts, metadata, viewport colour
    page.tsx              Composes the page: AppProvider, Navbar, sections, Footer, ServiceDrawer
    globals.css           Tailwind v4 @theme palette, base styles, gold gridlines, gold slider
    icon.svg              Favicon (copy of the composite crest)
  components/
    AppProvider.tsx       Context: navigation, service drawer, Wealth Lab tab, simulator seed, contact prefill
    BrandLogo.tsx         Crest + two-tier wordmark (light and dark variants)
    SafeImage.tsx         next/image wrapper that swaps in a fallback if a file fails
    ui.tsx                Shared class strings (CONTAINER, buttons, cards) and SectionTitle
    Navbar.tsx            Sticky header, Services mega-menu, mobile drawer
    HeroSection.tsx       Hero copy, trust strip, brand image
    HeroWealthCard.tsx    "See Your Money Grow" card with quick-tap pills
    WealthLab.tsx         Wealth Lab section and tab shell
    lab/
      controls.tsx        TabBar, Segmented (animated pill), RangeField (number box plus gold slider)
      SimulatorPanel.tsx  SIP, lumpsum and step-up projection with presets and savings comparison
      GoalsPanel.tsx      Life goals: required SIP or lumpsum, cost of waiting three years
      LoanPanel.tsx       Home and personal loan EMI, interest split, prepayment saving
      ProtectionPanel.tsx Term cover band, health cover tier, cover gap
    charts/
      GrowthChart.tsx     Custom SVG growth chart with pointer, touch and keyboard tooltips
      EmiDonut.tsx        Custom SVG principal vs interest ring
    ServicesShowcase.tsx  Pillar filter and 13 service cards (id "services")
    ServiceDrawer.tsx     Service detail dialog with scroll lock and Escape to close
    WhyGokulam.tsx        "Why Us" band with brand images (id "why-us")
    WealthJourney.tsx     Four-step process (id "process")
    ContactSection.tsx    WhatsApp, contact placeholders and consultation form (id "contact")
    Footer.tsx            Footer with services by pillar and disclosures
  data/
    services.ts           Pillars, the 13 services (in brief order), helpers
    site.ts               Contact, registration and WhatsApp placeholders (TODO markers)
  lib/
    formatINR.ts          Indian number formatting and investment, loan and protection maths
public/
  images/
    hero-wealth.png       Hero image (source 1536×1024, cropped to 16:10 in layout)
    family-legacy.png     Why Us image (1280×960)
    wealth-strategy.png   Why Us image (1280×960)
    logo-crest.png        Crest raster (256×256)
    logo-crest.svg        Composite crest used by BrandLogo and the favicon
```

## Design system

**Palette, "Royal Heritage Wealth"** (`src/app/globals.css`, `@theme`):

| Role | Token | Hex |
| --- | --- | --- |
| Primary surface | `burgundy` | `#4A0E1F` |
| Deep surface | `wine` | `#2C0712` |
| Background | `ivory` | `#FCF9F2` |
| Alternate section | `champagne` | `#F4ECE0` |
| Accent | `gold` / `gold-bright` / `gold-deep` | `#D49B2A` / `#E8B84B` / `#B8821D` |
| Body text | `espresso` / `espresso-soft` | `#1E1417` / `#57484D` |

Pillar colours are jewel tones defined in `src/data/services.ts`: emerald (Wealth & Equity), amber (Fixed Income), crimson (Protection & Insurance), peacock (Loans & Credit).

**Typography:** Playfair Display for headings and figures, Plus Jakarta Sans for body text. Both load through `next/font/google` and are exposed as `--font-playfair` and `--font-jakarta`.

## Brand assets

The brand visuals in `public/images/` were generated with the Figma MCP and downloaded into the repo. Figma asset URLs expire after about seven days, so none are stored in the code. To replace an asset, export it from Figma and overwrite the file with the same name.

- The hero image source is 3:2. It is cropped to 16:10 with `object-cover`.
- `logo-crest.svg` is a hand-composed crest from the generated crest parts. Gradients run from `#D49B2A` to `#F3CC69`.

## Architecture notes

- **Client boundaries.** Anything that uses state, effects, motion, browser APIs or event handlers is marked `"use client"`. That covers the navbar, hero card, Wealth Lab and its panels, charts, services filter, drawer, contact form and footer. Static sections (Why Us, Process) are server components.
- **No hidden-on-load content.** Sections render visible. There are no `opacity: 0` initial states on page content. Motion is used only for the drawer, mobile menu backdrop and tab pill.
- **Hydration safety.** Charts compute from props only. No window or DOM access happens during render.
- **Seeds and prefills.** `simSeed` and `contactPrefill` carry an `id`. Components apply each new id once, using the React "adjust state during render" pattern. This avoids an extra effect pass and repeat application.
- **Reduced motion.** `MotionConfig reducedMotion="user"` wraps the app. The stylesheet also shortens CSS transitions and sets smooth scrolling to `auto` for `prefers-reduced-motion`.

## Financial math and assumptions

All maths lives in `src/lib/formatINR.ts`.

- **Growth (SIP, step-up, lumpsum).** Monthly compounding at `annualRate / 12`. SIP contributions are paid at the start of each month. Step-up raises the monthly contribution by 10% a year (the default in code).
- **Savings comparison.** The same cash flows at 3.5% p.a.
- **Required SIP and lumpsum (goals).** Standard annuity and present-value formulas at 12% p.a. The "cost of waiting" figure recalculates the required SIP for a horizon three years shorter, with the same target.
- **Loan EMI.** Reducing-balance EMI. The prepayment saving assumes one extra EMI every 12 months.
- **Protection.** Term cover band of 10x to 15x annual income. Health tiers: three or more dependents or income of ₹30L and above gives ₹25L comprehensive cover; one or more dependents or ₹10L and above gives ₹10L family floater; otherwise ₹5L individual.
- **Currency.** Indian grouping (`₹1,23,45,678`), plus Lakh and Crore summaries.

These are planning illustrations. Adjust the assumptions with the client before launch.

## Content and placeholders to replace

Search for `TODO` to find every open item. The main ones:

- `src/data/site.ts`: phone number, WhatsApp number and greeting, email, office address, AMFI ARN and IRDAI licence number. The regulatory identifiers keep their bracketed placeholder text until real values are supplied.
- `src/components/Footer.tsx`: the risk and registration disclosure text needs compliance review before launch.
- `src/components/ContactSection.tsx`: the form simulates a submit with a 900 ms delay. Replace it with a real POST to a CRM, email or form service. The confirmation copy is written for that gap and should be updated when delivery is real.
- `src/app/layout.tsx`: metadata (title, description, site URL) should be checked against the client's brand text.

## Accessibility and motion

- Visible focus rings use the gold `focus-visible` outline.
- Tab lists follow the WAI-ARIA tabs pattern: Arrow keys, Home and End move between tabs.
- Number fields and sliders are paired with visible labels. Number fields commit on Enter or blur and clamp to the allowed range.
- The growth chart is focusable. Arrow keys, Home, End and Escape move and dismiss the tooltip. Pointer and touch input also show the tooltip.
- The service drawer is a modal dialog. It locks body scroll, closes on Escape and on backdrop click, and moves focus to its close button on open.
- Contact form errors are linked with `aria-invalid` and `aria-describedby`. The first invalid field receives focus on submit.

## Verification

Checks run on Node 22 against the production build (`next start`) in headless Chrome:

- `npm run typecheck`: passes with no errors.
- `npm run lint`: passes with no warnings.
- `npm run build`: passes. `/` prerenders as static content.
- Static HTML scan: no `opacity:0` in the prerendered page, and all section ids are present.
- Browser QA (Playwright, 56 checks, desktop 1440×900 and mobile 390×844): all pass with zero console errors. Covered:
  - Every nav target scrolls into view, including the Life Goals tab switch.
  - The Services mega-menu opens, closes on outside click and Escape, and opens the drawer.
  - Hero pills update the projection. The hero CTA seeds the simulator.
  - Presets, savings comparison, growth chart hover and keyboard.
  - Loan and protection tabs, including the protection drawer link.
  - Service filters (4 and 13 counts) and the drawer's enquiry pre-selection.
  - Form validation and the simulated submit.
  - All images load. Mobile has no horizontal overflow and the mobile menu works.

## Known limitations

- The contact form does not send data yet (simulated submit).
- The placeholder contact details, registration numbers and risk copy must be replaced before launch.
- Projections use fixed illustrative rates and do not include inflation or taxes.
- The 13-card services grid leaves one card alone in the last row on desktop.
- The hero image is 3:2 at source and is cropped to 16:10 in the layout.
