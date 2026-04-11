# Story 1.5: Stat Row

Status: ready-for-dev

## Story

As a site visitor,
I want to see a row of key statistics that animate with a count-up effect when I scroll them into view,
so that I immediately grasp the scale and credibility of Conference.care.

## Acceptance Criteria

1. **Count-up animation on first scroll** -- Numeric portions of each stat value animate from 0 to their target number when the component first enters the viewport. The animation triggers only once (not on every scroll in/out).
2. **Responsive layout** -- Horizontal row on desktop (all stats in a single line); 2-column grid on mobile/small screens.
3. **Variable number of stats** -- The component accepts any number of stat items via the `stats` prop and renders them all without layout breakage.
4. **Typography hierarchy** -- Large bold numbers (value) with smaller muted label text below each.

## Tasks / Subtasks

- [ ] Task 1: Create the StatRow component (AC: #1, #2, #3, #4)
  - [ ] 1.1 Create file `components/stat-row.tsx` as a Client Component (`"use client"`) since it requires Intersection Observer and state
  - [ ] 1.2 Define the TypeScript props interface: `stats: { value: string; label: string }[]`
  - [ ] 1.3 Implement Intersection Observer via `useRef` + `useEffect` to detect when the component scrolls into view; use `{ threshold: 0.3 }` and trigger only once (disconnect observer after first intersection)
  - [ ] 1.4 Implement the count-up animation logic: parse the numeric part from `value` string (e.g. "5000+" -> 5000), animate from 0 to target over ~2 seconds using `requestAnimationFrame` with an easing function, then display the original `value` string (preserving suffix like "+", "%", etc.)
  - [ ] 1.5 Handle non-numeric values gracefully -- if `value` contains no parseable number, display it statically without animation
  - [ ] 1.6 Apply responsive layout: `grid grid-cols-2 gap-6 md:flex md:flex-row md:justify-evenly md:gap-8` on the container
  - [ ] 1.7 Apply typography: value uses `text-4xl md:text-5xl font-bold text-foreground`, label uses `text-sm md:text-base text-muted-foreground`
  - [ ] 1.8 Center-align each stat item (`text-center`)
  - [ ] 1.9 Wrap the component in a `<section>` with appropriate padding (`py-12 md:py-16`)
- [ ] Task 2: Create a custom `useCountUp` hook (AC: #1)
  - [ ] 2.1 Create file `hooks/use-count-up.ts`
  - [ ] 2.2 Accept parameters: `target: number`, `duration: number` (default 2000ms), `enabled: boolean`
  - [ ] 2.3 Use `requestAnimationFrame` loop with ease-out curve (`1 - Math.pow(1 - progress, 3)`)
  - [ ] 2.4 Return the current animated integer value
  - [ ] 2.5 Only start animation when `enabled` transitions to `true`
- [ ] Task 3: Create mock data for development (AC: #3)
  - [ ] 3.1 Add a placeholder rendering on a test route or the home page to verify the component visually with sample stats: `[{ value: "5000+", label: "Conference participations" }, { value: "80+", label: "Practices" }, { value: "20+", label: "Disciplines" }]`
- [ ] Task 4: Verify and export (AC: #1, #2, #3, #4)
  - [ ] 4.1 Export the component from `components/stat-row.tsx`
  - [ ] 4.2 Visually verify count-up triggers only once on scroll into view
  - [ ] 4.3 Verify responsive layout at mobile, tablet, and desktop breakpoints
  - [ ] 4.4 Verify with 2, 3, 4, and 5+ stats to confirm variable count support

## Dev Notes

### Architecture & Conventions

- **Framework:** Next.js 16 App Router with RSC. This component MUST be a Client Component (`"use client"` directive) because it uses `useState`, `useEffect`, `useRef`, and the Intersection Observer API.
- **Styling:** Tailwind CSS 4. Use Tailwind utility classes exclusively. No inline styles. No custom CSS needed for this component.
- **shadcn:** Style is `radix-vega`, base color `mist`. Component aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.
- **Font:** Inter (loaded in `app/layout.tsx` as `--font-sans`). The bold weight is available.
- **Icons:** Lucide React -- not needed for this component.
- **No external animation libraries.** Do NOT add framer-motion, react-spring, countup.js, react-countup, or any animation dependency. The project has none and must not add one. Use native `requestAnimationFrame` for the count-up.

### Count-Up Implementation Pattern

The value prop is a string like `"5000+"`, `"80+"`, `"20+"`, or potentially `"99%"`. The count-up must:

1. Parse the leading numeric portion: use a regex like `/^(\d[\d,]*\.?\d*)/` to extract the number
2. Preserve the non-numeric suffix ("+", "%", "K", etc.)
3. Preserve any formatting (commas in thousands) -- format the animated number with `toLocaleString()` if the original has commas, or apply comma formatting for numbers >= 1000
4. If no numeric portion is found, render the value statically

Example parsing:
- `"5000+"` -> target: 5000, suffix: "+", display during animation: `"${animated}+"`
- `"80+"` -> target: 80, suffix: "+"
- `"99.5%"` -> target: 99.5, suffix: "%"
- `"N/A"` -> static display, no animation

### Intersection Observer Pattern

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
        observer.disconnect() // trigger only once
      }
    },
    { threshold: 0.3 }
  )
  observer.observe(el)
  return () => observer.disconnect()
}, [])
```

### Responsive Layout

- Desktop (md+): all stats in a single flex row, evenly spaced
- Mobile: 2-column CSS grid
- If there is an odd number of stats on mobile, the last item should span full width or center naturally in the grid

### Previous Story Intelligence

From Story 1.4 (Logo Slider):
- Components are placed directly in `components/` (not `components/ui/`)
- The project uses `@/*` path alias mapped to `./*`
- Custom hooks should go in the `hooks/` directory (per shadcn aliases in `components.json`)
- The `hooks/` directory may not exist yet -- create it if needed
- `next/image` patterns established; not needed here
- CSS keyframes were added to `globals.css` for the logo slider -- this component does NOT need custom CSS keyframes

### Project Structure Notes

- Component file: `components/stat-row.tsx`
- Custom hook file: `hooks/use-count-up.ts`
- This is a shared component (`C-05`) used on pages: Home (1), Who We Are (2), and Clinicians (9). It will be imported by those page compositions later.
- No page route is created in this story -- the component is built in isolation.
- Existing components in `components/`: `theme-provider.tsx`, `ui/` directory (shadcn primitives)
- Path alias: `@/*` maps to `./*` (from `tsconfig.json`)

### Props Interface

```typescript
interface StatRowProps {
  stats: { value: string; label: string }[]
}
```

### Key Technical Constraints

- **Zero new dependencies.** Do not install any package. Use only native browser APIs (`IntersectionObserver`, `requestAnimationFrame`) and React hooks.
- **Client Component boundary.** Only this component and its hook need `"use client"`. Parent page compositions can remain Server Components.
- **Accessibility.** Use semantic HTML. The animated numbers should have their final value set immediately if the user has `prefers-reduced-motion: reduce` enabled. Check via `window.matchMedia('(prefers-reduced-motion: reduce)')` and skip animation if true.
- **SSR safety.** The component renders on the server first. Initial render should show the final values (not 0). The count-up animation starts only after hydration and scroll intersection. This prevents a flash of "0" values.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.5, StatRow C-05]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 1 overview, Story 2.4 usage context]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 5.1 (Who We Are) usage: "5000+ participations, 80+ practices, 20+ disciplines"]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases including hooks]
- [Source: app/layout.tsx -- Inter font, ThemeProvider wrapper]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette colors]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, no animation libraries]
- [Source: tsconfig.json -- @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-4-logo-slider.md -- Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
