# Story 3.2: Platform — For GPs

Status: ready-for-dev

## Story

As a GP visiting the Conference.care website,
I want a dedicated platform page at `/platform/gps` that explains how Conference.care works for GPs with relevant content, benefits, FAQ, and a revenue calculator,
so that I understand the value proposition, see that it is 100% free, and am motivated to sign up.

## Acceptance Criteria

1. **Page renders at `/platform/gps`** -- The GP platform page loads without errors at the route `/platform/gps`, uses the PlatformPage template from Story 3.1, and renders all 14 sections in the correct order.
2. **All sections populated with GP-specific content** -- Every section (Hero, Free Badge, Logos, Benefits, Revenue Calculator, Comparison Table, How It Works, iPad, Clinical Support, Compliance, Integrations, Testimonials, FAQ, CTA) contains GP-specific content as specified below. No placeholder/mock data remains.
3. **Revenue calculator functional with GP data** -- The RevenueCalculator component renders with `variant: "gp"` and GP profession data (bulk billing, mixed billing, private billing). Sliders update calculations in real time. Note: exact hourly rates and MBS rebate amounts are pending client confirmation -- use reasonable placeholder values clearly marked with `// TODO: confirm with client` comments.
4. **FAQ items all present** -- All 15 FAQ items render in the FaqAccordion component with correct questions and answers.
5. **iPad section included** -- The IpadSection renders with `audienceLabel: "GPs"`.
6. **SEO metadata set** -- Page exports `metadata` with GP-specific `title` and `description`.

## Tasks / Subtasks

- [ ] Task 1: Create the GP config data file (AC: #1, #2, #3, #4, #5, #6)
  - [ ] 1.1 Create file `lib/data/platform-gps.ts` to hold the full `PlatformPageConfig` object for GPs
  - [ ] 1.2 Import `PlatformPageConfig` from `@/lib/types/platform-page`
  - [ ] 1.3 Import required Lucide icons for benefit cards (e.g., `HeartPulse`, `Users`, `ClipboardList`, `Stethoscope`, `Network`, `DollarSign`)
  - [ ] 1.4 Populate all config sections with GP-specific content (see Dev Notes for exact content)
  - [ ] 1.5 Mark all client-pending revenue data with `// TODO: confirm with client` comments

- [ ] Task 2: Update the GP page file (AC: #1, #6)
  - [ ] 2.1 Edit `app/platform/gps/page.tsx` (created as stub in Story 3.1)
  - [ ] 2.2 Replace the stub config import with the real config from `@/lib/data/platform-gps`
  - [ ] 2.3 Update the `metadata` export with final GP-specific title and description
  - [ ] 2.4 Ensure the page remains a Server Component (no `"use client"`)

- [ ] Task 3: Visual and functional verification (AC: #1, #2, #3, #4, #5)
  - [ ] 3.1 Verify all 14 sections render with GP content (no placeholder/mock data)
  - [ ] 3.2 Verify revenue calculator sliders work and update values
  - [ ] 3.3 Verify all 15 FAQ items expand/collapse
  - [ ] 3.4 Verify iPad section renders with "GPs" label
  - [ ] 3.5 Verify comparison table renders all 6 rows
  - [ ] 3.6 Verify all 12 How It Works steps render
  - [ ] 3.7 Verify responsive layout at mobile, tablet, and desktop breakpoints

## Dev Notes

### What This Story Does

This story replaces the stub/mock config in `app/platform/gps/page.tsx` (from Story 3.1) with a complete GP-specific `PlatformPageConfig`. The PlatformPage template and all section components already exist. This story is purely a DATA story -- no component code changes, no new components, no new dependencies.

### File Structure

```
lib/
  data/
    platform-gps.ts              <-- NEW (GP config data)
  types/
    platform-page.ts             <-- EXISTS (from Story 3.1, do NOT modify)
components/
  templates/
    platform-page.tsx            <-- EXISTS (from Story 3.1, do NOT modify)
app/
  platform/
    gps/
      page.tsx                   <-- EXISTS (from Story 3.1, UPDATE with real config)
```

### GP Config Data — Exact Content

#### SEO Metadata

```typescript
export const metadata: Metadata = {
  title: "For GPs — Case Conferencing Platform | Conference.care",
  description: "Conference.care makes getting specialist input easy. 100% free for GPs. Join 100+ Australian health practitioners using our platform for efficient, Medicare-compliant case conferences.",
}
```

#### Hero Section

```typescript
hero: {
  title: "Connected Care. Better Care.",
  subtitle: "Conference.care makes getting specialist input easy. Join 100+ Australian health practitioners using our platform to conduct efficient and Medicare-compliant case conferences. Save time, improve collaboration, and deliver better patient outcomes.",
  primaryCta: { label: "Sign Up Free", href: "/sign-up" },
  secondaryCta: { label: "Book Demo", href: "/contact" },
  alignment: "center",
}
```

#### Free Badge

```typescript
freeBadge: {
  heading: "100% Free for GPs. Always.",
  subtext: "No hidden fees or charges. Free iPad provided.",
}
```

#### Logo Slider

```typescript
logos: {
  logos: [
    // TODO: Replace with real client logos when provided
    { src: "/logos/placeholder-1.svg", alt: "Practice 1" },
    { src: "/logos/placeholder-2.svg", alt: "Practice 2" },
    { src: "/logos/placeholder-3.svg", alt: "Practice 3" },
    { src: "/logos/placeholder-4.svg", alt: "Practice 4" },
    { src: "/logos/placeholder-5.svg", alt: "Practice 5" },
    { src: "/logos/placeholder-6.svg", alt: "Practice 6" },
  ],
  heading: "Trusted by 100+ Australian practices",
  speed: "normal",
}
```

#### Benefits (6 cards)

Use Lucide icons. Choose semantically appropriate icons:

```typescript
benefits: {
  cards: [
    {
      icon: HeartPulse,       // from lucide-react
      title: "Improve patient outcomes",
      description: "Coordinate care across disciplines to deliver better health results for your patients.",
    },
    {
      icon: ShieldCheck,
      title: "Boost patient adherence",
      description: "Patients who participate in case conferences are more engaged and compliant with care plans.",
    },
    {
      icon: ClipboardList,
      title: "Generate more effective care plans",
      description: "Collaborate with specialists and allied health professionals to create comprehensive, actionable care plans.",
    },
    {
      icon: Stethoscope,
      title: "Access specialist advice faster",
      description: "Get timely specialist input without lengthy referral wait times.",
    },
    {
      icon: Network,
      title: "Build referral network",
      description: "Connect with allied health and specialist clinicians to grow your professional network.",
    },
    {
      icon: DollarSign,
      title: "Increase your billings",
      description: "Bill case conferences under Medicare MBS items and generate additional revenue for your practice.",
    },
  ],
  columns: 3,
}
```

#### Revenue Calculator

```typescript
revenue: {
  variant: "gp",
  professions: [
    {
      label: "GP — Bulk Billing",
      hourlyRate: 150,       // TODO: confirm with client — GP bulk billing hourly rate
      ccRate: 220,           // TODO: confirm with client — GP case conference rate (MBS items 735/739/743)
    },
    {
      label: "GP — Mixed Billing",
      hourlyRate: 200,       // TODO: confirm with client — GP mixed billing hourly rate
      ccRate: 280,           // TODO: confirm with client
    },
    {
      label: "GP — Private Billing",
      hourlyRate: 280,       // TODO: confirm with client — GP private billing hourly rate
      ccRate: 350,           // TODO: confirm with client
    },
  ],
}
```

**Note on MBS items:** GP case conference items are: 735 (15 min coordinator), 739 (20 min coordinator), 743 (40 min coordinator). Exact rebate amounts pending client confirmation.

#### Comparison Table (6 rows)

```typescript
comparison: {
  rows: [
    {
      feature: "Scheduling",
      standard: "Back-and-forth phone calls and emails",
      conferencecare: "Real-time availability and instant booking",
    },
    {
      feature: "Compliance",
      standard: "Manual tracking of Medicare requirements",
      conferencecare: "Built-in compliance tools and automated checks",
    },
    {
      feature: "Documentation",
      standard: "Manual note-taking, scattered records",
      conferencecare: "Collaborative documentation with AI assistance",
    },
    {
      feature: "Patient involvement",
      standard: "Difficult to coordinate patient attendance",
      conferencecare: "Automatic consent collection and SMS reminders",
    },
    {
      feature: "Meeting format",
      standard: "In-person meetings requiring travel",
      conferencecare: "Secure online video conferencing",
    },
    {
      feature: "Connection quality",
      standard: "Choppy internet and unreliable connections",
      conferencecare: "Free iPads with dedicated cellular data",
    },
  ],
}
```

#### How It Works (12 steps — coordinator flow)

```typescript
howItWorks: {
  steps: [
    { number: 1, title: "Choose a time", description: "Select a convenient time for your case conference using the built-in scheduling tool." },
    { number: 2, title: "Add patients", description: "Add the patients you want to discuss in the conference." },
    { number: 3, title: "Choose clinicians", description: "Select the specialists and allied health professionals you want to invite." },
    { number: 4, title: "Invite patient", description: "Send an automated invitation to the patient to attend or provide consent." },
    { number: 5, title: "Join conference", description: "Join the secure video conference at the scheduled time." },
    { number: 6, title: "Share records", description: "Share relevant patient records and clinical notes securely during the conference." },
    { number: 7, title: "Document", description: "Collaboratively document the discussion, decisions, and care plan in real time." },
    { number: 8, title: "Refer", description: "Create and send referrals to specialists or allied health directly from the platform." },
    { number: 9, title: "Recall patients", description: "Set up automated patient recall reminders for follow-up care." },
    { number: 10, title: "Bulk billing consent", description: "Collect bulk billing consent from patients electronically." },
    { number: 11, title: "Follow-up", description: "Track and manage follow-up tasks and actions from the conference." },
    { number: 12, title: "View upcoming", description: "See all your upcoming case conferences in one calendar view." },
  ],
}
```

#### iPad Section

```typescript
ipad: {
  audienceLabel: "GPs",
}
```

#### Clinical Support Team

```typescript
clinicalSupport: {
  audienceLabel: "GPs",
  members: [
    // TODO: Replace with real team data when provided by client
    { name: "Support Team Member", title: "Clinical Support Coordinator" },
    { name: "Support Team Member", title: "Clinical Support Coordinator" },
  ],
  assistTopics: [
    "Setting up your first case conference",
    "Medicare billing and compliance",
    "Technical support and troubleshooting",
    "Inviting specialists and allied health",
    "Patient consent and documentation",
  ],
}
```

#### Integrations Grid

```typescript
integrations: {
  heading: "Integrates with BP Premier, MedicalDirector, and More",
  subtext: "Conference.care integrates seamlessly with the practice management software you already use.",
  logos: [
    { src: "/integrations/bp-premier.svg", alt: "BP Premier" },
    { src: "/integrations/medical-director.svg", alt: "Medical Director" },
    { src: "/integrations/helix.svg", alt: "Helix" },
    { src: "/integrations/zedmed.svg", alt: "Zedmed" },
    { src: "/integrations/pracsoft.svg", alt: "Pracsoft" },
  ],
}
```

#### Testimonial

```typescript
testimonials: {
  testimonials: [
    {
      quote: "Conference.care has transformed the way I collaborate with specialists. It's incredibly easy to use and has saved me hours every week.",
      name: "Dr Mithun Sri Ganeshan FRACGP",
      title: "General Practitioner, Champion Lakes Medical Centre",
      // photo: "/testimonials/mithun-sri-ganeshan.jpg"  // TODO: add when photo provided
    },
  ],
  autoplay: false,
}
```

#### FAQ (15 items)

```typescript
faq: {
  heading: "Frequently Asked Questions",
  items: [
    {
      question: "What is Conference.care?",
      answer: "Conference.care is an online platform that makes it easy for GPs to conduct Medicare-compliant case conferences with specialists and allied health professionals. It handles scheduling, documentation, compliance, and billing — all in one place.",
    },
    {
      question: "Is Conference.care really free for GPs?",
      answer: "Yes, Conference.care is 100% free for GPs. There are no sign-up fees, subscription fees, or hidden charges. We also provide a free iPad to qualifying practitioners.",
    },
    {
      question: "How does Conference.care help with Medicare compliance?",
      answer: "The platform has built-in compliance tools that ensure your case conferences meet all Medicare requirements. It automatically tracks participant attendance, patient consent, conference duration, and documentation — so you can bill with confidence.",
    },
    {
      question: "What MBS item numbers can I bill for case conferences?",
      answer: "GPs can bill under MBS items 735 (15 minutes), 739 (20 minutes), and 743 (40 minutes) for coordinating case conferences. The platform helps you track time and meet all requirements for claiming.",
    },
    {
      question: "Do I need any special equipment?",
      answer: "No. Conference.care works on any device with a web browser. We also provide a free pre-configured iPad with cellular data to ensure you always have a reliable, high-quality connection.",
    },
    {
      question: "How do I invite specialists and allied health to a conference?",
      answer: "Simply search for clinicians on the platform by specialty and location, or invite them via email. Once they accept, the platform handles scheduling and reminders automatically.",
    },
    {
      question: "Can my patients attend the case conference?",
      answer: "Yes. You can invite patients to attend via an automated SMS invitation. The platform collects their consent electronically and sends them a secure link to join.",
    },
    {
      question: "How long does a case conference typically take?",
      answer: "Case conferences typically run between 15 and 45 minutes, depending on the complexity of the case and the number of participants. You choose the duration that works for your schedule.",
    },
    {
      question: "Is patient data secure on Conference.care?",
      answer: "Absolutely. Conference.care is built to healthcare-grade security standards. All data is encrypted in transit and at rest, and the platform complies with the Australian Privacy Act and OAIC guidelines.",
    },
    {
      question: "How does the documentation work?",
      answer: "During the conference, the platform provides collaborative real-time documentation tools with AI assistance. All notes, care plans, and referrals are captured and can be exported to your practice management software.",
    },
    {
      question: "Does Conference.care integrate with my practice management software?",
      answer: "Yes. Conference.care integrates with BP Premier, Medical Director, Helix, Zedmed, and Pracsoft. Patient records and conference documentation sync seamlessly with your existing workflow.",
    },
    {
      question: "How do I get the free iPad?",
      answer: "Once you sign up and complete your profile, you can request a free iPad through the platform. It comes pre-configured with Conference.care and includes cellular data so you can conference from anywhere.",
    },
    {
      question: "Can I use Conference.care for all my patients?",
      answer: "Case conferences are appropriate for patients with complex or chronic conditions who would benefit from multidisciplinary input. The platform helps you identify eligible patients and manage the process.",
    },
    {
      question: "How many clinicians can participate in a case conference?",
      answer: "A case conference requires a minimum of three participants (including the coordinator). There is no strict upper limit, but most conferences involve 3-6 clinicians for effective collaboration.",
    },
    {
      question: "How do I get started?",
      answer: "Sign up for free at conference.care, complete your profile, and you can schedule your first case conference in minutes. Our clinical support team is available 24/7 to help you get set up.",
    },
  ],
}
```

#### CTA Banner

```typescript
cta: {
  heading: "We make case conferencing easy.",
  subtext: "Hold your first multidisciplinary discussion and see the difference for your patients. COMPLETELY FREE FOR GPs AND SPECIALISTS.",
  primaryCta: { label: "Sign Up Free", href: "/sign-up" },
  secondaryCta: { label: "Book Demo", href: "/contact" },
  variant: "prominent",
}
```

### Component Import Paths

All components are built in Epic 1. Import from `@/components/`. Verify actual export names (named vs default) before importing:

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

### Lucide Icon Imports

```typescript
import {
  HeartPulse,
  ShieldCheck,
  ClipboardList,
  Stethoscope,
  Network,
  DollarSign,
} from "lucide-react"
```

**IMPORTANT:** Lucide icons are React components. They can be passed as values in a config object defined in a `.ts` file ONLY if you either: (a) use a `.tsx` extension, or (b) pass icon names as strings and resolve them at render time. Since the config file imports Lucide icons as component references, the file MUST use the `.ts` extension and the icons can be imported as values (they are just functions, no JSX needed). However, if TypeScript complains about the `LucideIcon` type, ensure `lucide-react` is imported for the type.

### Anti-Patterns to Avoid

- **Do NOT modify any Epic 1 component.** All section components are shared across pages 5-8. Changes would break other platform pages.
- **Do NOT modify the PlatformPage template** (`components/templates/platform-page.tsx`). It is generic and must remain unchanged.
- **Do NOT modify `lib/types/platform-page.ts`**. The type definition is shared.
- **Do NOT add `"use client"` to the config file or page file.** The config is pure data. The page is a Server Component.
- **Do NOT install any new dependency.** This story is purely data configuration.
- **Do NOT create a separate component for GP content.** All content goes through the PlatformPageConfig and the existing template.
- **Do NOT hardcode content directly in `page.tsx`.** Extract the config to `lib/data/platform-gps.ts` for clean separation and reusability.
- **Do NOT leave any section with mock/placeholder data** except where client input is genuinely pending (revenue rates, logos, photos). Mark those clearly with `// TODO: confirm with client`.

### Client-Pending Data

The following data items are pending client confirmation. Use reasonable placeholder values and mark them clearly:

1. **Revenue calculator rates:** GP bulk/mixed/private hourly rates and case conference rates per MBS item
2. **Client logos:** 70+ practice logos for the LogoSlider (use placeholder array)
3. **Integration logos:** Actual SVG files for BP Premier, Medical Director, Helix, Zedmed, Pracsoft
4. **Testimonial photo:** Photo of Dr Mithun Sri Ganeshan
5. **Clinical support team:** Real team member names, titles, and photos

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. Page file is a Server Component.
- **Styling:** Tailwind CSS 4. No custom CSS needed for this story.
- **shadcn:** Style `radix-vega`, base color `mist`.
- **Font:** Inter (configured in `app/layout.tsx`).
- **Path alias:** `@/*` maps to `./` (from `tsconfig.json`).
- **No new dependencies.** This story only creates a data file and updates a page file.

### Previous Story Intelligence (Story 3.1)

Story 3.1 established:
- The `PlatformPageConfig` type in `lib/types/platform-page.ts`
- The `PlatformPage` template in `components/templates/platform-page.tsx`
- Stub page files at `app/platform/gps/page.tsx` with mock config
- The metadata pattern using `export const metadata`
- Section spacing is handled by the template (no extra spacing needed)
- The `lib/data/` directory pattern for config data files

The dev agent must:
1. Verify Story 3.1 has been implemented (check that `lib/types/platform-page.ts`, `components/templates/platform-page.tsx`, and `app/platform/gps/page.tsx` exist)
2. Verify all Epic 1 components exist (see dependency list in Story 3.1)
3. Create `lib/data/platform-gps.ts` with the full config
4. Update `app/platform/gps/page.tsx` to import the real config

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`). The project is in early stage.
- Verify that Epic 1 and Story 3.1 have been implemented before starting this story.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.2, Platform: For GPs]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 3, Platform Pages overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.1, PlatformPage Template]
- [Source: _bmad-output/planning-artifacts/epics.md -- Reusable Components Inventory]
- [Source: _bmad-output/planning-artifacts/epics.md -- Appendix: Client Questions to Resolve]
- [Source: _bmad-output/implementation-artifacts/3-1-platform-page-template.md -- PlatformPageConfig type, template structure, file paths, anti-patterns]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react ^1.8.0]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
