# Story 5.1: Who We Are Page

Status: ready-for-dev

## Story

As a site visitor,
I want a comprehensive "Who We Are" page that tells the Conference.care story, introduces the team, showcases research and community impact, and presents the company vision,
so that I trust the platform is built by healthcare professionals who are committed to transforming collaborative care in Australia.

## Acceptance Criteria

1. **All 13 sections render** -- The page renders at `/who-we-are` with all sections in order: Hero, Client Logos, The Problem, Our Solution, Stat Row, Our Story, Our Team, Our Vision, Our Research, Bridging Gaps, Where We're Active, Join Us, CTA Banner. No section is missing or out of order.
2. **Logo slider functional** -- The client logos section uses the shared `LogoSlider` (C-04) component with heading "Trusted by health practitioners at 100+ Australian practices" and ~70 placeholder logos. Infinite scroll animation runs, pauses on hover.
3. **Stats animated** -- The `StatRow` (C-05) component animates count-up on scroll into view for: "5000+ conference participations", "80+ healthcare practices", "20+ disciplines connected".
4. **Team tiles with hover/click bios** -- The "Our Team" section renders leadership team member tiles. Each tile shows photo placeholder, name, and role. On hover (desktop) or click/tap (mobile), a brief bio is revealed. Minimum 4 placeholder team members.
5. **Map placeholder** -- The "Where we're active" section renders an Australia map placeholder with location dot markers. Interactive map implementation is deferred; a static SVG outline or placeholder image is acceptable.
6. **Responsive** -- All sections adapt gracefully at mobile (<640px), tablet (640-1024px), and desktop (>1024px) breakpoints.

## Tasks / Subtasks

- [ ] Task 1: Create the route and page file (AC: #1)
  - [ ] 1.1 Create directory `app/who-we-are/`
  - [ ] 1.2 Create `app/who-we-are/page.tsx` as the page entry point (React Server Component)
  - [ ] 1.3 Export metadata: `title: "Who We Are | Conference.care"`, `description: "Learn about Conference.care's mission to connect GPs, specialists, and allied health professionals through collaborative case conferencing."`
  - [ ] 1.4 Import and compose all section components in order within the page

- [ ] Task 2: Hero section (AC: #1)
  - [ ] 2.1 Use the shared `HeroSection` (C-03) component from `@/components/hero-section` (Story 1.3). If it does not exist yet, build an inline hero following the same prop pattern.
  - [ ] 2.2 Props: `title: "Who We Are"`, `subtitle: "Every day, Conference.care helps healthcare practitioners collaborate more effectively — connecting GPs, specialists, and allied health professionals to deliver better outcomes for their patients."`, `alignment: "center"`
  - [ ] 2.3 No CTA buttons on the hero for this page (informational page, not conversion-focused hero)

- [ ] Task 3: Client logos section (AC: #2)
  - [ ] 3.1 Use the shared `LogoSlider` (C-04) component from `@/components/logo-slider` (Story 1.4). If it does not exist, build an inline infinite-scroll logo reel following the CSS animation pattern from Story 1.4.
  - [ ] 3.2 Props: `heading: "Trusted by health practitioners at 100+ Australian practices"`, `logos: [...]` with ~70 placeholder logo entries using `/placeholder.svg`, `speed: "normal"`
  - [ ] 3.3 Logos should display grayscale by default, color on hover

- [ ] Task 4: The Problem section (AC: #1)
  - [ ] 4.1 Create `components/sections/who-we-are-problem.tsx` as a Client Component (`"use client"`) -- requires Intersection Observer for scroll-triggered animation
  - [ ] 4.2 Render two statistic graphics with scroll-triggered animation:
    - Stat 1: "1 in 5" -- "Australians see three or more health professionals for the same condition"
    - Stat 2: "1 in 6" -- "of these experience issues due to poor communication and collaboration between their care providers"
  - [ ] 4.3 Implement scroll-triggered animation: use Intersection Observer + requestAnimationFrame to animate the numeric values. If `useCountUp` hook exists from Story 1.5, use it. Otherwise implement a local version.
  - [ ] 4.4 Add `prefers-reduced-motion: reduce` media query check -- skip animation and show final values immediately for accessibility
  - [ ] 4.5 Below the stats, render explanatory copy: "Australian GPs are managing increasingly complex patients with chronic and multimorbid conditions. Despite this, communication across disciplines remains poor. GPs are often left to manage complex care without real input from the specialists and allied health professionals treating the same patient."
  - [ ] 4.6 Style stats prominently: `text-5xl md:text-6xl font-bold text-primary` for the numbers, descriptive text in `text-muted-foreground`
  - [ ] 4.7 Wrap in `<section id="the-problem">` with `py-16 md:py-24`

- [ ] Task 5: Our Solution section (AC: #1)
  - [ ] 5.1 Create `components/sections/who-we-are-solution.tsx` as a Client Component (`"use client"`) -- requires state for the dropdown menu
  - [ ] 5.2 Render heading: "Care works best when health providers collaborate."
  - [ ] 5.3 Render body copy: "At Conference.care, we connect GPs, specialists, and allied health clinicians through Medicare-funded case conferences — making it easy for providers to collaborate on shared patients, improve care plans, and deliver better outcomes."
  - [ ] 5.4 Render "Why Case Conferencing?" button linking to `/why-case-conferencing/providers` using shadcn `Button`
  - [ ] 5.5 Render "Explore our platform" dropdown button using shadcn `DropdownMenu` with links: For GPs -> `/platform/gps`, For Specialists -> `/platform/specialists`, For Allied Health -> `/platform/allied-health`, For Practice Owners -> `/platform/practice-owners`. Add `ChevronDown` Lucide icon.
  - [ ] 5.6 Install dropdown-menu if not present: `npx shadcn@latest add dropdown-menu`
  - [ ] 5.7 Wrap in `<section id="our-solution">` with `py-16 md:py-24`

- [ ] Task 6: Stat Row section (AC: #3)
  - [ ] 6.1 Use the shared `StatRow` (C-05) component from `@/components/stat-row` (Story 1.5). If it does not exist, build an inline stat row with Intersection Observer count-up animation.
  - [ ] 6.2 Props: `stats: [{ value: "5000+", label: "Conference participations" }, { value: "80+", label: "Healthcare practices" }, { value: "20+", label: "Disciplines connected" }]`

- [ ] Task 7: Our Story section (AC: #1)
  - [ ] 7.1 Create `components/sections/who-we-are-our-story.tsx` as a React Server Component (no interactivity needed)
  - [ ] 7.2 Render co-founder entries: "Dr Daniel Nguyen, GP & Co-founder" and "Trent Raykos, Physiotherapist & Co-founder"
  - [ ] 7.3 Render main quote in large italic typography (`text-xl md:text-2xl lg:text-3xl italic font-light`): "We saw firsthand how much time, effort, and opportunity is lost when healthcare providers can't collaborate easily. Our goal is simple: make communication and collaboration between disciplines effortless, so patients get the coordinated treatment they deserve."
  - [ ] 7.4 Render signature image placeholders for each co-founder (use `next/image` with `/placeholder.svg`, alt text, height ~h-10)
  - [ ] 7.5 Render second quote with border-left accent (`border-l-4 border-primary pl-4`): "We're not a tech company that decided to enter healthcare. We're healthcare professionals who decided to build better tech."
  - [ ] 7.6 Wrap quotes in `<blockquote>` for semantic HTML
  - [ ] 7.7 Wrap in `<section id="our-story">` with `py-16 md:py-24`

- [ ] Task 8: Our Team — Leadership tiles with bios (AC: #4)
  - [ ] 8.1 Create `components/sections/who-we-are-team.tsx` as a Client Component (`"use client"`) -- requires hover/click state for bio reveal
  - [ ] 8.2 Define placeholder team data inline (minimum 6 members):
    ```typescript
    const teamMembers = [
      { name: "Dr Daniel Nguyen", role: "Co-founder & GP", bio: "Daniel is a practising GP who saw firsthand the communication gaps between providers treating shared patients. He co-founded Conference.care to bridge those gaps.", photo: "/placeholder.svg" },
      { name: "Trent Raykos", role: "Co-founder & Physiotherapist", bio: "Trent is a physiotherapist who experienced the frustration of siloed care. He co-founded Conference.care to enable seamless multidisciplinary collaboration.", photo: "/placeholder.svg" },
      { name: "Jane Smith", role: "Head of Product", bio: "Placeholder bio for Head of Product.", photo: "/placeholder.svg" },
      { name: "Alex Johnson", role: "Head of Operations", bio: "Placeholder bio for Head of Operations.", photo: "/placeholder.svg" },
      { name: "Sarah Williams", role: "Head of Clinical", bio: "Placeholder bio for Head of Clinical.", photo: "/placeholder.svg" },
      { name: "Michael Chen", role: "Head of Engineering", bio: "Placeholder bio for Head of Engineering.", photo: "/placeholder.svg" },
    ]
    ```
  - [ ] 8.3 Render heading "Our Team" using consistent heading typography
  - [ ] 8.4 Render a responsive grid of team member tiles: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`
  - [ ] 8.5 Each tile: rounded photo placeholder (`next/image`, 120-160px, `rounded-full`), name (`font-semibold`), role (`text-muted-foreground`)
  - [ ] 8.6 Implement bio reveal: on hover (desktop) show a tooltip/overlay with bio text; on click/tap (mobile) toggle bio visibility below the tile. Use `useState` for mobile toggle. For desktop hover, use CSS `group-hover` or a shadcn `HoverCard`/`Popover` component.
  - [ ] 8.7 Consider installing shadcn `hover-card` or `popover` for the bio reveal: `npx shadcn@latest add hover-card` or `npx shadcn@latest add popover`
  - [ ] 8.8 Use shadcn `Card` component as the tile container. Install if needed: `npx shadcn@latest add card`
  - [ ] 8.9 Wrap in `<section id="our-team">` with `py-16 md:py-24`

- [ ] Task 9: Our Vision & Commitments section (AC: #1)
  - [ ] 9.1 Create `components/sections/who-we-are-vision.tsx` as a React Server Component
  - [ ] 9.2 Render vision statement in visually prominent block (`bg-muted rounded-xl p-8 md:p-12 text-center max-w-3xl mx-auto`): "We envision a healthcare system where health providers work together seamlessly, enabling patients to receive coordinated multidisciplinary care — no matter where they are in Australia."
  - [ ] 9.3 Render "Our Commitments" sub-section with 4-5 commitment items as a grid of small cards or a styled list:
    - "Clinical excellence — Evidence-based collaboration tools designed with clinicians"
    - "Accessibility — Free for GPs and specialists, affordable for allied health"
    - "Privacy — Healthcare-grade data security and Privacy Act compliance"
    - "Innovation — Continuous improvement driven by research partnerships"
    - "Equity — Supporting Indigenous communities and rural practitioners"
  - [ ] 9.4 Use Lucide icons for each commitment (e.g., `Award`, `Accessibility`, `Shield`, `Lightbulb`, `Heart`)
  - [ ] 9.5 Wrap in `<section id="our-vision">` with `py-16 md:py-24`

- [ ] Task 10: Our Research section (AC: #1)
  - [ ] 10.1 Create `components/sections/who-we-are-research.tsx` as a React Server Component
  - [ ] 10.2 Render heading "Our Research"
  - [ ] 10.3 Render a responsive grid of 6 research partner logo placeholders: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center`. Each placeholder: `div` with `bg-muted rounded-lg aspect-[3/2] flex items-center justify-center` containing muted "Partner Logo" text or a `FlaskConical` Lucide icon
  - [ ] 10.4 Render 4 research project titles in a 2-column grid (`grid md:grid-cols-2 gap-4`):
    1. "A Randomised Controlled Trial Evaluating the Impact of GP-Led Case Conferencing on Chronic Disease Management"
    2. "A Cost-Effectiveness Analysis of Medicare-Funded GP Case Conferencing for Chronic Conditions"
    3. "A Controlled Study of Case Conferencing Versus Standard Care for Postoperative Outcomes in Total Knee Arthroplasty"
    4. "Multidisciplinary Case Conferencing for Developmental and Neurodivergent Children in Rural Australia: A Pilot Study"
  - [ ] 10.5 Wrap in `<section id="our-research">` with `py-16 md:py-24`

- [ ] Task 11: Bridging Gaps section (AC: #1)
  - [ ] 11.1 Create `components/sections/who-we-are-bridging-gaps.tsx` as a React Server Component
  - [ ] 11.2 Render heading "Bridging Gaps in Healthcare"
  - [ ] 11.3 Create a two-column layout: `grid md:grid-cols-2 gap-8`
  - [ ] 11.4 **"Supporting Indigenous Communities" block:**
    - Icon: `Heart` from Lucide
    - Heading: "Supporting Indigenous Communities"
    - Body: "Conference.care provides a free service to all Indigenous health practitioners and Aboriginal Medical Centres, supporting the Close the Gap initiative."
    - Visual treatment: `bg-primary/5 border border-primary/10 rounded-xl p-6 md:p-8`
  - [ ] 11.5 **"Supporting Rural GPs" block:**
    - Icon: `Stethoscope` from Lucide
    - Heading: "Supporting Rural GPs"
    - Body: "We are rolling out our platform to GPs in rural and regional areas, ensuring equitable access to multidisciplinary case conferencing across Australia."
    - Visual treatment: `bg-accent/50 border border-accent rounded-xl p-6 md:p-8`
  - [ ] 11.6 Wrap in `<section id="bridging-gaps">` with `py-16 md:py-24`

- [ ] Task 12: Where We're Active — Australia map (AC: #5)
  - [ ] 12.1 Create `components/sections/who-we-are-map.tsx` as a React Server Component
  - [ ] 12.2 Render heading "Where We're Active"
  - [ ] 12.3 Render an Australia map placeholder: either a simple inline SVG outline of Australia with `MapPin` dot markers at approximate capital city positions (Sydney, Melbourne, Brisbane, Perth, Adelaide, Hobart, Darwin, Canberra) using `fill-muted-foreground/20` for the map shape and `fill-primary` for dots, OR a styled placeholder box with `MapPin` icon and "Interactive map coming soon" text
  - [ ] 12.4 Add caption: "Connecting healthcare professionals across Australia"
  - [ ] 12.5 Container: `bg-muted rounded-xl p-8 md:p-12 flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]`
  - [ ] 12.6 Wrap in `<section id="where-active">` with `py-16 md:py-24`

- [ ] Task 13: Join Us CTA section (AC: #1)
  - [ ] 13.1 Render heading: "Join us in transforming healthcare in Australia"
  - [ ] 13.2 Render body: "Whether you're a GP, specialist, allied health professional, or practice owner — Conference.care makes collaboration easy."
  - [ ] 13.3 Render a `Button` linking to `/contact` with text "Get in Touch"
  - [ ] 13.4 Centered layout with generous padding
  - [ ] 13.5 Can use `CtaBanner` (C-06) if available with `variant: "default"`

- [ ] Task 14: CTA Banner (AC: #1)
  - [ ] 14.1 Use the shared `CtaBanner` (C-06) component from `@/components/cta-banner` (Story 1.6). If it does not exist, build inline.
  - [ ] 14.2 Props: `heading: "Transform the Way You Deliver Care"`, `subtext: "Join 100+ Australian practices using Conference.care"`, `primaryCta: { label: "Sign Up Free", href: "/sign-up" }`, `secondaryCta: { label: "Request Demo", href: "/contact" }`, `variant: "prominent"`

- [ ] Task 15: Page composition and integration (AC: #1, #6)
  - [ ] 15.1 In `app/who-we-are/page.tsx`, import all section components and compose them in order
  - [ ] 15.2 The page itself remains a React Server Component (no `"use client"` at page level). Client Components (`who-we-are-problem.tsx`, `who-we-are-solution.tsx`, `who-we-are-team.tsx`) are imported as children -- Next.js handles the boundary.
  - [ ] 15.3 Verify consistent spacing between sections
  - [ ] 15.4 Verify responsive behavior at all breakpoints

## Dev Notes

### Content Overlap with Home Page

Sections 3-4 (Problem + Solution) overlap with Story 2.3 (Home Problem & Solution). Sections 6-7 (Our Story + Team) overlap with Story 2.5 (Home Our Story & Team Preview). Sections 9-11 (Research + Bridging Gaps + Map) overlap with Story 2.6 (Home Research & Community).

**The Who We Are page is the FULL version.** The Home page shows shorter previews linking here. Do NOT import home page section components. Build dedicated section components for this page under `components/sections/who-we-are-*.tsx`. The data and copy may be similar, but the Who We Are versions are more detailed and complete.

### Component Dependencies

```typescript
// Shared components from Epic 1 (may or may not exist yet)
import { HeroSection } from "@/components/hero-section"       // C-03, Story 1.3
import { LogoSlider } from "@/components/logo-slider"          // C-04, Story 1.4
import { StatRow } from "@/components/stat-row"                // C-05, Story 1.5
import { CtaBanner } from "@/components/cta-banner"            // C-06, Story 1.6
import { SectionHeading } from "@/components/section-heading"  // C-17, Story 1.17

// shadcn components
import { Button } from "@/components/ui/button"                // EXISTS
import { Card, CardContent } from "@/components/ui/card"       // MAY NEED: npx shadcn@latest add card
import { DropdownMenu, ... } from "@/components/ui/dropdown-menu" // MAY NEED: npx shadcn@latest add dropdown-menu
import { HoverCard, ... } from "@/components/ui/hover-card"    // MAY NEED: npx shadcn@latest add hover-card

// Next.js
import Link from "next/link"
import Image from "next/image"

// Lucide icons
import { ChevronDown, Heart, Stethoscope, MapPin, FlaskConical, Award, Shield, Lightbulb, Accessibility } from "lucide-react"
```

**IMPORTANT:** Only `button.tsx` exists in `components/ui/`. Install additional shadcn components as needed:
- `npx shadcn@latest add card`
- `npx shadcn@latest add dropdown-menu`
- `npx shadcn@latest add hover-card` (or `popover` -- pick one for team bio reveal)

If shared Epic 1 components (HeroSection, LogoSlider, StatRow, CtaBanner, SectionHeading) do not exist, build inline equivalents following the prop signatures documented in the epics.

### File Structure

```
app/
  who-we-are/
    page.tsx                              <-- NEW (this story)
components/
  sections/
    who-we-are-problem.tsx                <-- NEW (client component)
    who-we-are-solution.tsx               <-- NEW (client component)
    who-we-are-our-story.tsx              <-- NEW (server component)
    who-we-are-team.tsx                   <-- NEW (client component)
    who-we-are-vision.tsx                 <-- NEW (server component)
    who-we-are-research.tsx               <-- NEW (server component)
    who-we-are-bridging-gaps.tsx          <-- NEW (server component)
    who-we-are-map.tsx                    <-- NEW (server component)
  ui/
    button.tsx                            <-- EXISTS
    card.tsx                              <-- INSTALL
    dropdown-menu.tsx                     <-- INSTALL
    hover-card.tsx                        <-- INSTALL
```

### CSS / Tailwind Patterns

- Use Tailwind 4 utility classes only. No custom CSS files.
- Follow the mist color palette: `primary`, `muted`, `accent`, `foreground`, `muted-foreground` as defined in `globals.css` (oklch values).
- Use `container mx-auto px-4` for max-width centering within each section.
- Section vertical rhythm: `py-16 md:py-24` for consistent spacing.
- Responsive grid patterns: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`

### Project Structure Notes

- **Framework:** Next.js 16.1.7 App Router with RSC. Page is a Server Component; interactive sections are Client Components imported as children.
- **Styling:** Tailwind CSS 4.2.1 with oklch mist palette. CSS variables via Tailwind classes (`text-primary`, `bg-muted`, etc.).
- **shadcn:** Style `radix-vega`, base color `mist`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Icons:** Lucide React (`lucide-react` package, installed).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).

### Anti-Patterns to Avoid

- **Do NOT import home page section components** (`home-problem-solution.tsx`, `home-our-story-team-preview.tsx`, `home-research-community.tsx`). Build dedicated Who We Are sections. The data may overlap but this page has expanded content.
- **Do NOT create a single monolithic component.** Split into logical section files under `components/sections/who-we-are-*.tsx`.
- **Do NOT add `"use client"` to the page file** (`app/who-we-are/page.tsx`). Only individual section components that need interactivity should be Client Components.
- **Do NOT create separate data files** in `data/` or `constants/`. Keep placeholder data colocated in each section component file.
- **Do NOT import or depend on `TeamMemberCard` (C-20).** It is built for the Clinicians Directory (Epic 6) and has different requirements (location, availability badge). Build team tiles inline in the team section.
- **Do NOT use `<img>` tags.** Use `next/image` `<Image>` component for all images.
- **Do NOT add external dependencies.** Everything needed is already in the project (Next.js, Tailwind, shadcn, Lucide, radix-ui).

### Previous Story Intelligence

From Story 2.5 (Home Our Story & Team Preview):
- Co-founder data pattern: `{ name, role, signature }` with `/placeholder.svg` for signatures
- Team member data pattern: `{ name, role, photo }` with `/placeholder.svg`
- Quote styling: large italic, `blockquote` semantic element, signature images below names
- Second quote uses `border-l-4 border-primary pl-4` accent
- `components/sections/` directory pattern is established for page-level section compositions
- Placeholder data is defined inline in the section component (not in separate files)

From Story 2.6 (Home Research & Community):
- Research logos grid: 6 placeholders in responsive grid with `FlaskConical` icon
- 4 research project titles in 2-column grid
- Community blocks: two-column grid with distinct visual treatment (`bg-primary/5` and `bg-accent/50`)
- Map placeholder: SVG outline option preferred, with `MapPin` dot markers

From Story 2.3 (Home Problem & Solution):
- Problem stats use scroll-triggered Intersection Observer animation
- `prefers-reduced-motion` check for accessibility
- "Explore our platform" uses shadcn `DropdownMenu` with `ChevronDown` icon
- File is a Client Component due to animation and dropdown state

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- early stage project
- No Epic 1 components have been built yet (only `theme-provider.tsx` and `ui/button.tsx` exist)
- The dev agent must handle missing shared components gracefully: either build inline equivalents or install shadcn components as needed
- The `components/sections/` directory likely does not exist -- create it
- The `app/who-we-are/` directory does not exist -- create it

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 5.1, Who We Are Page]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 5, Who We Are overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Reusable Components Inventory (C-03, C-04, C-05, C-06, C-17)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.3, Home Problem & Solution (overlap reference)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.5, Home Our Story & Team Preview (overlap reference)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.6, Home Research & Community (overlap reference)]
- [Source: _bmad-output/implementation-artifacts/2-3-home-problem-solution.md -- Problem/Solution patterns]
- [Source: _bmad-output/implementation-artifacts/2-5-home-our-story-team-preview.md -- Co-founders + team patterns]
- [Source: _bmad-output/implementation-artifacts/2-6-home-research-community.md -- Research + community + map patterns]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react, radix-ui]
- [Source: tsconfig.json -- @/* path alias maps to ./*]
- [Source: app/layout.tsx -- Inter font as --font-sans, ThemeProvider wrapper]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
