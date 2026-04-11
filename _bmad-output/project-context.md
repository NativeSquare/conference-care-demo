---
project_name: 'conference.care'
user_name: 'NativeSquare Team'
date: '2026-04-11'
sections_completed: ['product_context', 'technology_stack', 'language_rules', 'framework_rules', 'testing_rules', 'code_quality', 'workflow_rules', 'critical_rules']
existing_patterns_found: 12
---

# Project Context for AI Agents

_This file contains the product vision, business context, and critical implementation rules for the Conference.care marketing website._

---

## Product Overview

### What is Conference.care?

Conference.care is an Australian healthcare platform that facilitates **multidisciplinary case conferences** — structured meetings where a patient's GP meets with specialists, allied health, and mental health professionals to collaboratively discuss treatment plans.

The platform solves the problem of **fragmented care coordination** in Australia's healthcare system. Today, GPs manage increasingly complex patients with multiple conditions, but communication between disciplines is poor: correspondence is slow, phone calls lead to phone-tag, and none of this coordination time is billable.

Conference.care makes case conferencing easy by handling scheduling, compliance, documentation, and billing — turning non-billable coordination into **Medicare-rebated, structured collaboration**.

### The Problem We Solve

- **1 in 5** Australians see three or more health professionals for the same condition
- **1 in 6** of these experience issues due to poor communication between their care providers
- GPs spend up to **8 hours/week** on non-billable care coordination
- Standard correspondence (referral letters, phone calls) is asynchronous, single-clinician, and non-billable
- Case conferences are the Medicare-funded alternative: real-time, multi-clinician, billable discussions

### The Solution

A secure videoconferencing platform purpose-built for case conferences that:

- **Schedules** conferences by syncing clinician calendars and finding mutual availability
- **Ensures compliance** with 100+ Medicare MBS item numbers automatically
- **Documents** discussions collaboratively with AI-assisted formatting
- **Handles consent** via automated patient SMS for bulk billing
- **Provides equipment** — free iPads with cellular data to all GPs and specialists
- **Supports clinicians** with a 24/7 clinician-led support team

### Target Audiences

| Audience | Value Proposition | Route |
|---|---|---|
| **GPs** | Get specialist input easily, increase billings, 100% free | `/platform/gps` |
| **Allied Health** | Get invited to case conferences, grow referrals, get paid | `/platform/allied-health` |
| **Specialists** | Coordinate or participate, free iPad, 100% free | `/platform/specialists` |
| **Practice Owners** | Increase clinic revenue, reduce admin, improve satisfaction | `/platform/practice-owners` |
| **Patients** | Coordinated care, no cost (Medicare-covered), better outcomes | `/why-case-conferencing/patients` |

### Business Model

- **100% free** for GPs and specialists (always)
- **Free to sign up** for allied health — service fee deducted from their Medicare rebate
- Revenue comes from the allied health service fee
- Free iPads provided to all medical practitioners

### Key Differentiators

- **Clinician-built**: Founded by Dr Daniel Nguyen (GP) and Trent Raykos (Physiotherapist) — not a tech company entering healthcare
- **Medicare compliance**: Built in consultation with Medicare and Avant Legal (Australia's leading MDO advisor)
- **Privacy & security**: ASD Essential Eight aligned, SMB 1001 Platinum certified, Privacy Act compliant
- **Clinical support**: 24/7 access to clinician-led support team
- **Equipment provided**: Free iPads with cellular data eliminate connectivity barriers
- **Research-backed**: Partnered with research institutions running RCTs on case conferencing outcomes

### Market Context (Australia-Specific)

- Case conferences are rebated by Medicare under **100+ MBS item numbers**
- GP-organised conferences: GP + at least 2 additional participants
- Specialist-organised conferences: Specialist + at least 3 additional participants
- At least one participant must be a non-medical professional (e.g., allied health)
- Time tiers: GPs (15/20/40 min), Allied Health (15/20/40 min), Specialists (15/30/45 min)
- Participants do NOT need a pre-existing relationship with the patient
- Conferences can be conducted in person, by phone, or via teleconference (must be synchronous)

### Research & Social Impact

- Running multiple research projects including RCTs on chronic disease management, cost-effectiveness analyses, and rural care studies
- **Free service** to all Indigenous health practitioners and Aboriginal Medical Centres (Close the Gap initiative)
- Rolling out to rural and regional GPs to reduce health disparities
- Active across 5+ Australian states with 100+ clinicians and 80+ practices

---

## Website Structure

This is a **marketing/vitrine website** (not the platform itself). Its purpose is to:

1. Explain what case conferencing is and why it matters
2. Convert GPs, specialists, allied health, and practice owners into platform users
3. Educate patients so they can request case conferences from their GP
4. Establish SEO authority on "case conferencing" in Australia

### Site Map (10 Pages, 7 Unique Configurations)

| # | Page | Route | Config |
|---|---|---|---|
| 1 | Home | `/` | Unique — aggregates content from other pages |
| 2 | Who We Are | `/who-we-are` | Unique — company story, team, research, community |
| 3 | Why CC: Providers | `/why-case-conferencing/providers` | Unique — SEO authority page, 19 sections |
| 4 | Why CC: Patients | `/why-case-conferencing/patients` | Unique — simple, reassuring patient explainer |
| 5 | Platform: GPs | `/platform/gps` | **Template A** |
| 6 | Platform: Allied Health | `/platform/allied-health` | Template A variant |
| 7 | Platform: Specialists | `/platform/specialists` | Template A variant |
| 8 | Platform: Practice Owners | `/platform/practice-owners` | Template A variant |
| 9 | Our Clinicians | `/clinicians` | Unique — filterable directory from API |
| 10 | Contact | `/contact` | Unique — toggle form + testimonials |

Pages 5-8 share a single `PlatformPage` template driven by audience-specific config objects.

### Design Direction

- Modern SaaS aesthetic inspired by clean, card-based layouts with rounded corners
- Light backgrounds, mist/blue accent palette, professional healthcare feel
- Trustworthy and clinical without being cold — approachable for both clinicians and patients
- Responsive across all breakpoints
- Dark mode supported

---

## Technology Stack & Versions

| Technology | Version | Notes |
|---|---|---|
| Next.js | 16.1.7 | App Router, RSC, Turbopack dev |
| React | 19.2.4 | Server Components by default |
| TypeScript | 5.9.3 | Strict mode enabled |
| Tailwind CSS | 4.2.1 | Via @tailwindcss/postcss |
| shadcn | 4.2.0 | Style: `radix-vega`, Base color: `mist` |
| Radix UI | 1.4.3 | Underlying shadcn primitives |
| Lucide React | 1.8.0 | Icon library |
| next-themes | 0.4.6 | Dark mode via class strategy |
| class-variance-authority | 0.7.1 | Component variant system |
| tailwind-merge | 3.5.0 | Class deduplication via `cn()` |
| pnpm | — | Package manager |
| Prettier | 3.8.1 | + prettier-plugin-tailwindcss |
| ESLint | 9.x | next/core-web-vitals + typescript |

### Version Constraints

- shadcn v4 CLI: `npx shadcn@latest add <component>` (not `npx shadcn-ui`)
- Radix imports: `import { Slot } from "radix-ui"` (not `@radix-ui/react-slot`)
- Tailwind v4: no `tailwind.config.js` — config is in `app/globals.css` via `@theme inline`

---

## Critical Implementation Rules

### TypeScript

- Strict mode ON — no `any`, no implicit returns
- Path alias: `@/*` maps to project root
- ESM imports only, no CommonJS `require()`
- Named exports preferred; use `import type` for type-only imports

### Formatting (Prettier)

- No semicolons, double quotes, trailing commas ES5, print width 80
- Tailwind class sorting automatic via `prettier-plugin-tailwindcss`
- `cn()` and `cva()` registered as Tailwind functions

### Next.js App Router

- RSC by default — `"use client"` only when using hooks/events/browser APIs
- Metadata via `export const metadata` — not `<Head>`
- Always `next/image` and `next/link`
- Inter font via `--font-sans` CSS variable

### shadcn

- Preset: `radix-vega` + `mist` — NOT default shadcn theme
- Install: `npx shadcn@latest add <name>` → lands in `components/ui/`
- Custom components go in `components/` root, not `components/ui/`
- Use `cn()` from `@/lib/utils` for all class merging

### Color System

- oklch values in CSS custom properties (`app/globals.css`)
- NEVER hardcode colors — use semantic tokens (`bg-primary`, `text-muted-foreground`, etc.)
- Dark mode via `.dark` class, chart colors `--chart-1` through `--chart-5`

### File Organization

- `components/ui/` — shadcn managed components
- `components/` — custom shared section components (kebab-case files)
- `components/sections/` — page-section compositions
- `app/<route>/_components/` — page-scoped components
- `lib/data/` — data/config files
- `hooks/` — custom React hooks
- No `src/` directory

### Quality Gates

- `pnpm typecheck` — TypeScript verification
- `pnpm lint` — ESLint compliance
- `pnpm format` — Prettier auto-format
- No test framework installed yet — manual browser verification for now

### Critical Don'ts

- Do NOT install external carousel, animation, or charting libraries — use CSS/Tailwind
- Do NOT add `"use client"` to components that don't need interactivity
- Do NOT modify shadcn components in `components/ui/` — extend via wrapper components
- Do NOT use string interpolation for Tailwind classes (won't survive purging) — use static class maps
- Do NOT create a `tailwind.config.js` — Tailwind v4 config lives in `globals.css`
