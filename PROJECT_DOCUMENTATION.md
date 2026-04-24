# RIA 4.0 — Project Documentation

**Industry 4.0 Web Platform**
**Internship Project Report**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Environment Setup & Installation](#2-environment-setup--installation)
3. [Technology Stack](#3-technology-stack)
4. [Project Architecture](#4-project-architecture)
5. [Design System](#5-design-system)
6. [Pages & Routes](#6-pages--routes)
7. [Components Library](#7-components-library)
8. [Lead Capture System](#8-lead-capture-system)
9. [Weekly Progress Summary](#9-weekly-progress-summary)
10. [Future Improvements](#10-future-improvements)

---

## 1. Project Overview

**RIA 4.0** is a modern web platform built to showcase Industry 4.0 solutions. The platform presents three flagship products:

- **RIA 4.0 Repository** — Centralized industrial data repository
- **AF-4.0 TIM** — Total Industrial Monitoring system
- **RIA 4.0 Scan** — Smart industrial scanning solution

The website serves as a lead generation tool, featuring a professional landing page, product pages, sector-specific content, and smart forms for capturing potential client information.

### Key Objectives

- Present the company's Industry 4.0 solutions in a modern, responsive interface
- Generate leads through smart contact and demo request forms
- Establish a scalable design system and reusable component library
- Optimize for SEO and performance using Next.js Server Components

---

## 2. Environment Setup & Installation

### Prerequisites

| Tool       | Version   | Purpose                  |
|------------|-----------|--------------------------|
| Node.js    | >= 18.x   | JavaScript runtime       |
| npm        | >= 9.x    | Package manager          |
| Git        | >= 2.x    | Version control          |

### Installation Steps

```bash
# 1. Clone the repository
git clone <repository-url>
cd myproject

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Open in browser
# Navigate to http://localhost:3000
```

### Available Scripts

| Command         | Description                                |
|-----------------|--------------------------------------------|
| `npm run dev`   | Start development server (Turbopack)       |
| `npm run build` | Create production build                    |
| `npm start`     | Start production server                    |
| `npm run lint`  | Run ESLint for code quality checks         |

### Environment Variables (for future integration)

```env
# Email Service (Resend or SendGrid)
RESEND_API_KEY=your_resend_api_key

# Database (PostgreSQL)
DATABASE_URL=postgresql://user:password@localhost:5432/ria40

# Application
NEXT_PUBLIC_SITE_URL=https://ria40.com
```

---

## 3. Technology Stack

### Core Framework

| Technology       | Version  | Purpose                          |
|------------------|----------|----------------------------------|
| Next.js          | 16.1.6   | React framework (App Router)     |
| React            | 19.2.3   | UI library                       |
| TypeScript       | 5.x      | Type-safe JavaScript             |

### Styling & UI

| Technology       | Version  | Purpose                          |
|------------------|----------|----------------------------------|
| Tailwind CSS     | 4.x      | Utility-first CSS framework      |
| Framer Motion    | latest   | Animations & transitions         |
| Lucide React     | latest   | Icon library (50+ icons used)    |

### Forms & Validation

| Technology         | Version  | Purpose                        |
|--------------------|----------|--------------------------------|
| React Hook Form    | latest   | Performant form management     |
| Zod                | latest   | Schema-based validation        |
| @hookform/resolvers| latest   | Zod + React Hook Form bridge   |

### Development Tools

| Technology               | Purpose                        |
|--------------------------|--------------------------------|
| ESLint 9                 | Code linting                   |
| Babel React Compiler     | Optimized React compilation    |
| PostCSS                  | CSS processing for Tailwind    |

### Fonts (Google Fonts via next/font)

| Font        | Usage        | Weights           |
|-------------|--------------|-------------------|
| Montserrat  | Headings     | 400–800           |
| Open Sans   | Body text    | 400–700           |
| Cairo       | Industrial   | 400, 600, 700     |

---

## 4. Project Architecture

### Directory Structure

```
myproject/
├── public/                          # Static assets
│
├── src/
│   ├── app/                         # Next.js App Router
│   │   ├── layout.tsx               # Root layout (Header + Footer + Metadata)
│   │   ├── page.tsx                 # Homepage
│   │   ├── globals.css              # Design tokens & global styles
│   │   ├── fonts.ts                 # Font configuration
│   │   ├── not-found.tsx            # Custom 404 page
│   │   │
│   │   ├── about/
│   │   │   └── page.tsx             # About page
│   │   ├── solutions/
│   │   │   ├── page.tsx             # Solutions overview
│   │   │   ├── ria-repository/
│   │   │   │   └── page.tsx         # RIA 4.0 Repository product page
│   │   │   ├── ria-tim/
│   │   │   │   └── page.tsx         # AF-4.0 TIM product page
│   │   │   └── ria-scan/
│   │   │       └── page.tsx         # RIA 4.0 Scan product page
│   │   ├── sectors/
│   │   │   └── page.tsx             # Industrial sectors page
│   │   ├── contact/
│   │   │   └── page.tsx             # Contact page
│   │   ├── demo/
│   │   │   └── page.tsx             # Demo request page
│   │   │
│   │   └── api/                     # API Routes
│   │       ├── contact/
│   │       │   └── route.ts         # POST /api/contact
│   │       └── demo/
│   │           └── route.ts         # POST /api/demo
│   │
│   └── components/
│       ├── ui/                      # Reusable UI primitives
│       │   ├── Button.tsx           # Button (5 variants, 3 sizes)
│       │   ├── Card.tsx             # Card (4 variants)
│       │   ├── Icon.tsx             # Centralized icon exports
│       │   └── SectionWrapper.tsx   # Animation wrappers
│       │
│       ├── layout/                  # Layout components
│       │   ├── Header.tsx           # Sticky header + mobile nav
│       │   └── Footer.tsx           # Multi-column footer
│       │
│       ├── home/                    # Homepage sections
│       │   ├── Hero.tsx             # Animated hero section
│       │   ├── Tools.tsx            # 3 product cards
│       │   ├── Stats.tsx            # Scroll-triggered counters
│       │   ├── Industries.tsx       # 6 sector cards
│       │   ├── Testimonials.tsx     # 3 client testimonials
│       │   └── CTA.tsx              # Call-to-action section
│       │
│       ├── solutions/               # Product page components
│       │   └── ProductPageLayout.tsx # Shared product page layout
│       │
│       └── forms/                   # Form components
│           ├── ContactForm.tsx      # Contact form with validation
│           └── DemoRequestForm.tsx  # Demo request form with validation
│
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

### Architecture Decisions

**App Router (Next.js 13+)**
All routing uses file-based App Router with `page.tsx` files. This enables React Server Components by default, reducing client-side JavaScript bundle size.

**Server vs Client Components**
- **Server Components** (default): All pages, layout, footer — they render on the server for better SEO and performance
- **Client Components** (`"use client"`): Header (uses hooks), Hero (uses framer-motion), Stats (uses state), forms (user interaction)

**Component Organization**
- `ui/` — framework-agnostic primitives (Button, Card, Icon)
- `layout/` — structural components used in root layout
- `home/` — page-specific sections for the homepage
- `solutions/` — shared layout for product pages
- `forms/` — form components with built-in validation

---

## 5. Design System

### Color Palette

| Token            | Hex       | Usage                         |
|------------------|-----------|-------------------------------|
| `primary`        | `#2563eb` | Main brand color (blue)       |
| `primary-dark`   | `#1d4ed8` | Hover states                  |
| `primary-light`  | `#3b82f6` | Highlights                    |
| `secondary`      | `#0f172a` | Dark backgrounds              |
| `secondary-light`| `#1e293b` | Dark gradients                |
| `accent`         | `#f97316` | CTA buttons, highlights (orange) |
| `accent-dark`    | `#ea580c` | Accent hover                  |
| `surface`        | `#f8fafc` | Card backgrounds              |
| `surface-alt`    | `#f1f5f9` | Section backgrounds           |
| `muted`          | `#64748b` | Secondary text                |
| `border`         | `#e2e8f0` | Borders and dividers          |
| `success`        | `#16a34a` | Positive states               |
| `error`          | `#dc2626` | Error states, validation      |
| `warning`        | `#d97706` | Warning states                |
| `info`           | `#0891b2` | Informational                 |

### Typography

| Font        | CSS Variable        | Tailwind Class    | Usage              |
|-------------|---------------------|-------------------|--------------------|
| Montserrat  | `--font-montserrat` | `font-heading`    | Headings, titles   |
| Open Sans   | `--font-open-sans`  | `font-sans`       | Body text          |
| Cairo       | `--font-cairo`      | `font-industrial` | Accent text        |

### Button Variants

| Variant     | Appearance                       | Use Case                |
|-------------|----------------------------------|-------------------------|
| `primary`   | Blue background, white text      | Primary actions         |
| `secondary` | Dark background, white text      | Secondary actions       |
| `outline`   | Blue border, transparent bg      | Tertiary actions        |
| `ghost`     | No border, transparent bg        | Inline actions          |
| `accent`    | Orange background, white text    | CTA / high emphasis     |

### Button Sizes

| Size | Padding        | Font Size |
|------|----------------|-----------|
| `sm` | `px-3 py-1.5`  | `text-sm` |
| `md` | `px-5 py-2.5`  | `text-base` |
| `lg` | `px-7 py-3.5`  | `text-lg` |

### Card Variants

| Variant       | Style                          | Use Case                   |
|---------------|--------------------------------|----------------------------|
| `default`     | Light background, subtle shadow| General content            |
| `outlined`    | White bg, border               | Form containers            |
| `elevated`    | White bg, strong shadow        | Highlighted content        |
| `interactive` | Lifts on hover                 | Clickable cards            |

### Animation System

Three reusable animation wrappers built with Framer Motion:

| Component          | Effect                                  |
|--------------------|-----------------------------------------|
| `SectionWrapper`   | Fade in + slide up on scroll            |
| `StaggerContainer` | Parent for staggered child animations   |
| `StaggerItem`      | 150ms delayed fade in + slide up        |

---

## 6. Pages & Routes

### Route Map

| Route                       | Type     | Page Title                    |
|-----------------------------|----------|-------------------------------|
| `/`                         | Static   | RIA 4.0 – Smart Industrial Solutions |
| `/about`                    | Static   | About Us \| RIA 4.0          |
| `/solutions`                | Static   | Solutions \| RIA 4.0         |
| `/solutions/ria-repository` | Static   | RIA 4.0 Repository \| RIA 4.0 |
| `/solutions/ria-tim`         | Static   | AF-4.0 TIM \| RIA 4.0       |
| `/solutions/ria-scan`       | Static   | RIA 4.0 Scan \| RIA 4.0     |
| `/sectors`                  | Static   | Industrial Sectors \| RIA 4.0 |
| `/contact`                  | Static   | Contact \| RIA 4.0           |
| `/demo`                     | Static   | Request a Demo \| RIA 4.0    |
| `/api/contact`              | Dynamic  | Contact form API              |
| `/api/demo`                 | Dynamic  | Demo request API              |
| `/_not-found`               | Static   | 404 error page                |

### Page Descriptions

**Homepage (`/`)**
6 sections: Hero (animated gradient with CTAs), Tools (3 product cards), Stats (scroll-triggered counters), Industries (6 sector cards), Testimonials (3 client reviews), CTA (closing call-to-action).

**About (`/about`)**
5 sections: Hero, Mission (with stat cards), Timeline (2019–2026), Values (4 core values), Team (4 leadership profiles), CTA.

**Solutions (`/solutions`)**
Product overview with 3 alternating product sections, each showing features, description, and screenshot placeholder. Platform features grid. CTA.

**Product Pages (`/solutions/ria-repository`, `/solutions/ria-tim`, `/solutions/ria-scan`)**
Shared layout with: Hero, screenshot carousel, 6 features grid, benefits checklist, CTA. Each page has unique content and color coding.

**Sectors (`/sectors`)**
6 interactive sector cards (Manufacturing, Energy, Logistics, Healthcare, Automotive, Agro-industry) with stats, descriptions, and use cases.

**Contact (`/contact`)**
Info cards (email, phone, office, hours), validated contact form with 6 fields.

**Demo (`/demo`)**
Benefit cards, validated demo request form with 9 fields including product checkboxes.

**404 (`/_not-found`)**
Layered text effect, helpful navigation links.

---

## 7. Components Library

### UI Components

| Component        | File                    | Props                                          |
|------------------|-------------------------|-------------------------------------------------|
| Button           | `ui/Button.tsx`         | variant, size, isLoading, fullWidth, disabled   |
| Card             | `ui/Card.tsx`           | variant, className, onClick                     |
| Icon             | `ui/Icon.tsx`           | Re-exports 50+ icons from lucide-react          |
| SectionWrapper   | `ui/SectionWrapper.tsx` | className, id, delay                            |
| StaggerContainer | `ui/SectionWrapper.tsx` | className                                       |
| StaggerItem      | `ui/SectionWrapper.tsx` | className                                       |

### Layout Components

| Component | File                  | Features                                        |
|-----------|-----------------------|-------------------------------------------------|
| Header    | `layout/Header.tsx`   | Sticky, mobile menu, active links, scroll shadow, CTA |
| Footer    | `layout/Footer.tsx`   | 4-column grid, social links, contact info       |

### Home Page Components

| Component    | File                    | Features                                    |
|--------------|-------------------------|---------------------------------------------|
| Hero         | `home/Hero.tsx`         | Gradient bg, floating shapes, text animation |
| Tools        | `home/Tools.tsx`        | 3 product cards with unique icons           |
| Stats        | `home/Stats.tsx`        | Scroll-triggered counters, 4 stats          |
| Industries   | `home/Industries.tsx`   | 6 sector cards with hover effects           |
| Testimonials | `home/Testimonials.tsx` | 3 reviews with stars and avatars            |
| CTA          | `home/CTA.tsx`          | Gradient CTA section                        |

### Form Components

| Component        | File                        | Fields | Validation |
|------------------|-----------------------------|--------|------------|
| ContactForm      | `forms/ContactForm.tsx`     | 6      | Zod schema |
| DemoRequestForm  | `forms/DemoRequestForm.tsx` | 9      | Zod schema |

### Solution Components

| Component         | File                              | Features                   |
|-------------------|-----------------------------------|----------------------------|
| ProductPageLayout | `solutions/ProductPageLayout.tsx` | Shared layout, carousel, dynamic icons |

---

## 8. Lead Capture System

### Contact Form

**Endpoint:** `POST /api/contact`

**Fields:**

| Field    | Type     | Validation             | Required |
|----------|----------|------------------------|----------|
| name     | text     | Min 2 characters       | Yes      |
| email    | email    | Valid email format      | Yes      |
| company  | text     | None                   | No       |
| phone    | tel      | None                   | No       |
| subject  | select   | One of 4 options       | Yes      |
| message  | textarea | Min 10 characters      | Yes      |

**Subject Options:** General Inquiry, Request a Demo, Technical Support, Partnership Opportunity

### Demo Request Form

**Endpoint:** `POST /api/demo`

**Fields:**

| Field       | Type       | Validation             | Required |
|-------------|------------|------------------------|----------|
| firstName   | text       | Min 2 characters       | Yes      |
| lastName    | text       | Min 2 characters       | Yes      |
| email       | email      | Valid email format      | Yes      |
| company     | text       | Min 2 characters       | Yes      |
| jobTitle    | text       | Min 2 characters       | Yes      |
| phone       | tel        | None                   | No       |
| companySize | select     | One of 4 options       | Yes      |
| products    | checkboxes | At least one selected  | Yes      |
| message     | textarea   | None                   | No       |

**Company Size Options:** 1–50, 51–200, 201–1,000, 1,001+

**Product Options:** RIA 4.0 Repository, AF-4.0 TIM, RIA 4.0 Scan

### Form UX Features

- Real-time validation error messages below each field
- Loading spinner on submit button during API call
- Success screen with green checkmark after submission
- "Send another" link to reset the form
- Server-side validation as a second layer of defense

### Integration Points (TODO)

- **Email Service:** Resend or SendGrid for sending notification emails (code structure ready, commented out in API routes)
- **Database:** Prisma ORM + PostgreSQL for lead storage (code structure ready, commented out in API routes)

---

## 9. Weekly Progress Summary

### Week 1 — Environment Setup
- [x] Node.js, Next.js, TypeScript configured
- [x] Tailwind CSS v4 integrated
- [x] Git repository initialized
- [x] Project scaffolding complete
- [x] Installation documentation created

### Week 2 — Design System & Components
- [x] Color palette with 16+ design tokens
- [x] Typography system (Montserrat, Open Sans, Cairo)
- [x] Button component (5 variants, 3 sizes, loading/disabled)
- [x] Card component (4 variants)
- [x] Icon system (50+ lucide-react icons)
- [x] Responsive Header with mobile navigation
- [x] Multi-column Footer with social links
- [x] Animation system (SectionWrapper, StaggerContainer)

### Week 3 — Homepage
- [x] Hero section with gradient, animations, CTAs
- [x] Tools section with 3 product cards
- [x] Stats section with scroll-triggered counters
- [x] Industries section with 6 sector cards
- [x] Testimonials section with 3 unique reviews
- [x] CTA closing section
- [x] Fully responsive across all breakpoints

### Week 4 — Main Pages
- [x] About page (mission, timeline, values, team)
- [x] Solutions overview page
- [x] Sectors page with interactive cards
- [x] Contact page with validated form
- [x] Custom 404 page
- [x] SEO metadata on all pages

### Week 5 — Product Pages
- [x] Shared ProductPageLayout component
- [x] RIA 4.0 Repository page
- [x] AF-4.0 TIM page
- [x] RIA 4.0 Scan page
- [x] Screenshot carousel
- [x] Features grid and benefits list

### Week 6 — Lead Capture
- [x] ContactForm with Zod validation
- [x] DemoRequestForm with Zod validation
- [x] Dedicated /demo page
- [x] POST /api/contact endpoint
- [x] POST /api/demo endpoint
- [x] Success/error states
- [ ] Email service integration (SendGrid / Resend)
- [ ] Database storage (PostgreSQL + Prisma)
- [ ] Progressive profiling

---

## 10. Future Improvements

### Short-term (Next Sprint)

- **Email integration** — Connect Resend or SendGrid to send notification emails on form submission
- **Database** — Set up Prisma ORM with PostgreSQL to store leads
- **Real assets** — Replace placeholder screenshots/illustrations with actual product visuals
- **Analytics** — Integrate Vercel Analytics or Google Analytics

### Medium-term

- **Dark mode** — Add CSS variable overrides and a toggle component
- **Blog/News** — MDX-powered blog for content marketing
- **Internationalization** — French language support (next-intl)
- **Progressive profiling** — Track returning visitors and pre-fill form fields
- **A/B testing** — Test different CTAs and hero copy

### Long-term

- **CMS integration** — Contentful or Sanity for managing page content
- **Customer portal** — Authenticated area for existing clients
- **Performance monitoring** — Sentry for error tracking
- **E2E testing** — Playwright tests for critical user flows

---

*Document generated for the RIA 4.0 Internship Project — February 2026*
