# AURELIA RESIDENCES — Luxury Real Estate Lead Generation Landing Page (Template #2)

A premium, conversion-focused, Arabic-first (**RTL**) real estate landing page template built for luxury residential developments, property developers, real estate agencies, and brokers across **Egypt, Saudi Arabia, UAE, and the wider GCC region**.

> **Demo Notice:** All project details, unit prices, areas, payment plans, statistics, testimonials, and location landmarks included in this repository are **fictional demo data** for presentation purposes only. The lead capture form runs as a **frontend-only local simulation** and does not submit data to any backend or CRM out of the box.

---

## Key Features

- **Luxury Real Estate Design Direction:** Deep Forest Green, Warm Ivory, Charcoal, and Muted Bronze/Champagne palette with editorial Arabic (`IBM Plex Sans Arabic`) and serif display (`Cormorant Garamond`) typography.
- **Arabic-First & RTL by Default:** Built with `dir="rtl"` and `lang="ar"`, structured for future English/LTR localization.
- **15 Conversion-Focused Sections:**
  - Transparent-to-solid sticky Navigation Header + Mobile Drawer
  - Cinematic Architectural Hero Section
  - Project Introduction & Architectural Philosophy
  - Animated Project Highlights & Key Statistics
  - Filterable Residential Units (Apartments, Duplexes, Penthouses, Villas)
  - Illustrative Payment Plans & Pricing Cards
  - Interactive Project Gallery with Category Filters & Keyboard-Accessible Lightbox
  - Amenities & Facilities Grid
  - Strategic Location & Nearby Landmarks (with Google Maps embed support + demo placeholder)
  - Developer Trust & Demo Social Proof Section
  - Virtual Tour / Video Presentation Modal
  - Interactive FAQ Accordion
  - Multi-Market Lead Generation Form (Egypt, KSA, UAE, Kuwait, Qatar, Bahrain, Oman) with country-specific phone validation & CRM-ready `LeadPayload`
  - Final Conversion CTA, Footer with Legal Notice Modals, and Smart Sticky Mobile CTA
- **Centralized Content Configuration:** Easily customize project branding, markets, currencies, units, payment plans, gallery, amenities, and FAQs from `src/data/` without modifying UI components.
- **Accessibility & Performance:** Respects `prefers-reduced-motion`, uses `next/image` optimization (AVIF/WebP), strict TypeScript (zero `any`), and clean semantic HTML.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
src/
├── app/
│   ├── globals.css          # Luxury palette tokens & base RTL styles
│   ├── layout.tsx           # Fonts, SEO/Open Graph metadata, RTL root layout
│   └── page.tsx             # Main landing page orchestrator
├── components/
│   ├── layout/
│   │   ├── Header.tsx       # Scroll-aware header & mobile navigation
│   │   ├── Footer.tsx       # Footer & legal notice modals
│   │   └── MobileCTA.tsx    # Smart sticky mobile conversion bar
│   ├── sections/            # All landing page sections
│   └── ui/                  # Reusable UI primitives (Button, Cards, Headings, Animations)
├── data/
│   ├── project.ts           # Markets, navigation, hero, intro, stats, location, trust, tour
│   ├── units.ts             # Unit categories & listings
│   ├── payment-plans.ts     # Payment plan configurations
│   ├── amenities.ts         # Amenities & gallery items
│   └── faqs.ts              # Frequently asked questions
├── lib/
│   ├── utils.ts             # Currency, area, phone formatting & smooth scroll helpers
│   └── validation.ts        # Market-aware phone & lead form validation
└── types/
    ├── project.ts           # Strict TypeScript interfaces for project config
    └── lead.ts              # Strict TypeScript interfaces for lead form & payload