# Story 1.16: FreeBadge

Status: ready-for-dev

## Story

As a healthcare practitioner visiting a platform page,
I want to see a prominent banner clearly stating that Conference.care is free for my profession,
so that I feel reassured there are no hidden costs and I am motivated to sign up.

## Acceptance Criteria

1. **Renders heading + subtext** — The `heading` and `subtext` props are displayed with clear visual hierarchy (heading large and bold, subtext smaller and supportive).
2. **Visually stands out** — The component is visually distinct from surrounding content sections, using a colored background (primary palette) or a bordered/highlighted treatment that draws the eye.
3. **Responsive** — The component adapts gracefully across mobile, tablet, and desktop breakpoints, maintaining readability and visual impact at all sizes.
4. **Clean, trustworthy design** — The banner conveys trust and professionalism; no gimmicky styling. Uses the mist palette's primary/accent tones consistently.
5. **Accessible** — Proper semantic HTML (`section` with `aria-label`), sufficient color contrast, and readable text at all viewport sizes.

## Tasks / Subtasks

- [ ] Task 1: Create the FreeBadge component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/free-badge.tsx` as a React Server Component (no `"use client"` — purely presentational, no state or interactivity)
  - [ ] 1.2 Define and export `FreeBadgeProps` TypeScript interface with `heading: string` and `subtext: string`
  - [ ] 1.3 Render outer `<section>` with `role="region"` and `aria-label` derived from heading
  - [ ] 1.4 Apply visually prominent background — use `bg-primary text-primary-foreground` for a bold colored banner treatment, OR `bg-accent` with `border` for a softer approach. Primary is recommended for maximum visual distinction.
  - [ ] 1.5 Render heading in large bold typography: `text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-center`
  - [ ] 1.6 Render subtext below heading: `text-base md:text-lg text-center opacity-90` (slight opacity or `text-primary-foreground/80` for visual hierarchy)
  - [ ] 1.7 Add consistent section spacing: `py-12 md:py-16` inner padding, with `max-w-4xl mx-auto px-4 md:px-6` for content width
  - [ ] 1.8 Verify responsiveness at mobile (< 640px), tablet (640-1024px), and desktop (> 1024px) breakpoints

## Dev Notes

### Component Architecture

- **File location:** `components/free-badge.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** This component does NOT need `"use client"` — it has zero state, effects, or event handlers. It renders heading and subtext from props only.
- **No external dependencies needed.** Uses only Tailwind utility classes and the project's theme tokens.

### Props Interface

```typescript
interface FreeBadgeProps {
  heading: string
  subtext: string
}
```

### Usage Context

This component (`C-16`) is used on platform pages 5-8 with different content per audience:

| Audience | Heading | Subtext |
|---|---|---|
| GPs (page 5) | "100% Free for GPs. Always." | "No hidden fees or charges. Free iPad provided." |
| Allied Health (page 6) | "Free to Sign Up" | "No sign up fees or user fees." |
| Specialists (page 7) | "100% Free for Specialists. Always." | "No hidden fees or charges. Free iPad provided." |
| Practice Owners (page 8) | "100% Free for Practices. Always." | "No hidden fees or charges. Free iPad provided to all medical practitioners." |

It is also used in CTA areas (e.g., Home page Story 2.7) as a "COMPLETELY FREE FOR GPs AND SPECIALISTS" banner.

The `PlatformPage` template (Story 3.1) will import this component and pass audience-specific data via the `PlatformPageConfig.freeBadge` field. In the section order, FreeBadge appears at position 2 (immediately after the Hero).

### Recommended Visual Treatment

**Option A — Primary background (recommended):**

Uses `bg-primary text-primary-foreground` for maximum visual impact. The mist palette primary is `oklch(0.52 0.105 223.128)` (a rich blue-teal) with `primary-foreground` as `oklch(0.984 0.019 200.873)` (near-white). This creates a bold, trustworthy banner that clearly stands apart from the default white/light background sections.

```
<section className="bg-primary text-primary-foreground py-12 md:py-16">
  <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
    <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">
      {heading}
    </h2>
    <p className="mt-3 text-base md:text-lg text-primary-foreground/80">
      {subtext}
    </p>
  </div>
</section>
```

**Option B — Accent/muted with border (softer alternative):**

Uses `bg-accent border-y border-border` for a lighter, more subtle treatment. Less visual impact but integrates more gently into surrounding content.

Option A is recommended because the epics spec explicitly says "visually prominent, distinct from surrounding content" and "clean, trustworthy design." A primary-colored full-width banner achieves both goals.

### Key Differences from CtaBanner (Story 1.6, C-06)

| Aspect | CtaBanner (C-06) | FreeBadge (C-16) |
|---|---|---|
| Purpose | Call-to-action with buttons | Informational "free" announcement |
| Props | heading, subtext, CTAs, variant | heading, subtext only |
| Buttons | Yes (primary + secondary CTA) | No buttons |
| Variants | default + prominent | Single style |
| Complexity | Higher (buttons, variant logic) | Minimal (text only) |

Do NOT reuse or extend `CtaBanner` — FreeBadge is intentionally simpler (no buttons, no variants). It is a distinct component in the inventory.

### Styling Tokens (mist palette)

- Primary bg: `bg-primary` → `oklch(0.52 0.105 223.128)` (blue-teal)
- Primary text: `text-primary-foreground` → `oklch(0.984 0.019 200.873)` (near-white)
- Border: `border-border` → `oklch(0.925 0.005 214.3)` (subtle grey-blue)
- Accent bg: `bg-accent` → `oklch(0.963 0.002 197.1)` (very light grey-blue)
- Section default bg: `bg-background` → `oklch(1 0 0)` (white)

### Project Structure Notes

- Component file: `components/free-badge.tsx`
- This is a shared component (`C-16`) used on pages: GPs (5), Allied Health (6), Specialists (7), Practice Owners (8), and Home CTA (Story 2.7).
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing components in `components/`: `theme-provider.tsx`. UI components in `components/ui/`: `button.tsx`.
- Previously built shared components (stories 1.1-1.12): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider`, `ComplianceSection`, `ClinicalSupportTeam`, `IpadSection`, `IntegrationsGrid` — all in `components/`.

### Dependencies (already installed, do NOT add new ones)

- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css` — `--primary`, `--primary-foreground`, `--border`, `--accent`, etc.
- `@/lib/utils` — `cn()` helper if conditional classnames needed (optional for this simple component)

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.16, FreeBadge]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-16]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template, FreeBadge at position 2)]
- [Source: _bmad-output/planning-artifacts/epics.md — Stories 3.2-3.5 (audience-specific FreeBadge content)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 2.7 (Home CTA uses FreeBadge)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 4.3 (Patient page uses FreeBadge at section 9)]
- [Source: components.json — shadcn config: style radix-vega, base color mist]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette tokens]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-12-integrations-grid.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
