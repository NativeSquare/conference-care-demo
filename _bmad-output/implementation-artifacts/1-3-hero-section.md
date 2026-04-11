# Story 1.3: HeroSection

Status: ready-for-dev

## Story

As a developer composing pages,
I want a reusable HeroSection component that accepts title, subtitle, optional tag, CTA buttons, and alignment via props,
so that every page gets a consistent, impactful hero without duplicating markup.

## Acceptance Criteria

1. Renders correctly with all prop combinations (tag present/absent, one CTA/two CTAs, center/left alignment)
2. Responsive layout on mobile (< 640px), tablet (640-1024px), and desktop (> 1024px)
3. CTA buttons use the shadcn `Button` component (`@/components/ui/button`)
4. Large, impactful typography using the Inter font (already configured as `--font-sans`)
5. Consistent with the mist color palette (uses CSS custom properties from `globals.css`)
6. Alignment prop defaults to `"center"` when omitted

## Tasks / Subtasks

- [ ] Task 1: Create HeroSection component file (AC: #1, #3, #6)
  - [ ] 1.1 Create `components/hero-section.tsx` as a React Server Component (RSC-compatible, no `"use client"`)
  - [ ] 1.2 Define and export `HeroSectionProps` TypeScript interface
  - [ ] 1.3 Implement tag rendering as a small uppercase label/badge above the title (use `text-xs font-semibold uppercase tracking-widest text-muted-foreground`)
  - [ ] 1.4 Implement title with large typography (`text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground`)
  - [ ] 1.5 Implement subtitle with muted color (`text-lg md:text-xl text-muted-foreground max-w-2xl`)
  - [ ] 1.6 Render primaryCta as `<Button asChild><Link href={primaryCta.href}>{primaryCta.label}</Link></Button>` (variant `"default"`, size `"lg"`)
  - [ ] 1.7 Render secondaryCta conditionally as `<Button variant="outline" size="lg" asChild>` with Link
  - [ ] 1.8 Implement alignment prop: `"center"` = `text-center items-center`, `"left"` = `text-left items-start`; default `"center"`
- [ ] Task 2: Responsive spacing and layout (AC: #2, #4)
  - [ ] 2.1 Use responsive vertical padding: `py-16 md:py-24 lg:py-32`
  - [ ] 2.2 Wrap in `<section>` with `container mx-auto px-4 md:px-6`
  - [ ] 2.3 Use flexbox column layout with appropriate gaps between tag, title, subtitle, and CTA group
  - [ ] 2.4 Constrain subtitle max-width for readability (`max-w-2xl` when centered, `max-w-xl` when left-aligned)
  - [ ] 2.5 CTA button group: `flex flex-col sm:flex-row gap-3`
- [ ] Task 3: Verify all prop combinations render (AC: #1, #5)
  - [ ] 3.1 Test: title + subtitle + primaryCta only (minimum props)
  - [ ] 3.2 Test: all props provided including tag, secondaryCta, alignment="left"
  - [ ] 3.3 Test: alignment="center" (default) with all optional props

## Dev Notes

### Component Architecture

- **File location:** `components/hero-section.tsx` (project root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **RSC compatible:** This component has no interactivity, so it must be a Server Component (no `"use client"` directive). It renders static markup with links.
- **No state, no effects:** Pure presentational component. All data comes via props.

### TypeScript Interface

```typescript
interface HeroSectionProps {
  tag?: string
  title: string
  subtitle: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  alignment?: "center" | "left"
}
```

### shadcn Button Usage

The project already has `@/components/ui/button` installed (radix-vega style). The Button supports:
- `variant`: `"default"` | `"outline"` | `"secondary"` | `"ghost"` | `"destructive"` | `"link"`
- `size`: `"default"` | `"xs"` | `"sm"` | `"lg"` | `"icon"` | `"icon-xs"` | `"icon-sm"` | `"icon-lg"`
- `asChild`: renders as child element (use with `<Link>`)

Use `asChild` prop with Next.js `Link` for CTA buttons so they render as `<a>` tags with proper routing.

### Import Pattern

```typescript
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
```

The `cn` utility (clsx + twMerge) is available at `@/lib/utils` for conditional class merging.

### Mist Color Palette Reference

Use semantic CSS variable-based Tailwind classes, NOT hardcoded colors:
- Title: `text-foreground` (oklch(0.148 0.004 228.8) in light mode)
- Subtitle: `text-muted-foreground` (oklch(0.56 0.021 213.5) in light mode)
- Tag badge: `text-muted-foreground` or `text-primary`
- Primary CTA button: uses `bg-primary text-primary-foreground` (handled by Button default variant)
- Secondary CTA button: uses `border-border` (handled by Button outline variant)

### Typography Scale

The project uses Inter font configured as `--font-sans`. Use Tailwind responsive typography:
- Tag: `text-xs font-semibold uppercase tracking-widest`
- Title: `text-4xl font-bold tracking-tight` / `md:text-5xl` / `lg:text-6xl`
- Subtitle: `text-lg` / `md:text-xl`, with `leading-relaxed`

### Anti-Patterns to Avoid

- DO NOT add `"use client"` -- this is a pure presentational RSC
- DO NOT use `<button>` directly -- use shadcn `<Button>` with `asChild` + `<Link>`
- DO NOT hardcode colors (e.g., `text-gray-500`) -- use semantic tokens (`text-muted-foreground`)
- DO NOT place this file in `components/ui/` -- that directory is for shadcn primitives only
- DO NOT import from `lucide-react` -- this component has no icons
- DO NOT add any animation libraries -- keep it simple static markup
- DO NOT add a `className` prop that overrides the root element unless you wrap it with `cn()`

### Cross-Component Context

This is component `C-03` in the inventory. It will be consumed by:
- Every page hero (Home, Who We Are, Platform pages, Why Case Conferencing, Clinicians, Contact)
- `C-17 SectionHeading` (Story 1.17) is a separate component for mid-page section headings -- do not conflate the two
- The `CtaBanner` (C-06, Story 1.6) has a similar CTA pattern but is a different component for mid/end-of-page use

### Project Structure Notes

- Path aliases: `@/*` maps to project root (`./`)
- Components directory: `components/` at root (not `src/components/`)
- UI primitives: `components/ui/` (shadcn-managed)
- Custom components: `components/` root level (e.g., `components/hero-section.tsx`)
- App directory: `app/` with `layout.tsx`, `page.tsx`, `globals.css`
- Tailwind 4 + shadcn CSS: `app/globals.css` with `@import "shadcn/tailwind.css"`

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.3 -- Hero Section]
- [Source: components.json -- shadcn config: radix-vega style, mist base color, lucide icons]
- [Source: components/ui/button.tsx -- Button variants and sizes available]
- [Source: app/globals.css -- Mist color palette CSS custom properties]
- [Source: app/layout.tsx -- Inter font configured as --font-sans]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
