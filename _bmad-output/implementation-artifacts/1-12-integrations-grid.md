# Story 1.12: IntegrationsGrid

Status: ready-for-dev

## Story

As a healthcare practitioner visiting a platform page,
I want to see a grid of practice management system logos relevant to my profession,
so that I know Conference.care integrates with the software I already use.

## Acceptance Criteria

1. **All logos displayed in grid** — Every logo passed via the `logos` prop renders as an image inside a uniform grid cell with consistent sizing.
2. **Responsive: fewer columns on mobile** — The grid adapts from a single column on small screens to multiple columns on larger screens (e.g., 2 cols on mobile, 3 on tablet, 4-5 on desktop).
3. **Heading and subtext rendered** — The `heading` and `subtext` props display above the logo grid with consistent typography matching the site's `SectionHeading` pattern.
4. **Consistent logo sizing** — All logo images have the same container dimensions and use `object-contain` to preserve aspect ratios without distortion.
5. **Accessible** — Each logo image has a meaningful `alt` attribute from the `logos` prop data.

## Tasks / Subtasks

- [ ] Task 1: Create the IntegrationsGrid component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/integrations-grid.tsx` as a React Server Component (no `"use client"` needed — this is a purely presentational component with no state or interactivity)
  - [ ] 1.2 Define and export `IntegrationsGridProps` TypeScript interface
  - [ ] 1.3 Render heading using an `<h2>` with consistent typography (match `SectionHeading` pattern: `text-3xl md:text-4xl font-bold tracking-tight text-foreground`)
  - [ ] 1.4 Render subtext below heading in `text-muted-foreground text-base md:text-lg max-w-2xl mx-auto` (centered)
  - [ ] 1.5 Render logo grid using CSS Grid: `grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8`
  - [ ] 1.6 Each grid cell: fixed aspect ratio container (`aspect-[3/2]` or similar), `flex items-center justify-center`, with `p-4` padding, optionally a subtle `bg-card rounded-lg border border-border` card treatment for visual separation
  - [ ] 1.7 Render each logo using `next/image` with `fill` + `object-contain` inside a `relative` container, OR explicit `width`/`height` with `object-contain` — ensure no distortion regardless of original logo dimensions
  - [ ] 1.8 Pass `alt` from each logo object to the `<Image>` component for accessibility
  - [ ] 1.9 Handle edge case: empty `logos` array renders nothing (or heading only with no grid)
- [ ] Task 2: Style and responsive layout (AC: #2, #4)
  - [ ] 2.1 Wrap in `<section>` with consistent section spacing (`py-16 md:py-24`)
  - [ ] 2.2 Inner container: `max-w-6xl mx-auto px-4 md:px-6`
  - [ ] 2.3 Heading + subtext block: `text-center mb-12`
  - [ ] 2.4 Ensure logo containers maintain consistent size across different logo aspect ratios
  - [ ] 2.5 Verify grid column count adapts at each breakpoint: 2 (mobile) -> 3 (sm) -> 4 (md) -> 5 (lg)
- [ ] Task 3: Accessibility (AC: #5)
  - [ ] 3.1 Add `role="region"` and `aria-label` (derived from heading) on the outer `<section>`
  - [ ] 3.2 Ensure all `<Image>` elements have descriptive `alt` text from the logo data

## Dev Notes

### Component Architecture

- **File location:** `components/integrations-grid.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** This component does NOT need `"use client"` — it has no state, effects, or event handlers. It is purely presentational, rendering a heading, subtext, and a grid of images from props.
- **No external dependencies needed.** Uses only `next/image` and Tailwind utilities.

### Props Interface

```typescript
interface IntegrationsGridProps {
  heading: string
  subtext: string
  logos: { src: string; alt: string }[]
}
```

### Usage Context

This component (`C-12`) is used on platform pages 5-8, each with different logos per audience:
- **GPs (page 5):** BP Premier, Medical Director, Helix, Zedmed, Pracsoft
- **Allied Health (page 6):** Cliniko, Nookal, Halaxy, CorePlus, Power Diary
- **Specialists (page 7):** Genie, Gentu, Xestro, Cliniko, Halaxy, Zedmed
- **Practice Owners (page 8):** All logos combined

Heading varies per audience (passed as prop). Subtext follows: "Our platform fully integrates with all major Australian {audience} practice management systems..."

The `PlatformPage` template (Story 3.1) will import this component and pass audience-specific data via the `PlatformPageConfig.integrations` field.

### Image Handling

- Use `next/image` for all logos. Since logo images are static assets, they will likely be placed in `/public/images/integrations/` (e.g., `/images/integrations/bp-premier.png`).
- Use `object-contain` to preserve logo aspect ratios within uniform containers.
- Do NOT use `fill` layout if you want simpler markup — explicit `width={120} height={80}` (or similar) with `className="object-contain w-full h-full"` inside a fixed-size container works well.
- Alternative approach with `fill`: wrap each logo in a `relative` container with fixed dimensions, then use `<Image fill className="object-contain" />`.

### Logo Cell Design

Each logo should sit in a visually consistent cell. Two acceptable approaches:

**Option A — Card cells (recommended):**
```
<div className="flex items-center justify-center rounded-lg border border-border bg-card p-4 aspect-[3/2]">
  <Image ... className="object-contain" />
</div>
```

**Option B — Minimal / no border:**
```
<div className="flex items-center justify-center p-4 aspect-[3/2]">
  <Image ... className="object-contain" />
</div>
```

Option A provides better visual separation when logos have varying visual weights. Use the card approach to match the mist palette's subtle aesthetic.

### Responsive Grid Pattern

```
grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8
```

This ensures:
- Mobile (< 640px): 2 columns — fits 5 logos in 3 rows
- Small (640px+): 3 columns
- Medium (768px+): 4 columns
- Large (1024px+): 5 columns — fits 5 logos in a single row (GP page) or wraps for larger sets (Practice Owners with all logos)

### Styling Tokens (mist palette)

- Heading: `text-3xl md:text-4xl font-bold tracking-tight text-foreground`
- Subtext: `text-base md:text-lg text-muted-foreground`
- Card cell border: `border-border` (oklch(0.925 0.005 214.3) — subtle grey-blue)
- Card cell background: `bg-card` (white in light mode)
- Section background: inherits from page (default `bg-background`)

### Project Structure Notes

- Component file: `components/integrations-grid.tsx`
- This is a shared component (`C-12`) used on pages: GPs (5), Allied Health (6), Specialists (7), Practice Owners (8). It will be imported by the `PlatformPage` template (Story 3.1) later.
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing components in `components/`: `theme-provider.tsx`. UI components in `components/ui/`: `button.tsx`.
- Previously built shared components (stories 1.1-1.8): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider` — all in `components/`.

### Key Differences from LogoSlider (Story 1.4)

| Aspect | LogoSlider (C-04) | IntegrationsGrid (C-12) |
|---|---|---|
| Layout | Infinite horizontal scroll | Static CSS Grid |
| Animation | CSS `@keyframes` continuous scroll | None — static layout |
| Directive | Server Component | Server Component |
| Logo count | 70+ (all clients) | 5-12 per audience |
| Interaction | Pause on hover | None |
| Visual | Grayscale → color on hover | Full color, card cells |

Do NOT reuse or extend `LogoSlider` — the layout paradigm is completely different (scroll vs grid).

### Dependencies (already installed, do NOT add new ones)

- `next/image` — for logo rendering
- `@/lib/utils` — `cn()` helper for conditional classnames (optional, only if needed for variant styling)
- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css` — `--border`, `--card`, `--foreground`, `--muted-foreground`, etc.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.12, IntegrationsGrid]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-12]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template includes integrations)]
- [Source: _bmad-output/planning-artifacts/epics.md — Stories 3.2-3.5 (audience-specific integration logos)]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
