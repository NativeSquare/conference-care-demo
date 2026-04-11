# Story 3.4: Platform — For Specialists

Status: ready-for-dev

## Story

As a specialist visiting the Conference.care website,
I want a dedicated platform page that explains how the platform works for specialists — both coordinating and participating in case conferences,
so that I understand the value, revenue opportunity, and workflow before signing up.

## Acceptance Criteria

1. **Page renders at `/platform/specialists`** — The route loads without errors, renders all sections in the PlatformPage template order, and displays specialist-specific content throughout.
2. **How It Works has two functional tabs** — The HowItWorks component renders in TABBED mode with Tab 1: "Coordinating case conferences for your patients" (12-step coordinator flow adapted from GP, replacing "GP" with "Specialist") and Tab 2: "Participating in case conferences with GPs" (10-step participant flow adapted from Allied Health, replacing "Allied health" with "Specialist"). Clicking tabs switches content without page reload.
3. **iPad section included** — The IpadSection renders with `audienceLabel: "Specialists"`.
4. **Revenue calculator with specialist data** — The RevenueCalculator renders with `variant: "specialist"` and placeholder specialist profession data (final rates pending client input). Slider and bar chart are functional.
5. **SEO metadata** — Page has unique `<title>` and `<meta name="description">` relevant to specialists and case conferencing.
6. **All 14 sections render** — Hero, Free Badge, Client Logos, Benefits, Revenue Calculator, Comparison Table, How It Works, iPad, Clinical Support Team, Compliance, Integrations, Testimonials, FAQ (16 items), CTA Banner — all present and populated.
7. **Integrations section** — Shows Genie, Gentu, Xestro, Cliniko, Halaxy, Zedmed with heading "Integrates with Genie, Gentu, Zedmed, and More".

## Tasks / Subtasks

- [ ] Task 1: Create the specialist page config data file (AC: #1, #5, #6, #7)
  - [ ] 1.1 Create `app/platform/specialists/page.tsx` (or update stub if Story 3.1 already created a placeholder)
  - [ ] 1.2 Export `metadata` object: `title: "For Specialists | Conference.care"`, `description` summarizing specialist value proposition
  - [ ] 1.3 Define the full `PlatformPageConfig` object with all specialist-specific content (see Dev Notes for exact data)

- [ ] Task 2: Populate Hero section data (AC: #6)
  - [ ] 2.1 Set hero tag, title ("Connected Care. Better Care."), subtitle ("Conference.care makes getting specialist input easy..."), and CTAs (Sign Up Free + Request Demo)

- [ ] Task 3: Populate Free Badge data (AC: #6)
  - [ ] 3.1 Set heading: "100% Free for Specialists. Always." and subtext about no hidden fees, free iPad

- [ ] Task 4: Populate Benefits data (AC: #6)
  - [ ] 4.1 Set 6 benefit cards matching GP benefits: Improve patient outcomes, Boost adherence, More effective care plans, Specialist advice faster, Build referral network, Increase billings
  - [ ] 4.2 Select appropriate Lucide icons for each card

- [ ] Task 5: Populate Revenue Calculator data (AC: #4)
  - [ ] 5.1 Set `variant: "specialist"` and provide placeholder `professions` array with specialist disciplines (Geriatrician, Cardiologist, Endocrinologist, Neurologist, etc.) and placeholder rates
  - [ ] 5.2 Add disclaimer noting rates are placeholders pending client data

- [ ] Task 6: Populate Comparison Table data (AC: #6)
  - [ ] 6.1 Reuse same comparison rows as GP page (standard care vs Conference.care)

- [ ] Task 7: Populate How It Works TABBED data (AC: #2)
  - [ ] 7.1 Set `tabs` prop (NOT `steps`) with two tabs
  - [ ] 7.2 Tab 1 label: "Coordinating case conferences for your patients" — 12 steps adapted from GP flow, replacing "GP" with "Specialist" in descriptions
  - [ ] 7.3 Tab 2 label: "Participating in case conferences with GPs" — 10 steps adapted from AH flow, replacing "Allied health" with "Specialist" in descriptions

- [ ] Task 8: Populate iPad section data (AC: #3)
  - [ ] 8.1 Set `audienceLabel: "Specialists"`

- [ ] Task 9: Populate Clinical Support Team data (AC: #6)
  - [ ] 9.1 Set `audienceLabel: "Specialists"`, placeholder team members, and relevant assist topics

- [ ] Task 10: Populate Integrations data (AC: #7)
  - [ ] 10.1 Set heading: "Integrates with Genie, Gentu, Zedmed, and More"
  - [ ] 10.2 Set subtext describing PMS integration benefits
  - [ ] 10.3 Set logos array: Genie, Gentu, Xestro, Cliniko, Halaxy, Zedmed (placeholder image paths)

- [ ] Task 11: Populate Testimonial data (AC: #6)
  - [ ] 11.1 Set placeholder testimonial: Dr X FRACP, Geriatrician

- [ ] Task 12: Populate FAQ data (AC: #6)
  - [ ] 12.1 Add all 16 FAQ items — this combines GP FAQ items + AH FAQ items adapted for specialists
  - [ ] 12.2 Set heading: "Frequently Asked Questions"

- [ ] Task 13: Populate CTA Banner data (AC: #6)
  - [ ] 13.1 Set heading, subtext, and CTAs matching GP CTA pattern (Sign Up Free + Request Demo)

- [ ] Task 14: Populate Client Logos data (AC: #6)
  - [ ] 14.1 Reuse same LogoSlider data as GP page (placeholder logos)

- [ ] Task 15: Visual verification (AC: #1, #2, #3, #4, #6)
  - [ ] 15.1 Verify all 14 sections render in correct template order
  - [ ] 15.2 Verify tab switching works in How It Works section
  - [ ] 15.3 Verify iPad section is present
  - [ ] 15.4 Verify revenue calculator slider and chart are functional
  - [ ] 15.5 Verify page at `/platform/specialists` loads without hydration errors

## Dev Notes

### This Story is Data Population, Not Component Creation

All components exist from Epic 1. The PlatformPage template exists from Story 3.1. This story ONLY populates the `PlatformPageConfig` object for the specialist audience. Do NOT modify any shared components or the template.

### Key Differentiator: TABBED How It Works

The specialist page is the ONLY platform page that uses the TABBED variant of the HowItWorks component (C-14). This is the critical differentiator from GP (single flow) and Allied Health (single flow).

Use the `tabs` prop, NOT the `steps` prop:

```typescript
howItWorks: {
  tabs: [
    {
      label: "Coordinating case conferences for your patients",
      steps: [
        // 12 steps from GP coordinator flow, with "Specialist" replacing "GP"
        { number: 1, title: "Choose a time", description: "Select a time that works for your specialist practice..." },
        { number: 2, title: "Add patients", description: "Add the patient you want to discuss..." },
        { number: 3, title: "Choose clinicians", description: "Select the GPs and allied health clinicians to invite..." },
        { number: 4, title: "Invite patient", description: "..." },
        { number: 5, title: "Join the conference", description: "..." },
        { number: 6, title: "Share clinical records", description: "..." },
        { number: 7, title: "Document outcomes", description: "..." },
        { number: 8, title: "Refer to clinicians", description: "..." },
        { number: 9, title: "Set recall", description: "..." },
        { number: 10, title: "Obtain consent", description: "..." },
        { number: 11, title: "Follow up", description: "..." },
        { number: 12, title: "View upcoming", description: "..." },
      ],
    },
    {
      label: "Participating in case conferences with GPs",
      steps: [
        // 10 steps from AH participant flow, with "Specialist" replacing "Allied health"
        { number: 1, title: "Create your profile", description: "Set up your specialist profile on Conference.care..." },
        { number: 2, title: "Set your availability", description: "..." },
        { number: 3, title: "Get invited", description: "..." },
        { number: 4, title: "Request conferences", description: "..." },
        { number: 5, title: "Join the conference", description: "..." },
        { number: 6, title: "Document outcomes", description: "..." },
        { number: 7, title: "Accept referrals", description: "..." },
        { number: 8, title: "Bulk billing consent", description: "..." },
        { number: 9, title: "Receive payment", description: "..." },
        { number: 10, title: "View upcoming", description: "..." },
      ],
    },
  ],
}
```

### Revenue Calculator Specialist Data

Use `variant: "specialist"` with placeholder professions. The actual rates and MBS item numbers are pending from the client. Use reasonable placeholder values:

```typescript
revenue: {
  variant: "specialist",
  professions: [
    { label: "Geriatrician", hourlyRate: 350, ccRate: 450 },
    { label: "Cardiologist", hourlyRate: 380, ccRate: 480 },
    { label: "Endocrinologist", hourlyRate: 350, ccRate: 450 },
    { label: "Neurologist", hourlyRate: 370, ccRate: 470 },
    { label: "Rheumatologist", hourlyRate: 350, ccRate: 450 },
    { label: "Psychiatrist", hourlyRate: 320, ccRate: 420 },
  ],
}
```

**Pending from client:** Standard specialist consult rates per discipline, specialist case conference MBS item numbers + rebate amounts per time tier (15/30/45 min).

### Integrations — Specialist-Specific PMS

```typescript
integrations: {
  heading: "Integrates with Genie, Gentu, Zedmed, and More",
  subtext: "Conference.care connects directly to your practice management software.",
  logos: [
    { src: "/images/integrations/genie.svg", alt: "Genie" },
    { src: "/images/integrations/gentu.svg", alt: "Gentu" },
    { src: "/images/integrations/xestro.svg", alt: "Xestro" },
    { src: "/images/integrations/cliniko.svg", alt: "Cliniko" },
    { src: "/images/integrations/halaxy.svg", alt: "Halaxy" },
    { src: "/images/integrations/zedmed.svg", alt: "Zedmed" },
  ],
}
```

### FAQ — 16 Items (Combined GP + AH)

The specialist FAQ combines items from both the GP FAQ (15 items) and the Allied Health FAQ (12 items), resulting in 16 unique items covering both coordinating and participating perspectives. Since the exact FAQ text is marked "provided in doc" but not included inline in the epics, the dev agent should:

1. Check if Stories 3.2 (GP) and 3.3 (Allied Health) have been implemented — if so, reference their FAQ data
2. If those stories are not yet implemented, use placeholder FAQ items covering both coordinator and participant perspectives:
   - What is a case conference?
   - How does Conference.care work for specialists?
   - Is Conference.care free for specialists?
   - What equipment do I need?
   - How long does a case conference take?
   - What are the MBS item numbers for specialists?
   - How do I get paid for case conferences?
   - Can I coordinate case conferences for my patients?
   - Can I participate in conferences organized by GPs?
   - How do I integrate with my practice management software?
   - Is patient consent required?
   - How is patient data protected?
   - What types of patients benefit from case conferences?
   - How many clinicians can participate?
   - Do I receive a free iPad?
   - How do I sign up?

### Testimonial — Placeholder

```typescript
testimonials: {
  testimonials: [
    {
      quote: "Conference.care has transformed how I collaborate with GPs on complex cases.",
      name: "Dr X",
      title: "FRACP, Geriatrician",
    },
  ],
}
```

### Content Reuse from GP Page (Story 3.2)

Many sections share identical or near-identical content with the GP page:
- **Hero:** Same as GP ("Connected Care. Better Care.")
- **Benefits:** Same 6 cards as GP
- **Comparison table:** Same rows as GP
- **CTA Banner:** Same as GP
- **Client Logos:** Same logo set as GP
- **Clinical Support Team:** Same structure, different `audienceLabel`

If Story 3.2 has been implemented, the dev agent should reference that config for consistency. If not, create the content independently using the epics descriptions.

### Free Badge Content

```typescript
freeBadge: {
  heading: "100% Free for Specialists. Always.",
  subtext: "No hidden fees or charges. Free iPad provided.",
}
```

### Component Import Paths (from Story 3.1)

```typescript
import { HeroSection } from "@/components/hero-section"
import { FreeBadge } from "@/components/free-badge"
import { LogoSlider } from "@/components/logo-slider"
import { BenefitCards } from "@/components/benefit-cards"
import { RevenueCalculator } from "@/components/revenue-calculator"
import { ComparisonTable } from "@/components/comparison-table"
import { HowItWorks } from "@/components/how-it-works"
import { IpadSection } from "@/components/ipad-section"
import { ClinicalSupportTeam } from "@/components/clinical-support-team"
import { ComplianceSection } from "@/components/compliance-section"
import { IntegrationsGrid } from "@/components/integrations-grid"
import { TestimonialSlider } from "@/components/testimonial-slider"
import { FaqAccordion } from "@/components/faq-accordion"
import { CtaBanner } from "@/components/cta-banner"
```

**Verify actual export names** — some components may use `export default` instead of named exports.

### Page File Pattern

```typescript
// app/platform/specialists/page.tsx
import type { Metadata } from "next"
import { PlatformPage } from "@/components/templates/platform-page"
import type { PlatformPageConfig } from "@/lib/types/platform-page"

export const metadata: Metadata = {
  title: "For Specialists | Conference.care",
  description:
    "Conference.care makes case conferencing easy for specialists. Coordinate or participate in conferences with GPs and allied health. 100% free. Free iPad included.",
}

const config: PlatformPageConfig = {
  audience: "specialist",
  hero: { /* ... */ },
  freeBadge: { /* ... */ },
  logos: { /* ... */ },
  benefits: { /* ... */ },
  revenue: { /* ... */ },
  comparison: { /* ... */ },
  howItWorks: { tabs: [ /* Tab 1, Tab 2 */ ] },
  ipad: { audienceLabel: "Specialists" },
  clinicalSupport: { /* ... */ },
  integrations: { /* ... */ },
  testimonials: { /* ... */ },
  faq: { /* 16 items */ },
  cta: { /* ... */ },
}

export default function SpecialistsPage() {
  return <PlatformPage config={config} />
}
```

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The page file is a Server Component — no `"use client"`.
- **Styling:** Tailwind CSS 4. No custom CSS needed — all styling handled by shared components.
- **shadcn:** Style `radix-vega`, base color `mist`. Path aliases: `@/components`, `@/lib/utils`.
- **Font:** Inter (configured in `app/layout.tsx`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **No new dependencies.** This story only populates data into the existing template.
- **File to create/modify:** `app/platform/specialists/page.tsx` — this is the ONLY file touched.

### Anti-Patterns to Avoid

- **Do NOT modify any Epic 1 component.** All 14 section components are shared across multiple pages.
- **Do NOT modify the PlatformPage template** (`components/templates/platform-page.tsx`). It is shared.
- **Do NOT modify the PlatformPageConfig type** (`lib/types/platform-page.ts`). It is shared.
- **Do NOT add `"use client"`** to the page file. Interactive components manage their own client boundaries internally.
- **Do NOT use `steps` prop on HowItWorks** — the specialist page MUST use `tabs` to enable the tabbed variant.
- **Do NOT create separate data files** — keep the config inline in the page file for simplicity and single-file ownership.
- **Do NOT install any new packages.**
- **Do NOT create or modify image/asset files** — use placeholder paths. Actual assets will be added separately.

### Dependency Check

Before implementing, verify these files exist:
- `components/templates/platform-page.tsx` (Story 3.1)
- `lib/types/platform-page.ts` (Story 3.1)
- All 14 Epic 1 component files (see Story 3.1 dev notes for full list)

If Story 3.1 has NOT been implemented, this story CANNOT proceed. Report as blocker.

### Git Intelligence

- Single commit exists (`feat: initial commit`). Project is in early stage.
- No Epic 1 or Story 3.1 components committed yet (only `theme-provider.tsx` and `ui/button.tsx` in `components/`).
- The dev agent MUST verify Story 3.1 is implemented before proceeding.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.4, Platform: For Specialists]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.2, Platform: For GPs (content reuse reference)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.3, Platform: For Allied Health (Tab 2 flow reference)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1, PlatformPage Template (config type + template structure)]
- [Source: _bmad-output/implementation-artifacts/3-1-platform-page-template.md — PlatformPageConfig type, component imports, prop types]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
