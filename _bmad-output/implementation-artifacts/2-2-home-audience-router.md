# Story 2.2: Home Audience Router

Status: ready-for-dev

## Story

As a **site visitor**,
I want to see a clear "I am a..." section with role-based cards on the home page,
so that I can quickly navigate to the page most relevant to my profession or situation.

## Acceptance Criteria

1. **Five audience cards rendered**: GP, Specialist, Allied Health, Practice Owner, Patient -- each with a distinct icon, label, and short description.
2. **Correct link targets**: GP -> `/platform/gps`, Specialist -> `/platform/specialists`, Allied Health -> `/platform/allied-health`, Practice Owner -> `/platform/practice-owners`, Patient -> `/why-case-conferencing/patients`.
3. **Responsive layout**: Cards display in a single row (5 columns) on desktop, 2-3 columns on tablet, single column or 2-column on mobile.
4. **Hover/focus interaction**: Cards have a visible hover state (e.g., subtle lift/shadow + border color shift) and keyboard-focusable with visible focus ring.
5. **Distinct iconography**: Each card uses a unique Lucide icon appropriate to the role.

## Tasks / Subtasks

- [ ] **Task 1: Create audience data file** (AC: #1, #2, #5)
  - [ ] Create `lib/data/audience-routes.ts` with a typed array of audience objects:
    ```typescript
    import type { LucideIcon } from "lucide-react"
    import { Stethoscope, Microscope, HandHeart, Building2, User } from "lucide-react"

    export type AudienceRoute = {
      label: string
      slug: string
      href: string
      description: string
      icon: LucideIcon
    }

    export const AUDIENCE_ROUTES: AudienceRoute[] = [
      {
        label: "GP",
        slug: "gp",
        href: "/platform/gps",
        description: "Coordinate care and boost your billings with specialist input.",
        icon: Stethoscope,
      },
      {
        label: "Specialist",
        slug: "specialist",
        href: "/platform/specialists",
        description: "Contribute your expertise to multidisciplinary case conferences.",
        icon: Microscope,
      },
      {
        label: "Allied Health",
        slug: "allied-health",
        href: "/platform/allied-health",
        description: "Collaborate with GPs and specialists to influence care decisions.",
        icon: HandHeart,
      },
      {
        label: "Practice Owner",
        slug: "practice-owner",
        href: "/platform/practice-owners",
        description: "Unlock new revenue streams and improve clinician satisfaction.",
        icon: Building2,
      },
      {
        label: "Patient",
        slug: "patient",
        href: "/why-case-conferencing/patients",
        description: "Learn how case conferencing can improve your care -- at no cost.",
        icon: User,
      },
    ]
    ```
  - [ ] Verify icons exist in the project's `lucide-react` version (v1.8.0+): `Stethoscope`, `Microscope`, `HandHeart`, `Building2`, `User` are all valid.

- [ ] **Task 2: Install shadcn Card component** (AC: #1, #4)
  - [ ] Run `npx shadcn@latest add card` to install the Card primitive into `components/ui/card.tsx`
  - [ ] Verify `components/ui/card.tsx` is created with `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` exports

- [ ] **Task 3: Build AudienceRouterSection component** (AC: #1, #2, #3, #4, #5)
  - [ ] Create `components/sections/audience-router-section.tsx` as a **React Server Component** (no `"use client"` needed -- this component has no client interactivity beyond native link behavior)
  - [ ] Import `AUDIENCE_ROUTES` from `@/lib/data/audience-routes`
  - [ ] Import `SectionHeading` from `@/components/section-heading` (C-17, built in Story 1.17) for the "I am a..." heading
  - [ ] Render a `SectionHeading` with `heading="I am a..."` and optional `subtext="Find the right page for you"`
  - [ ] Render a responsive grid of cards: `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6`
  - [ ] Each card is a `next/link` wrapping a shadcn `Card`:
    ```tsx
    <Link href={route.href} className="group">
      <Card className="h-full transition-all duration-200 hover:shadow-lg hover:border-primary/40 group-focus-visible:ring-2 group-focus-visible:ring-ring">
        <CardHeader className="items-center text-center">
          <route.icon className="h-10 w-10 text-primary mb-2" />
          <CardTitle className="text-lg">{route.label}</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-sm text-muted-foreground">{route.description}</p>
        </CardContent>
      </Card>
    </Link>
    ```
  - [ ] Wrap the entire section in `<section className="py-16 md:py-24">` with a `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` container
  - [ ] Add `aria-label="Audience router"` to the `<section>` element

- [ ] **Task 4: Integrate into home page** (AC: #1, #2, #3)
  - [ ] Import `AudienceRouterSection` in `app/page.tsx`
  - [ ] Place it after the Hero section (Story 2.1) -- if Hero is not yet built, place it as the first section on the page with a `{/* TODO: Hero section above */}` comment
  - [ ] Ensure no layout conflicts with existing page content

- [ ] **Task 5: Manual smoke test** (AC: #1-#5)
  - [ ] `pnpm dev` -- verify all 5 cards render with correct icons, labels, descriptions
  - [ ] Click each card -- verify navigation to the correct URL
  - [ ] Resize to mobile/tablet/desktop -- verify responsive grid behavior
  - [ ] Tab through cards -- verify focus ring appears
  - [ ] Hover over cards -- verify hover state (shadow + border)
  - [ ] Run `pnpm typecheck` and `pnpm lint` -- zero errors

## Dev Notes

### Architecture & Tech Stack

- **Next.js 16** with App Router and RSC. This component CAN be a Server Component because it has no client-side state or effects -- it's purely rendering links. This is optimal for performance (zero client JS).
- **Tailwind CSS 4** -- use utility classes exclusively. No custom CSS files.
- **shadcn radix-vega style, mist base color** -- use the `Card` component from `@/components/ui/card`. Must be installed via `npx shadcn@latest add card`.
- **Lucide React v1.8.0+** -- all five icons (`Stethoscope`, `Microscope`, `HandHeart`, `Building2`, `User`) are available in this version.
- **Inter font** -- already configured as `--font-sans`. No additional font setup needed.

### Critical Implementation Rules

1. **DO NOT install any external card carousel or tab library.** Use a simple CSS grid of shadcn `Card` components with `next/link`.
2. **DO NOT create a client component** unless absolutely necessary. A server component is sufficient here since there is no interactive state.
3. **DO NOT create custom CSS files.** Use Tailwind utilities exclusively.
4. **Use `next/link`** for all card links -- not `<a>` tags or `onClick` handlers with `router.push`.
5. **Use the `SectionHeading` component** (C-17 from Story 1.17) for the section title. If it does not exist yet, create a simple inline heading with `<h2>` using the same typography pattern: `text-3xl font-bold tracking-tight text-center` with optional `<p className="text-muted-foreground text-center mt-2">` subtext.
6. **`cn()` utility**: use `cn()` from `@/lib/utils` for any conditional class merging.
7. **Card height consistency**: use `h-full` on the `Card` to ensure all cards in the grid have equal height regardless of description length.

### Reusable Component Dependencies

- **`SectionHeading` (C-17, Story 1.17)**: Used for the "I am a..." heading. If not yet implemented, use a fallback `<h2>` with consistent styling. Do NOT duplicate the component -- either import the existing one or create a minimal inline heading.
- **shadcn `Card`**: Must be installed. The `Card` component provides `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **shadcn `Button`**: Already installed at `components/ui/button.tsx`. Not needed for this story unless you add an explicit "Learn more" button inside each card (optional enhancement).

### Hover & Focus Interaction Details

- **Hover**: `hover:shadow-lg` for elevated shadow + `hover:border-primary/40` for a subtle primary-colored border. Use `transition-all duration-200` for smooth animation.
- **Focus**: The `Link` component wrapping the card should use `group` class. Apply `group-focus-visible:ring-2 group-focus-visible:ring-ring` on the `Card` to show focus ring when the link is keyboard-focused.
- **Cursor**: `next/link` renders an `<a>` tag which already has `cursor: pointer`. No additional styling needed.

### File Structure

```
lib/
  data/
    audience-routes.ts       # Audience route data + types
components/
  sections/
    audience-router-section.tsx  # AudienceRouterSection RSC
  ui/
    card.tsx                 # Added by shadcn CLI (Task 2)
    button.tsx               # Already exists
app/
  page.tsx                   # Import and render AudienceRouterSection
```

### Project Structure Notes

- Custom section-level components go in `components/sections/`. This follows a logical grouping: `components/ui/` for shadcn primitives, `components/sections/` for page sections, `components/` root for layout-level components (like `site-header.tsx`, `theme-provider.tsx`).
- Data files with typed constants go in `lib/data/`. This separates data from logic (in `lib/`) and from components.
- If `components/sections/` or `lib/data/` directories do not exist yet, create them. This is the convention established for page section components.

### Previous Story Intelligence (Epic 1 patterns)

From the Story 1.1 (Site Header) implementation guide:
- Client components use `"use client"` directive -- but this component does NOT need it.
- All shadcn components are installed via `npx shadcn@latest add <name>`.
- `cn()` from `@/lib/utils` is the standard for conditional classes.
- `next/link` with `Link` is used for all internal navigation.
- The project uses `pnpm` as package manager.
- Path aliases: `@/components`, `@/lib`, `@/hooks`.
- `ThemeProvider` wraps all content in `app/layout.tsx`.

### Link Target Validation

All five link targets correspond to routes defined in the epics:
| Audience | Link | Defined in |
|---|---|---|
| GP | `/platform/gps` | Story 3.2 |
| Specialist | `/platform/specialists` | Story 3.4 |
| Allied Health | `/platform/allied-health` | Story 3.3 |
| Practice Owner | `/platform/practice-owners` | Story 3.5 |
| Patient | `/why-case-conferencing/patients` | Story 4.3 |

These pages do not exist yet. The links will produce 404s until those epics are implemented. This is expected and correct -- do NOT create placeholder pages for them in this story.

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 2.2]
- [Source: _bmad-output/planning-artifacts/epics.md#Epic 2 — Home Page]
- [Source: _bmad-output/planning-artifacts/epics.md#Reusable Components Inventory]
- [Source: components.json] -- shadcn config (radix-vega, mist, rsc: true)
- [Source: package.json] -- lucide-react v1.8.0, next v16.1.7, radix-ui v1.4.3
- [Source: app/layout.tsx] -- layout structure with ThemeProvider
- [Source: app/globals.css] -- CSS variables (--primary, --muted-foreground, --border, etc.)
- [Source: _bmad-output/implementation-artifacts/1-1-site-header.md] -- established patterns and conventions

## Dev Agent Record

### Agent Model Used

(to be filled during implementation)

### Debug Log References

### Completion Notes List

### File List
