# Arihant Jain — Interactive Scrollytelling Portfolio

**Interactive Scrollytelling Portfolio with Sanity CMS**

A full-stack developer portfolio built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Sanity v7**. It combines a 120-frame HTML5 Canvas scrollytelling hero with an embedded headless CMS (`/studio`) and resilient local fallback data.

---

## Overview

This application serves as both a high-craft personal portfolio and a self-managed content platform. Visitors experience a scroll-synchronized 120-frame visual sequence paired with interactive modals for multi-role work history, architecture highlights, categorized skills, achievements, competitive programming profiles, and a dedicated `/about` page. Content owners can update copy, reorder projects, upload Resume PDFs, and toggle profile visibility from `/studio` without redeploying code.

---

## Problem & Solution

- **Problem:** Traditional developer portfolios are either static sites that require code edits and redeploys for every resume update, or generic templates that fail to communicate engineering depth and product craft.
- **Solution:**
  - **Embedded Headless CMS (`/studio`):** Integrates Sanity Studio v7 with custom schemas (`siteSettings`, `project`), `@sanity/orderable-document-list` drag-to-reorder support, and `@sanity/vision` GROQ tooling.
  - **Zero-Config Resilience:** If `NEXT_PUBLIC_SANITY_PROJECT_ID` is omitted or a remote fetch fails, `getPortfolioContent()` gracefully falls back to typed local defaults (`src/data/portfolio.ts`) and renders setup instructions at `/studio`.
  - **Dynamic Tenure Calculation:** `enrichExperienceDurations()` parses role date ranges and automatically computes per-role and multi-role company tenures (including active `"Present"` roles) at request time.

---

## Key Features

- **120-Frame Canvas Scrollytelling (`ScrollyCanvas.tsx`):** Preloads 120 WebP frames (`/sequence/frame_000.webp`–`frame_119.webp`) with a live preload progress bar, DPR-capped `<canvas>` rendering, `requestAnimationFrame` scrubbing, and nearest-loaded-frame fallback.
- **Scroll-Driven Experience Timeline (`Overlay.tsx`):** Transitions across 4 scroll-linked sections and uses `ResizeObserver` to measure experience list overflow so page scroll glides through 100% of career history before unsticking.
- **Organization-Linked Modals (`ProjectDetailModal.tsx`, `Overlay.tsx`):** Portaled modals (`createPortal` to `document.body`) with scroll locking (`useScrollLock`), `Escape`-key dismissal, and automatic matching of projects to organizations.
- **Configurable Profiles & Floating Dock (`Profiles.tsx`, `Footer.tsx`, `SocialIcons.tsx`):** Supports LeetCode, CodeChef, GeeksforGeeks, HackerRank, GitHub, LinkedIn, Email, Phone, and Resume PDFs with CMS-driven ordering and visibility toggles. An `IntersectionObserver`-powered `FloatingSocialDock` hides automatically when the footer dock enters view.
- **Dedicated About Page (`/about`):** Showcases engineering principles, education timeline, career journey chapters, areas of interest, values beyond work, and creator profiles.

---

## Tech Stack

- **Framework & Language:** Next.js `16.5.1` (App Router, `force-dynamic`), React `19.3.1`, TypeScript `^5`
- **Styling & Motion:** Tailwind CSS `^4.0.0` (`@tailwindcss/postcss`), Framer Motion `^12.0.0`, Lucide React `^0.475.0`
- **CMS & Data:** Sanity `^7.1.0`, `next-sanity` `^13.5.2`, `@sanity/orderable-document-list` `^3.0.3`, `@sanity/vision` `^7.1.0`, `@sanity/image-url` `^2.2.0`
- **Tooling:** ESLint `^10` (`eslint-config-next`)

---

## Project Structure

```text
├── sanity.config.ts                 # Embedded Sanity Studio configuration (/studio)
├── next.config.ts                   # Next.js config (cdn.sanity.io remotePatterns)
├── scripts/
│   ├── seed-sanity.mjs              # Seed script for Sanity dataset (npm run seed:sanity)
│   └── seed-about-me.mjs            # About Me content seed script
├── public/
│   └── sequence/                    # 120 WebP frames for ScrollyCanvas
└── src/
    ├── app/
    │   ├── page.tsx                 # Main portfolio route (/)
    │   ├── about/page.tsx           # About Me route (/about)
    │   └── studio/[[...tool]]/      # Embedded Sanity Studio (/studio)
    ├── components/
    │   ├── ScrollyCanvas.tsx        # 120-frame canvas scrollytelling hero
    │   ├── Overlay.tsx              # Scroll-linked narrative & Experience timeline
    │   ├── Projects.tsx             # Projects, Skills & Achievements sections
    │   ├── ProjectDetailModal.tsx   # Portaled project detail modal
    │   ├── Profiles.tsx             # Competitive coding & GitHub profile links
    │   ├── AboutContent.tsx         # /about page layout & sections
    │   ├── Header.tsx               # Scroll-aware glassmorphic navigation header
    │   ├── Footer.tsx               # Connect section & Studio link
    │   ├── SocialIcons.tsx          # Custom SVGs & IntersectionObserver FloatingSocialDock
    │   └── StudioClient.tsx         # NextStudio client wrapper
    ├── data/portfolio.ts            # Typed default fallback content
    ├── lib/
    │   ├── portfolio-loader.ts      # Sanity GROQ loader with automatic default fallback
    │   ├── duration.ts              # Dynamic role & company tenure calculator
    │   └── useScrollLock.ts         # Modal scroll-lock hook
    ├── sanity/
    │   ├── env.ts                   # Sanity environment & configuration check
    │   ├── lib/queries.ts           # GROQ queries (SITE_SETTINGS_QUERY, PROJECTS_QUERY)
    │   └── schemaTypes/             # project & siteSettings Sanity schemas
    └── types/portfolio.ts           # TypeScript interfaces
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional):**
   Copy `.env.example` to `.env.local`. If `NEXT_PUBLIC_SANITY_PROJECT_ID` is left empty, the app runs seamlessly using built-in default content.
   ```bash
   cp .env.example .env.local
   ```
   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
   ```
   *(If using Sanity, add `http://localhost:3000` to **API → CORS Origins** in Sanity Manage with **Allow credentials** enabled.)*

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   - Portfolio: `http://localhost:3000`
   - About Page: `http://localhost:3000/about`
   - Sanity Studio: `http://localhost:3000/studio`

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```
