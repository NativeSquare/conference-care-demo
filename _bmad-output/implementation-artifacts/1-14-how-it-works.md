# Story 1.14: HowItWorks

Status: ready-for-dev

## Story

As a site visitor on a platform page,
I want to see a numbered step-by-step guide showing how Conference.care works for my profession,
so that I understand the process before signing up and feel confident using the platform.

## Acceptance Criteria

1. **Steps render in order with numbers** — Each step displays its number prominently, along with its title and description, rendered sequentially in a vertical timeline or alternating left/right layout.
2. **Video placeholders visible** — Each step includes a media placeholder block with a centered play icon (`Play` from Lucide), styled as a clickable-looking area ready to embed a real video or animation later.
3. **Tabbed variant works when `tabs` prop provided** — When the `tabs` prop is supplied (instead of `steps`), a tab bar renders above the steps. Clicking a tab switches the displayed step list. The first tab is active by default.
4. **Responsive** — The component adapts gracefully: on mobile the layout stacks vertically (number + text + media below), on desktop it uses an alternating or side-by-side layout with the timeline connector visible.
5. **Scroll-triggered reveal animations** — Steps animate into view (fade-up or slide-in) as the user scrolls, using Intersection Observer. Each step animates independently with staggered timing.

## Tasks / Subtasks

- [ ] Task 1: Create the HowItWorks component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/how-it-works.tsx` with `"use client"` directive (required for Intersection Observer animations and tab interactivity)
  - [ ] 1.2 Define and export `Step` type: `{ number: number; title: string; description: string; mediaPlaceholder?: string }`
  - [ ] 1.3 Define and export `HowItWorksProps` interface with `steps?: Step[]` and `tabs?: { label: string; steps: Step[] }[]`
  - [ ] 1.4 Validate props: render nothing if neither `steps` nor `tabs` is provided; if `tabs` is provided, ignore `steps`
  - [ ] 1.5 Implement the step list renderer as an internal `StepList` sub-component that renders an array of `Step[]`
  - [ ] 1.6 Each step: prominent number badge (circle with number), title, description, and media placeholder block
  - [ ] 1.7 Media placeholder: `aspect-video rounded-xl bg-muted` container with centered Lucide `Play` icon (circle variant) and optional `mediaPlaceholder` text label
  - [ ] 1.8 Vertical timeline connector: a thin vertical line (`border-l-2 border-border`) connecting step number badges on desktop
  - [ ] 1.9 Alternating layout on desktop: odd steps have text-left / media-right, even steps have media-left / text-right. On mobile: always stacked (text then media)
- [ ] Task 2: Implement tabbed variant (AC: #3)
  - [ ] 2.1 When `tabs` prop is provided, render tab buttons above the step list using `useState` for active tab index
  - [ ] 2.2 Tab buttons: styled inline using Tailwind — a row of buttons with active state indicated by `bg-primary text-primary-foreground` and inactive as `bg-muted text-muted-foreground`. Use `rounded-lg` pill-style buttons in a `flex gap-2` container with a `bg-muted/50 p-1 rounded-xl` wrapper for the tab bar
  - [ ] 2.3 Switching tabs replaces the displayed `StepList` with the selected tab's `steps` array
  - [ ] 2.4 First tab is active by default
  - [ ] 2.5 Tab transition: no complex animation needed, a simple content swap is sufficient
- [ ] Task 3: Scroll-triggered reveal animations (AC: #5)
  - [ ] 3.1 Use `useRef` + `useEffect` with `IntersectionObserver` (threshold ~0.15) to detect when each step enters the viewport
  - [ ] 3.2 Each step starts with `opacity-0 translate-y-8` and transitions to `opacity-100 translate-y-0` when observed
  - [ ] 3.3 Stagger animation: apply an incremental `transition-delay` per step (e.g., step index * 100ms, capped at 500ms)
  - [ ] 3.4 Use `transition-all duration-700 ease-out` for smooth reveal
  - [ ] 3.5 Trigger only once per step (`{ once: true }` pattern — unobserve after first intersection)
- [ ] Task 4: Responsive layout (AC: #4)
  - [ ] 4.1 Wrap in `<section>` with consistent section spacing (`py-16 md:py-24`)
  - [ ] 4.2 Inner container: `max-w-5xl mx-auto px-4 md:px-6`
  - [ ] 4.3 Mobile (<768px): single column, each step is number badge + title + description + media stacked vertically, timeline line on the left
  - [ ] 4.4 Desktop (>=768px): alternating two-column grid per step — text on one side, media on the other, with the timeline line and number badge centered between columns
  - [ ] 4.5 Number badge sizing: `w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-lg font-bold`
- [ ] Task 5: Accessibility (AC: #1, #2)
  - [ ] 5.1 Add `role="region"` and `aria-label="How it works"` on the outer `<section>`
  - [ ] 5.2 Each step's number badge: `aria-hidden="true"` (the number is decorative, the step title provides context)
  - [ ] 5.3 Media placeholder: `role="img"` with `aria-label` describing the placeholder (e.g., "Video placeholder: {mediaPlaceholder || step title}")
  - [ ] 5.4 Tab buttons: use `role="tablist"` on the container, `role="tab"` + `aria-selected` on each button, `role="tabpanel"` on the content area
  - [ ] 5.5 Lucide `Play` icon inside media placeholder: `aria-hidden="true"`

## Dev Notes

### Component Architecture

- **File location:** `components/how-it-works.tsx` (root-level `components/` folder, NOT inside `components/ui/`)
- **Client Component:** This component REQUIRES `"use client"` because it uses:
  - `useState` for tab switching
  - `useRef` + `useEffect` + `IntersectionObserver` for scroll-triggered animations
- **No new dependencies.** Use only what is already installed: `lucide-react`, Tailwind utilities.
- **Do NOT install or use shadcn Tabs component.** The tabbed UI here is simple enough (2-3 tabs max) that custom tab buttons with `useState` are more appropriate and avoid adding a new shadcn primitive. Keep it lightweight.

### Props Interface

```typescript
export type Step = {
  number: number
  title: string
  description: string
  mediaPlaceholder?: string
}

export interface HowItWorksProps {
  steps?: Step[]
  tabs?: { label: string; steps: Step[] }[]
}
```

**Prop usage logic:**
- If `tabs` is provided and non-empty, render tabbed view (ignore `steps`)
- If only `steps` is provided, render a single step list (no tabs)
- If neither is provided, render nothing

### Usage Context

This component (`C-14`) is used on platform pages 5-8, each with different step data and potentially different modes:

| Page | Audience | Mode | Steps |
|------|----------|------|-------|
| 5 (GPs) | GP | `steps` prop (no tabs) | 12 steps — coordinator flow: Choose time, Add patients, Choose clinicians, Invite patient, Join conference, Share patient records, Document discussion, Refer patients, Recall patients, Bulk billing consent, Follow-up conferences, View upcoming |
| 6 (Allied Health) | AH | `steps` prop (no tabs) | 10 steps — participant flow: Create profile, Set availability, Get invited, Request conferences, Join conferences, Document contributions, Accept referrals, Bulk billing consent, Receive payment, View upcoming |
| 7 (Specialists) | Specialist | `tabs` prop (tabbed view) | Tab 1 "Coordinating" (GP-like 12 steps), Tab 2 "Participating" (AH-like 10 steps) |
| 8 (Practice Owners) | Practice Owner | Practice-specific flow with profession selector | 10 steps (different from AH): Add clinicians, Sync calendar, Schedule/manage, Oversee, View docs, Review referrals, Track consents, Share resources, Monitor performance |

**Note on Practice Owner (page 8):** The epics describe a "profession selector (GP/AH/Specialist practice)" that shows relevant steps. This is functionally equivalent to the `tabs` prop with 3 tabs (one per practice type). The dev agent should use the `tabs` prop for this variant too — labels would be "GP Practice", "Allied Health Practice", "Specialist Practice".

The `PlatformPage` template (Story 3.1) will import this component and pass audience-specific data via the `PlatformPageConfig.howItWorks` field.

### Layout Pattern — Desktop (alternating)

```
[Section: py-16 md:py-24]
  [Container: max-w-5xl mx-auto px-4]
    [Optional Tab Bar]
      [Tab wrapper: bg-muted/50 p-1 rounded-xl flex gap-2 w-fit mx-auto mb-12]
        [Tab button: px-6 py-2 rounded-lg font-medium text-sm transition-colors]

    [Step List]
      [Step (odd) — grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 items-center]
        [Left: Text block]
          [Title: text-xl font-semibold text-foreground]
          [Description: text-muted-foreground mt-2]
        [Center: Timeline]
          [Number badge: w-12 h-12 rounded-full bg-primary text-primary-foreground]
          [Connector line: h-full border-l-2 border-border mx-auto]
        [Right: Media placeholder]
          [aspect-video rounded-xl bg-muted flex items-center justify-center]
            [Play icon: w-12 h-12 text-muted-foreground/50]

      [Step (even) — same grid but content swapped]
        [Left: Media placeholder]
        [Center: Timeline]
        [Right: Text block]
```

### Layout Pattern — Mobile (stacked)

```
[Step — flex gap-4]
  [Left: Timeline column]
    [Number badge: w-10 h-10 rounded-full bg-primary text-primary-foreground]
    [Connector line: flex-1 border-l-2 border-border mx-auto]
  [Right: Content column]
    [Title: text-lg font-semibold]
    [Description: text-sm text-muted-foreground mt-1]
    [Media placeholder: aspect-video rounded-lg bg-muted mt-4 mb-8]
```

### Scroll Animation Implementation

```typescript
"use client"

import { useRef, useEffect, useState } from "react"

// Inside the StepList or main component:
const stepRefs = useRef<(HTMLDivElement | null)[]>([])
const [visible, setVisible] = useState<Set<number>>(new Set())

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = Number(entry.target.dataset.stepIndex)
          setVisible((prev) => new Set(prev).add(index))
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 }
  )
  stepRefs.current.forEach((ref) => ref && observer.observe(ref))
  return () => observer.disconnect()
}, [steps]) // re-observe when steps change (tab switch)
```

Apply to each step container:
```tsx
<div
  ref={(el) => { stepRefs.current[index] = el }}
  data-step-index={index}
  className={cn(
    "transition-all duration-700 ease-out",
    visible.has(index)
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-8"
  )}
  style={{ transitionDelay: `${Math.min(index * 100, 500)}ms` }}
>
```

**Important:** When tabs switch, reset the `visible` set to empty and re-run the observer so steps animate in again for the new tab content.

### Tab Implementation

Do NOT use shadcn Tabs. Use simple `useState<number>(0)`:

```tsx
const [activeTab, setActiveTab] = useState(0)
const currentSteps = tabs ? tabs[activeTab].steps : steps
```

Tab bar markup:
```tsx
{tabs && (
  <div className="flex justify-center mb-12">
    <div className="bg-muted/50 p-1 rounded-xl flex gap-1">
      {tabs.map((tab, i) => (
        <button
          key={tab.label}
          role="tab"
          aria-selected={i === activeTab}
          onClick={() => setActiveTab(i)}
          className={cn(
            "px-6 py-2.5 rounded-lg text-sm font-medium transition-colors",
            i === activeTab
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  </div>
)}
```

### Styling Tokens (mist palette)

- Number badge: `bg-primary text-primary-foreground` (oklch(0.52 0.105 223.128) / near-white)
- Timeline connector: `border-border` (oklch(0.925 0.005 214.3))
- Step title: `text-foreground font-semibold`
- Step description: `text-muted-foreground`
- Media placeholder background: `bg-muted` (oklch(0.963 0.002 197.1))
- Play icon: `text-muted-foreground/50`
- Active tab: `bg-primary text-primary-foreground shadow-sm`
- Inactive tab: `text-muted-foreground hover:text-foreground`
- Tab bar wrapper: `bg-muted/50 rounded-xl`
- Section background: inherits from page (`bg-background`)

### Key Differences from Other Components

| Aspect | This Component (C-14) | Similar Components |
|---|---|---|
| Directive | `"use client"` (state + observer) | Most section components are Server Components |
| Layout | Alternating left/right timeline | `IntegrationsGrid` = static grid, `IpadSection` = two-column |
| Animation | Scroll-triggered IntersectionObserver | `StatRow` (C-05) also uses IntersectionObserver for count-up |
| Interactivity | Tab switching + scroll reveal | `FaqAccordion` has expand/collapse |

If `StatRow` (Story 1.5) already implements IntersectionObserver for count-up animation, reference its pattern for consistency. But do NOT import from it — keep the observer logic self-contained in this component.

### Project Structure Notes

- Component file: `components/how-it-works.tsx`
- This is a shared component (`C-14`) used on pages: GPs (5), Allied Health (6), Specialists (7), Practice Owners (8)
- No page route is created in this story — the component is built in isolation
- The project uses `@/*` path alias mapped to `./*` (see `tsconfig.json`)
- Existing components in `components/`: `theme-provider.tsx`, plus previously built shared components (stories 1.1-1.12): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider`, `ComplianceSection`, `ClinicalSupportTeam`, `IpadSection`, `IntegrationsGrid`
- UI primitives in `components/ui/`: `button.tsx` (shadcn)

### Dependencies (already installed, do NOT add new ones)

- `react` ^19.2.4 — `useState`, `useRef`, `useEffect`
- `lucide-react` ^1.8.0 — `Play` (or `PlayCircle`), `CirclePlay`
- `@/lib/utils` — `cn()` helper for conditional classnames
- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css`

### What NOT To Do

- Do NOT add `shadcn` Tabs component — use simple `useState` for tab switching
- Do NOT install any new npm packages
- Do NOT create files in `components/ui/` — that directory is for shadcn primitives only
- Do NOT create a page route — this story is component-only, built in isolation
- Do NOT use a carousel/slider library for step navigation
- Do NOT use `framer-motion` or any animation library — use CSS transitions + IntersectionObserver
- Do NOT hardcode step data inside the component — all data comes via props

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.14, HowItWorks]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-14 (used on pages 5, 6, 7, 8)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template, howItWorks is section #7)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.2 (GP: 12 steps, coordinator flow)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.3 (AH: 10 steps, participant flow)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.4 (Specialist: TABBED — Coordinating + Participating)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.5 (Practice Owner: profession selector with 3 tabs)]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-12-integrations-grid.md — Previous story patterns and conventions]
- [Source: _bmad-output/implementation-artifacts/1-11-ipad-section.md — Layout pattern reference]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
