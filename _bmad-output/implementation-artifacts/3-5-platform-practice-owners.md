# Story 3.5: Platform — For Practice Owners

Status: ready-for-dev

## Story

As a practice owner visiting the Conference.care website,
I want a dedicated platform page that explains how Conference.care benefits my practice and clinicians,
so that I can understand the value proposition, estimate revenue potential, and sign up my practice.

## Acceptance Criteria

1. **Page renders at `/platform/practice-owners`** -- The route is accessible, renders without errors, and displays all sections in the PlatformPage template order.
2. **How it works has practice type selector** -- The HowItWorks section uses the `tabs` prop with three tabs: "GP Practice", "Allied Health Practice", "Specialist Practice". Each tab shows practice-specific steps. The selector is functional and switches content on click.
3. **Revenue calculator has clinician count + hours sliders** -- The RevenueCalculator uses `variant: "practice-owner"` with `tabData` for GP/AH/Specialist tabs plus clinician count slider and hours/week slider. Formula: `clinicians x hours x rate x 48 weeks` for annual, `clinicians x hours x rate` for weekly.
4. **iPad section says "GPs and specialists"** -- The IpadSection renders with `audienceLabel: "GPs and specialists"`.
5. **All PlatformPage sections populated** -- Every section (Hero, FreeBadge, Logos, Benefits, Revenue, Comparison, HowItWorks, iPad, ClinicalSupport, Compliance, Integrations, Testimonials, FAQ, CTA) has practice-owner-specific content.
6. **Comparison table first row changed** -- First row reads: standard = "Difficulty coordinating clinician schedules", conferencecare = "View real-time availability of clinicians and one click invites". Remaining rows match the Allied Health comparison table.
7. **Cross-links to clinician pages** -- A section with three buttons linking to `/platform/gps`, `/platform/allied-health`, `/platform/specialists` with label "Take a look at how case conferencing works for clinicians".

## Tasks / Subtasks

- [ ] Task 1: Create the practice-owner config data file (AC: #1, #5)
  - [ ] 1.1 Create file `app/platform/practice-owners/config.ts` (or inline in page.tsx -- follow the pattern established by Stories 3.2-3.4)
  - [ ] 1.2 Define the full `PlatformPageConfig` object with `audience: "practice-owner"`

- [ ] Task 2: Populate Hero section (AC: #1, #5)
  - [ ] 2.1 Set hero title: "Connected Care. Better Care."
  - [ ] 2.2 Set hero subtitle: "Conference.care makes it easy for your clinicians to collaborate with GPs, specialists, and allied health."
  - [ ] 2.3 Set hero tag: "Join 100+ Australian practices using our platform to run efficient and Medicare-compliant case conferences."
  - [ ] 2.4 Set primaryCta: "Sign Up Free" -> "/sign-up" and secondaryCta: "Request Demo" -> "/contact"

- [ ] Task 3: Populate FreeBadge section (AC: #1, #5)
  - [ ] 3.1 Set heading: "100% Free for Practices. Always."
  - [ ] 3.2 Set subtext: "No hidden fees or charges. Free iPad provided to all medical practitioners."

- [ ] Task 4: Populate Benefits section (AC: #1, #5)
  - [ ] 4.1 Create benefit cards array with 5 items: Improve clinician job satisfaction, Boost clinic referrals, Enhance patient satisfaction, Reduce admin time, Increase clinic billings
  - [ ] 4.2 Select appropriate Lucide icons for each benefit (e.g., Heart, TrendingUp, Smile, Clock, DollarSign)
  - [ ] 4.3 Write concise descriptions for each benefit card

- [ ] Task 5: Populate Revenue Calculator -- practice owner variant (AC: #3)
  - [ ] 5.1 Set `variant: "practice-owner"`
  - [ ] 5.2 Populate `tabData` with three profession groups: `gp`, `alliedHealth`, `specialist`
  - [ ] 5.3 Each tab needs `Profession[]` array with `label`, `hourlyRate`, `ccRate` (use placeholder rates from other platform pages or reasonable estimates pending client data)
  - [ ] 5.4 Verify the RevenueCalculator component supports the practice-owner variant with clinician count slider + hours/week slider + tabs

- [ ] Task 6: Populate Comparison Table (AC: #6)
  - [ ] 6.1 Reuse comparison rows from the Allied Health page
  - [ ] 6.2 Replace ONLY the first row: standard = "Difficulty coordinating clinician schedules", conferencecare = "View real-time availability of clinicians and one click invites"
  - [ ] 6.3 Keep all remaining rows identical to AH comparison table

- [ ] Task 7: Populate How It Works with practice type selector (AC: #2)
  - [ ] 7.1 Use the `tabs` prop (NOT `steps`) to create three tabs
  - [ ] 7.2 Tab 1: "GP Practice" with steps: Add clinicians, Sync with practice calendar, Schedule case conferences, Oversee upcoming conferences, View and import conference documentation, Review outbound referrals, Track consents and bulk billing responses, Share patient resources, Monitor performance and revenue
  - [ ] 7.3 Tab 2: "Allied Health Practice" with steps: Add clinicians, Sync with practice calendar, Manage conference invitations, Oversee upcoming conferences, View and import conference documentation, Review inbound referrals, Track consents and bulk billing responses, Share patient resources, Monitor performance and revenue
  - [ ] 7.4 Tab 3: "Specialist Practice" with steps: Add clinicians, Sync with practice calendar, Schedule case conferences, Oversee upcoming conferences, View and import conference documentation, Review inbound referrals, Track consents and bulk billing responses, Share patient resources, Monitor performance and revenue
  - [ ] 7.5 Number each step sequentially within its tab

- [ ] Task 8: Populate iPad section (AC: #4)
  - [ ] 8.1 Set `audienceLabel: "GPs and specialists"`

- [ ] Task 9: Populate Integrations section (AC: #5)
  - [ ] 9.1 Set heading: "Integrates with All Major Australian PMS"
  - [ ] 9.2 Combine ALL logos from GP (BP Premier, Medical Director, Helix, Zedmed, Pracsoft), AH (Cliniko, Nookal, Halaxy, CorePlus, Power Diary), and Specialist (Genie, Gentu, Xestro) pages into a single logos array
  - [ ] 9.3 De-duplicate any logos that appear in multiple lists (e.g., Cliniko, Halaxy, Zedmed appear in both AH and Specialist)

- [ ] Task 10: Populate Testimonial section (AC: #5)
  - [ ] 10.1 Add placeholder testimonial: name "Liam Kessel", title "Owner, Extra Mile Health", quote: placeholder text
  - [ ] 10.2 Add 1-2 additional placeholder testimonials for variety

- [ ] Task 11: Populate FAQ section (AC: #5)
  - [ ] 11.1 Reuse relevant FAQ items from GP, AH, and Specialist pages
  - [ ] 11.2 Curate items most relevant to practice owners (billing, admin, setup, multi-clinician management)

- [ ] Task 12: Populate CTA Banner (AC: #5)
  - [ ] 12.1 Use same CTA pattern as other platform pages (heading, subtext, Sign Up + Request Demo buttons)

- [ ] Task 13: Add clinician page cross-links section (AC: #7)
  - [ ] 13.1 Add a section with heading "Take a look at how case conferencing works for clinicians"
  - [ ] 13.2 Three buttons/links: "For GPs" -> `/platform/gps`, "For Allied Health" -> `/platform/allied-health`, "For Specialists" -> `/platform/specialists`
  - [ ] 13.3 NOTE: The PlatformPage template does NOT have a built-in slot for this section. Options: (a) Add it as part of the CTA section content if the CtaBanner supports custom children, (b) Create a custom section rendered AFTER the PlatformPage template, (c) Insert it as a standalone component between sections. Check the PlatformPage template implementation to decide the best approach.

- [ ] Task 14: Set page metadata (SEO)
  - [ ] 14.1 Export metadata in `app/platform/practice-owners/page.tsx`: title "For Practice Owners | Conference.care", description "Conference.care makes it easy for your clinicians to collaborate. 100% free for practices. Boost clinic referrals and billings with case conferencing."

- [ ] Task 15: Populate remaining sections
  - [ ] 15.1 LogoSlider: heading "Trusted by 100+ Australian practices", placeholder logos
  - [ ] 15.2 ClinicalSupportTeam: audienceLabel "practice owners", placeholder team members, assist topics relevant to practice management
  - [ ] 15.3 ComplianceSection: no special config needed (static content, pass empty or omit className)

## Dev Notes

### This Story Populates Content, Not Structure

The `PlatformPage` template component already exists (Story 3.1). This story only creates the practice-owner-specific config data and the page route file. Do NOT modify the template component or any Epic 1 shared components.

### Component Import Paths

All components are imported via the PlatformPage template. The page file only needs:

```typescript
import type { Metadata } from "next"
import { PlatformPage } from "@/components/templates/platform-page"
import type { PlatformPageConfig } from "@/lib/types/platform-page"
```

### Revenue Calculator -- Practice Owner Variant

The RevenueCalculator component (C-15, Story 1.15) supports a `"practice-owner"` variant with:
- `variant: "practice-owner"`
- `tabData: { gp: Profession[], alliedHealth: Profession[], specialist: Profession[] }` -- three tabs for profession groups
- The component renders clinician count slider + hours/week slider when variant is "practice-owner"
- Formula: `clinicians x hours x rate x 48 weeks` (annual), `clinicians x hours x rate` (weekly)
- The `professions` prop is still required but may be set to an empty array or the GP professions as default

```typescript
revenue: {
  variant: "practice-owner",
  professions: [], // or default GP professions
  tabData: {
    gp: [
      { label: "GP (Bulk Billing)", hourlyRate: 150, ccRate: 220 },
      { label: "GP (Mixed Billing)", hourlyRate: 200, ccRate: 280 },
      { label: "GP (Private Billing)", hourlyRate: 280, ccRate: 360 },
    ],
    alliedHealth: [
      { label: "Physiotherapist", hourlyRate: 120, ccRate: 180 },
      { label: "Dietitian", hourlyRate: 110, ccRate: 170 },
      { label: "Psychologist", hourlyRate: 180, ccRate: 260 },
      // ... more disciplines
    ],
    specialist: [
      { label: "Cardiologist", hourlyRate: 350, ccRate: 450 },
      { label: "Psychiatrist", hourlyRate: 300, ccRate: 400 },
      // ... more disciplines
    ],
  },
},
```

**IMPORTANT:** These rates are placeholders. Client has not provided actual billing rates. Use reasonable estimates and add a `// TODO: Replace with actual billing rates from client` comment.

### How It Works -- Practice Type Selector

The HowItWorks component (C-14, Story 1.14) supports a `tabs` prop for tabbed variants:

```typescript
howItWorks: {
  tabs: [
    {
      label: "GP Practice",
      steps: [
        { number: 1, title: "Add Clinicians", description: "Add your GP clinicians to the platform and manage their profiles." },
        { number: 2, title: "Sync with Practice Calendar", description: "Connect your practice management software to sync clinician availability." },
        { number: 3, title: "Schedule Case Conferences", description: "Coordinate and schedule case conferences for your patients." },
        // ... remaining steps
      ],
    },
    {
      label: "Allied Health Practice",
      steps: [
        // ... AH-specific steps (manage invitations instead of scheduling)
      ],
    },
    {
      label: "Specialist Practice",
      steps: [
        // ... Specialist-specific steps
      ],
    },
  ],
},
```

Key differences between tabs:
- **GP Practice + Specialist Practice**: "Schedule case conferences" (coordinator role) + "Review outbound referrals" (GP) / "Review inbound referrals" (Specialist)
- **Allied Health Practice**: "Manage conference invitations" (participant role) + "Review inbound referrals"

### Comparison Table -- First Row Override

The comparison table should be identical to the Allied Health page's table (Story 3.3) except for the first row. If Story 3.3 has been implemented, copy its rows array and change row[0]:

```typescript
comparison: {
  rows: [
    {
      feature: "Clinician Schedule Coordination",
      standard: "Difficulty coordinating clinician schedules",
      conferencecare: "View real-time availability of clinicians and one click invites",
    },
    // ... remaining rows from AH comparison table
  ],
},
```

If Story 3.3 has NOT been implemented yet, use reasonable comparison rows based on the epics.md content for AH pages.

### Cross-Links to Clinician Pages

The epics specify three buttons linking to clinician-specific platform pages. The PlatformPage template has a fixed section order and does NOT include a "cross-links" section. Implementation options:

1. **Preferred: Render after PlatformPage** -- In the page file, render the cross-links section as a separate component below the `<PlatformPage>` component:
```typescript
export default function PracticeOwnersPage() {
  return (
    <>
      <PlatformPage config={config} />
      <section className="py-16 md:py-24 text-center">
        <h2>Take a look at how case conferencing works for clinicians</h2>
        <div className="flex gap-4 justify-center mt-8">
          <Button asChild><Link href="/platform/gps">For GPs</Link></Button>
          <Button asChild><Link href="/platform/allied-health">For Allied Health</Link></Button>
          <Button asChild><Link href="/platform/specialists">For Specialists</Link></Button>
        </div>
      </section>
    </>
  )
}
```

2. **Alternative: Use CtaBanner subtext** -- If the CTA banner is the last section and visually it works, encode the cross-links into the CTA section. Less clean separation but fewer DOM nodes.

Use option 1 (preferred). Import shadcn `Button` from `@/components/ui/button` and Next.js `Link` from `next/link`.

### Integrations -- Combined Logos

All logos from all platform pages combined, deduplicated:

| Logo | Source Pages |
|------|-------------|
| BP Premier | GP |
| Medical Director | GP |
| Helix | GP |
| Zedmed | GP, Specialist |
| Pracsoft | GP |
| Cliniko | AH, Specialist |
| Nookal | AH |
| Halaxy | AH, Specialist |
| CorePlus | AH |
| Power Diary | AH |
| Genie | Specialist |
| Gentu | Specialist |
| Xestro | Specialist |

Total: 13 unique logos. Use placeholder images (`/images/logos/[name].svg` or similar) following the pattern from other platform pages.

### FAQ -- Curated from Other Pages

Select 8-12 FAQ items most relevant to practice owners from the GP (15 items), AH (12 items), and Specialist (16 items) page FAQs. Prioritize items about:
- Practice-level billing and revenue
- Multi-clinician management
- Setup and onboarding
- Calendar integration
- Medicare compliance for practices
- iPad provision
- Cost (free for practices)

Until the actual FAQ content from those pages is available, use placeholder Q&A pairs that cover these topics.

### File Structure

```
app/
  platform/
    practice-owners/
      page.tsx         <-- MODIFY (replace stub with full config)
```

Story 3.1 already created `app/platform/practice-owners/page.tsx` as a stub with minimal placeholder data. This story replaces the stub content with the full practice-owner config.

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The page file is a Server Component.
- **Styling:** Tailwind CSS 4. Use utility classes only.
- **shadcn:** Style `radix-vega`, base color `mist`. Path aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in root layout as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **Icons:** Lucide React (`lucide-react` package). Import specific icons: `import { Heart, TrendingUp, Smile, Clock, DollarSign } from "lucide-react"`.
- **No new dependencies.** This story only populates data into existing components. Do not install any package.

### Anti-Patterns to Avoid

- **Do NOT modify the PlatformPage template** (`components/templates/platform-page.tsx`). Only populate the config and render it.
- **Do NOT modify any Epic 1 shared component.** If a component doesn't support a needed feature, note it as a follow-up -- do not patch shared components.
- **Do NOT create a separate data file** unless the pattern from Stories 3.2-3.4 uses separate data files. Follow the established convention.
- **Do NOT hardcode billing rates as final.** All revenue calculator rates are placeholders -- add `// TODO` comments.
- **Do NOT duplicate FAQ content.** Reference or import FAQ items from other page configs if they export them. If not, duplicate with a comment noting the source.
- **Do NOT add `"use client"` to the page file.** The page is a Server Component. Lucide icon imports work in RSC.

### Dependencies

- **Story 3.1 (PlatformPage Template):** REQUIRED -- provides the template component and type definitions.
- **Stories 3.2-3.4 (GP, AH, Specialist pages):** NOT required but beneficial for reference. If they exist, reuse their comparison rows, FAQ items, and revenue data. If they don't exist, use the epics.md specifications and placeholder data.
- **Epic 1 components (Stories 1.3-1.18):** All must exist. Verify before starting.

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`). Project is in early stage.
- No Epic 1 components appear committed yet. The dev agent MUST verify that Epic 1 stories AND Story 3.1 have been implemented before proceeding.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.5, Platform: For Practice Owners]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 3, Platform Pages overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.1, PlatformPage Template (config type)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.3, Allied Health (comparison table source)]
- [Source: _bmad-output/implementation-artifacts/3-1-platform-page-template.md -- PlatformPageConfig type, component imports, spacing strategy, file structure]
- [Source: _bmad-output/implementation-artifacts/1-15-revenue-calculator.md -- RevenueCalculatorProps with practice-owner variant and tabData]
- [Source: _bmad-output/implementation-artifacts/1-14-how-it-works.md -- HowItWorksProps with tabs support]
- [Source: _bmad-output/implementation-artifacts/1-11-ipad-section.md -- IpadSectionProps with audienceLabel]
- [Source: _bmad-output/implementation-artifacts/1-13-comparison-table.md -- ComparisonTableProps]
- [Source: components.json -- shadcn config: style radix-vega, base color mist]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
