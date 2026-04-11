# Story 1.17: SectionHeading

Status: done

## Story

As a site visitor browsing any page on Conference.care,
I want section headings to be visually consistent with an optional descriptive subtext,
so that I can quickly scan the page hierarchy and understand each section's purpose.

## Acceptance Criteria

1. **Both alignments work** — The component accepts `alignment` prop with values `"center"` (default) and `"left"`. Center alignment centers both heading and subtext. Left alignment left-aligns both.
2. **With and without subtext** — When `subtext` is provided, it renders below the heading in muted color. When omitted, only the heading renders with no extra spacing or empty elements.
3. **Consistent typography scale** — The heading uses a consistent typographic scale site-wide: `text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight` in foreground color. Subtext uses `text-base md:text-lg text-muted-foreground`.
4. **Semantic HTML** — Renders heading as `<h2>` by default. Subtext as `<p>`.
5. **Accessible** — Proper heading hierarchy maintained. No decorative-only elements that confuse screen readers.

## Tasks / Subtasks

- [ ] Task 1: Create the SectionHeading component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/section-heading.tsx` as a React Server Component (no `"use client"` — purely presentational)
  - [ ] 1.2 Define and export `SectionHeadingProps` TypeScript interface:
    ```typescript
    interface SectionHeadingProps {
      heading: string
      subtext?: string
      alignment?: "center" | "left"
    }
    ```
  - [ ] 1.3 Render heading as `<h2>` with classes: `text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight`
  - [ ] 1.4 Conditionally render subtext `<p>` only when `subtext` is provided, with classes: `mt-3 text-base md:text-lg text-muted-foreground`
  - [ ] 1.5 Apply alignment: default to `"center"` — use `text-center` for center, `text-left` for left. Apply to wrapper `<div>`.
  - [ ] 1.6 Add bottom margin to the wrapper (`mb-8 md:mb-12`) so consuming sections get consistent spacing below the heading block
  - [ ] 1.7 Use `cn()` from `@/lib/utils` for conditional class composition
  - [ ] 1.8 Verify all four combinations: center+subtext, center-only, left+subtext, left-only

## Dev Notes

### Component Architecture

- **File location:** `components/section-heading.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** This component does NOT need `"use client"` — zero state, effects, or event handlers. Purely renders heading and optional subtext from props.
- **No external dependencies needed.** Uses only Tailwind utility classes and the project's theme tokens via `cn()`.

### Props Interface

```typescript
interface SectionHeadingProps {
  heading: string
  subtext?: string
  alignment?: "center" | "left"  // defaults to "center"
}
```

### Usage Context — CRITICAL

This is `C-17`, the most widely used utility component on the entire site. It appears inside virtually every section component. Other components that should use `SectionHeading` internally for their headings include:

| Component | Story | How it uses SectionHeading |
|---|---|---|
| `ComplianceSection` (C-09) | 1.9 | Section heading above three compliance blocks |
| `ClinicalSupportTeam` (C-10) | 1.10 | Section heading with audience-specific title |
| `IpadSection` (C-11) | 1.11 | Section heading for iPad feature showcase |
| `IntegrationsGrid` (C-12) | 1.12 | Uses `heading` + `subtext` props — prime candidate for SectionHeading |
| `ComparisonTable` (C-13) | 1.13 | Section heading above comparison |
| `HowItWorks` (C-14) | 1.14 | Section heading above steps |
| `RevenueCalculator` (C-15) | 1.15 | Section heading above calculator |
| `FreeBadge` (C-16) | 1.16 | Has its own prominent banner styling — does NOT use SectionHeading |
| `BenefitCards` (C-18) | 1.18 | Section heading above cards grid |
| `FaqAccordion` (C-07) | 1.7 | Optional `heading` prop — candidate for SectionHeading |
| `PlatformPage` template | 3.1 | May use SectionHeading directly for section titles between composed components |

**Important:** Since stories 1.1-1.16 are already created, those components may already have inline heading markup. Future refactoring stories or the dev agent may update them to use SectionHeading. For now, build this component standalone and ensure it matches the typography scale already established by earlier components.

### Typography Scale Alignment

The heading scale (`text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight`) must match what earlier components use for section headings. This ensures visual consistency when SectionHeading replaces inline headings in existing components.

The subtext scale (`text-base md:text-lg text-muted-foreground`) matches the pattern used in:
- `IntegrationsGrid` subtext
- `FreeBadge` subtext (similar scale, different color treatment since FreeBadge uses primary background)
- `CtaBanner` subtext

### Recommended Implementation

```tsx
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  heading: string
  subtext?: string
  alignment?: "center" | "left"
}

export function SectionHeading({
  heading,
  subtext,
  alignment = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-12",
        alignment === "center" ? "text-center" : "text-left"
      )}
    >
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
        {heading}
      </h2>
      {subtext && (
        <p className="mt-3 text-base text-muted-foreground md:text-lg">
          {subtext}
        </p>
      )}
    </div>
  )
}
```

### Key Design Decisions

1. **No `<section>` wrapper** — SectionHeading is used *inside* section components, not as a standalone section. The consuming component provides the `<section>` tag. This avoids nested sections.
2. **`<h2>` only** — All page sections use `<h2>`. The page hero uses `<h1>`. This maintains proper heading hierarchy across the site. If a future need for `<h3>` arises, an `as` prop can be added later.
3. **Bottom margin included** — The `mb-8 md:mb-12` provides consistent spacing between the heading block and the section content below it. Consuming components should NOT add additional top margin to their content.
4. **No max-width constraint** — Width is controlled by the consuming component's container. SectionHeading fills its parent.

### Differences from Other Heading-Like Components

| Aspect | SectionHeading (C-17) | HeroSection (C-03) | FreeBadge (C-16) | CtaBanner (C-06) |
|---|---|---|---|---|
| HTML tag | `<h2>` | `<h1>` | `<h2>` | `<h2>` |
| Background | None (inherits) | None (inherits) | Primary colored | Variant-dependent |
| Buttons | None | Yes (CTAs) | None | Yes (CTAs) |
| Purpose | Utility heading for any section | Page hero banner | Free announcement banner | Call-to-action section |
| Wrapper | `<div>` | `<section>` | `<section>` | `<section>` |

Do NOT reuse or extend HeroSection, FreeBadge, or CtaBanner. SectionHeading is the simplest, most reusable heading primitive.

### Styling Tokens (mist palette reference)

- Foreground (heading text): `text-foreground` → `oklch(0.148 0.004 228.8)` (near-black)
- Muted foreground (subtext): `text-muted-foreground` → `oklch(0.56 0.021 213.5)` (grey-blue)
- Background: inherited from parent — no background set on this component

### Project Structure Notes

- Component file: `components/section-heading.tsx`
- This is a shared utility component (`C-17`) used across virtually all pages and section components.
- No page route is created in this story — the component is built in isolation.
- Path alias: `@/*` mapped to `./*` (tsconfig.json).
- Existing files in `components/`: `theme-provider.tsx`. UI primitives in `components/ui/`: `button.tsx`.
- Previously created story files in `_bmad-output/implementation-artifacts/`: stories 1.1 through 1.16.
- Import helper: `import { cn } from "@/lib/utils"` for conditional classnames.

### Dependencies (already installed, do NOT add new ones)

- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css` — `--foreground`, `--muted-foreground`, etc.
- `@/lib/utils` — `cn()` helper for conditional classnames

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.17, SectionHeading]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-17 (used on: All pages)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template uses SectionHeading across sections)]
- [Source: _bmad-output/planning-artifacts/epics.md — Stories 1.7, 1.9-1.15, 1.18 (components that should use SectionHeading internally)]
- [Source: components.json — shadcn config: style radix-vega, base color mist, rsc: true]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette tokens]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-16-free-badge.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6 (1M context)

### Debug Log References
None — clean implementation, no issues encountered.

### Completion Notes List
- Created SectionHeading RSC component with heading, subtext?, alignment? props
- Default alignment is "center", supports "left"
- h2 tag with responsive typography scale: text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight
- Conditional subtext rendering as p with mt-3 text-base md:text-lg text-muted-foreground
- Bottom margin mb-8 md:mb-12 for consistent section spacing
- Uses cn() from @/lib/utils for conditional class composition
- TypeScript strict, ESLint, tsc --noEmit all pass clean

### File List
- components/section-heading.tsx (created)
