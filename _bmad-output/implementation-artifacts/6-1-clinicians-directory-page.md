# Story 6.1: Clinicians Directory Page

Status: ready-for-dev

## Story

As a site visitor (GP, specialist, allied health professional, or practice owner),
I want to browse a filterable directory of case conference-ready clinicians on the Conference.care platform,
so that I can find and connect with the right allied health or specialist professionals for my patients.

## Acceptance Criteria

1. **Directory renders from mock data** -- The page renders at `/clinicians` with all 4 sections in order: Hero, Stat Line, Filter Bar, Clinician Card Grid. A mock data array of at least 20 clinicians spanning multiple states and specialties is used. The page loads without errors.
2. **Filters work (state + specialty)** -- Two dropdown filters (State/Territory, Specialty) are visible in the filter bar. Selecting a state filters cards to only that state. Selecting a specialty filters to only that specialty. Both filters can be applied simultaneously (AND logic). Clearing a filter shows all results again.
3. **Cards display all required info** -- Each clinician card (C-20 TeamMemberCard) shows: photo, name, profession, city + state, and a green dot with "Available" badge. All fields are visible without interaction.
4. **Hover shows bio** -- On desktop hover, a tooltip or popover appears showing the clinician's brief bio. On mobile, tap to reveal the bio (toggle or popover). The bio disappears when hovering/tapping away.
5. **Loading and empty states implemented** -- A skeleton loading state is shown while data is being fetched (simulated with a brief delay or React Suspense). When filters return no results, a clear empty state message is displayed (e.g., "No clinicians found matching your filters").
6. **Responsive grid** -- The clinician card grid displays 4 columns on desktop (>=1280px), 2 columns on tablet (>=768px), and 1 column on mobile (<768px).
7. **Ready to swap mock data for real API** -- Mock data is isolated in a single `getClinicians()` async function that returns a typed `Clinician[]` array. Replacing it with a `fetch()` call requires changing only that function. The Clinician type is exported.

## Tasks / Subtasks

- [ ] Task 1: Create the route and page file (AC: #1)
  - [ ] 1.1 Create directory `app/clinicians/`
  - [ ] 1.2 Create `app/clinicians/page.tsx` as the page entry point (React Server Component)
  - [ ] 1.3 Export metadata: `title: "Our Clinicians | Conference.care"`, `description: "Browse Australia's largest network of case conference-ready clinicians. Find allied health and specialist professionals by state and specialty."`
  - [ ] 1.4 Import and render the `CliniciansDirectory` client component (which handles all client-side filtering, loading, and rendering)

- [ ] Task 2: Define the Clinician type and mock data (AC: #1, #7)
  - [ ] 2.1 Create `lib/clinicians.ts` with the exported `Clinician` type:
    ```typescript
    export type Clinician = {
      id: string
      name: string
      profession: string
      specialty: string
      city: string
      state: string
      photo: string
      bio: string
      available: boolean
    }
    ```
  - [ ] 2.2 Define a `MOCK_CLINICIANS` array of at least 20 clinicians with realistic Australian data, covering all 5 states (WA, NSW, VIC, QLD, SA) and all 10 specialties (Diabetes educator, Dietician, Exercise physiologist, Psychologist, Mental health nurse, Social worker, Nurse practitioner, Occupational therapist, Physiotherapist, Podiatrist). Include varied cities per state. Set `available: true` for most, a few `false`.
  - [ ] 2.3 Export an async `getClinicians()` function that returns a `Promise<Clinician[]>`. Current implementation: `return MOCK_CLINICIANS`. This is the single function to swap for a real API call later.
  - [ ] 2.4 Export the `STATES` and `SPECIALTIES` constant arrays for use in the filter dropdowns:
    ```typescript
    export const STATES = ["WA", "NSW", "VIC", "QLD", "SA"] as const
    export const SPECIALTIES = [
      "Diabetes educator", "Dietician", "Exercise physiologist",
      "Psychologist", "Mental health nurse", "Social worker",
      "Nurse practitioner", "Occupational therapist", "Physiotherapist", "Podiatrist"
    ] as const
    ```

- [ ] Task 3: Install required shadcn components (AC: #2, #3, #4)
  - [ ] 3.1 Install shadcn `select` component: `npx shadcn@latest add select`
  - [ ] 3.2 Install shadcn `card` component: `npx shadcn@latest add card`
  - [ ] 3.3 Install shadcn `popover` component: `npx shadcn@latest add popover`
  - [ ] 3.4 Install shadcn `skeleton` component: `npx shadcn@latest add skeleton`
  - [ ] 3.5 Install shadcn `badge` component: `npx shadcn@latest add badge`

- [ ] Task 4: Hero section (AC: #1)
  - [ ] 4.1 Use the shared `HeroSection` (C-03) component from `@/components/hero-section` (Story 1.3) if it exists. If not, build an inline hero in `components/sections/clinicians-hero.tsx` as a React Server Component.
  - [ ] 4.2 Props/content: `title: "Australia's largest network of case conference-ready clinicians"`, `subtitle: "Connect instantly with medical specialists, allied health, and mental health professionals — all experienced in multidisciplinary case conferencing and ready to collaborate for your patients."`, `alignment: "center"`. No CTA buttons.

- [ ] Task 5: Stat line section (AC: #1)
  - [ ] 5.1 Use the shared `StatRow` (C-05) component from `@/components/stat-row` (Story 1.5) if it exists. If not, build inline in `components/sections/clinicians-stats.tsx`.
  - [ ] 5.2 Stats: `[{ value: "100+", label: "Clinicians" }, { value: "5", label: "States" }, { value: "15+", label: "Specialties" }]`
  - [ ] 5.3 If building inline, use Intersection Observer for count-up animation with `prefers-reduced-motion` check.

- [ ] Task 6: Build the CliniciansDirectory client component (AC: #1, #2, #3, #4, #5, #6)
  - [ ] 6.1 Create `components/sections/clinicians-directory.tsx` as a Client Component (`"use client"`)
  - [ ] 6.2 Component receives `initialClinicians: Clinician[]` prop from the server page (data fetched server-side and passed down)
  - [ ] 6.3 Implement state:
    ```typescript
    const [stateFilter, setStateFilter] = useState<string>("all")
    const [specialtyFilter, setSpecialtyFilter] = useState<string>("all")
    ```
  - [ ] 6.4 Implement filtering with `useMemo`:
    ```typescript
    const filtered = useMemo(() => {
      return initialClinicians.filter(c => {
        const matchState = stateFilter === "all" || c.state === stateFilter
        const matchSpecialty = specialtyFilter === "all" || c.specialty === specialtyFilter
        return matchState && matchSpecialty
      })
    }, [initialClinicians, stateFilter, specialtyFilter])
    ```

- [ ] Task 7: Filter bar (AC: #2)
  - [ ] 7.1 Render two shadcn `Select` dropdowns side-by-side in a responsive flex row: `flex flex-col sm:flex-row gap-4`
  - [ ] 7.2 State/Territory dropdown: placeholder "All States", options from `STATES` array, plus "All States" reset option with value "all"
  - [ ] 7.3 Specialty dropdown: placeholder "All Specialties", options from `SPECIALTIES` array, plus "All Specialties" reset option with value "all"
  - [ ] 7.4 Wrap filter bar in a sticky container below the stat line: `sticky top-16 z-10 bg-background/95 backdrop-blur-sm py-4 border-b`
  - [ ] 7.5 Show result count: `{filtered.length} clinician{filtered.length !== 1 ? "s" : ""} found`

- [ ] Task 8: TeamMemberCard component C-20 (AC: #3, #4)
  - [ ] 8.1 Create `components/team-member-card.tsx` as a Client Component (`"use client"`) -- requires hover/popover state
  - [ ] 8.2 Card layout using shadcn `Card`:
    - Photo: `next/image` `<Image>` with `rounded-full` class, 80x80px, `object-cover`. Use `/placeholder.svg` as `src` (will be replaced by API photo URLs)
    - Name: `font-semibold text-base`
    - Profession: `text-sm text-muted-foreground`
    - Location: `text-sm text-muted-foreground` showing "City, State" with `MapPin` Lucide icon
    - Availability badge: green circle (`w-2 h-2 rounded-full bg-green-500`) + "Available" text in `text-xs text-green-600 font-medium`. Only show for `available: true`. For unavailable: grey dot + "Unavailable".
  - [ ] 8.3 Bio popover: use shadcn `Popover` component. On desktop, open on hover using `onMouseEnter`/`onMouseLeave` with state. On mobile, open on tap (default Popover behavior). Content: brief bio text, max 2-3 lines, `text-sm`.
  - [ ] 8.4 Props type:
    ```typescript
    type TeamMemberCardProps = {
      clinician: Clinician
    }
    ```

- [ ] Task 9: Clinician card grid (AC: #6)
  - [ ] 9.1 Render filtered clinicians in a responsive grid: `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6`
  - [ ] 9.2 Each card uses the `TeamMemberCard` component with `key={clinician.id}`

- [ ] Task 10: Loading skeleton state (AC: #5)
  - [ ] 10.1 Create a `CliniciansGridSkeleton` component that renders 8 skeleton card placeholders in the same grid layout
  - [ ] 10.2 Each skeleton card: shadcn `Skeleton` component for photo (circle), name (rectangle), profession (rectangle), location (rectangle), badge (rectangle)
  - [ ] 10.3 In `app/clinicians/page.tsx`, wrap `CliniciansDirectory` in `<Suspense fallback={<CliniciansGridSkeleton />}>` to show skeleton during data loading
  - [ ] 10.4 Alternative: use a `loading` state inside `CliniciansDirectory` with `useEffect` + simulated delay to demonstrate the skeleton

- [ ] Task 11: Empty state (AC: #5)
  - [ ] 11.1 When `filtered.length === 0`, render an empty state instead of the grid
  - [ ] 11.2 Empty state content: `Search` Lucide icon (48px, `text-muted-foreground`), heading "No clinicians found", description "No clinicians match your current filters. Try adjusting your selection.", and a "Clear filters" button that resets both dropdowns to "all"
  - [ ] 11.3 Center the empty state in the grid area: `flex flex-col items-center justify-center py-16 text-center`

- [ ] Task 12: Page composition and integration (AC: #1, #6)
  - [ ] 12.1 In `app/clinicians/page.tsx`:
    ```typescript
    import { getClinicians } from "@/lib/clinicians"
    import { CliniciansHero } from "@/components/sections/clinicians-hero"
    import { CliniciansStats } from "@/components/sections/clinicians-stats"
    import { CliniciansDirectory } from "@/components/sections/clinicians-directory"

    export default async function CliniciansPage() {
      const clinicians = await getClinicians()
      return (
        <main>
          <CliniciansHero />
          <CliniciansStats />
          <CliniciansDirectory initialClinicians={clinicians} />
        </main>
      )
    }
    ```
  - [ ] 12.2 The page itself is an async React Server Component. Data fetching happens server-side. The `CliniciansDirectory` client component receives pre-fetched data.
  - [ ] 12.3 Verify consistent section spacing: each section wrapper uses `py-16 md:py-24`
  - [ ] 12.4 Verify responsive behavior at mobile (<640px), tablet (768px), desktop (1280px)
  - [ ] 12.5 Container widths: `container mx-auto px-4` for content centering within each section

## Dev Notes

### Architecture: Server vs Client Split

The page follows Next.js 16 App Router best practices:
- `app/clinicians/page.tsx` is an **async Server Component** that fetches data server-side via `getClinicians()`
- Hero and stats sections are **Server Components** (no interactivity)
- The directory (filter bar + grid) is a **single Client Component** (`"use client"`) because it manages filter state and renders interactively
- Data is passed from server to client via props (`initialClinicians`)

This pattern means swapping mock data for a real API only requires changing `getClinicians()` in `lib/clinicians.ts`. No client-side fetch logic needed initially.

### API Swap Strategy

When the real API becomes available:
1. Open `lib/clinicians.ts`
2. Replace the `getClinicians()` body with a `fetch()` call to the API endpoint
3. Map the API response to the `Clinician` type
4. No changes needed in any component

If the API requires client-side fetching (e.g., real-time availability), the migration path is:
1. Move `getClinicians()` to a client-side fetch inside `CliniciansDirectory` with `useEffect` + loading state
2. The skeleton loading state is already built for this scenario

### Component Dependencies

```typescript
// Shared components from Epic 1 (may or may not exist yet)
import { HeroSection } from "@/components/hero-section"       // C-03, Story 1.3
import { StatRow } from "@/components/stat-row"                // C-05, Story 1.5

// shadcn components -- MUST INSTALL
import { Card, CardContent } from "@/components/ui/card"       // npx shadcn@latest add card
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select" // npx shadcn@latest add select
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover" // npx shadcn@latest add popover
import { Skeleton } from "@/components/ui/skeleton"            // npx shadcn@latest add skeleton
import { Badge } from "@/components/ui/badge"                  // npx shadcn@latest add badge
import { Button } from "@/components/ui/button"                // EXISTS

// Next.js
import Link from "next/link"
import Image from "next/image"

// Lucide icons
import { MapPin, Search } from "lucide-react"
```

**IMPORTANT:** Only `button.tsx` exists in `components/ui/`. Install all other shadcn components before use:
```bash
npx shadcn@latest add card select popover skeleton badge
```

If shared Epic 1 components (HeroSection, StatRow) do not exist yet, build inline equivalents in `components/sections/clinicians-hero.tsx` and `components/sections/clinicians-stats.tsx` following the prop signatures from the epics.

### File Structure

```
app/
  clinicians/
    page.tsx                              <-- NEW (async Server Component)
lib/
  clinicians.ts                           <-- NEW (Clinician type + mock data + getClinicians)
components/
  team-member-card.tsx                    <-- NEW (C-20, Client Component)
  sections/
    clinicians-hero.tsx                   <-- NEW (Server Component, inline hero if C-03 missing)
    clinicians-stats.tsx                  <-- NEW (Client Component if building inline stat row)
    clinicians-directory.tsx              <-- NEW (Client Component, filters + grid + empty state)
  ui/
    button.tsx                            <-- EXISTS
    card.tsx                              <-- INSTALL
    select.tsx                            <-- INSTALL
    popover.tsx                           <-- INSTALL
    skeleton.tsx                          <-- INSTALL
    badge.tsx                             <-- INSTALL
```

### CSS / Tailwind Patterns

- Use Tailwind 4 utility classes only. No custom CSS files.
- Follow the mist color palette: `primary`, `muted`, `accent`, `foreground`, `muted-foreground` as defined in `globals.css` (oklch values).
- Use `container mx-auto px-4` for max-width centering within each section.
- Section vertical rhythm: `py-16 md:py-24` for consistent spacing.
- Responsive grid: `grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6`
- Sticky filter bar: `sticky top-16 z-10 bg-background/95 backdrop-blur-sm`
- Green availability dot: `w-2 h-2 rounded-full bg-green-500` (do NOT use mist palette for green -- explicit green for semantic "available" meaning)

### Project Structure Notes

- **Framework:** Next.js 16.1.7 App Router with RSC. Page is an async Server Component; interactive sections are Client Components imported as children.
- **Styling:** Tailwind CSS 4.2.1 with oklch mist palette. CSS variables via Tailwind classes (`text-primary`, `bg-muted`, etc.).
- **shadcn:** Style `radix-vega`, base color `mist`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Icons:** Lucide React (`lucide-react` package, installed).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **Package manager:** pnpm (use `pnpm` for installs, not `npm`).

### Anti-Patterns to Avoid

- **Do NOT use `<img>` tags.** Use `next/image` `<Image>` component for all images.
- **Do NOT add `"use client"` to the page file** (`app/clinicians/page.tsx`). Only the directory and card components need client directives.
- **Do NOT fetch data client-side with `useEffect` + `fetch()`.** Fetch server-side in the page component and pass data as props. The skeleton/loading state is for the initial server render via Suspense.
- **Do NOT create a global state store (Context, Zustand, etc.)** for filters. Local `useState` in the `CliniciansDirectory` component is sufficient.
- **Do NOT add external carousel or filter libraries.** Built-in React state + shadcn Select is all that's needed.
- **Do NOT import or depend on Who We Are team components** (`who-we-are-team.tsx`). The `TeamMemberCard` (C-20) is a distinct component with location and availability badge -- different from the team tiles in Story 5.1.
- **Do NOT create separate data files in `data/` or `constants/`.** Mock data lives in `lib/clinicians.ts` alongside the type and fetch function.
- **Do NOT hardcode filter options.** Use the exported `STATES` and `SPECIALTIES` constants from `lib/clinicians.ts`.

### Mock Data Guidelines

Generate 20-24 clinicians with:
- Realistic Australian names (mix of Anglo, Asian, Indigenous, European surnames)
- Realistic Australian cities per state (e.g., WA: Perth, Fremantle, Bunbury; NSW: Sydney, Newcastle, Wollongong; VIC: Melbourne, Geelong, Ballarat; QLD: Brisbane, Gold Coast, Cairns; SA: Adelaide, Mount Gambier)
- All 10 specialties represented at least once, some duplicated
- Brief bios of 1-2 sentences describing their experience
- 80% available, 20% unavailable
- Unique `id` per clinician (use string like `"clin-001"`)

### Questions for Client (Unresolved)

These questions remain open and should NOT block implementation with mock data:
- What is the API endpoint URL and auth requirements?
- What fields are returned per clinician?
- Is pagination needed or will all clinicians load at once?
- Should the availability status be real-time or cached?

### Previous Story Intelligence

From Story 5.1 (Who We Are Page) -- most recent completed story:
- `components/sections/` directory pattern is established for page-level section compositions
- Team member tiles use shadcn `Card` with `HoverCard`/`Popover` for bio reveal -- reuse this pattern for `TeamMemberCard`
- Placeholder images use `/placeholder.svg` with `next/image`
- Inline placeholder data pattern (data defined in component file, not separate data files)
- Section IDs use kebab-case: `<section id="section-name">`
- Section spacing: `py-16 md:py-24`

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- early stage project
- No Epic 1 components exist yet (only `theme-provider.tsx` and `ui/button.tsx`)
- The `components/sections/` directory may not exist -- create it
- The `app/clinicians/` directory does not exist -- create it
- The `lib/clinicians.ts` file does not exist -- create it

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 6.1, Clinicians Directory Page]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 6, Our Clinicians overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Reusable Components Inventory (C-03, C-05, C-20)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.3 HeroSection props]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.5 StatRow props]
- [Source: _bmad-output/implementation-artifacts/5-1-who-we-are-page.md -- Team tile + bio patterns]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react, radix-ui, pnpm]
- [Source: tsconfig.json -- @/* path alias maps to ./*]
- [Source: app/layout.tsx -- Inter font as --font-sans, ThemeProvider wrapper]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
