# Story 2.5: Home Our Story & Team Preview

Status: ready-for-dev

## Story

As a site visitor,
I want to see the founders' story, a quote expressing their mission, a preview of the leadership team, and the company vision on the home page,
so that I understand who is behind Conference.care and feel confident it is built by healthcare professionals who understand my needs.

## Acceptance Criteria

1. **Co-founders quote renders with co-founder info** -- A distinctive quote block displays the co-founders quote in large italic typography, with the names "Dr Daniel Nguyen, GP" and "Trent Raykos, Physiotherapist", their roles, and signature image placeholders. A second quote renders: "We're not a tech company that decided to enter healthcare. We're healthcare professionals who decided to build better tech."
2. **Team preview cards display** -- An "Our Leadership" section renders 3-4 team member cards in a responsive grid. Each card shows a photo placeholder, name, role/profession, and a brief placeholder bio. Cards use a simplified version of the full `TeamMemberCard` (C-20) pattern -- photo, name, title only (no availability badge, no location).
3. **Link to Who We Are works** -- A "Meet our team" CTA button links to `/who-we-are` and is clearly visible below the team cards.
4. **Vision statement renders** -- The vision statement "We envision a healthcare system where health providers work together seamlessly, enabling patients to receive coordinated multidisciplinary care." displays in a visually prominent section.
5. **Responsive** -- All sub-sections (co-founders block, quote, team cards, vision, CTA) are fully responsive at mobile (< 640px), tablet (640-1024px), and desktop (> 1024px) breakpoints.

## Tasks / Subtasks

- [ ] Task 1: Create the HomeOurStoryTeamPreview section component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/sections/home-our-story-team-preview.tsx` as a React Server Component
  - [ ] 1.2 Build the co-founders block sub-section:
    - Two co-founder entries: "Dr Daniel Nguyen, GP" and "Trent Raykos, Physiotherapist"
    - Main quote in large italic typography: "We saw firsthand how much time, effort, and opportunity is lost when healthcare providers can't collaborate easily. Our goal is simple: make communication and collaboration between disciplines effortless, so patients get the coordinated treatment they deserve."
    - Signature image placeholders (use `<img>` with `/placeholder.svg` and alt text for each co-founder)
    - Second quote: "We're not a tech company that decided to enter healthcare. We're healthcare professionals who decided to build better tech."
  - [ ] 1.3 Build the "Our Leadership" team preview sub-section:
    - Section heading "Our Leadership" using consistent heading typography
    - 3-4 simplified team member cards in a responsive grid
    - Each card: photo placeholder (rounded, `next/image` with `/placeholder.svg`), name, role/title
    - Use shadcn `Card` component as base for each team card
  - [ ] 1.4 Build the "Meet our team" CTA:
    - shadcn `Button` component with `variant="outline"` or `variant="default"`
    - Wraps a `next/link` `<Link>` to `/who-we-are`
    - Text: "Meet our team"
    - Optionally include an `ArrowRight` Lucide icon
  - [ ] 1.5 Build the vision statement sub-section:
    - Visually prominent block (can use muted/accent background or large typography)
    - Text: "We envision a healthcare system where health providers work together seamlessly, enabling patients to receive coordinated multidisciplinary care."
  - [ ] 1.6 Wrap all sub-sections in a `<section>` with `id="our-story"` for anchor linking
  - [ ] 1.7 Apply consistent vertical spacing between sub-sections using Tailwind utility classes

- [ ] Task 2: Prepare placeholder data (AC: #1, #2)
  - [ ] 2.1 Define co-founder data inline in the component file:
    ```typescript
    const cofounders = [
      { name: "Dr Daniel Nguyen", role: "GP & Co-founder", signature: "/placeholder.svg" },
      { name: "Trent Raykos", role: "Physiotherapist & Co-founder", signature: "/placeholder.svg" },
    ]
    ```
  - [ ] 2.2 Define team preview data inline (placeholder names -- will be replaced with real data later):
    ```typescript
    const teamMembers = [
      { name: "Dr Daniel Nguyen", role: "Co-founder & GP", photo: "/placeholder.svg" },
      { name: "Trent Raykos", role: "Co-founder & Physiotherapist", photo: "/placeholder.svg" },
      { name: "Jane Smith", role: "Head of Product", photo: "/placeholder.svg" },
      { name: "Alex Johnson", role: "Head of Operations", photo: "/placeholder.svg" },
    ]
    ```

- [ ] Task 3: Integrate into the home page (AC: #1, #2, #3, #4, #5)
  - [ ] 3.1 Import `HomeOurStoryTeamPreview` into `app/page.tsx`
  - [ ] 3.2 Place it after the Social Proof section (Story 2.4) and before Research & Community (Story 2.6). If those sections don't exist yet, just render it on the page
  - [ ] 3.3 Verify that the home page remains a Server Component (no `"use client"` needed at page level)

- [ ] Task 4: Visual verification (AC: #1, #2, #3, #4, #5)
  - [ ] 4.1 Verify co-founders block renders with quote in large italic, names, roles, and signature placeholders
  - [ ] 4.2 Verify second quote renders distinctively
  - [ ] 4.3 Verify team cards display in grid (4 columns desktop, 2 tablet, 1 mobile)
  - [ ] 4.4 Verify "Meet our team" button links to `/who-we-are`
  - [ ] 4.5 Verify vision statement is visually prominent
  - [ ] 4.6 Verify responsive behavior at all breakpoints

## Dev Notes

### This Story Creates a New Section Composition

This story creates a new page-level section component that composes custom sub-sections (co-founder quote, team preview, vision). Unlike Story 2.4 which only composed existing shared components, this story requires building new UI within the section file itself.

### Component Dependencies

```typescript
// shadcn components -- already installed
import { Card, CardContent } from "@/components/ui/card"  // MAY need to install: npx shadcn@latest add card
import { Button } from "@/components/ui/button"            // EXISTS

// Next.js
import Link from "next/link"
import Image from "next/image"

// Lucide icons
import { ArrowRight } from "lucide-react"
```

**IMPORTANT:** The `Card` component from shadcn may NOT be installed yet (only `button.tsx` exists in `components/ui/`). If `Card` is not available, either:
1. Install it: `npx shadcn@latest add card` (preferred)
2. Or build the team cards with plain `<div>` elements styled with Tailwind using `bg-card text-card-foreground rounded-lg border` classes

### Quote Styling Guidelines

The co-founders quote must be styled distinctively to stand out from regular text:
- Use `text-xl md:text-2xl lg:text-3xl` for the main quote
- Apply `italic` and `font-light` or `font-normal`
- Use the `muted-foreground` color or a slightly elevated foreground
- Wrap in a `<blockquote>` element for semantic HTML
- Signature images should be small (h-8 to h-12), inline, and placed below each co-founder's name
- The second quote ("We're not a tech company...") should use similar but slightly smaller styling, potentially with a different visual treatment (e.g., border-left accent line using `border-l-4 border-primary pl-4`)

### Team Card Design (Simplified TeamMemberCard)

The full `TeamMemberCard` (C-20) from Epic 6 includes photo, name, profession, location, availability badge, and hover bio. For this home page preview, use a **simplified version**:
- Photo: rounded or rounded-full, 80-120px, using `next/image` with `/placeholder.svg`
- Name: `font-semibold text-base`
- Role/title: `text-sm text-muted-foreground`
- NO location, NO availability badge, NO hover bio
- Card container: use shadcn `Card` with minimal padding, centered content

Do NOT create a separate reusable `TeamMemberCardSimple` component. Keep it inline in the section file. The full `TeamMemberCard` (C-20) will be built in Epic 6 for the clinicians page with different requirements.

### Vision Statement Styling

The vision statement should feel like a mission/purpose block:
- Consider a subtle background (`bg-muted` or `bg-accent`) with generous padding
- Large typography: `text-lg md:text-xl`
- Centered text with `max-w-3xl mx-auto`
- Can optionally use an icon (e.g., `Target` or `Eye` from Lucide) above the text

### File Structure

```
components/
  sections/
    home-our-story-team-preview.tsx  <-- NEW (this story)
    home-social-proof.tsx            <-- EXISTS or will exist (Story 2.4)
  ui/
    button.tsx                       <-- EXISTS
    card.tsx                         <-- MAY NEED INSTALL
  theme-provider.tsx                 <-- EXISTS
app/
  page.tsx                           <-- MODIFY (add import + render)
```

Create the `components/sections/` directory if it does not exist (it may have been created by Story 2.4).

### Section Layout Structure

```tsx
<section id="our-story" className="py-16 md:py-24">
  <div className="container mx-auto px-4">
    {/* Co-founders block with main quote */}
    {/* Second distinctive quote */}
    {/* Our Leadership heading + team cards grid */}
    {/* Meet our team CTA button */}
    {/* Vision statement block */}
  </div>
</section>
```

### CSS / Tailwind Patterns

- Use Tailwind 4 utility classes only. No custom CSS needed.
- Follow the mist color palette: `primary`, `muted`, `accent`, `foreground`, `muted-foreground` as defined in `globals.css`.
- The `container` class should be used for max-width centering.
- Responsive grid for team cards: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The section component is a Server Component (no interactivity needed -- all content is static).
- **Styling:** Tailwind CSS 4 with oklch mist palette. Use CSS variables via Tailwind classes (`text-primary`, `bg-muted`, etc.).
- **shadcn:** Style `radix-vega`, base color `mist`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Icons:** Lucide React (`lucide-react` package, already installed).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **No `"use client"` needed.** This section is entirely static content -- no state, no event handlers, no browser APIs. Keep it as a Server Component.

### Anti-Patterns to Avoid

- **Do NOT create a separate reusable TeamMemberCardSimple component.** The simplified card is only used here. The full C-20 TeamMemberCard will be built differently in Epic 6.
- **Do NOT add `"use client"` to this component.** Everything is static content.
- **Do NOT create separate data files** in a `data/` or `constants/` directory for placeholder data. Keep it colocated in the section component file.
- **Do NOT import or depend on TeamMemberCard (C-20).** It does not exist yet (Epic 6).
- **Do NOT add external dependencies.** Everything needed is already in the project.
- **Do NOT use `<img>` tags for photos.** Use `next/image` `<Image>` component for optimized image loading.
- **Do NOT modify shared components.** Only create the new section file and modify `app/page.tsx`.

### Previous Story Intelligence

From Story 2.4 (Home Social Proof):
- The `components/sections/` directory pattern was introduced for page-level section compositions
- Placeholder data is defined inline in the section component (not in separate files)
- Section components are React Server Components that compose child elements
- Each section wraps in `<section>` with an `id` attribute for anchor linking
- Verify component imports exist before using them -- if `Card` is not installed, install it or use plain styled divs
- The home page (`app/page.tsx`) is a Server Component -- do not add `"use client"`

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- early stage project
- No Epic 1 or Epic 2 components have been committed yet (only `theme-provider.tsx` and `ui/button.tsx` exist)
- The dev agent should install `Card` from shadcn if needed: `npx shadcn@latest add card`
- The `components/sections/` directory likely does not exist yet -- create it

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.5, Home Our Story & Team Preview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 2, Home Page overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 5.1, Who We Are Page (co-founders + team detail for cross-reference)]
- [Source: _bmad-output/planning-artifacts/epics.md -- C-20, TeamMemberCard (full version, Epic 6 -- do NOT use, for reference only)]
- [Source: _bmad-output/implementation-artifacts/2-4-home-social-proof.md -- Previous story patterns and conventions]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette, primary/muted/accent variables]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react, radix-ui]
- [Source: tsconfig.json -- @/* path alias maps to ./*]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
