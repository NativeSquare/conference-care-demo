# Story 1.4: Logo Slider

Status: ready-for-dev

## Story

As a site visitor,
I want to see an infinite auto-scrolling carousel of client/partner logos,
so that I immediately perceive Conference.care as trusted by many Australian practices.

## Acceptance Criteria

1. **Smooth infinite scroll** — The logo reel scrolls continuously without visual jumps or stuttering at the loop boundary.
2. **Pause on hover** — Scrolling pauses when the user hovers over the carousel and resumes when the cursor leaves.
3. **Responsive** — Fewer logos are visible on smaller screens; the component adapts gracefully from mobile to desktop.
4. **Grayscale by default, color on hover** — Logos render in grayscale; individual logos transition to full color on hover.
5. **Handles 70+ logos** — The component must perform well with a large number of logos without layout shifts or performance degradation.
6. **No external carousel dependency** — Implementation uses pure CSS animation; no Embla, Swiper, Slick, or similar libraries.

## Tasks / Subtasks

- [ ] Task 1: Create the LogoSlider component (AC: #1, #2, #3, #4, #5, #6)
  - [ ] 1.1 Create file `components/logo-slider.tsx` as a React Server Component that accepts client-side animation via CSS only
  - [ ] 1.2 Define the TypeScript props interface: `logos`, `heading`, `speed`
  - [ ] 1.3 Implement the duplicate-track technique: render the logos array twice inside a flex container to create seamless infinite scroll
  - [ ] 1.4 Add CSS `@keyframes scroll` animation on the inner track using `translateX(-50%)` to loop seamlessly
  - [ ] 1.5 Map `speed` prop to CSS animation duration: `slow` = 60s, `normal` = 40s, `fast` = 20s (default: `normal`)
  - [ ] 1.6 Add `pause on hover` via Tailwind `hover:` variant — apply `[animation-play-state:paused]` on the wrapper hover
  - [ ] 1.7 Apply `grayscale` + `opacity-60` by default on each logo image; transition to `grayscale-0 opacity-100` on hover
  - [ ] 1.8 Use `next/image` for all logo images with explicit `width`/`height` props and `loading="lazy"`
  - [ ] 1.9 Render optional `heading` above the slider using consistent typography (text-muted-foreground, text-center)
  - [ ] 1.10 Add `overflow-hidden` on the outer container to clip the scrolling track
  - [ ] 1.11 Make logo sizes responsive: smaller on mobile (`h-8`), medium on tablet (`h-10`), larger on desktop (`h-12`)
- [ ] Task 2: Add CSS keyframes (AC: #1)
  - [ ] 2.1 Add the `@keyframes scroll` rule in `app/globals.css` or inline via Tailwind arbitrary values
- [ ] Task 3: Create mock data for development (AC: #5)
  - [ ] 3.1 Create placeholder logo data array with 10+ entries using `/placeholder.svg` or similar, to test the component in isolation
- [ ] Task 4: Export and verify (AC: #1, #2, #3)
  - [ ] 4.1 Export the component from `components/logo-slider.tsx`
  - [ ] 4.2 Temporarily render on the home page or a test route to verify visually

## Dev Notes

### Architecture & Conventions

- **Framework:** Next.js 16 App Router with RSC. The component can be a Server Component since the infinite scroll is purely CSS-driven (no JS state needed for the animation itself).
- **Styling:** Tailwind CSS 4. Use Tailwind utility classes exclusively. The project uses `tw-animate-css` but this component needs a custom `@keyframes` since `tw-animate-css` does not include a horizontal scroll animation.
- **shadcn:** Style is `radix-vega`, base color `mist`. Component aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Icons:** Lucide React (`lucide-react` v1.8.0) — not needed for this component.
- **Images:** Use `next/image` from Next.js 16. Logos are external/static assets so set appropriate `width`/`height` and avoid layout shift.
- **No external carousel libraries.** The project has no Embla, Swiper, or similar dependency and must not add one.

### CSS Infinite Scroll Technique

The standard approach for a pure CSS infinite scroll:

```
[outer container: overflow-hidden]
  [inner track: flex, animate scroll]
    [logos array × 1]
    [logos array × 2 (duplicate)]
```

The `@keyframes scroll` moves the inner track from `translateX(0)` to `translateX(-50%)`. Since the track contains the logo array twice, when it reaches -50% it snaps back to 0 seamlessly (the second copy is identical to the first).

```css
@keyframes scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
```

Apply `animation: scroll <duration> linear infinite` on the inner track.

### Pause on Hover

Use a group hover pattern:
- Outer wrapper gets `group` class
- Inner track gets `group-hover:[animation-play-state:paused]`

This ensures hovering anywhere on the component pauses the scroll, not just on individual logos.

### Grayscale Effect

Each logo `<Image>` wrapper gets:
- Default: `grayscale opacity-60 transition-all duration-300`
- Hover: `hover:grayscale-0 hover:opacity-100`

### Responsive Sizing

- Mobile: `h-8` per logo, `gap-8`
- Tablet (md): `h-10`, `gap-12`
- Desktop (lg): `h-12`, `gap-16`

Use `w-auto` so aspect ratios are preserved.

### Performance with 70+ Logos

- The duplicate-track technique means rendering 140+ `<Image>` elements. Use `loading="lazy"` on all images.
- Use `will-change: transform` on the animated track for GPU acceleration.
- Keep logo images small (SVG preferred, or optimized PNG/WebP under 10KB each).

### Project Structure Notes

- Component file: `components/logo-slider.tsx`
- This is a shared component (`C-04`) used on pages: Home (1), Who We Are (2), and all Platform pages (5, 6, 7, 8). It will be imported by those page compositions later.
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing UI components live in `components/ui/` (currently only `button.tsx`). Custom shared components go directly in `components/`.

### Props Interface

```typescript
interface LogoSliderProps {
  logos: { src: string; alt: string }[]
  heading?: string
  speed?: "slow" | "normal" | "fast"
}
```

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.4]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/layout.tsx — Inter font, ThemeProvider wrapper]
- [Source: app/globals.css — Tailwind 4 theme with oklch colors, mist palette]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, no carousel dependencies]
- [Source: tsconfig.json — @/* path alias]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
