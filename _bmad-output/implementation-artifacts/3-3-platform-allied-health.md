# Story 3.3: Platform — For Allied Health

Status: ready-for-dev

## Story

As an allied health professional visiting the Conference.care website,
I want a dedicated platform page that explains how the platform helps me collaborate with GPs and specialists,
so that I understand the benefits, costs, and workflow, and I am motivated to sign up.

## Acceptance Criteria

1. **Page renders at `/platform/allied-health`** -- The page loads without errors at the correct route, renders all required sections, and exports unique SEO metadata.
2. **All sections populated with AH-specific content** -- Every section of the PlatformPage template is populated with allied-health-specific data: hero copy, free badge, benefits, how-it-works steps, integrations, FAQ, comparison table, testimonial, CTA, revenue calculator, clinical support, compliance, and logo slider.
3. **No iPad section** -- The `ipad` key is NOT present in the config object. The IpadSection component must not render on this page.
4. **Revenue calculator with AH profession dropdown** -- The RevenueCalculator receives `variant: "allied-health"` and a `professions` array with multiple allied health disciplines (physio, dietitian, OT, exercise physio, podiatrist, psychologist, speech pathologist). Each profession has placeholder `hourlyRate` and `ccRate` values. The dropdown allows selecting a profession and the calculator updates accordingly.

## Tasks / Subtasks

- [ ] Task 1: Create the allied health config data file (AC: #1, #2, #3, #4)
  - [ ] 1.1 Create file `app/platform/allied-health/config.ts` (or populate the existing stub page inline -- follow the pattern established by Story 3.2 if it exists, otherwise use inline config in `page.tsx`)
  - [ ] 1.2 Define the complete `PlatformPageConfig` object with `audience: "allied-health"`
  - [ ] 1.3 Populate hero section: title "Connected Care. Better Care.", subtitle "Conference.care makes it easy for allied health to collaborate with GPs and specialists", primaryCta "Sign Up Free" linking to `/sign-up`, secondaryCta "Request a Demo" linking to `/contact`
  - [ ] 1.4 Populate freeBadge: heading "Free to Sign Up. No sign up fees or user fees.", subtext describing no hidden costs
  - [ ] 1.5 Populate logos with placeholder data (reuse same logo set as GP page or a shared constant)
  - [ ] 1.6 Populate benefits cards (6 cards): Improve patient outcomes, Boost adherence, More effective care plans, Influence care decisions, Grow your referrals, Increase billings -- with appropriate Lucide icons and descriptions
  - [ ] 1.7 Populate revenue calculator with `variant: "allied-health"` and professions array: Physiotherapist, Dietitian, Occupational Therapist, Exercise Physiologist, Podiatrist, Psychologist, Speech Pathologist (use placeholder rates until client provides actual MBS data)
  - [ ] 1.8 Populate comparison table with 5 rows: coordinating schedules vs real-time availability, compliance vs built-in tools, documentation vs collaborative+AI, patient involvement vs automatic consent+SMS, in-person vs secure online
  - [ ] 1.9 Populate howItWorks with 10 steps (NO tabs, flat `steps` array): create profile, set availability, get invited, request conferences, join conference, document contributions, accept referrals, bulk billing consent, receive payment, view upcoming
  - [ ] 1.10 Ensure `ipad` key is NOT included in config (undefined)
  - [ ] 1.11 Populate clinicalSupport with `audienceLabel: "Allied health clinicians"`, placeholder team members, and relevant assist topics
  - [ ] 1.12 Populate integrations with heading "Integrates with Cliniko, Nookal, Halaxy, and More", logos for Cliniko, Nookal, Halaxy, CorePlus, Power Diary
  - [ ] 1.13 Populate testimonial with placeholder: Liam Kessel, Physiotherapist, Extra Mile Health, placeholder quote
  - [ ] 1.14 Populate FAQ with 12 items (placeholder Q&A content matching allied health context -- actual content from client doc)
  - [ ] 1.15 Populate CTA banner: same structure as GP page ("Transform the Way You Deliver Care" or similar)

- [ ] Task 2: Create/update the page file (AC: #1)
  - [ ] 2.1 Update `app/platform/allied-health/page.tsx` to import PlatformPage template and pass the AH config
  - [ ] 2.2 Export metadata: `title: "For Allied Health | Conference.care"`, `description: "Conference.care makes it easy for allied health to collaborate with GPs and specialists. Free to sign up. No fees."`
  - [ ] 2.3 Verify the page is a Server Component (no `"use client"` directive)

- [ ] Task 3: Verification (AC: #1, #2, #3, #4)
  - [ ] 3.1 Verify page loads at `/platform/allied-health` without errors
  - [ ] 3.2 Verify all 13 sections render (14 minus iPad = 13)
  - [ ] 3.3 Verify iPad section does NOT render
  - [ ] 3.4 Verify revenue calculator dropdown shows allied health professions
  - [ ] 3.5 Verify responsive layout at mobile, tablet, desktop breakpoints
  - [ ] 3.6 Verify no TypeScript errors (`npm run typecheck`)
  - [ ] 3.7 Verify no hydration mismatches

## Dev Notes

### This Story Populates Content Only

The PlatformPage template component and all section components already exist (from Story 3.1 and Epic 1). This story ONLY creates/updates the config data and page file for the allied health audience. Do NOT modify any shared components or the template.

### Critical: Follow Story 3.2 Pattern

If Story 3.2 (GP page) has already been implemented, follow its exact pattern for file structure, config organization, and data formatting. Check `app/platform/gps/page.tsx` for the established pattern before writing any code. Copy the structure and adapt only the content.

If Story 3.2 has NOT been implemented yet, use the stub page created by Story 3.1 as a starting point and follow the patterns documented in Story 3.1.

### Component Import Paths (from Story 3.1)

```typescript
import { PlatformPage } from "@/components/templates/platform-page"
import type { PlatformPageConfig } from "@/lib/types/platform-page"
```

**IMPORTANT:** Verify actual export names before importing. Check if components use default or named exports.

### Key Differences from GP Page (Story 3.2)

| Aspect | GP (3.2) | Allied Health (3.3) |
|--------|----------|---------------------|
| audience | `"gp"` | `"allied-health"` |
| Hero subtitle | "makes getting specialist input easy" | "makes it easy for allied health to collaborate with GPs and specialists" |
| Free badge | "100% Free for GPs. Always. No hidden fees or charges. Free iPad provided." | "Free to Sign Up. No sign up fees or user fees." |
| Benefits #4 | "Specialist advice faster" | "Influence care decisions" |
| Benefits #5 | "Build referral network" | "Grow your referrals" |
| How it works | 12 steps (coordinator flow) | 10 steps (participant flow) |
| iPad section | Included | NOT included |
| Integrations | BP Premier, Medical Director, Helix, Zedmed, Pracsoft | Cliniko, Nookal, Halaxy, CorePlus, Power Diary |
| Integration heading | (GP-specific heading) | "Integrates with Cliniko, Nookal, Halaxy, and More" |
| Revenue variant | `"gp"` | `"allied-health"` |
| Revenue professions | GP bulk/mixed/private | Physio, Dietitian, OT, Exercise Physio, Podiatrist, Psychologist, Speech Pathologist |
| FAQ count | 15 items | 12 items |
| Testimonial | (GP placeholder) | Liam Kessel, Physiotherapist, Extra Mile Health |
| Comparison rows | (GP-specific) | 5 rows (see Task 1.8) |

### Allied Health How-It-Works Steps (10 steps, participant flow)

1. Create your profile
2. Set your availability
3. Get invited to case conferences
4. Request conferences with GPs and specialists
5. Join conference via secure video
6. Document your contributions
7. Accept referrals from conference outcomes
8. Provide bulk billing consent
9. Receive payment via Medicare
10. View upcoming conferences

### Allied Health Benefits Cards

Use these Lucide icons (verify they exist in `lucide-react` before using):

1. **Improve patient outcomes** -- icon: `HeartPulse` or `Heart`
2. **Boost adherence** -- icon: `CheckCircle` or `ClipboardCheck`
3. **More effective care plans** -- icon: `FileText` or `ClipboardList`
4. **Influence care decisions** -- icon: `MessageSquare` or `Users`
5. **Grow your referrals** -- icon: `TrendingUp` or `ArrowUpRight`
6. **Increase billings** -- icon: `DollarSign` or `Calculator`

### Comparison Table Rows (5 rows)

```typescript
const comparisonRows = [
  {
    feature: "Coordinating with GP/specialist schedules",
    standard: "Phone tag and email chains",
    conferencecare: "Real-time availability matching"
  },
  {
    feature: "Compliance documentation",
    standard: "Manual record-keeping",
    conferencecare: "Built-in compliance tools"
  },
  {
    feature: "Clinical documentation",
    standard: "Separate notes per provider",
    conferencecare: "Collaborative documentation with AI assistance"
  },
  {
    feature: "Patient involvement",
    standard: "Manual coordination",
    conferencecare: "Automatic consent and SMS notifications"
  },
  {
    feature: "Meeting format",
    standard: "In-person meetings required",
    conferencecare: "Secure online video conferencing"
  }
]
```

### Revenue Calculator Placeholder Data

Use placeholder rates until client provides actual MBS data. Structure:

```typescript
const professions = [
  { label: "Physiotherapist", hourlyRate: 90, ccRate: 150 },
  { label: "Dietitian", hourlyRate: 80, ccRate: 140 },
  { label: "Occupational Therapist", hourlyRate: 85, ccRate: 145 },
  { label: "Exercise Physiologist", hourlyRate: 75, ccRate: 135 },
  { label: "Podiatrist", hourlyRate: 85, ccRate: 140 },
  { label: "Psychologist", hourlyRate: 120, ccRate: 180 },
  { label: "Speech Pathologist", hourlyRate: 90, ccRate: 150 },
]
```

**NOTE:** These rates are placeholders. Actual hourly billing rates and MBS item numbers/rebate amounts are pending from the client. See Appendix in epics.md.

### FAQ Items (12 placeholders)

Populate 12 FAQ items relevant to allied health participation in case conferences. Topics should cover:
1. What is a case conference for allied health?
2. How do I join a case conference?
3. Is it really free to sign up?
4. How do I get paid for participating?
5. What MBS items apply to allied health?
6. How long does a case conference take?
7. Do I need special software?
8. How does the referral system work?
9. Can I request a case conference?
10. What documentation is required?
11. How does bulk billing consent work?
12. Which practice management systems are supported?

Use reasonable placeholder answers. Actual FAQ content is in the client doc.

### Integrations Logos

Use placeholder image paths. Follow the pattern established in Story 3.2 or the shared logo asset directory:

```typescript
const integrationLogos = [
  { src: "/images/integrations/cliniko.svg", alt: "Cliniko" },
  { src: "/images/integrations/nookal.svg", alt: "Nookal" },
  { src: "/images/integrations/halaxy.svg", alt: "Halaxy" },
  { src: "/images/integrations/coreplus.svg", alt: "CorePlus" },
  { src: "/images/integrations/power-diary.svg", alt: "Power Diary" },
]
```

### Project Structure Notes

- **File to create/modify:** `app/platform/allied-health/page.tsx` (stub exists from Story 3.1)
- **No new components.** Only data population.
- **No new dependencies.** Only uses existing imports.
- **Framework:** Next.js 16 App Router, RSC. Page file is a Server Component.
- **Styling:** Tailwind CSS 4. shadcn style `radix-vega`, base color `mist`.
- **Font:** Inter (configured in `app/layout.tsx`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **Icons:** Lucide React (`lucide-react` v1.8.0). Import icons as named exports.

### Anti-Patterns to Avoid

- **Do NOT add `ipad` key to config.** It must be omitted (not set to `undefined` or `null`). The template conditionally renders iPad section only when `config.ipad` is truthy.
- **Do NOT modify any shared component.** All Epic 1 components and the PlatformPage template are shared across pages.
- **Do NOT add `"use client"` to page.tsx.** It must remain a Server Component.
- **Do NOT create a separate config file** unless Story 3.2 established that pattern. Follow whatever pattern 3.2 used.
- **Do NOT install new packages.** Everything needed is already installed.
- **Do NOT hardcode revenue rates as final.** Use comments marking them as placeholder data pending client input.
- **Do NOT duplicate the PlatformPage template.** Import and use the existing one from `@/components/templates/platform-page`.

### File Structure

```
app/
  platform/
    allied-health/
      page.tsx     <-- MODIFY (replace stub config with full AH content)
```

### Dependency Check

This story depends on:
- **Story 3.1 (PlatformPage template)** -- Must be implemented. Verify `components/templates/platform-page.tsx` and `lib/types/platform-page.ts` exist.
- **All Epic 1 component stories (1.3-1.18)** -- Must be implemented. The template imports them.
- **Story 3.2 (GP page)** -- Soft dependency. Not required but follow its pattern if it exists.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.3, Platform: For Allied Health]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 3 overview, PlatformPage Template description]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.1, PlatformPageConfig type definition]
- [Source: _bmad-output/implementation-artifacts/3-1-platform-page-template.md -- Complete PlatformPageConfig type, import paths, spacing strategy, SEO metadata pattern, anti-patterns]
- [Source: _bmad-output/planning-artifacts/epics.md -- Appendix: Client Questions (revenue calculator rates, MBS items)]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
