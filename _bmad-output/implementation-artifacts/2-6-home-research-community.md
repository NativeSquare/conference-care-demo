# Story 2.6: Home Research & Community

Status: ready-for-dev

## Story

As a site visitor,
I want to see Conference.care's research partnerships, commitment to Indigenous communities, rural GP support, and a geographic presence map on the home page,
so that I trust the platform is evidence-based, socially responsible, and nationally active.

## Acceptance Criteria

1. **Research section with logos + project titles** -- An "Our Research" section renders with a grid of 6 research partner logo placeholders and 4 research project titles displayed clearly.
2. **Community blocks render** -- Two visually distinct blocks render: "Supporting Indigenous communities" (free service to all Indigenous health practitioners and Aboriginal Medical Centres, supporting Close the Gap initiative) and "Supporting rural GPs" (rolling out platform to GPs in rural and regional areas).
3. **Map placeholder visible** -- An interactive Australia map placeholder is visible with location dots. The actual interactive map implementation is deferred; render a static placeholder image or styled SVG outline with dot markers.
4. **Join us CTA links to contact page** -- A "Join us" CTA block renders with a button/link that navigates to `/contact`.
5. **Responsive** -- All sections adapt gracefully across mobile, tablet, and desktop breakpoints.

## Tasks / Subtasks

- [ ] Task 1: Create the `HomeResearchCommunity` section component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/sections/home-research-community.tsx` as a React Server Component (no client-side interactivity needed)
  - [ ] 1.2 Import `SectionHeading` from `@/components/section-heading` (C-17, Story 1.17) for consistent section headings. If it does not exist, use consistent heading typography: `text-3xl md:text-4xl font-bold text-foreground` with optional muted subtext
  - [ ] 1.3 Import `CtaBanner` from `@/components/cta-banner` (C-06, Story 1.6) for the "Join us" CTA block. If it does not exist, build inline with the same pattern (heading + subtext + button)
  - [ ] 1.4 Import `Button` from `@/components/ui/button` for any standalone buttons
  - [ ] 1.5 Import relevant Lucide icons: `MapPin`, `Heart`, `Stethoscope`, `FlaskConical` (or similar contextual icons)
  - [ ] 1.6 Apply section wrapper: `<section id="research-community">` with `py-16 md:py-24`

- [ ] Task 2: Implement the "Our Research" sub-section (AC: #1)
  - [ ] 2.1 Render heading "Our Research" using `SectionHeading` or consistent typography
  - [ ] 2.2 Create a responsive grid of 6 research partner logo placeholders: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 items-center`. Each placeholder is a `div` with `bg-muted rounded-lg aspect-[3/2] flex items-center justify-center` containing a muted "Partner Logo" text or a `FlaskConical` icon
  - [ ] 2.3 Below the logo grid, render the 4 research project titles as an ordered list or card grid:
    1. "A Randomised Controlled Trial Evaluating the Impact of GP-Led Case Conferencing on Chronic Disease Management"
    2. "A Cost-Effectiveness Analysis of Medicare-Funded GP Case Conferencing for Chronic Conditions"
    3. "A Controlled Study of Case Conferencing Versus Standard Care for Postoperative Outcomes in Total Knee Arthroplasty"
    4. "Multidisciplinary Case Conferencing for Developmental and Neurodivergent Children in Rural Australia: A Pilot Study"
  - [ ] 2.4 Style project titles: use shadcn `Card` component or simple styled list with `text-sm md:text-base text-muted-foreground` and a number/bullet indicator. Consider a 2-column grid on desktop (`grid md:grid-cols-2 gap-4`)

- [ ] Task 3: Implement the community support blocks (AC: #2)
  - [ ] 3.1 Create a two-column layout for the community blocks: `grid md:grid-cols-2 gap-8`
  - [ ] 3.2 **"Supporting Indigenous communities" block:**
    - Heading: "Supporting Indigenous Communities"
    - Icon: `Heart` from Lucide (or Aboriginal flag placeholder icon)
    - Body: "Conference.care provides a free service to all Indigenous health practitioners and Aboriginal Medical Centres, supporting the Close the Gap initiative."
    - Visual treatment: distinct background (`bg-primary/5 border border-primary/10 rounded-xl p-6 md:p-8`) to set it apart from standard sections
  - [ ] 3.3 **"Supporting rural GPs" block:**
    - Heading: "Supporting Rural GPs"
    - Icon: `Stethoscope` from Lucide
    - Body: "We are rolling out our platform to GPs in rural and regional areas, ensuring equitable access to multidisciplinary case conferencing across Australia."
    - Visual treatment: matching distinct background (`bg-accent/50 border border-accent rounded-xl p-6 md:p-8`)
  - [ ] 3.4 Both blocks should have consistent padding, border-radius, and typography scale

- [ ] Task 4: Implement the Australia map placeholder (AC: #3)
  - [ ] 4.1 Create a map placeholder container: `bg-muted rounded-xl p-8 md:p-12 flex flex-col items-center justify-center min-h-[300px] md:min-h-[400px]`
  - [ ] 4.2 Render a heading "Where We're Active" above the map
  - [ ] 4.3 Inside the placeholder, render either:
    - Option A (preferred): A simple inline SVG outline of Australia with a few `MapPin` dot markers at approximate capital city positions (Sydney, Melbourne, Brisbane, Perth, Adelaide). Use `fill-muted-foreground/20` for the map shape and `fill-primary` for the dots
    - Option B (fallback): A styled placeholder box with `MapPin` icon, text "Interactive map coming soon", and a few decorative dot elements
  - [ ] 4.4 Add a caption below the map: `text-sm text-muted-foreground text-center` -- "Connecting healthcare professionals across Australia"

- [ ] Task 5: Implement the "Join Us" CTA block (AC: #4)
  - [ ] 5.1 Use `CtaBanner` component if available, with props:
    - `heading`: "Join Us"
    - `subtext`: "Ready to transform how you deliver care? Get in touch with our team."
    - `primaryCta`: `{ label: "Contact Us", href: "/contact" }`
    - `variant`: "prominent"
  - [ ] 5.2 If `CtaBanner` does not exist yet, build an inline CTA block:
    - Centered layout with `bg-primary text-primary-foreground rounded-xl p-8 md:p-12 text-center`
    - Heading "Join Us" in `text-2xl md:text-3xl font-bold`
    - Subtext in `text-primary-foreground/80`
    - shadcn `Button` with `variant="secondary"` linking to `/contact` using Next.js `Link`
  - [ ] 5.3 Ensure the link uses `import Link from "next/link"` and navigates to `/contact`

- [ ] Task 6: Integrate into the home page (AC: #1, #2, #3, #4, #5)
  - [ ] 6.1 Import `HomeResearchCommunity` into `app/page.tsx`
  - [ ] 6.2 Place it after the Our Story section (Story 2.5) and before the CTA & Footer Integration (Story 2.7). If those sections do not exist yet, just render it on the page in the logical position
  - [ ] 6.3 Verify the home page remains a Server Component (no `"use client"` needed at page level)

- [ ] Task 7: Visual verification (AC: #1, #2, #3, #4, #5)
  - [ ] 7.1 Verify the research logo grid renders with 6 placeholders, responsive column count
  - [ ] 7.2 Verify 4 research project titles display correctly and are readable
  - [ ] 7.3 Verify both community blocks render with distinct visual treatment
  - [ ] 7.4 Verify the map placeholder is visible and visually consistent with the design system
  - [ ] 7.5 Verify the "Join Us" CTA button navigates to `/contact`
  - [ ] 7.6 Verify responsive behavior at mobile (375px), tablet (768px), and desktop (1280px+) breakpoints

## Dev Notes

### Section Composition Pattern

This story creates a new page-level section composition at `components/sections/home-research-community.tsx`. This follows the pattern established in Story 2.4 where `components/sections/` holds page-specific section compositions that import and arrange shared components.

### Component Reuse

This story uses shared components from Epic 1:
- `SectionHeading` (C-17, Story 1.17) -- for consistent headings
- `CtaBanner` (C-06, Story 1.6) -- for the "Join us" block
- `Button` from shadcn -- for any standalone buttons
- `Card` from shadcn -- optional, for project title cards

**IMPORTANT:** Check if these components exist at their expected paths before importing. If Epic 1 components have not been implemented yet, build inline equivalents following the same visual patterns. Do NOT skip sections because a shared component is missing.

### Component Import Paths

```typescript
import { SectionHeading } from "@/components/section-heading"  // C-17, Story 1.17
import { CtaBanner } from "@/components/cta-banner"            // C-06, Story 1.6
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { MapPin, Heart, Stethoscope, FlaskConical } from "lucide-react"
```

**Check actual export names** in each component file. If they use default exports, adjust imports accordingly.

### Exact Research Project Titles

These are the 4 research project titles to display (verbatim from requirements):

1. A Randomised Controlled Trial Evaluating the Impact of GP-Led Case Conferencing on Chronic Disease Management
2. A Cost-Effectiveness Analysis of Medicare-Funded GP Case Conferencing for Chronic Conditions
3. A Controlled Study of Case Conferencing Versus Standard Care for Postoperative Outcomes in Total Knee Arthroplasty
4. Multidisciplinary Case Conferencing for Developmental and Neurodivergent Children in Rural Australia: A Pilot Study

### Community Blocks Visual Treatment

The two community blocks must have **distinct visual treatment** from standard content sections to convey social responsibility. Use background tints derived from the mist color palette:
- Indigenous communities: warm/primary tint -- `bg-primary/5` with `border-primary/10`
- Rural GPs: accent tint -- `bg-accent/50` with `border-accent`

Both blocks should feel like "callout cards" -- rounded corners, padding, subtle borders -- not plain text blocks.

### Australia Map Placeholder

The interactive map is **deferred** to a future story. For now, create a visually appealing placeholder:
- A simple SVG outline of Australia is preferred over a blank box
- Place 5-8 `MapPin` markers at approximate major city positions
- Use the mist color palette: map outline in `muted-foreground/20`, dots in `primary`
- The SVG does not need to be geographically precise -- approximate shape is fine
- Do NOT install any map library (no Leaflet, Mapbox, Google Maps, etc.)

### Section Order Within the Component

```
1. "Our Research" heading + logo grid + project titles
2. Community blocks (Indigenous + Rural) side by side
3. "Where We're Active" map placeholder
4. "Join Us" CTA block
```

### File Structure

```
components/
  sections/
    home-research-community.tsx   <-- NEW (this story)
    home-social-proof.tsx         <-- EXISTS or PENDING (Story 2.4)
  section-heading.tsx             <-- EXISTS or PENDING (Story 1.17)
  cta-banner.tsx                  <-- EXISTS or PENDING (Story 1.6)
  ui/
    button.tsx                    <-- EXISTS (shadcn)
    card.tsx                      <-- EXISTS or install via shadcn
app/
  page.tsx                        <-- MODIFY (add HomeResearchCommunity)
```

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The home page (`app/page.tsx`) is a Server Component. This section composition is also a Server Component -- no client-side interactivity required.
- **Styling:** Tailwind CSS 4. Use utility classes only. Do not create custom CSS.
- **shadcn:** Style `radix-vega`, base color `mist`. Path aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **Icons:** Lucide React (`lucide-react` v1.8.0 installed).
- **No new dependencies.** Do not install any npm package. No map libraries.

### Anti-Patterns to Avoid

- **Do NOT install any map library.** The interactive map is deferred. Use an inline SVG or styled placeholder only.
- **Do NOT rebuild shared components** (SectionHeading, CtaBanner) if they exist. Import them.
- **Do NOT add `"use client"` to this section component.** It has no client-side interactivity. All content is static/server-rendered.
- **Do NOT create separate data files** in a `data/` or `constants/` directory. Keep the placeholder data (logos, project titles, community block content) colocated in the section component file.
- **Do NOT skip the community blocks** or map placeholder. All four sub-sections are required.
- **Do NOT use external images for the map.** Create an inline SVG or Tailwind-styled placeholder.

### Previous Story Intelligence

From Story 2.4 (Home Social Proof):
- Section compositions go in `components/sections/` directory
- Server Components are used for section compositions that only pass props down
- Placeholder data is kept inline in the section file
- Each section has its own `py-*` padding; wrappers should not add extra vertical spacing
- The `components/sections/` directory was introduced in Story 2.4

From Story 2.3 (Home Problem & Solution):
- The component was built directly in `components/` (not `sections/`) as `home-problem-solution.tsx` with `"use client"` because it needed Intersection Observer
- For server-only sections (like this one), the `sections/` subdirectory pattern from 2.4 is preferred
- Visual treatment uses `bg-muted/50 rounded-xl p-6 md:p-8` for callout blocks -- follow similar pattern for community blocks

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- the project is in early setup stage
- No Epic 1 components appear to be committed yet (only `theme-provider.tsx` and `ui/` exist in `components/`)
- The dev agent should verify that SectionHeading and CtaBanner exist before importing. If they do not exist, build inline equivalents and leave a `// TODO: replace with shared component when available` comment
- The `components/sections/` directory may not exist yet -- create it if needed

### Cross-Story Context

This section overlaps with **Story 5.1 (Who We Are page)** which also contains:
- "Our research" (6 partner logos + 4 project titles)
- "Bridging gaps" (Indigenous communities + Rural GPs)
- "Where we're active" (Australia map placeholder)
- "Join us" CTA

The home page version should be a **condensed preview** that links to the full Who We Are page for details. Consider adding a "Learn more about our mission" link pointing to `/who-we-are` within the community blocks or research section.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.6, Home Research & Community]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 2, Home Page overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 5.1, Who We Are (overlapping content)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.17, SectionHeading C-17]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.6, CtaBanner C-06]
- [Source: _bmad-output/implementation-artifacts/2-4-home-social-proof.md -- section composition pattern]
- [Source: _bmad-output/implementation-artifacts/2-3-home-problem-solution.md -- visual treatment patterns]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json -- @/* path alias]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
