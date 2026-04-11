# Story 1.15: RevenueCalculator

Status: ready-for-dev

## Story

As a healthcare practitioner or practice owner visiting a platform page,
I want to interactively calculate my potential case conferencing revenue using sliders and a profession dropdown,
so that I can see the financial benefit of joining Conference.care compared to my standard billing.

## Acceptance Criteria

1. **Slider(s) update calculation in real time** — Moving the "hours per week" slider (range 1-10) instantly recalculates and displays weekly and annual revenue figures without page reload. For the practice-owner variant, the "number of clinicians" slider also updates calculations in real time.
2. **Bar chart renders and updates dynamically** — A bar chart visually compares standard hourly rate revenue vs case conferencing rate revenue. Bars animate/update when slider values or profession selection changes.
3. **Profession dropdown filters data** — A dropdown lists all professions from the `professions` prop. Selecting a profession updates the hourly rate, CC rate, bar chart, and revenue calculations immediately.
4. **Practice owner variant has clinician count slider + profession tabs** — When `variant="practice-owner"`, the component renders tabs (GP / Allied Health / Specialist) to toggle profession context, plus an additional "number of clinicians" slider. Formula: `clinicians x hours x rate x 48 weeks`.
5. **Responsive** — The component renders correctly on mobile (stacked layout: controls above chart), tablet, and desktop (side-by-side or natural flow). Touch-friendly sliders on mobile.
6. **Disclaimer displayed** — The text "Assuming three 20-minute case conferences billed under MBS item X per hour and 48 working weeks per year" is displayed below the calculator in muted text.
7. **Revenue display shows weekly + annual** — Both weekly and annual revenue figures are prominently displayed and update live as inputs change.

## Tasks / Subtasks

- [ ] Task 1: Install required shadcn components (AC: #1, #2, #3, #4)
  - [ ] 1.1 Run `pnpm dlx shadcn@latest add slider` to install the shadcn Slider component (Radix UI primitive)
  - [ ] 1.2 Run `pnpm dlx shadcn@latest add select` to install the shadcn Select component for the profession dropdown
  - [ ] 1.3 Run `pnpm dlx shadcn@latest add tabs` to install the shadcn Tabs component for the practice-owner variant
  - [ ] 1.4 Run `pnpm dlx shadcn@latest add card` to install the shadcn Card component for the revenue display container
- [ ] Task 2: Create the RevenueCalculator component (AC: #1, #2, #3, #4, #5, #6, #7)
  - [ ] 2.1 Create file `components/revenue-calculator.tsx` with `"use client"` directive (this component has interactive state: sliders, dropdown, tabs, live calculations)
  - [ ] 2.2 Define and export `RevenueCalculatorProps` TypeScript interface:
    ```typescript
    interface Profession {
      label: string
      hourlyRate: number
      ccRate: number
    }
    interface RevenueCalculatorProps {
      variant: "gp" | "allied-health" | "specialist" | "practice-owner"
      professions: Profession[]
    }
    ```
  - [ ] 2.3 Implement component state with `useState`:
    - `selectedProfession: Profession` (default: first item in `professions` array)
    - `hoursPerWeek: number` (default: 5, range 1-10)
    - `clinicianCount: number` (default: 1, range 1-20, only for practice-owner variant)
    - `activeTab: "gp" | "allied-health" | "specialist"` (only for practice-owner variant, default: "gp")
  - [ ] 2.4 Implement the profession dropdown using shadcn `Select` component — maps over `professions` prop, displays `label`, on change updates `selectedProfession` state
  - [ ] 2.5 Implement the "Hours per week" slider using shadcn `Slider` component — range `[1, 10]`, step `1`, displays current value label
  - [ ] 2.6 Conditionally render "Number of clinicians" slider when `variant === "practice-owner"` — range `[1, 20]`, step `1`, displays current value label
  - [ ] 2.7 Conditionally render tabs (GP / Allied Health / Specialist) when `variant === "practice-owner"` using shadcn `Tabs` component — on tab change, the parent must pass different `professions` data or the component filters internally
  - [ ] 2.8 Implement revenue calculation logic:
    - Standard revenue: `hourlyRate x hoursPerWeek` (weekly), `x 48` (annual)
    - CC revenue: `ccRate x hoursPerWeek` (weekly), `x 48` (annual)
    - Practice owner: multiply both by `clinicianCount`
  - [ ] 2.9 Implement revenue display: two prominent number displays showing weekly and annual revenue, formatted as AUD currency (`Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' })`)
  - [ ] 2.10 Implement the bar chart (see Task 3)
  - [ ] 2.11 Render disclaimer text below the chart in `text-sm text-muted-foreground`
- [ ] Task 3: Build the bar chart (AC: #2)
  - [ ] 3.1 Build a custom CSS bar chart — do NOT install any charting library (recharts, chart.js, etc.). Use plain `div` elements with dynamic `height` or `width` percentages and Tailwind classes. This keeps the bundle small and avoids unnecessary dependencies.
  - [ ] 3.2 Bar chart layout: vertical bars side-by-side. For "gp" variant: 4 bars (CC rate vs bulk billing, mixed billing, private billing). For "allied-health" variant: 2 bars (CC rate vs standard rate per selected discipline). For "specialist" variant: 2 bars (CC rate vs standard consult rate). For "practice-owner" variant: follows the active tab's bar pattern.
  - [ ] 3.3 Each bar: a `div` with `bg-primary` (CC rate bar, highlighted) or `bg-muted` / `bg-chart-2` (standard rate bars), `rounded-t-md`, dynamic height calculated as percentage of max value, `transition-all duration-300` for smooth animation on value changes
  - [ ] 3.4 Bar labels: profession/rate type below each bar, dollar amount above each bar
  - [ ] 3.5 Y-axis: optional subtle grid lines or just rely on bar height contrast. Keep it minimal.
  - [ ] 3.6 Chart container: fixed height (`h-64 md:h-80`), flex row with items-end for bottom-aligned bars, gap between bars (`gap-3 md:gap-6`)
  - [ ] 3.7 Use the mist palette chart tokens for bar colors: `--chart-1` through `--chart-5` for differentiation, `--primary` for the CC rate bar to make it visually prominent
- [ ] Task 4: Responsive layout (AC: #5)
  - [ ] 4.1 Wrap in `<section>` with consistent section spacing `py-16 md:py-24`
  - [ ] 4.2 Inner container: `max-w-4xl mx-auto px-4 md:px-6`
  - [ ] 4.3 Desktop layout: controls (dropdown + sliders) on the left, chart + revenue display on the right — use `grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12`
  - [ ] 4.4 Mobile layout: controls stacked above, then revenue numbers, then chart below
  - [ ] 4.5 Ensure sliders have adequate touch targets on mobile (shadcn Slider thumb is already accessible, but verify min-height 44px touch area)
  - [ ] 4.6 Revenue numbers: use shadcn `Card` component as container, with large bold text for amounts (`text-3xl md:text-4xl font-bold text-primary`)
- [ ] Task 5: Accessibility (AC: #1, #3)
  - [ ] 5.1 Add `aria-label` on sliders describing their purpose (e.g., "Hours per week", "Number of clinicians")
  - [ ] 5.2 Add `aria-live="polite"` on the revenue display region so screen readers announce updated values
  - [ ] 5.3 Ensure the profession Select has an accessible label
  - [ ] 5.4 Bar chart bars should have `role="img"` with `aria-label` describing the value (e.g., "Case conferencing rate: $450 per hour")
  - [ ] 5.5 Add `role="region"` and `aria-label="Revenue calculator"` on the outer `<section>`

## Dev Notes

### Component Architecture

- **File location:** `components/revenue-calculator.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Client Component:** This component MUST use `"use client"` directive — it has interactive state (sliders, dropdown, live calculations, tabs). This is the first client component among the shared components.
- **No external charting library.** Build bar chart with plain divs + Tailwind. The project has zero charting dependencies and adding one (recharts is ~45KB gzipped) is not justified for simple bar comparisons. Use CSS transitions for smooth bar height changes.

### Props Interface

```typescript
interface Profession {
  label: string
  hourlyRate: number  // standard billing rate in AUD per hour
  ccRate: number      // case conferencing rate in AUD per hour
}

interface RevenueCalculatorProps {
  variant: "gp" | "allied-health" | "specialist" | "practice-owner"
  professions: Profession[]
}
```

### Revenue Calculation Formulas

```
weeklyStandard = selectedProfession.hourlyRate * hoursPerWeek
annualStandard = weeklyStandard * 48

weeklyCC = selectedProfession.ccRate * hoursPerWeek
annualCC = weeklyCC * 48

// Practice owner variant:
weeklyStandard = selectedProfession.hourlyRate * hoursPerWeek * clinicianCount
annualStandard = weeklyStandard * 48
weeklyCC = selectedProfession.ccRate * hoursPerWeek * clinicianCount
annualCC = weeklyCC * 48
```

The `48` constant (working weeks per year) is referenced in the disclaimer. Define it as a named constant: `const WORKING_WEEKS_PER_YEAR = 48`.

### Bar Chart Variant Behavior

| Variant | Bars displayed |
|---|---|
| `gp` | 4 bars: CC rate, Bulk billing, Mixed billing, Private billing — requires `professions` entries with these sub-rates OR the component can derive them from mock multipliers if only `hourlyRate` + `ccRate` are given |
| `allied-health` | 2 bars: CC rate vs Standard rate for selected discipline |
| `specialist` | 2 bars: CC rate vs Standard consult rate |
| `practice-owner` | Follows active tab pattern (GP/AH/Specialist) |

**Important:** The GP variant expects 4 bars per the epics doc. Since the `professions` prop only has `hourlyRate` and `ccRate`, handle GP bars by either:
- Expecting GP professions data to include multiple entries (one per billing type: bulk, mixed, private) — recommended approach
- OR adding an optional `billingRates?: { label: string; rate: number }[]` field to the Profession type for GP-specific sub-rates

Recommended: keep the props simple and let the parent component pass GP-specific profession entries like `{ label: "Bulk Billing", hourlyRate: X, ccRate: Y }`.

### Practice Owner Tabs

For the `practice-owner` variant, the component needs profession data for three categories (GP, AH, Specialist). Two approaches:

**Recommended approach:** The parent component passes all professions for the active tab. The `RevenueCalculator` internally manages tab state and expects a `professionsByTab` structure OR the parent handles tab switching externally.

**Simpler approach for this isolated component:** Add an optional `tabData` prop:
```typescript
interface RevenueCalculatorProps {
  variant: "gp" | "allied-health" | "specialist" | "practice-owner"
  professions: Profession[]
  // Only for practice-owner variant:
  tabData?: {
    gp: Profession[]
    "allied-health": Profession[]
    specialist: Profession[]
  }
}
```

When `variant === "practice-owner"` and `tabData` is provided, render tabs and switch `professions` based on active tab. If `tabData` is not provided, fall back to using `professions` directly without tabs.

### Currency Formatting

Use `Intl.NumberFormat` for consistent AUD formatting:
```typescript
const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
```

### shadcn Components to Install

Before implementation, these shadcn components MUST be installed (they are NOT yet in the project):

```bash
pnpm dlx shadcn@latest add slider
pnpm dlx shadcn@latest add select
pnpm dlx shadcn@latest add tabs
pnpm dlx shadcn@latest add card
```

This will create files in `components/ui/`: `slider.tsx`, `select.tsx`, `tabs.tsx`, `card.tsx`. These are Radix UI primitives pre-styled for the mist palette. Do NOT manually create these files.

Currently installed in `components/ui/`: only `button.tsx`.

### Styling Tokens (mist palette)

- Primary (CC rate highlight): `text-primary` / `bg-primary` — oklch(0.52 0.105 223.128) — a strong blue-teal
- Chart colors for bar differentiation: `bg-chart-1` through `bg-chart-5`
  - `--chart-1`: oklch(0.872 0.007 219.6) — light blue-grey
  - `--chart-2`: oklch(0.56 0.021 213.5) — medium blue-grey
  - `--chart-3`: oklch(0.45 0.017 213.2) — darker blue-grey
  - `--chart-4`: oklch(0.378 0.015 216) — dark blue-grey
  - `--chart-5`: oklch(0.275 0.011 216.9) — near-black blue-grey
- Muted text (disclaimer): `text-muted-foreground` — oklch(0.56 0.021 213.5)
- Card background: `bg-card` — white in light mode
- Border: `border-border` — oklch(0.925 0.005 214.3)
- Section heading: `text-3xl md:text-4xl font-bold tracking-tight text-foreground`
- Section spacing: `py-16 md:py-24`

### Usage Context

This component (`C-15`) is used on platform pages 5-8, each with different data:
- **GPs (page 5):** Slider + bar chart with 4 bars (CC vs bulk, mixed, private billings)
- **Allied Health (page 6):** Slider + bar chart per AH discipline (physio, dietician, OT, etc.)
- **Specialists (page 7):** Slider + bar chart comparing standard consults vs CC
- **Practice Owners (page 8):** Tabs (GP/AH/Specialist) + clinician count slider + hours/week slider + weekly/annual revenue

Also used on the "For Providers" page (Story 4.1, section 15) with a generic revenue comparison.

The `PlatformPage` template (Story 3.1) will import this component and pass audience-specific data via `PlatformPageConfig.revenue`.

### Mock Data for Development

Since billing rates are pending client confirmation (see Questions below), use these placeholder rates for development:

```typescript
// GP mock data
const gpProfessions: Profession[] = [
  { label: "Bulk Billing", hourlyRate: 150, ccRate: 250 },
  { label: "Mixed Billing", hourlyRate: 200, ccRate: 250 },
  { label: "Private Billing", hourlyRate: 280, ccRate: 250 },
]

// Allied Health mock data
const ahProfessions: Profession[] = [
  { label: "Physiotherapist", hourlyRate: 120, ccRate: 200 },
  { label: "Dietician", hourlyRate: 110, ccRate: 200 },
  { label: "Occupational Therapist", hourlyRate: 115, ccRate: 200 },
  { label: "Exercise Physiologist", hourlyRate: 100, ccRate: 200 },
  { label: "Podiatrist", hourlyRate: 105, ccRate: 200 },
  { label: "Psychologist", hourlyRate: 180, ccRate: 250 },
]

// Specialist mock data
const specialistProfessions: Profession[] = [
  { label: "Cardiologist", hourlyRate: 350, ccRate: 450 },
  { label: "Endocrinologist", hourlyRate: 320, ccRate: 420 },
  { label: "Geriatrician", hourlyRate: 300, ccRate: 400 },
  { label: "Psychiatrist", hourlyRate: 330, ccRate: 430 },
]
```

These are placeholder values. Actual rates will be provided by the client.

### Project Structure Notes

- Component file: `components/revenue-calculator.tsx`
- New shadcn UI files (after install): `components/ui/slider.tsx`, `components/ui/select.tsx`, `components/ui/tabs.tsx`, `components/ui/card.tsx`
- This is a shared component (`C-15`) built in isolation — no page route created in this story
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`)
- Existing components in `components/`: `theme-provider.tsx`. UI components in `components/ui/`: `button.tsx`
- Previously built shared components (stories 1.1-1.14): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider`, `ComplianceSection`, `ClinicalSupportTeam`, `IpadSection`, `IntegrationsGrid`, `ComparisonTable`, `HowItWorks` — all in `components/`

### Dependencies

**Already installed (do NOT add):**
- `react` 19.2.4
- `next` 16.1.7 with `next/image`
- `lucide-react` 1.8.0
- `radix-ui` 1.4.3 (Radix primitives — used by shadcn components)
- `class-variance-authority`, `clsx`, `tailwind-merge` (for `cn()` utility)
- `tailwindcss` 4.2.1
- `tw-animate-css` 1.4.0

**Must install via shadcn CLI (not npm/pnpm add):**
- `shadcn slider` — Radix Slider primitive
- `shadcn select` — Radix Select primitive
- `shadcn tabs` — Radix Tabs primitive
- `shadcn card` — Card container

**Do NOT install:** recharts, chart.js, d3, victory, nivo, or any charting library. Build bars with CSS.

### Questions for Client (Pending)

- [ ] What are the standard hourly billing rates per profession? (GP bulk/mixed/private, each allied health discipline, each specialist discipline)
- [ ] What MBS item numbers and rebate amounts should be used for the calculator defaults per time tier?
- [ ] For the practice owner slider, confirm the formula: clinicians x hours x rate?
- [ ] Should the bar chart show a single profession at a time or multiple side-by-side?

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.15, RevenueCalculator]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-15]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template includes revenue)]
- [Source: _bmad-output/planning-artifacts/epics.md — Stories 3.2-3.5 (audience-specific revenue calculator data)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 4.1 (For Providers page, section 15 uses C-15)]
- [Source: _bmad-output/planning-artifacts/epics.md — Appendix: Client Questions — Revenue Calculator rates]
- [Source: components.json — shadcn config: style radix-vega, base color mist, RSC enabled]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette, chart-1 through chart-5 tokens]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0, radix-ui 1.4.3]
- [Source: tsconfig.json — @/* path alias mapped to ./]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
