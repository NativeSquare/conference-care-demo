# Story 3.1: PlatformPage Template

Status: ready-for-dev

## Story

As a developer building audience-specific platform pages,
I want a single `PlatformPage` template component that composes all shared section components in a fixed order driven by a typed config object,
so that pages 5-8 (GP, Allied Health, Specialist, Practice Owner) share identical structure and only differ in data.

## Acceptance Criteria

1. **Template renders all sections in order** -- The PlatformPage component renders all 14 sections in the exact order specified: Hero, Free Badge, Client Logos, Benefits, Revenue Calculator, Comparison Table, How It Works, iPad (conditional), Clinical Support Team, Compliance, Integrations, Testimonials, FAQ, CTA Banner.
2. **Sections hide when config omits them** -- Optional sections (e.g., `ipad`) do not render when their config key is `undefined`. The template handles missing optional props gracefully without layout shifts or empty DOM nodes.
3. **Type-safe config** -- The `PlatformPageConfig` type is exported and enforces correct prop types for every section. TypeScript compilation fails if a required config field is missing or has the wrong type.
4. **Consistent spacing between sections** -- All sections have uniform vertical spacing (no double-padding, no jarring gaps). The template controls inter-section spacing; individual components retain their own internal padding.
5. **SEO: unique meta per page** -- Each platform page sets a unique `<title>` and `<meta name="description">` via Next.js metadata exports, driven by the config's `audience` field or explicit meta fields.

## Tasks / Subtasks

- [ ] Task 1: Create the PlatformPageConfig type definition (AC: #3)
  - [ ] 1.1 Create file `lib/types/platform-page.ts` to hold the config type and all re-exported prop types
  - [ ] 1.2 Import and re-export all component prop types from their source files (HeroSectionProps, FreeBadgeProps, LogoSliderProps, BenefitCardsProps, RevenueCalculatorProps, ComparisonTableProps, HowItWorksProps, IpadSectionProps, ClinicalSupportTeamProps, ComplianceSectionProps, IntegrationsGridProps, TestimonialSliderProps, FaqAccordionProps, CtaBannerProps)
  - [ ] 1.3 Define and export the `PlatformPageConfig` type with all fields typed (see Dev Notes for exact type)
  - [ ] 1.4 Define and export the `PlatformPageMeta` type for SEO metadata fields (`title: string`, `description: string`)

- [ ] Task 2: Create the PlatformPage template component (AC: #1, #2, #4)
  - [ ] 2.1 Create file `components/templates/platform-page.tsx` as a React Server Component (no `"use client"` -- this is a pure composition layer)
  - [ ] 2.2 Import all 14 section components from their `@/components/*` paths
  - [ ] 2.3 Accept a single `config: PlatformPageConfig` prop
  - [ ] 2.4 Render all sections in the specified order inside a `<main>` element
  - [ ] 2.5 Conditionally render optional sections: only render `IpadSection` if `config.ipad` is defined
  - [ ] 2.6 Apply consistent vertical spacing between sections using a wrapper approach (see Dev Notes for spacing strategy)
  - [ ] 2.7 Do NOT add `"use client"` -- interactive components (RevenueCalculator, TestimonialSlider, FaqAccordion, etc.) manage their own client boundaries internally

- [ ] Task 3: Create the route structure for platform pages (AC: #5)
  - [ ] 3.1 Create directory `app/platform/` if it does not exist
  - [ ] 3.2 Create a shared layout file `app/platform/layout.tsx` that wraps children (minimal -- just passes through children with SiteHeader and SiteFooter if they exist, otherwise just children)
  - [ ] 3.3 Create placeholder page files for each audience to validate the template:
    - `app/platform/gps/page.tsx` -- imports PlatformPage, passes a minimal mock config, exports metadata
    - `app/platform/allied-health/page.tsx`
    - `app/platform/specialists/page.tsx`
    - `app/platform/practice-owners/page.tsx`
  - [ ] 3.4 Each page file exports a `metadata` object (Next.js Metadata API) with unique `title` and `description` per audience
  - [ ] 3.5 Each page file imports `PlatformPage` and passes a stub/minimal config object with placeholder data -- just enough to verify the template renders. Full content population is handled in Stories 3.2-3.5.

- [ ] Task 4: Visual and structural verification (AC: #1, #2, #4)
  - [ ] 4.1 Verify all 14 sections render in the correct order with placeholder data
  - [ ] 4.2 Verify that removing the `ipad` key from config hides the iPad section without layout issues
  - [ ] 4.3 Verify consistent spacing between all sections at mobile, tablet, and desktop breakpoints
  - [ ] 4.4 Verify no hydration mismatches or SSR errors (template is RSC, child components handle their own client boundaries)
  - [ ] 4.5 Verify each route (`/platform/gps`, `/platform/allied-health`, `/platform/specialists`, `/platform/practice-owners`) loads without errors

## Dev Notes

### This Story is a Template, Not Content

This story creates the structural template only. Placeholder/mock data is used to verify rendering. Full audience-specific content is populated in Stories 3.2-3.5. Do NOT spend time crafting real content -- use minimal valid data that satisfies each component's required props.

### Component Import Paths and Prop Types

All components were built in Epic 1. Import them from `@/components/`. Check actual export names (named vs default) before importing.

```typescript
// Section components -- all from Epic 1
import { HeroSection } from "@/components/hero-section"               // C-03, RSC
import { FreeBadge } from "@/components/free-badge"                   // C-16, RSC
import { LogoSlider } from "@/components/logo-slider"                 // C-04, RSC
import { BenefitCards } from "@/components/benefit-cards"             // C-18, RSC
import { RevenueCalculator } from "@/components/revenue-calculator"   // C-15, Client
import { ComparisonTable } from "@/components/comparison-table"       // C-13, RSC
import { HowItWorks } from "@/components/how-it-works"               // C-14, Client
import { IpadSection } from "@/components/ipad-section"               // C-11, RSC
import { ClinicalSupportTeam } from "@/components/clinical-support-team" // C-10, RSC
import { ComplianceSection } from "@/components/compliance-section"   // C-09, RSC
import { IntegrationsGrid } from "@/components/integrations-grid"     // C-12, RSC
import { TestimonialSlider } from "@/components/testimonial-slider"   // C-08, Client
import { FaqAccordion } from "@/components/faq-accordion"             // C-07, Client
import { CtaBanner } from "@/components/cta-banner"                   // C-06, RSC
```

**IMPORTANT:** Verify each component's actual export name before importing. Some may use `export default` instead of named exports. Check the component source files (or the implementation story for guidance) and adjust imports accordingly.

### Exact Prop Types from Epic 1 Stories

These are the canonical prop interfaces defined in the Epic 1 story files. The `PlatformPageConfig` must align with these exactly.

```typescript
// lib/types/platform-page.ts

// From Story 1.3 -- hero-section.tsx
interface HeroSectionProps {
  tag?: string
  title: string
  subtitle: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  alignment?: "center" | "left"
}

// From Story 1.16 -- free-badge.tsx
interface FreeBadgeProps {
  heading: string
  subtext: string
}

// From Story 1.4 -- logo-slider.tsx
interface LogoSliderProps {
  logos: { src: string; alt: string }[]
  heading?: string
  speed?: "slow" | "normal" | "fast"
}

// From Story 1.18 -- benefit-cards.tsx
interface BenefitCard {
  icon: LucideIcon
  title: string
  description: string
}
interface BenefitCardsProps {
  cards: BenefitCard[]
  columns?: 2 | 3 | 4
}

// From Story 1.15 -- revenue-calculator.tsx
interface Profession {
  label: string
  hourlyRate: number
  ccRate: number
}
interface RevenueCalculatorProps {
  variant: "gp" | "allied-health" | "specialist" | "practice-owner"
  professions: Profession[]
  tabData?: {
    gp: Profession[]
    alliedHealth: Profession[]
    specialist: Profession[]
  }
}

// From Story 1.13 -- comparison-table.tsx
interface ComparisonTableRow {
  feature: string
  standard: string
  conferencecare: string
}
interface ComparisonTableProps {
  rows: ComparisonTableRow[]
  heading?: string
  subtext?: string
  tag?: string
}

// From Story 1.14 -- how-it-works.tsx
interface Step {
  number: number
  title: string
  description: string
  mediaPlaceholder?: string
}
interface HowItWorksProps {
  steps?: Step[]
  tabs?: { label: string; steps: Step[] }[]
}

// From Story 1.11 -- ipad-section.tsx
interface IpadSectionProps {
  audienceLabel: string  // "GPs", "Specialists", "GPs and specialists"
}

// From Story 1.10 -- clinical-support-team.tsx
interface TeamMember {
  name: string
  title: string
  photo?: string
}
interface ClinicalSupportTeamProps {
  audienceLabel: string
  members: TeamMember[]
  assistTopics: string[]
}

// From Story 1.9 -- compliance-section.tsx
// Content is static/hardcoded inside the component
interface ComplianceSectionProps {
  className?: string
}

// From Story 1.12 -- integrations-grid.tsx
interface IntegrationsGridProps {
  heading: string
  subtext: string
  logos: { src: string; alt: string }[]
}

// From Story 1.8 -- testimonial-slider.tsx
interface Testimonial {
  quote: string
  name: string
  title: string
  photo?: string
}
interface TestimonialSliderProps {
  testimonials: Testimonial[]
  autoplay?: boolean
}

// From Story 1.7 -- faq-accordion.tsx
interface FaqAccordionProps {
  items: { question: string; answer: string }[]
  heading?: string
  allowMultiple?: boolean
}

// From Story 1.6 -- cta-banner.tsx
interface CtaBannerProps {
  heading: string
  subtext?: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  variant?: "default" | "prominent"
}
```

### PlatformPageConfig Type Definition

```typescript
// lib/types/platform-page.ts

export type PlatformPageConfig = {
  audience: "gp" | "allied-health" | "specialist" | "practice-owner"
  hero: HeroSectionProps
  freeBadge: FreeBadgeProps
  logos: LogoSliderProps
  benefits: BenefitCardsProps
  revenue: RevenueCalculatorProps
  comparison: ComparisonTableProps
  howItWorks: HowItWorksProps
  ipad?: IpadSectionProps          // optional -- not all audiences have iPad
  clinicalSupport: ClinicalSupportTeamProps
  compliance?: ComplianceSectionProps  // optional className override; renders always
  integrations: IntegrationsGridProps
  testimonials: TestimonialSliderProps
  faq: FaqAccordionProps
  cta: CtaBannerProps
}
```

**Key type corrections vs the epics.md sketch:**
- `benefits` uses `BenefitCardsProps` (which has `cards: BenefitCard[]` + `columns?`), NOT `BenefitCardProps[]`. The component expects the full props object, not an array of cards.
- `compliance` uses `ComplianceSectionProps` which is just `{ className?: string }` since all content is hardcoded inside the component. Mark it optional in the config -- the ComplianceSection always renders, but the config may omit className.
- `revenue` includes the optional `tabData` field for practice-owner variant.

### Template Component Structure

```typescript
// components/templates/platform-page.tsx

import type { PlatformPageConfig } from "@/lib/types/platform-page"
// ... import all section components ...

interface PlatformPageProps {
  config: PlatformPageConfig
}

export function PlatformPage({ config }: PlatformPageProps) {
  return (
    <main>
      <HeroSection {...config.hero} />
      <FreeBadge {...config.freeBadge} />
      <LogoSlider {...config.logos} />
      <BenefitCards {...config.benefits} />
      <RevenueCalculator {...config.revenue} />
      <ComparisonTable {...config.comparison} />
      <HowItWorks {...config.howItWorks} />
      {config.ipad && <IpadSection {...config.ipad} />}
      <ClinicalSupportTeam {...config.clinicalSupport} />
      <ComplianceSection {...config.compliance} />
      <IntegrationsGrid {...config.integrations} />
      <TestimonialSlider {...config.testimonials} />
      <FaqAccordion {...config.faq} />
      <CtaBanner {...config.cta} />
    </main>
  )
}
```

### Section Spacing Strategy

Each Epic 1 component already includes its own internal section padding (typically `py-12 md:py-16` or `py-16 md:py-24`). The template should NOT add extra vertical spacing between sections. Use a plain `<main>` wrapper with no `space-y-*` or extra `py-*` classes.

If visual testing reveals inconsistent gaps, adjust by adding a thin wrapper `<section>` around individual components with controlled padding -- but do NOT modify the shared Epic 1 components themselves. The shared components are used across multiple pages and must remain unchanged.

### SEO Metadata Pattern

Each page file in `app/platform/*/page.tsx` uses the Next.js Metadata API:

```typescript
// app/platform/gps/page.tsx
import type { Metadata } from "next"
import { PlatformPage } from "@/components/templates/platform-page"
import type { PlatformPageConfig } from "@/lib/types/platform-page"

export const metadata: Metadata = {
  title: "For GPs | Conference.care",
  description: "Conference.care makes getting specialist input easy. 100% free for GPs. Boost patient outcomes with case conferencing.",
}

const config: PlatformPageConfig = {
  audience: "gp",
  // ... placeholder data for all sections ...
}

export default function GpsPage() {
  return <PlatformPage config={config} />
}
```

Metadata is NOT part of the PlatformPageConfig type. It is handled by the page file via Next.js `export const metadata`. This keeps the template component focused on rendering and avoids mixing framework concerns.

### File Structure

```
lib/
  types/
    platform-page.ts             <-- NEW (PlatformPageConfig type + re-exports)
components/
  templates/
    platform-page.tsx            <-- NEW (PlatformPage template component)
  hero-section.tsx               <-- EXISTS (Story 1.3)
  free-badge.tsx                 <-- EXISTS (Story 1.16)
  logo-slider.tsx                <-- EXISTS (Story 1.4)
  benefit-cards.tsx              <-- EXISTS (Story 1.18)
  revenue-calculator.tsx         <-- EXISTS (Story 1.15)
  comparison-table.tsx           <-- EXISTS (Story 1.13)
  how-it-works.tsx               <-- EXISTS (Story 1.14)
  ipad-section.tsx               <-- EXISTS (Story 1.11)
  clinical-support-team.tsx      <-- EXISTS (Story 1.10)
  compliance-section.tsx         <-- EXISTS (Story 1.9)
  integrations-grid.tsx          <-- EXISTS (Story 1.12)
  testimonial-slider.tsx         <-- EXISTS (Story 1.8)
  faq-accordion.tsx              <-- EXISTS (Story 1.7)
  cta-banner.tsx                 <-- EXISTS (Story 1.6)
app/
  platform/
    layout.tsx                   <-- NEW (minimal layout wrapper)
    gps/
      page.tsx                   <-- NEW (stub page with mock config)
    allied-health/
      page.tsx                   <-- NEW (stub page with mock config)
    specialists/
      page.tsx                   <-- NEW (stub page with mock config)
    practice-owners/
      page.tsx                   <-- NEW (stub page with mock config)
```

The `components/templates/` directory is introduced here for page-level template components. This separates reusable UI components (`components/`) from page composition templates (`components/templates/`) and page-specific section compositions (`components/sections/` introduced in Story 2.4).

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The template component and all page files are Server Components.
- **Styling:** Tailwind CSS 4. Use utility classes only. No custom CSS needed for the template itself.
- **shadcn:** Style `radix-vega`, base color `mist`. Path aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **No new dependencies.** This story only composes existing components and creates a type definition file. Do not install any package.

### Anti-Patterns to Avoid

- **Do NOT rebuild any Epic 1 component.** All 14 section components are already built. Import and use them as-is.
- **Do NOT add `"use client"` to the template or page files.** Interactive components manage their own client boundaries.
- **Do NOT put SEO metadata inside the PlatformPageConfig.** Use the Next.js `export const metadata` pattern in each page file.
- **Do NOT add inter-section spacing** via `space-y-*` on the `<main>` wrapper. Components have their own padding.
- **Do NOT create a single dynamic route** like `app/platform/[audience]/page.tsx`. Use separate page files per audience for clearer code, independent metadata exports, and easier content management in Stories 3.2-3.5.
- **Do NOT import prop types from component files to build PlatformPageConfig** if those files don't export their types. If a component does not export its props interface, duplicate the type definition in `lib/types/platform-page.ts` and add a `// Mirrors [component file] interface` comment. The canonical source is the component file.
- **Do NOT create elaborate mock data.** Use the absolute minimum valid data to satisfy TypeScript and render the components. Stories 3.2-3.5 will replace all data.

### Dependency Check

All Epic 1 components (C-03 through C-18, Stories 1.3 through 1.18) must exist before this story can be implemented. The dev agent should verify that ALL of the following component files exist before proceeding:

```
components/hero-section.tsx
components/free-badge.tsx
components/logo-slider.tsx
components/benefit-cards.tsx
components/revenue-calculator.tsx
components/comparison-table.tsx
components/how-it-works.tsx
components/ipad-section.tsx
components/clinical-support-team.tsx
components/compliance-section.tsx
components/integrations-grid.tsx
components/testimonial-slider.tsx
components/faq-accordion.tsx
components/cta-banner.tsx
```

If any are missing, report them as blockers. Do NOT create stubs or mock implementations.

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- the project is in early stage.
- No Epic 1 components appear to be committed yet (only `theme-provider.tsx` and `ui/button.tsx` exist in `components/`).
- The dev agent MUST verify that Epic 1 stories have been implemented before attempting this story.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.1, PlatformPage Template]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 3, Platform Pages overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Stories 3.2-3.5 for audience-specific content context]
- [Source: _bmad-output/implementation-artifacts/1-3-hero-section.md -- HeroSectionProps]
- [Source: _bmad-output/implementation-artifacts/1-4-logo-slider.md -- LogoSliderProps]
- [Source: _bmad-output/implementation-artifacts/1-6-cta-banner.md -- CtaBannerProps]
- [Source: _bmad-output/implementation-artifacts/1-7-faq-accordion.md -- FaqAccordionProps]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md -- TestimonialSliderProps]
- [Source: _bmad-output/implementation-artifacts/1-9-compliance-section.md -- ComplianceSectionProps (static, className only)]
- [Source: _bmad-output/implementation-artifacts/1-10-clinical-support-team.md -- ClinicalSupportTeamProps]
- [Source: _bmad-output/implementation-artifacts/1-11-ipad-section.md -- IpadSectionProps]
- [Source: _bmad-output/implementation-artifacts/1-12-integrations-grid.md -- IntegrationsGridProps]
- [Source: _bmad-output/implementation-artifacts/1-13-comparison-table.md -- ComparisonTableProps]
- [Source: _bmad-output/implementation-artifacts/1-14-how-it-works.md -- HowItWorksProps]
- [Source: _bmad-output/implementation-artifacts/1-15-revenue-calculator.md -- RevenueCalculatorProps with tabData]
- [Source: _bmad-output/implementation-artifacts/1-16-free-badge.md -- FreeBadgeProps]
- [Source: _bmad-output/implementation-artifacts/1-17-section-heading.md -- SectionHeadingProps (not directly used but available)]
- [Source: _bmad-output/implementation-artifacts/1-18-benefit-cards.md -- BenefitCardsProps]
- [Source: _bmad-output/implementation-artifacts/2-4-home-social-proof.md -- Pattern reference for section composition]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, no additional dependencies]
- [Source: tsconfig.json -- @/* path alias mapping to ./]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
