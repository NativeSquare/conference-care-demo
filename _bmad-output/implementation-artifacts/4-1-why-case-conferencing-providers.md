# Story 4.1: Why Case Conferencing — For Providers

Status: ready-for-dev

## Story

As a healthcare provider visiting the Conference.care website,
I want a comprehensive, SEO-optimized explainer page about case conferencing,
so that I can understand what case conferencing is, how it works under Medicare, and why I should use Conference.care.

## Acceptance Criteria

1. **Page renders at `/why-case-conferencing/providers`** -- The route is accessible, renders without errors, and displays all 19 sections in the specified order.
2. **SEO meta tags and structured data present** -- Page exports Next.js `metadata` with target keywords ("case conferencing", "case conference Medicare", "MBS case conference"). FAQ schema (JSON-LD `FAQPage`) and HowTo schema (JSON-LD `HowTo`) are rendered as `<script type="application/ld+json">` in the page.
3. **All visual diagrams render** -- Team composition diagrams (Chronic Pain, Diabetes, Geriatrics, Mental Health) display in ring/hub layout. Coordinator hub diagram renders with coordinator in center, participants surrounding, patient connected via coordinator.
4. **All 19 sections render in order** -- Hero, Definition, Comparison table, Use cases, Teams & roles, Benefits (3 sub-sections), How it works diagram, Who can participate, Who can coordinate, Patient attendance, Eligible patients, Particulars, How sessions are conducted, MBS placeholder, Revenue, Compliance, Testimonials, CTA+Free banner, FAQ.
5. **Reusable components correctly integrated** -- C-13 (ComparisonTable), C-18 (BenefitCards), C-15 (RevenueCalculator), C-08 (TestimonialSlider), C-07 (FaqAccordion) are imported and used with correct props.
6. **MBS Item Numbers section is a placeholder** -- Section 14 renders a clearly marked placeholder for Story 4.2 (MBS interactive tool), with an `id="mbs-item-numbers"` anchor.
7. **Responsive** -- All sections, diagrams, and tables render correctly on mobile, tablet, and desktop breakpoints.

## Tasks / Subtasks

- [ ] Task 1: Create the route and page file (AC: #1)
  - [ ] 1.1 Create directory `app/why-case-conferencing/providers/`
  - [ ] 1.2 Create `app/why-case-conferencing/providers/page.tsx` as a Server Component (no `"use client"`)
  - [ ] 1.3 Export `metadata` object with SEO-optimized title, description, keywords

- [ ] Task 2: Create page-level data file (AC: #4, #5)
  - [ ] 2.1 Create `app/why-case-conferencing/providers/data.ts` with all section content (FAQ items, benefit cards, comparison rows, team diagrams data, use cases, professions lists, duration tables, compliance rows, testimonials)
  - [ ] 2.2 Export typed constants for each section

- [ ] Task 3: Hero section (AC: #4)
  - [ ] 3.1 Use `HeroSection` (C-03) with educational tone
  - [ ] 3.2 Title: "Why Case Conferencing?" or "Case Conferencing for Healthcare Providers"
  - [ ] 3.3 Subtitle: educational explainer subtext about improving patient outcomes through multidisciplinary collaboration
  - [ ] 3.4 Alignment: `"center"`
  - [ ] 3.5 CTA: "Sign Up Free" -> "/sign-up", secondary: "Request Demo" -> "/contact"

- [ ] Task 4: What is a case conference -- definition section (AC: #4)
  - [ ] 4.1 Create a custom section with `SectionHeading` (C-17)
  - [ ] 4.2 Definition paragraph explaining case conferencing under Medicare
  - [ ] 4.3 Info box (use shadcn `Card` or `Alert` with info variant) highlighting key points: multidisciplinary, Medicare-funded, patient-centered, structured

- [ ] Task 5: Comparison table section (AC: #4, #5)
  - [ ] 5.1 Use `ComparisonTable` (C-13) with rows comparing standard collaboration vs case conferencing
  - [ ] 5.2 Rows should cover: communication method, documentation, Medicare billing, patient involvement, follow-up, coordination effort
  - [ ] 5.3 Title: "Case Conference vs Standard Collaboration"

- [ ] Task 6: How you might utilise case conferencing (AC: #4, #5)
  - [ ] 6.1 Use `BenefitCards` (C-18) with `columns: 3` or `4`
  - [ ] 6.2 7 use case cards with Lucide icons:
    1. Treatment planning (ClipboardList)
    2. Clinical roadblocks (AlertTriangle or ShieldAlert)
    3. Outside scope input (Users)
    4. Extreme complexity (Layers or Brain)
    5. Patient compliance (UserCheck)
    6. Discharge planning (LogOut or ArrowRightFromLine)
    7. Diagnostic clarification (Search or Microscope)
  - [ ] 6.3 Each card has title + 2-3 sentence description

- [ ] Task 7: Common case conference teams and roles (AC: #3, #4)
  - [ ] 7.1 Create a custom `TeamDiagram` component in `app/why-case-conferencing/providers/_components/team-diagram.tsx` (page-scoped, NOT in shared components)
  - [ ] 7.2 Ring/hub layout: GP in center, specialists + allied health arranged in a circle/ring around the center
  - [ ] 7.3 Four diagrams side by side (or 2x2 grid): Chronic Pain, Diabetes, Geriatrics, Mental Health
  - [ ] 7.4 Each diagram shows specific participants with their roles:
    - **Chronic Pain:** GP (coordinator), Pain Specialist, Physiotherapist, Psychologist, Exercise Physiologist, Pharmacist
    - **Diabetes:** GP (coordinator), Endocrinologist, Dietitian, Diabetes Educator, Podiatrist, Optometrist
    - **Geriatrics:** GP (coordinator), Geriatrician, Physiotherapist, Occupational Therapist, Speech Pathologist, Social Worker
    - **Mental Health:** GP (coordinator), Psychiatrist, Psychologist, Social Worker, Occupational Therapist, Mental Health Nurse
  - [ ] 7.5 Use CSS for ring layout (absolute positioning or CSS grid). Each participant shown as a small avatar/icon circle with label
  - [ ] 7.6 Responsive: stack vertically on mobile, 2x2 on tablet, 4 across on desktop

- [ ] Task 8: Benefits of case conferencing (AC: #4, #5)
  - [ ] 8.1 Use `SectionHeading` + three sub-sections each using `BenefitCards` (C-18)
  - [ ] 8.2 **Patient benefits** (8 items): Improved outcomes, Better care coordination, Reduced hospital readmissions, Comprehensive treatment plans, Access to multidisciplinary expertise, Better medication management, Improved quality of life, Continuity of care
  - [ ] 8.3 **Practitioner benefits** (9 items): Peer learning, Shared clinical responsibility, Reduced isolation, Access to specialist input, Professional development, Better documentation, Medicare rebates, Stronger referral networks, Improved clinical confidence
  - [ ] 8.4 **Practice benefits** (7 items): Additional revenue stream, Improved patient retention, Enhanced practice reputation, Better clinical governance, Reduced admin burden, Medicare compliance, Team culture improvement
  - [ ] 8.5 Each sub-section has its own heading and card grid

- [ ] Task 9: How does a case conference work -- coordinator hub diagram (AC: #3, #4)
  - [ ] 9.1 Create a custom `CoordinatorHubDiagram` component in `app/why-case-conferencing/providers/_components/coordinator-hub-diagram.tsx`
  - [ ] 9.2 Visual: Coordinator (GP) in center circle, participants arranged around in a ring, patient connected to coordinator via a dashed line (not directly to participants)
  - [ ] 9.3 Use CSS positioning or SVG for the diagram
  - [ ] 9.4 Label each node: "Coordinator (GP)", "Specialist", "Allied Health 1", "Allied Health 2", "Patient"
  - [ ] 9.5 Responsive: simplified layout on mobile

- [ ] Task 10: Who can participate (AC: #4)
  - [ ] 10.1 Visual layout of professions grouped by category
  - [ ] 10.2 Categories:
    - **Physicians** (12+): GPs, Cardiologists, Dermatologists, Endocrinologists, Gastroenterologists, Geriatricians, Neurologists, Oncologists, Paediatricians, Psychiatrists, Respiratory physicians, Rheumatologists, etc.
    - **Allied Health** (12+): Physiotherapists, Occupational Therapists, Speech Pathologists, Dietitians, Exercise Physiologists, Podiatrists, Social Workers, Psychologists, Diabetes Educators, Audiologists, Optometrists, Pharmacists, etc.
    - **Mental Health** (4): Psychologists, Social Workers, Occupational Therapists (mental health), Mental Health Nurses
    - **Psychiatrists**: Listed separately as both coordinators and participants
  - [ ] 10.3 Use a grid/tag layout with profession names as badges/chips (use shadcn `Badge` component)
  - [ ] 10.4 Group headings with count indicator

- [ ] Task 11: Who can coordinate (AC: #4)
  - [ ] 11.1 List: GPs, Physicians, Psychiatrists, Prescribed medical practitioners
  - [ ] 11.2 Info box explaining coordinator responsibilities and requirements
  - [ ] 11.3 Use shadcn `Card` or `Alert` for the info box

- [ ] Task 12: Patient attendance (AC: #4)
  - [ ] 12.1 Short section explaining patient attendance is optional but encouraged
  - [ ] 12.2 Brief paragraph with key points

- [ ] Task 13: Eligible patients (AC: #4)
  - [ ] 13.1 Conditions list with categories:
    - Complex conditions requiring multidisciplinary management
    - Chronic conditions (diabetes, COPD, heart failure, chronic pain, etc.)
    - Terminal conditions requiring palliative care planning
    - Community/discharge settings requiring care coordination
  - [ ] 13.2 Common conditions displayed as a tag/badge list
  - [ ] 13.3 Use shadcn `Badge` for condition tags

- [ ] Task 14: Particulars -- participants, durations, frequency (AC: #4)
  - [ ] 14.1 Minimum participants: 3 practitioners (coordinator + 2 participants)
  - [ ] 14.2 Duration tables -- create visual tables:
    - **GP conferences:** 15 min, 20 min, 40 min tiers
    - **Allied Health conferences:** 15 min, 20 min, 40 min tiers
    - **Specialist conferences:** 15 min, 30 min, 45 min tiers
  - [ ] 14.3 Frequency rules: maximum number of conferences per patient per year (varies by item number)
  - [ ] 14.4 Use shadcn `Table` component for clean layout

- [ ] Task 15: How sessions are conducted (AC: #4)
  - [ ] 15.1 Three modalities: In person, Telephone, Teleconference (video)
  - [ ] 15.2 Brief description of each modality
  - [ ] 15.3 CTA: "See how Conference.care makes it easy" -> link to platform page or sign-up

- [ ] Task 16: MBS Item Numbers placeholder (AC: #6)
  - [ ] 16.1 Section with `id="mbs-item-numbers"` anchor
  - [ ] 16.2 Heading: "MBS Item Numbers"
  - [ ] 16.3 Placeholder content: "Interactive MBS item numbers tool coming soon" or a static summary
  - [ ] 16.4 Comment: `{/* Story 4.2: MBS Item Numbers Interactive Tool will replace this placeholder */}`

- [ ] Task 17: Revenue section (AC: #4, #5)
  - [ ] 17.1 Use `RevenueCalculator` (C-15) with `variant: "gp"` as default (or a provider-generic variant)
  - [ ] 17.2 Include professions for GP, Allied Health, Specialist in a combined dropdown
  - [ ] 17.3 Use placeholder billing rates with `// TODO: Replace with actual billing rates from client` comment

- [ ] Task 18: Ensuring compliance section (AC: #4, #5)
  - [ ] 18.1 Use `ComparisonTable` (C-13) with modified styling
  - [ ] 18.2 Rows: Medicare requirement (left) vs Conference.care platform feature (right)
  - [ ] 18.3 Add visual "Medicare requirement" tags/badges on the left column items (green badges)
  - [ ] 18.4 Compliance areas: Documentation, Participant tracking, Duration recording, Patient consent, Billing verification, Follow-up scheduling

- [ ] Task 19: Testimonials (AC: #4, #5)
  - [ ] 19.1 Use `TestimonialSlider` (C-08) with 3 placeholder testimonials
  - [ ] 19.2 Testimonial 1: GP perspective
  - [ ] 19.3 Testimonial 2: Specialist perspective
  - [ ] 19.4 Testimonial 3: Allied Health perspective
  - [ ] 19.5 Use placeholder names and quotes with `// TODO: Replace with real testimonials`

- [ ] Task 20: CTA banner + "COMPLETELY FREE" banner (AC: #4, #5)
  - [ ] 20.1 Use `CtaBanner` (C-06) with heading + Sign Up / Request Demo buttons
  - [ ] 20.2 Use `FreeBadge` (C-16) below or integrated with the CTA: "COMPLETELY FREE for GPs and Specialists"

- [ ] Task 21: FAQ section (AC: #4, #5)
  - [ ] 21.1 Use `FaqAccordion` (C-07) with 10+ items
  - [ ] 21.2 FAQ topics: What is a case conference?, Who can participate?, How long does it take?, Is it covered by Medicare?, Do patients need to attend?, How often can you hold one?, What documentation is required?, Can it be done via telehealth?, What are the MBS item numbers?, How does billing work?, Is Conference.care really free?
  - [ ] 21.3 FAQ schema structured data is handled by the FaqAccordion component (Story 1.7)

- [ ] Task 22: SEO structured data (AC: #2)
  - [ ] 22.1 Add FAQ schema JSON-LD (may already be handled by FaqAccordion -- verify)
  - [ ] 22.2 Add HowTo schema JSON-LD for the "How does a case conference work" section
  - [ ] 22.3 Render JSON-LD via `<script type="application/ld+json" dangerouslySetInnerHTML>` in page component or via Next.js metadata API

- [ ] Task 23: Responsive and polish pass (AC: #7)
  - [ ] 23.1 Verify all sections responsive at mobile (375px), tablet (768px), desktop (1280px)
  - [ ] 23.2 Consistent section spacing: use `py-16 md:py-24` pattern (same as platform pages)
  - [ ] 23.3 Max content width: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`

## Dev Notes

### This is NOT a Template-Driven Page

Unlike Epic 3 platform pages that use the `PlatformPage` template, this page is a **custom page** with unique sections. Build it as a standalone page component that composes reusable components (C-07, C-08, C-13, C-15, C-18) with custom page-specific sections.

### Page Architecture

```
app/
  why-case-conferencing/
    providers/
      page.tsx              <-- Main page (Server Component)
      data.ts               <-- All section content/data
      _components/           <-- Page-scoped custom components
        team-diagram.tsx     <-- Ring/hub team composition diagrams
        coordinator-hub-diagram.tsx  <-- Coordinator hub visual
        definition-box.tsx   <-- Info box for definition section
        profession-grid.tsx  <-- Who can participate grid
        duration-tables.tsx  <-- Particulars tables
        eligible-patients.tsx <-- Conditions tag list
        session-modalities.tsx <-- How sessions are conducted
        compliance-table.tsx <-- Compliance comparison with Medicare badges
        mbs-placeholder.tsx  <-- Placeholder for Story 4.2
        structured-data.tsx  <-- JSON-LD structured data component
```

### Component Import Paths

```typescript
// Reusable shared components (Epic 1)
import { HeroSection } from "@/components/sections/hero-section"       // C-03
import { SectionHeading } from "@/components/sections/section-heading"  // C-17
import { BenefitCards } from "@/components/sections/benefit-cards"      // C-18
import { ComparisonTable } from "@/components/sections/comparison-table" // C-13
import { RevenueCalculator } from "@/components/sections/revenue-calculator" // C-15
import { TestimonialSlider } from "@/components/sections/testimonial-slider" // C-08
import { FaqAccordion } from "@/components/sections/faq-accordion"     // C-07
import { CtaBanner } from "@/components/sections/cta-banner"           // C-06
import { FreeBadge } from "@/components/sections/free-badge"           // C-16

// Page-scoped custom components
import { TeamDiagram } from "./_components/team-diagram"
import { CoordinatorHubDiagram } from "./_components/coordinator-hub-diagram"
// ... etc
```

**IMPORTANT:** Verify actual import paths by checking `components/sections/` or `components/` directory. The paths above follow the pattern from Epic 1 stories. If components are at different paths, adjust accordingly. Do NOT guess -- check the file system first.

### Shared Component Paths May Differ

The import paths above are inferred from the epics and previous stories. Before writing imports, the dev agent MUST run `ls components/` and `ls components/sections/` (or similar) to verify the actual file structure. Components may be at:
- `@/components/sections/hero-section` (most likely)
- `@/components/hero-section`
- `@/components/ui/hero-section`

### Custom Components Are Page-Scoped

All new visual components (TeamDiagram, CoordinatorHubDiagram, etc.) go in `app/why-case-conferencing/providers/_components/`. These are NOT shared components and must NOT be placed in `components/`. The underscore prefix (`_components`) signals to Next.js that this is not a route segment.

### Ring/Hub Diagram Implementation

For the team composition diagrams (Task 7) and coordinator hub (Task 9), use **CSS positioning** with Tailwind classes:

```typescript
// Example ring layout approach
<div className="relative w-64 h-64 mx-auto">
  {/* Center node */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ...">
    GP (Coordinator)
  </div>
  {/* Ring nodes positioned with CSS transforms */}
  {participants.map((p, i) => {
    const angle = (360 / participants.length) * i
    const radius = 100 // px
    const x = Math.cos((angle * Math.PI) / 180) * radius
    const y = Math.sin((angle * Math.PI) / 180) * radius
    return (
      <div
        key={p.name}
        className="absolute top-1/2 left-1/2 ..."
        style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
      >
        {p.name}
      </div>
    )
  })}
</div>
```

If using inline `style` for calculated positions, mark the component as `"use client"`. Alternatively, use SVG for a more precise diagram. Either approach is acceptable.

### Structured Data Implementation

Two JSON-LD blocks required:

1. **FAQPage schema** -- The `FaqAccordion` component (C-07, Story 1.7) already generates FAQ structured data. Verify this. If it does NOT, add it manually in the page.

2. **HowTo schema** -- Must be added manually. Example:
```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How Does a Case Conference Work",
  "step": [
    { "@type": "HowToStep", "name": "Coordinator identifies patient need", "text": "..." },
    { "@type": "HowToStep", "name": "Invite relevant practitioners", "text": "..." },
    ...
  ]
}
```

Render via a `StructuredData` component or inline in `page.tsx`:
```typescript
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
/>
```

### SEO Metadata

```typescript
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Why Case Conferencing for Providers | Conference.care",
  description: "Learn how case conferencing under Medicare works for GPs, specialists, and allied health. MBS item numbers, eligible patients, team roles, and revenue potential.",
  keywords: ["case conferencing", "case conference Medicare", "MBS case conference", "case conference Australia", "multidisciplinary case conference"],
  openGraph: {
    title: "Why Case Conferencing for Providers | Conference.care",
    description: "Comprehensive guide to Medicare case conferencing for healthcare providers.",
    type: "article",
  },
}
```

### Content Tone

This is the **SEO authority page** -- the longest, most content-rich page on the site. The tone should be:
- Educational and professional
- Authoritative but approachable
- Clinical accuracy without being intimidating
- Written for healthcare providers (GPs, specialists, allied health), not patients

### Section Spacing Convention

Follow the pattern established by platform pages:
```typescript
<section className="py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* section content */}
  </div>
</section>
```

Alternate backgrounds for visual separation: odd sections white, even sections with `bg-muted/50` or similar subtle background.

### Revenue Calculator Usage

Use `RevenueCalculator` (C-15) the same way platform pages use it. For this page, a combined view with all profession types makes sense. Check if the component supports a combined dropdown with GP + AH + Specialist professions, or use `variant: "gp"` with a broader professions array. Follow the pattern from Stories 3.2-3.5.

### Compliance Table -- Modified Comparison Table

The compliance section reuses `ComparisonTable` (C-13) but with different column headers: "Medicare Requirement" vs "Conference.care Feature". Check if ComparisonTable supports custom column headers. If not, create a page-scoped `ComplianceTable` component in `_components/compliance-table.tsx` that wraps or extends the pattern.

Add green `Badge` components with text "Medicare requirement" on the left column items.

### MBS Placeholder Pattern

```typescript
<section id="mbs-item-numbers" className="py-16 md:py-24">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    <SectionHeading heading="MBS Item Numbers" subtext="Find the right item numbers for your profession" />
    {/* Story 4.2: MBS Item Numbers Interactive Tool will replace this placeholder */}
    <div className="rounded-lg border border-dashed border-muted-foreground/25 p-12 text-center">
      <p className="text-muted-foreground">Interactive MBS item numbers tool — coming soon</p>
    </div>
  </div>
</section>
```

### Dependencies

- **Epic 1 components (Stories 1.3, 1.6, 1.7, 1.8, 1.13, 1.15, 1.17, 1.18):** REQUIRED. All shared section components must exist. The dev agent MUST verify their existence before starting.
- **Story 4.2 (MBS Tool):** NOT required -- just leave a placeholder.
- **Stories 3.2-3.5:** NOT required but can reference them for patterns (data file structure, import paths, section spacing).

### Anti-Patterns to Avoid

- **Do NOT modify any Epic 1 shared component.** If a component doesn't support a needed feature (e.g., ComparisonTable doesn't support custom headers), create a page-scoped wrapper -- do not modify the shared component.
- **Do NOT add `"use client"` to the page file.** The main `page.tsx` should remain a Server Component. Only mark page-scoped custom components as client components if they need interactivity (e.g., ring diagrams with inline styles, or interactive elements).
- **Do NOT install any new npm package.** Everything needed is already in the project: Next.js, Tailwind, shadcn, lucide-react, radix-ui.
- **Do NOT create a template system for this page.** This is a one-off page with unique sections -- compose it directly, not through a config-driven template.
- **Do NOT put custom components in `components/`.** Page-scoped components go in `app/why-case-conferencing/providers/_components/`.
- **Do NOT hard-code long content strings in JSX.** Put all content in `data.ts` and import it. This keeps the page component clean and content easy to update.
- **Do NOT skip the structured data.** This is the SEO authority page -- FAQ and HowTo schemas are mandatory.

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. Page file is a Server Component.
- **Styling:** Tailwind CSS 4. Use utility classes only. No custom CSS files.
- **shadcn:** Style `radix-vega`, base color `mist`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in root layout as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **Icons:** Lucide React (`lucide-react`). Import specific icons: `import { ClipboardList, Users, Brain } from "lucide-react"`.
- **No new dependencies.** This story only creates route files, data files, and page-scoped components.

### Git Intelligence

- Only 1 commit (`feat: initial commit`). Project is in early stage.
- The dev agent MUST verify that Epic 1 components exist before starting implementation. If they do not exist, STOP and report the dependency gap.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 4.1, Why Case Conferencing: For Providers]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 4, Why Case Conferencing Pages overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 4.2, MBS Item Numbers Tool (placeholder context)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 1, all shared component specs (C-03, C-06, C-07, C-08, C-13, C-15, C-16, C-17, C-18)]
- [Source: _bmad-output/implementation-artifacts/3-5-platform-practice-owners.md -- Pattern reference for data file structure, import paths, section spacing, Revenue Calculator usage]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, RSC true]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0, shadcn 4.2.0]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
