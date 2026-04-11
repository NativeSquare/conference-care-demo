# Story 2.1: Home Hero & Value Proposition

Status: ready-for-dev

## Story

As a site visitor landing on the Conference.care home page,
I want to immediately see a compelling hero section with a clear value proposition and action buttons,
so that I understand what Conference.care does and can sign up or request a demo in one click.

## Acceptance Criteria

1. Hero section renders with heading, subtitle copy, and two CTA buttons (Sign Up Free + Book Demo)
2. Visually polished, first-impression quality — large impactful typography, generous whitespace, professional tone
3. Responsive layout on mobile (< 640px), tablet (640-1024px), and desktop (> 1024px)
4. An animated visual or illustration placeholder area is present below or beside the hero copy
5. The section fills full viewport width and sets the visual tone for the entire site
6. Uses the shared HeroSection component (C-03, Story 1.3) with Home-specific customization

## Dependencies

**CRITICAL:** This story depends on the `HeroSection` component from Story 1.3 (C-03). As of now, that component file (`components/hero-section.tsx`) does **not yet exist** in the codebase. The dev agent MUST either:
- **Option A (recommended):** Implement Story 1.3 first, then compose it here. Check if `components/hero-section.tsx` exists before starting. If not, build it following the spec in `_bmad-output/implementation-artifacts/1-3-hero-section.md`.
- **Option B:** Build the HeroSection inline and extract later (not recommended — creates tech debt).

## Tasks / Subtasks

- [ ] Task 1: Ensure HeroSection component exists (AC: #6)
  - [ ] 1.1 Check if `components/hero-section.tsx` exists
  - [ ] 1.2 If missing, implement it per Story 1.3 spec (`_bmad-output/implementation-artifacts/1-3-hero-section.md`)
- [ ] Task 2: Create the Home page hero composition (AC: #1, #2, #5)
  - [ ] 2.1 In `app/page.tsx`, replace the placeholder content with the Home page layout
  - [ ] 2.2 Import and render `HeroSection` with Home-specific props (see Content section below)
  - [ ] 2.3 Use `alignment="center"` for the Home hero (centered layout for landing pages)
  - [ ] 2.4 Ensure the hero section is full-width and sits at the top of the page
- [ ] Task 3: Home-specific hero customization — larger variant (AC: #2, #5)
  - [ ] 3.1 Pass a `className` prop to HeroSection (if supported) or wrap in a container with larger padding: `py-20 md:py-32 lg:py-40` (bigger than default `py-16 md:py-24 lg:py-32`)
  - [ ] 3.2 Consider adding a subtle gradient or mist-colored background to differentiate from inner-page heroes (use `bg-gradient-to-b from-background to-muted/30` or similar using semantic tokens only)
- [ ] Task 4: Animated visual / illustration placeholder (AC: #4)
  - [ ] 4.1 Below the HeroSection, add a placeholder area for an animated visual or illustration
  - [ ] 4.2 Use a rounded container with muted background (`bg-muted rounded-xl`) and centered placeholder text ("Animated visual placeholder")
  - [ ] 4.3 Set responsive dimensions: `h-48 md:h-64 lg:h-80 max-w-4xl mx-auto`
  - [ ] 4.4 Optionally add a subtle fade-in animation using CSS (`animate-in fade-in` from tw-animate-css, already installed)
- [ ] Task 5: Responsive verification (AC: #3)
  - [ ] 5.1 Test at mobile (375px), tablet (768px), desktop (1280px) widths
  - [ ] 5.2 Verify CTA buttons stack vertically on mobile, sit side-by-side on sm+
  - [ ] 5.3 Verify text sizes scale correctly via responsive typography classes

## Content

### Hero Props

```typescript
{
  title: "Better Patient Outcomes Through Connected Care",
  subtitle: "Every day, Conference.care helps healthcare practitioners collaborate more effectively through case conferencing — improving care, boosting revenue, and saving time. Completely free for GPs and specialists.",
  primaryCta: { label: "Sign Up Free", href: "/signup" },
  secondaryCta: { label: "Book a Demo", href: "/contact" },
  alignment: "center"
}
```

**Note:** No `tag` prop is used for the Home hero — keep it clean and direct. The heading and subtitle do the heavy lifting.

## Dev Notes

### Component Architecture

- **Home page file:** `app/page.tsx` — this is the root page, already exists with placeholder content. Replace it entirely.
- **HeroSection component:** `components/hero-section.tsx` (C-03) — reusable, props-driven. See Story 1.3 spec for full interface.
- The Home page will eventually compose many sections (Stories 2.1 through 2.7). For now, only build the hero section and placeholder. Structure `page.tsx` as a vertical stack of `<section>` elements so future stories slot in naturally.

### Home-Specific Customization Strategy

The HeroSection component (C-03) is built for reuse across all pages. The Home page hero should feel **larger and more impactful** than inner-page heroes. Achieve this via:
1. **Wrapper styling** — wrap HeroSection in a `<div>` with extra padding or a gradient background, NOT by modifying the shared component
2. **Content** — the Home heading and subtitle are longer and more aspirational than inner-page heroes
3. **No tag** — inner pages use the `tag` prop (e.g., "FEATURES"), the Home hero omits it for a cleaner look

### Technical Stack Constraints

- **Next.js 16** with App Router — `app/page.tsx` is a Server Component by default
- **Tailwind CSS 4** — use `@apply` sparingly, prefer utility classes directly
- **shadcn radix-vega style, mist base color** — all colors via semantic tokens (e.g., `text-foreground`, `bg-muted`, `text-primary`)
- **Inter font** — already configured as `--font-sans` in `app/layout.tsx`
- **No external animation libraries** — use `tw-animate-css` (already installed) or plain CSS transitions

### Import Pattern

```typescript
import { HeroSection } from "@/components/hero-section"
```

### Mist Color Palette (semantic tokens only)

- Background: `bg-background` (white in light mode)
- Foreground/title: `text-foreground` (dark slate)
- Subtitle: `text-muted-foreground` (muted blue-gray)
- Primary CTA: default `Button` variant (uses `bg-primary text-primary-foreground`)
- Secondary CTA: outline `Button` variant (uses `border-border`)
- Gradient bg option: `bg-gradient-to-b from-background to-muted/30`

### Anti-Patterns to Avoid

- DO NOT hardcode hex/rgb colors — use semantic tokens only
- DO NOT install additional npm packages for animations — tw-animate-css is sufficient
- DO NOT add `"use client"` to `page.tsx` unless you need interactivity (you don't for this story)
- DO NOT modify `components/hero-section.tsx` to add Home-specific logic — keep it generic, customize via wrapper/props
- DO NOT create a separate `components/home-hero.tsx` — the composition belongs in `page.tsx`
- DO NOT use `<img>` for the placeholder — use a styled `<div>` placeholder

### Project Structure Notes

- Path aliases: `@/*` maps to project root
- Components: `components/` (custom) and `components/ui/` (shadcn primitives)
- App: `app/` with `layout.tsx`, `page.tsx`, `globals.css`
- The `page.tsx` file IS the Home page — Next.js App Router convention

### Expected File Changes

| File | Action | Notes |
|------|--------|-------|
| `components/hero-section.tsx` | CREATE (if missing) | Shared HeroSection per Story 1.3 |
| `app/page.tsx` | MODIFY | Replace placeholder with Home hero composition |

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 2.1 — Home Hero & Value Proposition]
- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.3 — Hero Section (C-03 component spec)]
- [Source: _bmad-output/implementation-artifacts/1-3-hero-section.md — Full HeroSection dev spec]
- [Source: components.json — shadcn config: radix-vega style, mist base color, lucide icons]
- [Source: app/layout.tsx — Inter font as --font-sans, ThemeProvider wrapping]
- [Source: app/globals.css — Tailwind 4 + shadcn CSS with mist palette]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
