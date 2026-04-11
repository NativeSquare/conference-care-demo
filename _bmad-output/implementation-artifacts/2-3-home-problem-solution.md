# Story 2.3: Home Problem & Solution

Status: ready-for-dev

## Story

As a site visitor,
I want to see compelling statistics about the problem in Australian healthcare communication and a clear presentation of the Conference.care solution,
so that I understand the urgency of the problem and how Conference.care addresses it.

## Acceptance Criteria

1. **Stats animate on scroll** -- The statistics ("1 in 5 Australians..." and "1 in 6 of these...") display with animated count-up or reveal animation when they scroll into the viewport. Animation triggers only once.
2. **Solution copy with CTAs renders** -- The problem narrative, solution copy ("Care works best when health providers collaborate..."), and both CTA buttons render correctly.
3. **Dropdown links work** -- The "Explore our platform" button opens a dropdown menu with links to: For GPs (`/platform/gps`), For Specialists (`/platform/specialists`), For Allied Health (`/platform/allied-health`), For Practice Owners (`/platform/practice-owners`).
4. **Responsive** -- The entire section adapts gracefully across mobile, tablet, and desktop breakpoints.

## Tasks / Subtasks

- [ ] Task 1: Create the `HomeProblemSolution` section component (AC: #1, #2, #3, #4)
  - [ ] 1.1 Create file `components/home-problem-solution.tsx` as a Client Component (`"use client"`) -- requires Intersection Observer for scroll animation and state for dropdown
  - [ ] 1.2 Implement the **Problem section** with two statistic graphics:
    - Stat 1: "1 in 5" -- "Australians see three or more health professionals for the same condition"
    - Stat 2: "1 in 6" -- "of these experience issues due to poor communication and collaboration between their care providers"
  - [ ] 1.3 Implement scroll-triggered animation for the statistics using the `useCountUp` hook from `@/hooks/use-count-up` (built in Story 1.5). Animate "1", "5", "1", "6" as numeric values with the "in" text static. If `useCountUp` hook does not exist yet (Epic 1 not complete), implement a local Intersection Observer + `requestAnimationFrame` animation following the same pattern from Story 1.5.
  - [ ] 1.4 Implement the **Today's Problem copy** block:
    - "Australian GPs are managing increasingly complex patients... communication across disciplines remains poor... GPs are left to manage complex patients without real input from specialists..."
  - [ ] 1.5 Implement the **Solution copy** block:
    - Heading: "Care works best when health providers collaborate."
    - Body: "At Conference.care, we connect GPs, specialists, and allied health clinicians through case conferences."
  - [ ] 1.6 Implement the **"Why Case Conferencing?" button** as a shadcn `Button` linking to `/why-case-conferencing/providers`
  - [ ] 1.7 Implement the **"Explore our platform" dropdown button** using shadcn `DropdownMenu` + `DropdownMenuTrigger` + `DropdownMenuContent` + `DropdownMenuItem` with links:
    - For GPs -> `/platform/gps`
    - For Specialists -> `/platform/specialists`
    - For Allied Health -> `/platform/allied-health`
    - For Practice Owners -> `/platform/practice-owners`
  - [ ] 1.8 Add a `ChevronDown` icon from Lucide next to the "Explore our platform" button text to indicate the dropdown
  - [ ] 1.9 Apply responsive layout:
    - Desktop: problem stats side by side, problem/solution in two-column layout
    - Mobile: stacked vertically with proper spacing
  - [ ] 1.10 Apply section padding: `py-16 md:py-24` with `container mx-auto px-4`

- [ ] Task 2: Install shadcn DropdownMenu component (AC: #3)
  - [ ] 2.1 Run `npx shadcn@latest add dropdown-menu` to add the dropdown-menu component to `components/ui/`
  - [ ] 2.2 Verify the component is added to `components/ui/dropdown-menu.tsx`

- [ ] Task 3: Visual design and narrative flow (AC: #2, #4)
  - [ ] 3.1 Use `SectionHeading` component (C-17, from Story 1.17) for section headings if available; otherwise use consistent heading typography (`text-3xl md:text-4xl font-bold text-foreground`)
  - [ ] 3.2 Statistics should be visually prominent: large numbers (e.g. `text-5xl md:text-6xl font-bold text-primary`) with descriptive text below in `text-muted-foreground`
  - [ ] 3.3 Problem copy should have a distinct visual treatment -- slightly muted background (`bg-muted/50 rounded-xl p-6 md:p-8`) to visually separate it
  - [ ] 3.4 Solution copy should feel positive and forward-looking -- use `text-primary` for key phrases
  - [ ] 3.5 Clear visual transition from problem to solution (e.g. divider, color shift, or spacing)

- [ ] Task 4: Verify and export (AC: #1, #2, #3, #4)
  - [ ] 4.1 Export the component from `components/home-problem-solution.tsx`
  - [ ] 4.2 Visually verify stat animation triggers once on scroll
  - [ ] 4.3 Verify dropdown opens and all 4 links navigate correctly
  - [ ] 4.4 Verify responsive layout at mobile (375px), tablet (768px), and desktop (1280px)
  - [ ] 4.5 Verify `prefers-reduced-motion: reduce` skips animation and shows final values immediately

## Dev Notes

### Architecture & Conventions

- **Framework:** Next.js 16 App Router with RSC. This component MUST be a Client Component (`"use client"`) because it uses state (dropdown), Intersection Observer, and animations.
- **Styling:** Tailwind CSS 4. Use Tailwind utility classes exclusively. No inline styles.
- **shadcn:** Style is `radix-vega`, base color `mist`. Component aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.
- **Font:** Inter loaded in `app/layout.tsx` as `--font-sans`.
- **Icons:** Lucide React -- use `ChevronDown` for the dropdown trigger button.
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).

### Reuse Existing Components -- DO NOT Reinvent

1. **StatRow (C-05):** Story 1.5 builds `components/stat-row.tsx` with `useCountUp` hook at `hooks/use-count-up.ts`. However, the statistics in this story are NOT a simple "value + label" row -- they are "1 in 5" fraction-style stats with descriptive text. You have two options:
   - **Option A (preferred if C-05 exists):** Import and reuse the `useCountUp` hook from `@/hooks/use-count-up` for the numeric animation, but build a custom layout for these fraction-style stats.
   - **Option B (if C-05 not yet built):** Implement a local Intersection Observer + `requestAnimationFrame` animation following the exact pattern documented in Story 1.5 (see below).

2. **SectionHeading (C-17):** If `components/section-heading.tsx` exists, use it. Otherwise, apply heading styles manually with the same typography pattern.

3. **shadcn Button:** Already installed at `components/ui/button.tsx`. Use it for both CTA buttons.

4. **shadcn DropdownMenu:** Must be installed (Task 2). Use for the "Explore our platform" dropdown.

### Count-Up / Scroll Animation Pattern (from Story 1.5)

If the `useCountUp` hook is not yet available, implement this pattern locally:

```typescript
const ref = useRef<HTMLElement>(null)
const [isVisible, setIsVisible] = useState(false)

useEffect(() => {
  const el = ref.current
  if (!el) return
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true)
        observer.disconnect()
      }
    },
    { threshold: 0.3 }
  )
  observer.observe(el)
  return () => observer.disconnect()
}, [])
```

For the animated numbers, use `requestAnimationFrame` with ease-out curve: `1 - Math.pow(1 - progress, 3)` over ~2 seconds. On SSR, render the final values (not 0) to prevent flash. Respect `prefers-reduced-motion: reduce` by skipping animation.

### Statistics Content (Exact Copy)

**Stat 1:**
- Number: "1 in 5"
- Text: "Australians see three or more health professionals for the same condition"

**Stat 2:**
- Number: "1 in 6"
- Text: "of these experience issues due to poor communication and collaboration between their care providers"

### Problem Copy (Exact Copy)

"Australian GPs are managing increasingly complex patients... communication across disciplines remains poor... GPs are left to manage complex patients without real input from specialists..."

### Solution Copy (Exact Copy)

- Heading: "Care works best when health providers collaborate."
- Body: "At Conference.care, we connect GPs, specialists, and allied health clinicians through case conferences."

### CTA Buttons

1. **"Why Case Conferencing?"** -- `variant="outline"`, links to `/why-case-conferencing/providers` using `<Link>` from `next/link` wrapped in a `Button` (or `Button asChild` with `<Link>`).
2. **"Explore our platform"** -- `variant="default"` (primary), opens a `DropdownMenu` with 4 items:
   - "For GPs" -> `/platform/gps`
   - "For Specialists" -> `/platform/specialists`
   - "For Allied Health" -> `/platform/allied-health`
   - "For Practice Owners" -> `/platform/practice-owners`

Use `Button asChild` pattern for link items inside the dropdown, or use `DropdownMenuItem` with `onClick` router navigation, or wrap `<Link>` inside `DropdownMenuItem`. Preferred: use `<Link>` inside `DropdownMenuItem` for native link behavior and accessibility.

### Dropdown Implementation

```typescript
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { ChevronDown } from "lucide-react"
import Link from "next/link"

<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button>
      Explore our platform
      <ChevronDown className="ml-2 h-4 w-4" />
    </Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem asChild>
      <Link href="/platform/gps">For GPs</Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/platform/specialists">For Specialists</Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/platform/allied-health">For Allied Health</Link>
    </DropdownMenuItem>
    <DropdownMenuItem asChild>
      <Link href="/platform/practice-owners">For Practice Owners</Link>
    </DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

### Key Technical Constraints

- **Zero new animation dependencies.** Do NOT add framer-motion, react-spring, or any animation library. Use native `requestAnimationFrame` and CSS transitions only. The project has `tw-animate-css` already -- you may use its classes if helpful for fade/slide effects.
- **Client Component boundary.** Only this component needs `"use client"`. Parent page compositions can remain Server Components.
- **Accessibility:**
  - Statistics section should use semantic HTML (`<section>`, `<h2>`, `<p>`)
  - Dropdown must be keyboard-navigable (shadcn handles this)
  - `prefers-reduced-motion: reduce` must skip count-up animation
  - CTA buttons must have clear accessible labels
- **SSR safety.** Initial render must show final stat values (not 0). Animation starts only after hydration and intersection.
- **No external dependencies to install** beyond the shadcn dropdown-menu component (which uses radix-ui already in package.json).

### Responsive Layout Guide

- **Desktop (md+):** Stats displayed side by side in a 2-column grid. Problem and solution sections may use a wider layout. CTA buttons inline.
- **Tablet (sm-md):** Stats side by side. Content single column. CTA buttons may stack.
- **Mobile (<sm):** Everything stacked vertically. Stats stacked. CTA buttons full-width stacked.

Suggested container: `max-w-4xl mx-auto` or use the standard page container width.

### Project Structure Notes

- Component file: `components/home-problem-solution.tsx`
- This is a HOME PAGE section component, not a shared reusable component. It will be imported by `app/page.tsx` (or a future `app/(marketing)/page.tsx`) when assembling the home page.
- Existing components in `components/`: `theme-provider.tsx`, `ui/button.tsx`
- The `hooks/` directory may not exist yet -- it will be created by Story 1.5 if executed first.
- The `components/ui/dropdown-menu.tsx` must be installed via shadcn CLI before use.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.3, Home Problem & Solution]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 2 overview, Home Page context]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.5, StatRow C-05 pattern for animation reuse]
- [Source: _bmad-output/implementation-artifacts/1-5-stat-row.md -- useCountUp hook pattern, Intersection Observer pattern, accessibility notes]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/layout.tsx -- Inter font, ThemeProvider wrapper]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, tw-animate-css, no animation libraries]
- [Source: tsconfig.json -- @/* path alias]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
