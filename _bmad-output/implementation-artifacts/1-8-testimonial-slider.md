# Story 1.8: TestimonialSlider

Status: ready-for-dev

## Story

As a site visitor,
I want to see rotating testimonial cards with photo, quote, name, and title,
so that I am reassured by real practitioner experiences and trust Conference.care before signing up.

## Acceptance Criteria

1. **Auto-rotates through testimonials** — The component automatically advances to the next testimonial at a regular interval (e.g., every 5 seconds).
2. **Pause on hover** — Auto-advance pauses when the user hovers over the component and resumes when the cursor leaves.
3. **Manual navigation works** — Dot indicators and previous/next arrow buttons allow the user to navigate between testimonials manually.
4. **Responsive** — The component adapts gracefully from mobile to desktop, maintaining readability and visual balance at all breakpoints.
5. **Graceful fallback when no photo provided** — When a testimonial's `photo` prop is `undefined`, a styled placeholder avatar (initials or generic icon) is displayed instead of a broken image.
6. **Smooth transition** — Testimonials transition with a smooth crossfade or slide animation, CSS-driven.
7. **No external carousel library** — Implementation uses no Embla, Swiper, Slick, or similar dependency.

## Tasks / Subtasks

- [ ] Task 1: Create the TestimonialSlider component (AC: #1, #2, #3, #4, #5, #6, #7)
  - [ ] 1.1 Create file `components/testimonial-slider.tsx` with `"use client"` directive (requires state for active index, timers, and hover detection)
  - [ ] 1.2 Define and export `TestimonialSliderProps` TypeScript interface
  - [ ] 1.3 Implement state management: `activeIndex` (number), `isPaused` (boolean via hover)
  - [ ] 1.4 Implement auto-advance with `useEffect` + `setInterval` (5s default); clear interval when `isPaused` is true or `autoplay` prop is false
  - [ ] 1.5 Implement pause on hover: `onMouseEnter` sets `isPaused = true`, `onMouseLeave` sets `isPaused = false` on the outer container
  - [ ] 1.6 Implement navigation dots: one dot per testimonial, clicking a dot sets `activeIndex`; active dot gets distinct styling (e.g., `bg-primary` vs `bg-muted`)
  - [ ] 1.7 Implement previous/next arrow buttons using Lucide `ChevronLeft` / `ChevronRight` icons; wrap index circularly
  - [ ] 1.8 Implement smooth crossfade transition: use CSS `transition-opacity duration-500` with `opacity-0`/`opacity-100` toggling on each testimonial card, or use `translate` + `transition-transform` for a slide effect
  - [ ] 1.9 Render testimonial card: quote text (styled with a large opening quotation mark or `Quote` Lucide icon), name in bold, title in muted text, photo as circular avatar
  - [ ] 1.10 Implement photo fallback: when `photo` is undefined, render a circular placeholder with the person's initials (first letter of first name + first letter of last name) on a muted background, or use Lucide `User` icon
  - [ ] 1.11 Use `next/image` for photo rendering with `fill` or explicit `width`/`height`, `rounded-full`, and `object-cover`
  - [ ] 1.12 Ensure the component handles edge cases: single testimonial (no dots/arrows needed), empty array (render nothing)
- [ ] Task 2: Style and responsive layout (AC: #4, #6)
  - [ ] 2.1 Wrap in `<section>` with consistent section spacing (`py-16 md:py-24`)
  - [ ] 2.2 Center the testimonial card content within a `max-w-2xl mx-auto` container
  - [ ] 2.3 Quote text: `text-lg md:text-xl text-foreground italic leading-relaxed`
  - [ ] 2.4 Avatar: `w-12 h-12 md:w-16 md:h-16 rounded-full` placed above or beside the quote
  - [ ] 2.5 Navigation arrows: positioned at horizontal edges of the card or below, hidden on mobile if space is tight (dots-only on small screens)
  - [ ] 2.6 Dots: `flex gap-2 justify-center mt-6`; each dot `w-2.5 h-2.5 rounded-full transition-colors cursor-pointer`
  - [ ] 2.7 Use `min-h-[...]` on the card area to prevent layout shift when testimonials have different lengths
- [ ] Task 3: Accessibility (AC: #3)
  - [ ] 3.1 Add `role="region"` and `aria-label="Testimonials"` on the outer container
  - [ ] 3.2 Add `aria-live="polite"` on the testimonial content area so screen readers announce changes
  - [ ] 3.3 Arrow buttons: `aria-label="Previous testimonial"` / `aria-label="Next testimonial"`
  - [ ] 3.4 Dot buttons: `aria-label="Go to testimonial N"` and `aria-current="true"` on active dot
- [ ] Task 4: Create mock data for development (AC: #1, #5)
  - [ ] 4.1 Create a mock testimonials array with 3-4 entries (mix of with-photo and without-photo) using placeholder images, to verify the component in isolation

## Dev Notes

### Component Architecture

- **File location:** `components/testimonial-slider.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Client Component:** This component MUST have `"use client"` at the top because it uses `useState`, `useEffect`, and event handlers for auto-advance, hover pause, and manual navigation. This is different from `LogoSlider` (Story 1.4) which is pure CSS.
- **No external carousel library.** The project has no Embla, Swiper, or similar dependency (`package.json` confirms) and must not add one. The transition is CSS-driven with React state controlling which slide is active.

### Props Interface

```typescript
interface Testimonial {
  quote: string
  name: string
  title: string
  photo?: string
}

interface TestimonialSliderProps {
  testimonials: Testimonial[]
  autoplay?: boolean // defaults to true
}
```

### Auto-Advance Pattern

```typescript
const [activeIndex, setActiveIndex] = useState(0)
const [isPaused, setIsPaused] = useState(false)

useEffect(() => {
  if (!autoplay || isPaused || testimonials.length <= 1) return
  const interval = setInterval(() => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }, 5000)
  return () => clearInterval(interval)
}, [autoplay, isPaused, testimonials.length])
```

When a user clicks a dot or arrow, also reset the interval timer (clear and restart) to avoid the testimonial jumping immediately after manual navigation.

### Crossfade Transition Technique

Render all testimonials stacked absolutely, toggling opacity:

```
[container: relative, min-h for tallest card]
  [testimonial 0: absolute inset-0, opacity-100 if active else opacity-0, transition-opacity duration-500]
  [testimonial 1: absolute inset-0, opacity-100 if active else opacity-0, transition-opacity duration-500]
  ...
```

Use `pointer-events-none` on inactive slides to prevent accidental clicks. Use `transition-opacity duration-500 ease-in-out` for smooth crossfade.

Alternative: slide transition with `translateX`. Either approach is acceptable; crossfade is simpler and more robust across different content heights.

### Photo Fallback

When `photo` is `undefined`:
- Extract initials: `name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)`
- Render a `div` with `rounded-full bg-muted flex items-center justify-center text-muted-foreground font-semibold` sized to match the avatar dimensions
- This avoids importing an extra icon and keeps the design clean

When `photo` IS provided:
- Use `next/image` with `width={64} height={64}` (or responsive sizes), `className="rounded-full object-cover"`, `alt={name}`

### Navigation UX

- **Arrows:** Use `<button>` elements with Lucide `ChevronLeft`/`ChevronRight` (size 20). Style: `rounded-full border border-border bg-background hover:bg-accent p-2 transition-colors`. Position on left/right edges of the card on desktop. On mobile (< 640px), either hide arrows and keep dots only, or position them below the card next to the dots.
- **Dots:** Small circles below the card. Active dot: `bg-primary`. Inactive: `bg-muted hover:bg-muted-foreground/30`.
- Clicking a dot or arrow should reset the auto-advance timer to avoid jarring jumps.

### Styling Tokens (mist palette)

- Quote text: `text-foreground` (dark text on light background)
- Name: `font-semibold text-foreground`
- Title/role: `text-sm text-muted-foreground`
- Quote decoration: Use a large `"` character styled with `text-4xl text-primary/30 font-serif` above the quote, or the Lucide `Quote` icon in `text-primary/30`
- Card area: optionally wrap in a subtle `bg-card rounded-xl p-8 md:p-12` container with `shadow-sm` for a card feel, or keep it minimal depending on the surrounding page section

### Project Structure Notes

- Component file: `components/testimonial-slider.tsx`
- This is a shared component (`C-08`) used on pages: Home (1), Platform pages for GPs (5), Allied Health (6), Specialists (7), Practice Owners (8), and Contact (10). It will be imported by those page compositions later.
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing components in `components/`: `theme-provider.tsx`. Existing UI components in `components/ui/`: `button.tsx`.
- Previously built shared components (stories 1.1-1.4): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider` — all in `components/`.

### Key Differences from LogoSlider (Story 1.4)

| Aspect | LogoSlider (1.4) | TestimonialSlider (1.8) |
|---|---|---|
| Directive | Server Component (no `"use client"`) | Client Component (`"use client"` required) |
| Animation driver | Pure CSS `@keyframes` | React state + CSS transitions |
| User interaction | Hover pause only (CSS) | Hover pause + dots + arrows (JS) |
| Content | Many small logos, all visible | One testimonial at a time, crossfade |

### Dependencies (already installed, do NOT add new ones)

- `react` ^19.2.4 — `useState`, `useEffect`, `useCallback`
- `next/image` — for testimonial photos
- `lucide-react` ^1.8.0 — `ChevronLeft`, `ChevronRight`, optionally `Quote` or `User`
- `@/lib/utils` — `cn()` helper for conditional classnames
- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css` — `--primary`, `--muted`, `--foreground`, etc.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.8, TestimonialSlider]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-08]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 2.4 (Home Social Proof uses C-08)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 7.1 (Contact page uses C-08)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template includes testimonials)]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/layout.tsx — Inter font configured as --font-sans]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0, no carousel dependencies]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-4-logo-slider.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
