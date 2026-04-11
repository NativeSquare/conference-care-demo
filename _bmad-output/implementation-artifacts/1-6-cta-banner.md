# Story 1.6: CTA Banner

Status: ready-for-dev

## Story

As a site visitor,
I want to see a clear call-to-action section with heading, subtext, and action buttons,
so that I am guided toward signing up or requesting a demo at key points throughout the site.

## Acceptance Criteria

1. **Default variant renders correctly** — The "default" variant displays a subtle light background (`bg-muted`) with standard foreground text, centered heading, optional subtext, and action buttons.
2. **Prominent variant renders correctly** — The "prominent" variant displays a primary-colored background (`bg-primary`) with light text (`text-primary-foreground`), creating a visually striking CTA block.
3. **Responsive** — The component adapts gracefully across mobile, tablet, and desktop breakpoints. Buttons stack vertically on mobile and sit side-by-side on larger screens.
4. **Visually distinct from surrounding sections** — The component has sufficient vertical padding and visual contrast (background color, spacing) to stand apart from adjacent content sections.
5. **Primary CTA button always renders** — The `primaryCta` prop is required and always renders as a shadcn `Button` with `variant="default"` (or `variant="secondary"` in prominent mode for contrast).
6. **Secondary CTA button is optional** — When `secondaryCta` is provided, it renders as a shadcn `Button` with `variant="outline"`. When omitted, only the primary button displays.
7. **Subtext is optional** — When `subtext` is omitted, the layout remains balanced with no empty space.

## Tasks / Subtasks

- [ ] Task 1: Create the CtaBanner component file (AC: #1, #2, #3, #4, #5, #6, #7)
  - [ ] 1.1 Create file `components/cta-banner.tsx` as a React Server Component
  - [ ] 1.2 Define the TypeScript props interface `CtaBannerProps` with `heading`, `subtext?`, `primaryCta`, `secondaryCta?`, `variant?`
  - [ ] 1.3 Implement the outer `<section>` with centered layout, `py-16 md:py-24` vertical padding, and full-width background
  - [ ] 1.4 Apply variant-based styling using a conditional: `default` → `bg-muted text-foreground`, `prominent` → `bg-primary text-primary-foreground`
  - [ ] 1.5 Render `heading` as an `<h2>` with `text-3xl md:text-4xl font-bold tracking-tight text-center`
  - [ ] 1.6 Conditionally render `subtext` as a `<p>` below the heading with `text-lg text-center mt-4` and appropriate muted styling per variant (`text-muted-foreground` for default, `text-primary-foreground/80` for prominent)
  - [ ] 1.7 Render a button container `<div>` with `flex flex-col sm:flex-row items-center justify-center gap-4 mt-8`
  - [ ] 1.8 Render `primaryCta` as a shadcn `Button` wrapped in a Next.js `<Link>`. For default variant use `Button variant="default" size="lg"`. For prominent variant use `Button variant="secondary" size="lg"` to ensure contrast against the primary background.
  - [ ] 1.9 Conditionally render `secondaryCta` as a shadcn `Button` wrapped in `<Link>` with `variant="outline" size="lg"`. For prominent variant, add custom border/text classes to ensure visibility on the colored background.
  - [ ] 1.10 Wrap all inner content in a `max-w-3xl mx-auto px-4 sm:px-6 lg:px-8` container for consistent width and horizontal padding
- [ ] Task 2: Export and verify (AC: #1, #2, #3)
  - [ ] 2.1 Export `CtaBanner` and `CtaBannerProps` from `components/cta-banner.tsx`
  - [ ] 2.2 Optionally render on a test route to verify both variants visually

## Dev Notes

### Architecture & Conventions

- **Framework:** Next.js 16 App Router with RSC. This component is a Server Component — it has no client-side interactivity (no state, no event handlers). Buttons are links, not interactive JS buttons.
- **Styling:** Tailwind CSS 4. Use Tailwind utility classes exclusively. The project uses `tw-animate-css` for animations but this component does not need animation.
- **shadcn:** Style is `radix-vega`, base color `mist`. Use the `Button` component from `@/components/ui/button`. The Button supports `asChild` prop — use it with `<Link>` to make buttons act as navigation links.
- **Icons:** Lucide React (`lucide-react` v1.8.0) — not needed for this component unless you want to add an arrow icon to CTAs (optional).
- **Linking:** Use `next/link` for the CTA `href` values. Wrap the shadcn `Button` with `asChild` and nest a `<Link>` inside.

### Button Usage Pattern

The shadcn Button with `asChild` + Next.js Link pattern:

```tsx
import Link from "next/link"
import { Button } from "@/components/ui/button"

<Button asChild variant="default" size="lg">
  <Link href={primaryCta.href}>{primaryCta.label}</Link>
</Button>
```

### Variant Styling

| Variant | Background | Text | Primary Button | Secondary Button |
|---------|-----------|------|---------------|-----------------|
| `default` | `bg-muted` | `text-foreground` | `Button variant="default"` | `Button variant="outline"` |
| `prominent` | `bg-primary` | `text-primary-foreground` | `Button variant="secondary"` | `Button variant="outline"` + custom light border/text |

For the prominent variant's secondary button, override outline colors to be visible on the primary background:
```
className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
```

### Design Token Reference (Mist Palette)

From `app/globals.css`:
- `--primary`: `oklch(0.52 0.105 223.128)` — medium-dark blue-teal
- `--primary-foreground`: `oklch(0.984 0.019 200.873)` — near-white
- `--muted`: `oklch(0.963 0.002 197.1)` — very light gray-teal
- `--muted-foreground`: `oklch(0.56 0.021 213.5)` — medium gray-teal

These tokens confirm: `bg-primary` gives a strong blue-teal background, `text-primary-foreground` gives white text on it. `bg-muted` gives a subtle off-white.

### Props Interface

```typescript
interface CtaBannerProps {
  heading: string
  subtext?: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  variant?: "default" | "prominent"
}
```

Default for `variant` is `"default"`.

### Cross-Component Context

This component (`C-06`) is used on almost every page:
- Home (Story 2.7): "Transform the Way You Deliver Care" + Sign Up / Request Demo — prominent variant
- Who We Are (Story 5.1): Bottom CTA section
- All Platform pages (Stories 3.2–3.5): Last section before footer
- Why Case Conferencing pages (Stories 4.1, 4.3): Bottom CTA

The component will typically receive these CTAs:
- Primary: "Sign Up Free" → `/contact` or external sign-up link
- Secondary: "Request Demo" → `/contact` or external demo link

### Previous Story Intelligence

From Story 1.4 (Logo Slider):
- Components go in `components/` directory (not `components/ui/` which is for shadcn primitives)
- Use consistent naming: kebab-case file names (e.g., `logo-slider.tsx`, so this is `cta-banner.tsx`)
- Export both the component and its props type
- Components are built in isolation — no page route created in this story
- Server Components are preferred when no client interactivity is required
- The project uses `@/*` path alias mapped to `./*`
- Existing UI components: `components/ui/button.tsx` only

### Project Structure Notes

- Component file: `components/cta-banner.tsx`
- This is a shared component (`C-06`) used on pages: Home (1), Who We Are (2), Why Case Conferencing (3, 4), and all Platform pages (5, 6, 7, 8).
- No page route is created in this story — the component is built in isolation.
- Import path alias: `@/components/cta-banner`
- Dependency: `@/components/ui/button` (already exists), `next/link` (built-in)

### What NOT To Do

- Do NOT install any external library. All dependencies are already present.
- Do NOT create a client component (`"use client"`) — this component has no client state or event handlers.
- Do NOT use inline styles. Use Tailwind utility classes only.
- Do NOT put this in `components/ui/`. That directory is reserved for shadcn primitives.
- Do NOT hardcode CTA labels or hrefs. Everything comes from props.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.6]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: components/ui/button.tsx — Button component with asChild, variant, size props]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette colors]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-4-logo-slider.md — Previous story patterns]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
