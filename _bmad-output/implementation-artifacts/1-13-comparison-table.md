# Story 1.13: ComparisonTable

Status: ready-for-dev

## Story

As a healthcare practitioner visiting a platform or provider page,
I want to see a clear side-by-side comparison of standard case conferencing pain points versus Conference.care solutions,
so that I can immediately understand the value of adopting the platform.

## Acceptance Criteria

1. **Clear visual distinction between columns** — The left "Standard" column uses muted/negative styling (e.g., muted background, `X` icon, subdued text) while the right "Conference.care" column uses positive/highlighted styling (e.g., primary-tinted background, checkmark icon, emphasized text).
2. **Responsive: scrollable or stacked on mobile** — On mobile screens (< 640px), rows stack vertically (pain point on top, solution below) with clear labels. On tablet+ the two-column table layout is used. Alternatively, a horizontally scrollable table is acceptable if stacking is not chosen.
3. **Accepts variable number of rows** — The component renders any number of rows from the `rows` prop array, including edge cases (0 rows = render nothing or heading only).
4. **Check/cross icons for boolean comparisons** — Each row displays a `X` (Lucide `X` or `XCircle`) icon in the left column and a checkmark (Lucide `Check` or `CheckCircle`) icon in the right column to reinforce the negative/positive contrast.
5. **Optional tag support** — Rows or the right column can optionally display a tag/badge (e.g., "Medicare requirement") for use on the providers page "Ensuring compliance" section.

## Tasks / Subtasks

- [ ] Task 1: Create the ComparisonTable component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/comparison-table.tsx` as a React Server Component (no `"use client"` — purely presentational, no state or interactivity)
  - [ ] 1.2 Define and export `ComparisonTableProps` TypeScript interface:
    ```typescript
    interface ComparisonTableRow {
      feature: string
      standard: string
      conferencecare: string
    }

    interface ComparisonTableProps {
      rows: ComparisonTableRow[]
      heading?: string
      subtext?: string
      tag?: string // optional badge text for the right column header (e.g., "Medicare requirement")
    }
    ```
  - [ ] 1.3 Render optional heading using `<h2>` with consistent typography (`text-3xl md:text-4xl font-bold tracking-tight text-foreground`) and optional subtext in `text-muted-foreground`
  - [ ] 1.4 Render a two-column comparison layout (desktop):
    - Left column header: "Standard" (or "Current Approach") with `X` icon, muted styling
    - Right column header: "Conference.care" with `Check` icon, primary/positive styling
    - Optional `tag` badge rendered next to or below the right column header using `<span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">` or similar shadcn Badge pattern
  - [ ] 1.5 Each row renders:
    - Hidden `feature` label row or visual separator (only visible on mobile for context, optional)
    - Left cell: `XCircle` icon (Lucide, `text-destructive` or `text-muted-foreground`) + standard text in muted color
    - Right cell: `CheckCircle` icon (Lucide, `text-primary` or green accent) + conferencecare text in foreground color with slightly bolder weight
  - [ ] 1.6 Handle edge case: empty `rows` array renders nothing (no heading, no table)
- [ ] Task 2: Mobile responsive layout (AC: #2)
  - [ ] 2.1 Desktop (md+): render as a two-column grid or HTML table with columns side by side
  - [ ] 2.2 Mobile (< md): stack each row vertically — pain point block on top (with "Standard" label), solution block below (with "Conference.care" label), separated by spacing or a subtle divider between row groups
  - [ ] 2.3 Add horizontal overflow scrolling as fallback: `overflow-x-auto` on the table wrapper so content never overflows the viewport
- [ ] Task 3: Styling and visual polish (AC: #1, #4)
  - [ ] 3.1 Left column cells: `bg-muted/50` or `bg-destructive/5` background, `text-muted-foreground`, icon in `text-destructive` or `text-muted-foreground`
  - [ ] 3.2 Right column cells: `bg-primary/5` or `bg-accent` background, `text-foreground`, icon in `text-primary`
  - [ ] 3.3 Alternating row backgrounds optional for readability
  - [ ] 3.4 Rounded corners on the outer container: `rounded-lg border border-border overflow-hidden`
  - [ ] 3.5 Cell padding: `p-4 md:p-5` for comfortable reading
- [ ] Task 4: Section wrapper and spacing (AC: #1)
  - [ ] 4.1 Wrap in `<section>` with `py-16 md:py-24` consistent section spacing
  - [ ] 4.2 Inner container: `max-w-4xl mx-auto px-4 md:px-6` (narrower max-width than full-width sections since table content is text-heavy)
  - [ ] 4.3 Add `role="region"` and `aria-label` derived from heading on the outer `<section>`
- [ ] Task 5: Accessibility (AC: #1, #4)
  - [ ] 5.1 Use semantic HTML: `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` for the desktop layout (preferred over div grid for accessibility)
  - [ ] 5.2 Icons must have `aria-hidden="true"` since they are decorative (the text conveys the meaning)
  - [ ] 5.3 Ensure sufficient color contrast between text and background in both columns

## Dev Notes

### Component Architecture

- **File location:** `components/comparison-table.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** No `"use client"` directive needed. This is purely presentational — no state, effects, or event handlers.
- **No external dependencies needed.** Uses only Lucide icons (already installed: `lucide-react@^1.8.0`) and Tailwind utilities.

### Props Interface

```typescript
interface ComparisonTableRow {
  feature: string
  standard: string
  conferencecare: string
}

interface ComparisonTableProps {
  rows: ComparisonTableRow[]
  heading?: string
  subtext?: string
  tag?: string
}
```

### Usage Context

This component (`C-13`) is used in two distinct contexts:

**1. Platform pages 5-8 (Stories 3.2-3.5)** — "Standard vs Conference.care" comparison with GP/AH/Specialist/Practice Owner specific rows. Example rows for GP page:
- "Difficulty coordinating clinician schedules" vs "View real-time availability of clinicians and one click invites"
- "Complex MBS compliance requirements" vs "Built-in tools ensure correct item numbers claimed and full compliance"
- "Cumbersome documentation" vs "Docs completed collaboratively and with AI assistance"
- "Difficulty involving patient in process" vs "Automatic consent process, patient recall SMS, and meeting summaries. No attendance required."
- "Meeting in person, choosing an office, commuting" vs "Secure online conferences from anywhere"
- "Choppy internet connections, lag, poor quality" vs "Free iPads provided with cellular data and HD audio/video"

**2. Providers page — "Ensuring compliance" section (Story 4.1, section 16)** — Medicare requirements vs platform features. In this usage, the right column should display green-tinted boxes with a "Medicare requirement" tag badge. The `tag` prop enables this variant.

The `PlatformPage` template (Story 3.1) will import this component via `PlatformPageConfig.comparison`. The Providers page (Story 4.1) will import it directly.

### Recommended Implementation Approach

Use a semantic HTML `<table>` for the desktop view. This provides the best accessibility and the simplest responsive pattern via `overflow-x-auto`. For mobile, use CSS to transform the table into a stacked card layout using `@media` or Tailwind responsive utilities.

**Desktop layout approach (md+):**
```
<table className="w-full">
  <thead>
    <tr>
      <th>Standard</th>
      <th>Conference.care</th>
    </tr>
  </thead>
  <tbody>
    {rows.map(row => (
      <tr>
        <td>[X icon] {row.standard}</td>
        <td>[Check icon] {row.conferencecare}</td>
      </tr>
    ))}
  </tbody>
</table>
```

**Mobile stacked approach (< md):**
Use `hidden md:table-cell` / `md:hidden` toggling, or render two separate layouts (table for desktop, div cards for mobile) and toggle visibility with `hidden md:block` / `md:hidden`. The mobile version renders each row as a card with the pain point and solution stacked vertically.

### The `feature` Field

The `feature` field in each row acts as a semantic label/category for the comparison pair. It is NOT necessarily displayed prominently in the desktop table (since the left/right text is self-explanatory), but it IS useful for:
- Mobile stacked view: as a row label/heading above each card
- Accessibility: as additional context
- Data organization: for page-level content management

### Styling Tokens (mist palette)

- Left column (negative): `bg-muted/50` background, `text-muted-foreground` text, icons in `text-destructive` (`oklch(0.577 0.245 27.325)` — reddish)
- Right column (positive): `bg-primary/5` background, `text-foreground` text, icons in `text-primary` (`oklch(0.52 0.105 223.128)` — blue-teal)
- Border: `border-border` (`oklch(0.925 0.005 214.3)`)
- Tag badge: `bg-primary/10 text-primary text-xs font-medium rounded-full px-2.5 py-0.5`
- Header cells: `text-sm font-semibold uppercase tracking-wider`
- Section spacing: `py-16 md:py-24`
- Container: `max-w-4xl mx-auto px-4 md:px-6`

### Icons

Import from `lucide-react` (already installed at `^1.8.0`):
```typescript
import { CheckCircle, XCircle } from "lucide-react"
```

Use `size={20}` or `className="size-5"` for consistent icon sizing within table cells. Add `aria-hidden="true"` since icons are decorative.

### Do NOT Use shadcn Table Component

While the epics mention "Use shadcn `Table` or custom styled table", the shadcn `Table` component is NOT currently installed (only `button.tsx` exists in `components/ui/`). Do NOT install shadcn Table for this — a custom semantic HTML table with Tailwind utilities is simpler, lighter, and gives full control over the negative/positive styling. Installing shadcn Table would add unnecessary abstraction for this specific use case.

### Key Differences from Other Components

| Aspect | IntegrationsGrid (C-12) | ComparisonTable (C-13) |
|---|---|---|
| Layout | CSS Grid of images | HTML table / stacked cards |
| Content | Logo images | Text comparisons |
| Styling | Uniform card cells | Asymmetric negative/positive |
| Interactivity | None | None |
| Icons | None | Lucide Check/X |

### Project Structure Notes

- Component file: `components/comparison-table.tsx`
- This is a shared component (`C-13`) used on pages: GPs (5), Allied Health (6), Specialists (7), Practice Owners (8), and Providers page (3).
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing components in `components/`: `theme-provider.tsx`. UI components in `components/ui/`: `button.tsx`.
- Previously built shared components (stories 1.1-1.12): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider`, `ComplianceSection`, `ClinicalSupportTeam`, `IpadSection`, `IntegrationsGrid` — all in `components/`.

### Dependencies (already installed, do NOT add new ones)

- `lucide-react` (`^1.8.0`) — for `CheckCircle` and `XCircle` icons
- `@/lib/utils` — `cn()` helper for conditional classnames (optional)
- Tailwind CSS 4 (`^4.2.1`) — all styling via utility classes
- shadcn style tokens from `globals.css` — `--border`, `--card`, `--foreground`, `--muted-foreground`, `--primary`, `--destructive`, etc.

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.13, ComparisonTable]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-13]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template includes comparison)]
- [Source: _bmad-output/planning-artifacts/epics.md — Stories 3.2-3.5 (audience-specific comparison rows)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 4.1 section 16 (Ensuring compliance reuses C-13 with Medicare tags)]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette tokens]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-12-integrations-grid.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
