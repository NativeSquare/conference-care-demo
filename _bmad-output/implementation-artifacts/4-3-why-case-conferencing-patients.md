# Story 4.3: Why Case Conferencing — For Patients

Status: ready-for-dev

## Story

As a patient visiting Conference.care (directed by my GP or a marketing flyer),
I want a clear, warm, non-clinical explanation of what case conferencing is and how it benefits me,
so that I feel reassured, informed, and confident that my GP's recommendation is in my best interest.

## Acceptance Criteria

1. **All 15 sections render with patient-friendly copy** — Every section listed below renders in the correct order at `/why-case-conferencing/patients`. The tone is warm, simple, reassuring, and non-clinical throughout. No medical jargon.
2. **Process steps animated** — The "What happens during a case conference" section uses the `ProcessSteps` component (C-19) with 4 steps and scroll-triggered animation (fade-in or slide-in on viewport entry via Intersection Observer).
3. **FAQ functional** — The FAQ accordion (C-07) renders 5 items, expands/collapses correctly, and outputs Schema.org FAQPage structured data.
4. **Flyer download button present (placeholder)** — Section 15 includes a "Download our patient information flyer" button. The `href` points to a placeholder path (`/downloads/patient-flyer.pdf`). The button is visually styled but the file does not need to exist.
5. **Responsive** — All sections adapt gracefully from mobile (< 640px) through tablet (640-1024px) to desktop (> 1024px). No horizontal overflow, readable typography at all sizes.
6. **Tone is warm, non-clinical, reassuring** — Copy avoids clinical terminology. Uses "you/your" language. Sentences are short and clear. The page feels like a supportive GP explaining, not a medical textbook.
7. **Zero-cost banner prominent** — The FreeBadge component (C-16) renders with the exact copy: "There is zero cost to you — case conferences are fully covered by Medicare with no gap fees."
8. **Research stats display with citation numbers** — Section 6 renders 8 research-backed statistics, each with a superscript citation number. Citations are presentational placeholders (no actual bibliography required yet).
9. **SEO metadata set** — Page exports Next.js `Metadata` with title "Case Conferencing for Patients | Conference.care" and a patient-friendly description.

## Page Sections (in order)

1. **Hero** — "Working together for your health" / "How case conferencing can improve your care"
2. **Safety badge line** — "Safe. Secure. Medicare-covered. No cost to you."
3. **What is a case conference** — Simple definition: "A case conference is a meeting where your GP and a team of health professionals come together to review your care, discuss your needs, and create a plan to help you feel your best."
4. **Why has my GP recommended one** — 4 bullet reasons: your health situation is complex, you live with chronic conditions, you see multiple health providers, your GP wants extra support to give you the best care
5. **How can it benefit me** — 6 benefits using BenefitCards (C-18): coordinated care, better-informed decisions, identify concerns early, clear care plan, specialist input at no cost to you, improved quality of life
6. **The research** — 8 stats with superscript citation numbers: reduced hospitalisation, reduced ED visits, improved symptoms, improved quality of life, more effective care plans, appropriate medication management, increased understanding of conditions, reduced healthcare costs
7. **What happens during a case conference** — 4-step animated process using ProcessSteps (C-19): GP and team meet → Review your health needs → Plan your care together → GP discusses the plan with you
8. **Who may attend** — GP chooses the team: specialists, allied health professionals (physiotherapists, dietitians, psychologists, etc.), nurses, and other relevant providers
9. **FREE — zero cost banner** — FreeBadge (C-16): "There is zero cost to you — case conferences are fully covered by Medicare with no gap fees"
10. **Privacy assurance** — "Only relevant information is shared between the health professionals involved in your conference. All participants are bound by strict patient confidentiality laws."
11. **Do I need to attend** — "You typically do not need to attend the case conference. Your GP and team will meet on your behalf. In some cases, your GP may invite you to join if they feel it would be beneficial."
12. **What's next after the conference** — "After the conference, your GP will share the outcomes with you, discuss any changes to your care plan, and answer your questions."
13. **What is Conference.care** — Brief explainer: "Conference.care is a secure platform that helps your GP organise and run case conferences easily. It brings together the right health professionals to focus on your care — all covered by Medicare."
14. **FAQ accordion** — FaqAccordion (C-07), 5 items (see Tasks for content)
15. **Requesting a case conference** — "Feel you would benefit from a case conference? Ask your GP today." + download flyer button (placeholder)

## Tasks / Subtasks

- [ ] Task 1: Create the ProcessSteps component — C-19 (AC: #2)
  - [ ] 1.1 Create file `components/process-steps.tsx` as a Client Component (`"use client"` — needs Intersection Observer for animations)
  - [ ] 1.2 Define and export `ProcessStepsProps` interface:
    ```typescript
    interface ProcessStep {
      number: number
      title: string
      description: string
      icon?: LucideIcon
    }
    interface ProcessStepsProps {
      steps: ProcessStep[]
      heading?: string
    }
    ```
  - [ ] 1.3 Render steps as a vertical timeline with numbered circles, title, and description
  - [ ] 1.4 Implement scroll-triggered animation: each step fades in and slides up when it enters the viewport using Intersection Observer (`threshold: 0.2`)
  - [ ] 1.5 Use `useRef` + `useEffect` with IntersectionObserver — add a CSS class (e.g., `opacity-0 translate-y-4` initial, `opacity-100 translate-y-0 transition-all duration-500` when visible)
  - [ ] 1.6 Stagger animation with `delay` based on step index (e.g., `delay-[${index * 150}ms]`)
  - [ ] 1.7 Ensure steps are visible without JS (use `motion-safe:` Tailwind prefix so no-JS/reduced-motion users still see content)
  - [ ] 1.8 Responsive: vertical timeline on all viewports; larger spacing on desktop

- [ ] Task 2: Create the page route file (AC: #1, #9)
  - [ ] 2.1 Create file `app/why-case-conferencing/patients/page.tsx` as a React Server Component
  - [ ] 2.2 Export `metadata` object:
    ```typescript
    export const metadata: Metadata = {
      title: "Case Conferencing for Patients | Conference.care",
      description: "Learn how case conferencing can improve your healthcare. Your GP and a team of professionals work together to create a care plan — at no cost to you.",
    }
    ```
  - [ ] 2.3 Import and compose all section components in order (see Task 3-15)

- [ ] Task 3: Hero section (AC: #1, #6)
  - [ ] 3.1 Use `HeroSection` (C-03) with:
    - `title`: "Working together for your health"
    - `subtitle`: "How case conferencing can improve your care"
    - `alignment`: "center"
    - `primaryCta`: { label: "Learn More", href: "#what-is-a-case-conference" } (smooth scroll anchor)
  - [ ] 3.2 Do NOT include Sign Up / Log In CTAs — this is a patient page, not a provider conversion page

- [ ] Task 4: Safety badge line (AC: #1, #6)
  - [ ] 4.1 Create an inline section (not a separate component — simple markup) below the hero
  - [ ] 4.2 Render: "Safe. Secure. Medicare-covered. No cost to you." in a centered, visually distinct row
  - [ ] 4.3 Style with icons: use Lucide `ShieldCheck`, `Lock`, `BadgeCheck`, `CircleDollarSign` (or similar) inline before each phrase
  - [ ] 4.4 Use `flex flex-wrap justify-center gap-6 py-8 text-sm md:text-base font-medium text-muted-foreground` styling
  - [ ] 4.5 Wrap in a `<section aria-label="Safety assurances">`

- [ ] Task 5: What is a case conference (AC: #1, #6)
  - [ ] 5.1 Use `SectionHeading` (C-17) with heading "What is a case conference?" and `alignment: "left"`
  - [ ] 5.2 Render paragraph: "A case conference is a meeting where your GP and a team of health professionals come together to review your care, discuss your needs, and create a plan to help you feel your best."
  - [ ] 5.3 Add `id="what-is-a-case-conference"` to the section for the hero CTA anchor link
  - [ ] 5.4 Style paragraph with `text-lg leading-relaxed text-muted-foreground max-w-3xl`

- [ ] Task 6: Why has my GP recommended one (AC: #1, #6)
  - [ ] 6.1 Use `SectionHeading` (C-17) with heading "Why has my GP recommended a case conference?"
  - [ ] 6.2 Render 4 bullet items as a styled list:
    - "Your health situation involves several different needs"
    - "You live with one or more chronic conditions"
    - "You see multiple health providers"
    - "Your GP wants extra support to give you the best possible care"
  - [ ] 6.3 Style with Lucide `CheckCircle` icons (green) instead of default bullet points, `space-y-4` spacing

- [ ] Task 7: How can it benefit me (AC: #1, #5, #6)
  - [ ] 7.1 Use `SectionHeading` (C-17) with heading "How can it benefit me?"
  - [ ] 7.2 Use `BenefitCards` (C-18) with `columns: 3` and 6 cards:
    - { icon: Users, title: "Coordinated care", description: "All your health providers are on the same page, working together for you." }
    - { icon: Brain, title: "Better-informed decisions", description: "Your care team shares expertise to make the best decisions about your health." }
    - { icon: SearchCheck, title: "Identify concerns early", description: "Potential issues can be spotted and addressed before they become serious." }
    - { icon: ClipboardList, title: "A clear care plan", description: "You receive a coordinated plan that everyone follows, so nothing falls through the cracks." }
    - { icon: Stethoscope, title: "Specialist input at no cost", description: "Get the benefit of specialist knowledge without any out-of-pocket expense." }
    - { icon: HeartPulse, title: "Improved quality of life", description: "Research shows patients who have case conferences experience better health outcomes." }
  - [ ] 7.3 Import icons: `import { Users, Brain, SearchCheck, ClipboardList, Stethoscope, HeartPulse } from "lucide-react"`

- [ ] Task 8: The research (AC: #1, #8)
  - [ ] 8.1 Use `SectionHeading` (C-17) with heading "What does the research say?"
  - [ ] 8.2 Render 8 stat items in a 2-column grid (1-column mobile):
    - "Reduced hospital admissions" ¹
    - "Fewer emergency department visits" ²
    - "Improved symptoms and health markers" ³
    - "Better quality of life for patients" ⁴
    - "More effective and coordinated care plans" ⁵
    - "More appropriate medication management" ⁶
    - "Increased understanding of your conditions" ⁷
    - "Reduced overall healthcare costs" ⁸
  - [ ] 8.3 Each item: Lucide icon (e.g., TrendingDown for reduced, TrendingUp for improved) + text + superscript citation number
  - [ ] 8.4 Style as cards or bordered items with `bg-card rounded-lg p-4 border` per item
  - [ ] 8.5 Add a footnote: "Based on published Australian and international research on multidisciplinary case conferencing."

- [ ] Task 9: What happens during a case conference — ProcessSteps (AC: #2)
  - [ ] 9.1 Use `ProcessSteps` (C-19, created in Task 1) with heading "What happens during a case conference?"
  - [ ] 9.2 Pass 4 steps:
    - { number: 1, title: "Your GP and team meet", description: "Your GP brings together a team of health professionals relevant to your care." }
    - { number: 2, title: "They review your health needs", description: "The team reviews your health history, current treatments, and any concerns." }
    - { number: 3, title: "They plan your care together", description: "Together, they create a coordinated plan tailored to your specific needs." }
    - { number: 4, title: "Your GP discusses the plan with you", description: "Your GP shares the outcomes and discusses any changes to your care." }

- [ ] Task 10: Who may attend (AC: #1)
  - [ ] 10.1 Use `SectionHeading` (C-17) with heading "Who may attend your case conference?"
  - [ ] 10.2 Render paragraph: "Your GP chooses the most appropriate team for your needs. This may include:"
  - [ ] 10.3 Render list of provider types: Specialists (e.g., cardiologist, endocrinologist), Allied health professionals (e.g., physiotherapist, dietitian, psychologist), Nurses, Other relevant providers
  - [ ] 10.4 Style as a clean list with `CheckCircle` icons

- [ ] Task 11: FREE zero cost banner (AC: #7)
  - [ ] 11.1 Use `FreeBadge` (C-16) with:
    - `heading`: "Zero cost to you"
    - `subtext`: "There is zero cost to you — case conferences are fully covered by Medicare with no gap fees."

- [ ] Task 12: Privacy assurance (AC: #1, #6)
  - [ ] 12.1 Use `SectionHeading` (C-17) with heading "Your privacy is protected"
  - [ ] 12.2 Render: "Only relevant information is shared between the health professionals involved in your conference. All participants are bound by strict patient confidentiality laws."
  - [ ] 12.3 Add a Lucide `Shield` or `Lock` icon beside the section for visual reinforcement
  - [ ] 12.4 Style with a subtle background (e.g., `bg-accent/50 rounded-xl p-6 md:p-8`)

- [ ] Task 13: Do I need to attend + What's next (AC: #1, #6)
  - [ ] 13.1 Section "Do I need to attend?": "You typically do not need to attend the case conference. Your GP and team will meet on your behalf. In some cases, your GP may invite you to join if they feel it would be beneficial."
  - [ ] 13.2 Section "What happens next?": "After the conference, your GP will share the outcomes with you, discuss any changes to your care plan, and answer any questions you have."
  - [ ] 13.3 These can be rendered as two simple text sections with `SectionHeading` (C-17) each

- [ ] Task 14: What is Conference.care (AC: #1)
  - [ ] 14.1 Use `SectionHeading` (C-17) with heading "What is Conference.care?"
  - [ ] 14.2 Render: "Conference.care is a secure platform that helps your GP organise and run case conferences easily. It brings together the right health professionals to focus on your care — all covered by Medicare."
  - [ ] 14.3 Optional: small CTA link "Learn more about our platform" -> `/platform/gps` (or generic landing)

- [ ] Task 15: FAQ accordion (AC: #3)
  - [ ] 15.1 Use `FaqAccordion` (C-07) with heading "Frequently asked questions" and 5 items:
    - Q: "How will my GP involve me in the process?" / A: "Your GP will discuss the recommendation with you beforehand and share the outcomes afterwards. You are always kept informed about decisions regarding your care."
    - Q: "How often can I have a case conference?" / A: "This depends on your health needs. Your GP will recommend case conferences when they believe your care would benefit from a team discussion. There is no strict limit."
    - Q: "How long does a case conference take?" / A: "Case conferences typically take between 15 and 45 minutes, depending on the complexity of your care needs. You do not need to be present for this time."
    - Q: "Will I receive a copy of the care plan?" / A: "Your GP will discuss the outcomes and care plan with you. If you would like a written summary, ask your GP — they can provide one."
    - Q: "Can my family be involved?" / A: "Yes, if you wish. Your GP may invite a family member or carer to participate if it would benefit your care. This is always discussed with you first."

- [ ] Task 16: Requesting a case conference — CTA + flyer download (AC: #4)
  - [ ] 16.1 Use `SectionHeading` (C-17) with heading "Interested in a case conference?"
  - [ ] 16.2 Render paragraph: "If you feel you would benefit from a case conference, speak with your GP. They can assess your needs and arrange one for you."
  - [ ] 16.3 Add a shadcn `Button` with `variant: "default"` and Lucide `Download` icon: "Download our patient information flyer"
  - [ ] 16.4 Button `href`: `/downloads/patient-flyer.pdf` (placeholder — file does not exist yet)
  - [ ] 16.5 Use `<a>` tag or Next.js `Link` with `download` attribute
  - [ ] 16.6 Style section as a centered CTA block with `text-center py-12 md:py-16`

## Dev Notes

### This is a Standalone Page, NOT a PlatformPage Template

This page does NOT use the `PlatformPage` template from Story 3.1. It is a custom page with its own section composition. Each section is rendered directly in the page file using shared components (C-03, C-07, C-16, C-17, C-18, C-19) and custom inline sections.

### C-19 ProcessSteps Must Be Created

The `ProcessSteps` component (C-19) is defined in the epics component inventory but does NOT have its own story. It is only used on this page (page 4). This story is responsible for creating it. See Task 1 for full implementation details.

**ProcessSteps component requirements:**
- Client Component (`"use client"`) — needs `useEffect` + `useRef` for Intersection Observer
- Vertical timeline layout with numbered step circles connected by a line
- Each step: number badge (circle) + title + description
- Scroll-triggered animation: steps fade in and slide up as they enter viewport
- Staggered animation delay per step
- `motion-safe:` prefix for animations (respects `prefers-reduced-motion`)
- File location: `components/process-steps.tsx`

### Component Import Map

```typescript
// Shared components from Epic 1
import { HeroSection } from "@/components/hero-section"           // C-03
import { SectionHeading } from "@/components/section-heading"     // C-17
import { BenefitCards } from "@/components/benefit-cards"         // C-18
import { ProcessSteps } from "@/components/process-steps"         // C-19 (created in this story)
import { FreeBadge } from "@/components/free-badge"               // C-16
import { FaqAccordion } from "@/components/faq-accordion"         // C-07

// shadcn UI
import { Button } from "@/components/ui/button"

// Lucide icons
import {
  ShieldCheck, Lock, BadgeCheck, CircleDollarSign,
  Users, Brain, SearchCheck, ClipboardList, Stethoscope, HeartPulse,
  TrendingDown, TrendingUp, Shield, CheckCircle, Download,
} from "lucide-react"

// Next.js
import Link from "next/link"
import type { Metadata } from "next"
```

### Page File Structure

```
app/
  why-case-conferencing/
    patients/
      page.tsx         <-- CREATE (main page, Server Component)
components/
  process-steps.tsx    <-- CREATE (C-19, Client Component)
```

### Page Layout Pattern

The page is a Server Component that renders sections sequentially inside a `<main>` element. Each section is wrapped in a consistent container:

```typescript
<section className="py-12 md:py-16 lg:py-20">
  <div className="container mx-auto px-4 md:px-6 max-w-4xl">
    {/* section content */}
  </div>
</section>
```

Use alternating subtle backgrounds for visual rhythm:
- Odd sections: default background (transparent / `bg-background`)
- Even sections: `bg-accent/30` or `bg-muted/50` for subtle contrast

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. Page file is a Server Component. ProcessSteps is a Client Component.
- **Styling:** Tailwind CSS 4. Use utility classes only. No custom CSS files.
- **shadcn:** Style `radix-vega`, base color `mist`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in root layout as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **Icons:** Lucide React (`lucide-react` package). Import named icons only.
- **No new dependencies required.** All functionality uses existing packages (Next.js, Tailwind, shadcn, Lucide, Intersection Observer API).

### Anti-Patterns to Avoid

- **Do NOT use the PlatformPage template.** This page has a unique structure for patient audiences.
- **Do NOT use clinical language.** Avoid terms like "multidisciplinary team meeting", "MBS", "item numbers", "billing". Use "team of health professionals", "covered by Medicare", "no cost to you".
- **Do NOT add provider-oriented CTAs.** No "Sign Up Free" or "Request Demo" buttons. The CTAs here are: "Learn more" (scroll), "Download flyer" (placeholder), and "Ask your GP".
- **Do NOT install any new npm package.** Intersection Observer is a browser API. All component libraries are already installed.
- **Do NOT modify any existing Epic 1 component.** If BenefitCards, FreeBadge, FaqAccordion, or HeroSection don't support a needed feature, work around it or note it as a follow-up.
- **Do NOT add `"use client"` to the page file.** Only the ProcessSteps component needs it. The page itself is a Server Component that imports ProcessSteps as a Client Component boundary.
- **Do NOT create actual citation/bibliography data.** The superscript numbers are presentational placeholders. A future story will add real research references.

### Accessibility Notes

- All sections use semantic `<section>` elements with `aria-label` attributes
- Icons are decorative (`aria-hidden="true"`) — text provides meaning
- FAQ accordion inherits accessibility from shadcn Accordion (keyboard nav, ARIA)
- Color contrast must meet WCAG AA (the mist palette handles this if using theme tokens)
- Smooth scroll for hero CTA anchor link: use `scroll-behavior: smooth` on `<html>` or `scroll-mt-20` on target section for sticky header offset

### Dependencies

- **Epic 1 components (C-03, C-07, C-16, C-17, C-18):** All MUST exist before this story can be implemented. Verify they are present in `components/`.
- **C-19 ProcessSteps:** Created as part of this story (Task 1). No external dependency.
- **Stories 4.1, 4.2 (providers page):** NOT required. This page is independent.
- **No API or data fetching.** All content is static/hardcoded.

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`). Project is in early stage.
- No app routes have been committed beyond the root layout and page. The dev agent MUST verify that Epic 1 shared components exist before starting.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 4.3, Why Case Conferencing: For Patients]
- [Source: _bmad-output/planning-artifacts/epics.md — Epic 4, Why Case Conferencing Pages overview]
- [Source: _bmad-output/planning-artifacts/epics.md — C-19 ProcessSteps definition]
- [Source: _bmad-output/planning-artifacts/epics.md — C-07 FaqAccordion props and requirements]
- [Source: _bmad-output/planning-artifacts/epics.md — C-16 FreeBadge props]
- [Source: _bmad-output/planning-artifacts/epics.md — C-18 BenefitCards props]
- [Source: _bmad-output/planning-artifacts/epics.md — C-03 HeroSection props]
- [Source: _bmad-output/planning-artifacts/epics.md — C-17 SectionHeading props]
- [Source: _bmad-output/implementation-artifacts/1-7-faq-accordion.md — FaqAccordion implementation details, Schema.org FAQ structured data]
- [Source: _bmad-output/implementation-artifacts/1-16-free-badge.md — FreeBadge implementation, file location, props]
- [Source: _bmad-output/implementation-artifacts/1-18-benefit-cards.md — BenefitCards implementation, Card dependency, icon typing]
- [Source: components.json — shadcn config: style radix-vega, base color mist, rsc true]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0, radix-ui 1.4.3]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
