# Story 2.4: Home Social Proof

Status: ready-for-dev

## Story

As a site visitor,
I want to see client logos, key statistics, and practitioner testimonials on the home page,
so that I immediately trust Conference.care and feel confident it is widely used by Australian healthcare professionals.

## Acceptance Criteria

1. **Logo slider running** -- The `LogoSlider` component renders on the home page with the heading "Trusted by health practitioners at 100+ Australian practices" and scrolls continuously without visual jumps.
2. **Stats displayed and animated** -- The `StatRow` component renders with three stats ("5,000+ conference participations facilitated", "80+ healthcare practices", "20+ disciplines connected") and numbers animate with count-up on first scroll into view.
3. **Testimonials rotating** -- The `TestimonialSlider` component renders with placeholder testimonials, auto-rotates, and supports manual navigation (dots/arrows).
4. **Smooth visual flow** -- The three sections flow visually from logos to stats to testimonials with consistent vertical spacing and no jarring transitions.

## Tasks / Subtasks

- [ ] Task 1: Create the HomeSocialProof section component (AC: #1, #2, #3, #4)
  - [ ] 1.1 Create file `components/sections/home-social-proof.tsx` as a React Server Component (no client-side logic needed at this level -- all interactivity lives inside the child components)
  - [ ] 1.2 Import `LogoSlider` from `@/components/logo-slider`
  - [ ] 1.3 Import `StatRow` from `@/components/stat-row`
  - [ ] 1.4 Import `TestimonialSlider` from `@/components/testimonial-slider`
  - [ ] 1.5 Define placeholder data inline or in a colocated data file (see Dev Notes for exact data)
  - [ ] 1.6 Compose the three components in order: LogoSlider, StatRow, TestimonialSlider
  - [ ] 1.7 Wrap in a `<section>` with `id="social-proof"` for anchor linking
  - [ ] 1.8 Apply consistent vertical spacing between the three sub-sections (use `space-y-0` on the wrapper and rely on each component's internal padding -- LogoSlider, StatRow, and TestimonialSlider each have their own `py-*` section padding)

- [ ] Task 2: Prepare placeholder data (AC: #1, #2, #3)
  - [ ] 2.1 Create logo placeholder array: 10+ entries with `{ src: "/placeholder.svg", alt: "Practice name" }` -- these will be replaced with real client logos later
  - [ ] 2.2 Create stats array: `[{ value: "5,000+", label: "Conference participations facilitated" }, { value: "80+", label: "Healthcare practices" }, { value: "20+", label: "Disciplines connected" }]`
  - [ ] 2.3 Create testimonials placeholder array: 3-4 entries with realistic placeholder content (Australian healthcare practitioner quotes about case conferencing). Include a mix of with-photo (using `/placeholder.svg`) and without-photo entries to verify fallback behavior

- [ ] Task 3: Integrate into the home page (AC: #1, #2, #3, #4)
  - [ ] 3.1 Import `HomeSocialProof` into `app/page.tsx`
  - [ ] 3.2 Place it in the correct position within the home page layout (after the Problem & Solution section from Story 2.3, before the Our Story section from Story 2.5 -- for now, just render it on the page since other sections may not exist yet)
  - [ ] 3.3 Verify that the home page remains a Server Component (no `"use client"` needed at page level -- the client components StatRow and TestimonialSlider handle their own client boundaries)

- [ ] Task 4: Visual verification (AC: #1, #2, #3, #4)
  - [ ] 4.1 Verify LogoSlider scrolls smoothly with placeholder logos, heading displays correctly
  - [ ] 4.2 Verify StatRow count-up animation triggers on scroll into view
  - [ ] 4.3 Verify TestimonialSlider auto-rotates and manual navigation (dots/arrows) works
  - [ ] 4.4 Verify smooth visual flow: no double padding, no jarring color shifts between sections
  - [ ] 4.5 Verify responsive behavior at mobile, tablet, and desktop breakpoints

## Dev Notes

### This Story is a Composition, Not a Build

This story composes three existing shared components (`C-04`, `C-05`, `C-08`) that were already built in Epic 1 (Stories 1.4, 1.5, 1.8). Do NOT rebuild or duplicate any component logic. Only import and configure them with the correct data.

### Component Import Paths

```typescript
import { LogoSlider } from "@/components/logo-slider"   // C-04, Story 1.4
import { StatRow } from "@/components/stat-row"           // C-05, Story 1.5
import { TestimonialSlider } from "@/components/testimonial-slider" // C-08, Story 1.8
```

**IMPORTANT:** Check the actual export names in each component file before importing. The components may use default exports or named exports. Adjust imports accordingly. If a component uses `export default`, use `import LogoSlider from "..."` (no braces).

### Component Props (from Epic 1 stories)

**LogoSlider** (Server Component, CSS-only animation):
```typescript
interface LogoSliderProps {
  logos: { src: string; alt: string }[]
  heading?: string
  speed?: "slow" | "normal" | "fast"
}
```

**StatRow** (Client Component, `"use client"`):
```typescript
interface StatRowProps {
  stats: { value: string; label: string }[]
}
```

**TestimonialSlider** (Client Component, `"use client"`):
```typescript
interface TestimonialSliderProps {
  testimonials: { quote: string; name: string; title: string; photo?: string }[]
  autoplay?: boolean
}
```

### Exact Data to Use

**LogoSlider heading:** `"Trusted by health practitioners at 100+ Australian practices"`

**Stats (from epics.md, Story 2.4 and Story 5.1):**
| value | label |
|---|---|
| `"5,000+"` | `"Conference participations facilitated"` |
| `"80+"` | `"Healthcare practices"` |
| `"20+"` | `"Disciplines connected"` |

**Testimonials (placeholder content -- will be replaced with real quotes later):**
```typescript
const testimonials = [
  {
    quote: "Conference.care has transformed how we coordinate patient care. The platform makes it incredibly easy to bring the right specialists together.",
    name: "Dr Sarah Chen",
    title: "General Practitioner, Sydney",
    photo: "/placeholder.svg",
  },
  {
    quote: "As a physiotherapist, having direct access to GPs and specialists through case conferencing has dramatically improved my patients' outcomes.",
    name: "James Mitchell",
    title: "Physiotherapist, Melbourne",
  },
  {
    quote: "The simplicity of the platform means I can focus on patient care rather than administrative coordination. It's been a game changer for our practice.",
    name: "Dr Priya Sharma",
    title: "Specialist Physician, Brisbane",
    photo: "/placeholder.svg",
  },
]
```

Note: The second testimonial intentionally has no `photo` to verify the fallback avatar behavior from Story 1.8.

### Section Spacing Strategy

Each of the three components already includes its own internal section padding:
- `LogoSlider`: wraps content with standard vertical padding
- `StatRow`: `py-12 md:py-16` (from Story 1.5)
- `TestimonialSlider`: `py-16 md:py-24` (from Story 1.8)

The `HomeSocialProof` wrapper should NOT add extra vertical padding between children. Use a plain `<section>` wrapper with no additional `py-*` or `space-y-*` to avoid double-spacing. If the visual flow feels too spaced out or too tight, adjust by tweaking the wrapper -- do NOT modify the shared components themselves.

### File Structure

```
components/
  sections/
    home-social-proof.tsx    <-- NEW (this story)
  logo-slider.tsx            <-- EXISTS (Story 1.4)
  stat-row.tsx               <-- EXISTS (Story 1.5)
  testimonial-slider.tsx     <-- EXISTS (Story 1.8)
app/
  page.tsx                   <-- MODIFY (add HomeSocialProof import + render)
```

The `components/sections/` directory is introduced here for page-level section compositions. This pattern separates reusable components (in `components/`) from page-specific section compositions (in `components/sections/`). Create the `sections/` directory if it does not exist.

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The home page (`app/page.tsx`) is a Server Component. The section composition (`HomeSocialProof`) can also be a Server Component since it only passes props to child components.
- **Styling:** Tailwind CSS 4. Use utility classes only.
- **shadcn:** Style `radix-vega`, base color `mist`. Path aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **No new dependencies.** This story only composes existing components. Do not install any package.

### Anti-Patterns to Avoid

- **Do NOT rebuild LogoSlider, StatRow, or TestimonialSlider.** They are already built. Import and use them.
- **Do NOT add `"use client"` to the section composition or the home page.** The client boundary is already handled by StatRow and TestimonialSlider internally.
- **Do NOT add extra wrapper padding** that creates double-spacing with the components' internal padding.
- **Do NOT install any new npm package.** Everything needed is already in the project.
- **Do NOT create separate data files** in a `data/` or `constants/` directory for just 3 small arrays. Keep the placeholder data colocated in the section component file. When real data arrives, it can be extracted later.

### Previous Story Intelligence

From Epic 1 stories (1.4, 1.5, 1.8):
- Components live in `components/` at the project root (NOT in `components/ui/` which is for shadcn primitives)
- The `components/` directory currently contains: `theme-provider.tsx`, `ui/` directory
- Note: The Epic 1 component stories were created as "ready-for-dev" but may or may not have been implemented yet. If the component files do not exist at the expected paths, this story CANNOT proceed -- the dev agent should flag this as a blocker rather than rebuilding them
- `LogoSlider` is a Server Component (CSS-only animation); `StatRow` and `TestimonialSlider` are Client Components (`"use client"`)

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- the project is in early stage
- No Epic 1 components appear to be committed yet (only `theme-provider.tsx` and `ui/` exist in `components/`)
- The dev agent should verify that LogoSlider, StatRow, and TestimonialSlider component files exist before attempting to import them. If they do not exist, report that Epic 1 stories 1.4, 1.5, and 1.8 must be implemented first

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.4, Home Social Proof]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 2, Home Page overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.4, LogoSlider C-04 props and behavior]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.5, StatRow C-05 props and behavior]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.8, TestimonialSlider C-08 props and behavior]
- [Source: _bmad-output/implementation-artifacts/1-4-logo-slider.md -- LogoSlider implementation details]
- [Source: _bmad-output/implementation-artifacts/1-5-stat-row.md -- StatRow implementation details]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md -- TestimonialSlider implementation details]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, no additional dependencies]
- [Source: tsconfig.json -- @/* path alias]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
