# Story 1.18: BenefitCards

Status: done

## Story

As a visitor on a platform, provider, or patient page,
I want to see a visually clear grid of benefit/feature cards with icons, titles, and descriptions,
so that I can quickly scan and understand the key advantages of Conference.care.

## Acceptance Criteria

1. **Cards render in grid** — The `cards` array is rendered as a CSS grid of shadcn `Card` components. Each card displays a Lucide icon, a title, and a description with clear visual hierarchy.
2. **Responsive column count** — The grid adapts responsively: 1 column on mobile (< 640px), 2 columns on tablet (640-1024px), and the value of the `columns` prop (2, 3, or 4) on desktop (> 1024px). Defaults to 3 columns when `columns` is not provided.
3. **Icons display correctly** — Each card's Lucide icon renders at a consistent size (`size={24}` or `className="size-6"`), uses `text-primary` color, and has `aria-hidden="true"` since the title provides the semantic meaning.
4. **Accessible** — Each card uses semantic HTML. The outer wrapper is a `<section>` with `role="region"` and `aria-label`. Card titles use appropriate heading level or bold text for visual hierarchy.
5. **Consistent with site design** — Cards use the mist palette tokens (`--card`, `--card-foreground`, `--border`, `--primary`) and match the spacing/typography conventions established in previous components.

## Tasks / Subtasks

- [ ] Task 1: Install shadcn Card component (AC: #1)
  - [ ] 1.1 Run `npx shadcn@latest add card` to install the Card primitive into `components/ui/card.tsx`
  - [ ] 1.2 Verify `card.tsx` is created in `components/ui/` with `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent` exports
- [ ] Task 2: Create the BenefitCards component (AC: #1, #2, #3, #4, #5)
  - [ ] 2.1 Create file `components/benefit-cards.tsx` as a React Server Component (no `"use client"` — purely presentational, no state or interactivity)
  - [ ] 2.2 Define and export `BenefitCardsProps` TypeScript interface:
    ```typescript
    import type { LucideIcon } from "lucide-react"

    interface BenefitCard {
      icon: LucideIcon
      title: string
      description: string
    }

    interface BenefitCardsProps {
      cards: BenefitCard[]
      columns?: 2 | 3 | 4
    }
    ```
  - [ ] 2.3 Render outer `<section>` with `role="region"` and `aria-label="Benefits"`
  - [ ] 2.4 Render a responsive CSS grid using Tailwind classes: `grid grid-cols-1 sm:grid-cols-2` as the base, then apply the desktop column count dynamically based on `columns` prop (default 3). Use a mapping object for the `lg:` breakpoint class:
    ```typescript
    const colsMap = {
      2: "lg:grid-cols-2",
      3: "lg:grid-cols-3",
      4: "lg:grid-cols-4",
    } as const
    ```
  - [ ] 2.5 Each grid item renders a shadcn `Card` with:
    - `CardHeader`: Lucide icon (`size={24}`, `className="text-primary"`, `aria-hidden="true"`) followed by `CardTitle` with the card title (use `<h3>` element via `asChild` or default)
    - `CardContent`: `CardDescription` or `<p>` with the description text in `text-muted-foreground`
  - [ ] 2.6 Add `gap-4 md:gap-6` between grid items
  - [ ] 2.7 Handle edge case: empty `cards` array renders nothing (return `null`)
- [ ] Task 3: Section wrapper and spacing (AC: #5)
  - [ ] 3.1 Inner container: `max-w-6xl mx-auto px-4 md:px-6` (wider container since grid needs horizontal space)
  - [ ] 3.2 Section padding: `py-16 md:py-24` consistent with other section components
- [ ] Task 4: Responsive and visual polish (AC: #2, #5)
  - [ ] 4.1 Verify grid collapses correctly: 1 col mobile, 2 col tablet, N col desktop
  - [ ] 4.2 Cards should have equal height within each row (CSS grid handles this naturally)
  - [ ] 4.3 Icon placement: above or left of title in `CardHeader`, with `mb-2` or `space-y-2` spacing
  - [ ] 4.4 Ensure consistent card padding via shadcn Card defaults (typically `p-6`)

## Dev Notes

### Component Architecture

- **File location:** `components/benefit-cards.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** No `"use client"` directive needed. This is purely presentational — no state, effects, or event handlers. The `icon` prop is a Lucide component reference (e.g., `Heart`, `Stethoscope`), which RSC can render since Lucide icons are stateless SVG components.
- **Dependency on shadcn Card:** The epics explicitly require "Use shadcn `Card` component as base." The Card component is NOT yet installed — Task 1 installs it via `npx shadcn@latest add card`.

### Props Interface

```typescript
import type { LucideIcon } from "lucide-react"

interface BenefitCard {
  icon: LucideIcon
  title: string
  description: string
}

interface BenefitCardsProps {
  cards: BenefitCard[]
  columns?: 2 | 3 | 4
}
```

The `icon` prop accepts a Lucide icon component type (e.g., `Heart`, `Brain`, `Users`), NOT a string. The parent page imports specific Lucide icons and passes them as component references.

### Usage Context

This component (`C-18`) is used in multiple contexts across the site:

**1. Platform pages 5-8 (Stories 3.2-3.5)** — "Basic info recap" benefits section at position 4 in the `PlatformPage` template. Typical cards (GP page example):
- "Improve patient outcomes" (icon: e.g., `HeartPulse`)
- "Boost patient adherence" (icon: e.g., `ShieldCheck`)
- "Generate more effective care plans" (icon: e.g., `ClipboardList`)
- "Access specialist advice faster" (icon: e.g., `Stethoscope`)
- "Build referral network" (icon: e.g., `Network`)
- "Increase your billings" (icon: e.g., `DollarSign`)

6 cards = use `columns={3}` (3x2 grid) or `columns={2}` (2x3 grid).

**2. Provider page (Story 4.1, section 4)** — "How you might utilise case conferencing" cards:
- Treatment planning, Clinical roadblocks, Outside scope input, etc.

**3. Provider page (Story 4.1, section 6)** — "Benefits of case conferencing" split into 3 sub-groups:
- Patient benefits (separate BenefitCards instance)
- Practitioner benefits (separate BenefitCards instance)
- Practice benefits (separate BenefitCards instance)

Each sub-group likely uses `columns={2}` or `columns={3}` depending on the number of cards.

**4. Patient page (Story 4.3, section 5)** — "How can a case conference benefit me" benefits list.

The `PlatformPage` template (Story 3.1) imports this component via `PlatformPageConfig.benefits`. The Provider and Patient pages import it directly.

### Dynamic Column Class Strategy

Tailwind CSS purges unused classes at build time. Since the column class is dynamic (`lg:grid-cols-2`, `lg:grid-cols-3`, `lg:grid-cols-4`), all three variants MUST appear as complete strings in the source code — do NOT use string interpolation like `` `lg:grid-cols-${columns}` `` as Tailwind will not detect them. Use a static mapping object:

```typescript
const colsMap = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
} as const
```

Then apply: `cn("grid grid-cols-1 sm:grid-cols-2", colsMap[columns ?? 3], "gap-4 md:gap-6")`

### shadcn Card Installation

The Card component must be installed before implementation. Run:
```bash
npx shadcn@latest add card
```

This creates `components/ui/card.tsx` with exports: `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`. Import from `@/components/ui/card`.

The Card component uses the `--card` and `--card-foreground` CSS variables from the mist palette:
- `--card`: `oklch(1 0 0)` (white) in light mode
- `--card-foreground`: `oklch(0.148 0.004 228.8)` (near-black) in light mode
- Default styling includes `rounded-lg border border-border shadow-sm`

### Recommended Implementation

```typescript
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

const colsMap = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
} as const

interface BenefitCard {
  icon: LucideIcon
  title: string
  description: string
}

interface BenefitCardsProps {
  cards: BenefitCard[]
  columns?: 2 | 3 | 4
}

export function BenefitCards({ cards, columns = 3 }: BenefitCardsProps) {
  if (cards.length === 0) return null

  return (
    <section role="region" aria-label="Benefits" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className={cn("grid grid-cols-1 sm:grid-cols-2", colsMap[columns], "gap-4 md:gap-6")}>
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Card key={card.title}>
                <CardHeader>
                  <Icon size={24} className="text-primary" aria-hidden="true" />
                  <CardTitle>{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
```

### Key Differences from Other Components

| Aspect | FreeBadge (C-16) | BenefitCards (C-18) |
|---|---|---|
| Layout | Single banner | Multi-card grid |
| Content | Heading + subtext | Icon + title + description per card |
| shadcn deps | None | Card |
| Props complexity | 2 strings | Array of objects + column config |
| Interactivity | None | None |

### Styling Tokens (mist palette)

- Card bg: `bg-card` -> `oklch(1 0 0)` (white)
- Card text: `text-card-foreground` -> `oklch(0.148 0.004 228.8)` (near-black)
- Icon color: `text-primary` -> `oklch(0.52 0.105 223.128)` (blue-teal)
- Description: `text-muted-foreground` -> `oklch(0.56 0.021 213.5)` (grey-blue)
- Border: `border-border` -> `oklch(0.925 0.005 214.3)` (subtle grey-blue)
- Section bg: `bg-background` -> `oklch(1 0 0)` (white)
- Section spacing: `py-16 md:py-24`
- Container: `max-w-6xl mx-auto px-4 md:px-6`

### Project Structure Notes

- Component file: `components/benefit-cards.tsx`
- New shadcn primitive: `components/ui/card.tsx` (must be installed in Task 1)
- This is a shared component (`C-18`) used on pages: Providers (3), Patients (4), GPs (5), Allied Health (6), Specialists (7), Practice Owners (8).
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing components in `components/`: `theme-provider.tsx`. UI components in `components/ui/`: `button.tsx`.
- Previously built shared components (stories 1.1-1.16): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider`, `ComplianceSection`, `ClinicalSupportTeam`, `IpadSection`, `IntegrationsGrid`, `ComparisonTable`, `HowItWorks`, `RevenueCalculator`, `FreeBadge` — all in `components/`.

### Dependencies

- **To install:** shadcn `Card` component via `npx shadcn@latest add card` (Task 1)
- **Already installed, do NOT add:**
  - `lucide-react` (`^1.8.0`) — for all Lucide icons
  - `@/lib/utils` — `cn()` helper for conditional classnames
  - Tailwind CSS 4 (`^4.2.1`) — all styling via utility classes
  - shadcn style tokens from `globals.css`

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.18, BenefitCards]
- [Source: _bmad-output/planning-artifacts/epics.md -- Component Inventory, C-18]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 3.1 (PlatformPage template, benefits at position 4)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Stories 3.2-3.5 (audience-specific benefit card content)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 4.1 sections 4 and 6 (Provider page uses BenefitCards)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 4.3 section 5 (Patient page uses BenefitCards)]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette tokens]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json -- @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-16-free-badge.md -- Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used
Claude Opus 4.6 (1M context)

### Debug Log References
None — clean implementation, no issues encountered.

### Completion Notes List
- Created BenefitCards RSC component with cards[] and columns? props
- shadcn Card was already installed (components/ui/card.tsx) — no installation needed
- Static colsMap for Tailwind-safe dynamic column classes (lg:grid-cols-2/3/4)
- Responsive grid: 1 col mobile, 2 col tablet (sm:), N col desktop (lg:)
- Each card renders Lucide icon (size=24, text-primary, aria-hidden), CardTitle, and description in text-muted-foreground
- Empty cards array returns null
- Section wrapper with role="region" aria-label="Benefits", py-16 md:py-24
- Container: max-w-6xl mx-auto px-4 md:px-6
- Exported BenefitCard and BenefitCardsProps interfaces
- TypeScript strict, ESLint, tsc --noEmit all pass clean

### File List
- components/benefit-cards.tsx (created)
