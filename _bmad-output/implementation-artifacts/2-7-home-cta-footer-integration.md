# Story 2.7: Home CTA & Footer Integration

Status: ready-for-dev

## Story

As a site visitor,
I want to see a compelling call-to-action banner and a prominent "completely free" badge at the bottom of the home page (just before the footer),
so that I am motivated to sign up or request a demo after reading through the home page content.

## Acceptance Criteria

1. **CTA banner renders** -- The `CtaBanner` component renders with heading "Transform the Way You Deliver Care", subtext "Join our community of health professionals and start collaborating seamlessly today.", and two buttons: "Sign Up Free" (primary) and "Request Demo" (secondary). Uses the `prominent` variant for maximum visual impact.
2. **Free badge prominent** -- The `FreeBadge` component renders with heading "COMPLETELY FREE FOR GPs AND SPECIALISTS" and appropriate subtext. It is visually prominent and positioned directly above or below the CTA banner.
3. **Buttons functional** -- Both CTA buttons render as navigable links (Sign Up Free -> `/contact`, Request Demo -> `/contact`). They use the correct shadcn Button + Next.js Link pattern.
4. **Visual flow** -- The FreeBadge and CtaBanner together form a cohesive closing section before the site footer, with smooth visual transitions and no jarring spacing.

## Tasks / Subtasks

- [ ] Task 1: Create the HomeCtaFooter section component (AC: #1, #2, #3, #4)
  - [ ] 1.1 Create file `components/sections/home-cta-footer.tsx` as a React Server Component (no `"use client"` -- all interactivity lives inside child components)
  - [ ] 1.2 Import `CtaBanner` from `@/components/cta-banner`
  - [ ] 1.3 Import `FreeBadge` from `@/components/free-badge`
  - [ ] 1.4 Compose the two components in order: FreeBadge first, then CtaBanner
  - [ ] 1.5 Wrap in a `<section>` with `id="cta"` for anchor linking
  - [ ] 1.6 Do NOT add extra vertical padding between the two child components -- each has its own internal `py-*` padding

- [ ] Task 2: Configure component props with correct data (AC: #1, #2, #3)
  - [ ] 2.1 Configure `FreeBadge` with:
    - `heading`: `"COMPLETELY FREE FOR GPs AND SPECIALISTS"`
    - `subtext`: `"No hidden fees or charges. No sign-up costs. Free iPad provided to all medical practitioners."`
  - [ ] 2.2 Configure `CtaBanner` with:
    - `heading`: `"Transform the Way You Deliver Care"`
    - `subtext`: `"Join our community of health professionals and start collaborating seamlessly today."`
    - `primaryCta`: `{ label: "Sign Up Free", href: "/contact" }`
    - `secondaryCta`: `{ label: "Request Demo", href: "/contact" }`
    - `variant`: `"prominent"`

- [ ] Task 3: Integrate into the home page (AC: #1, #2, #3, #4)
  - [ ] 3.1 Import `HomeCtaFooter` into `app/page.tsx`
  - [ ] 3.2 Place it as the LAST section on the home page, directly before the closing tags (it will sit above the SiteFooter which is rendered in the layout, not in the page)
  - [ ] 3.3 Verify that the home page remains a Server Component (no `"use client"` needed at page level)

- [ ] Task 4: Visual verification (AC: #1, #2, #3, #4)
  - [ ] 4.1 Verify FreeBadge renders with bold primary-colored background and white text
  - [ ] 4.2 Verify CtaBanner renders in prominent variant (primary bg, secondary-styled primary button, outline secondary button)
  - [ ] 4.3 Verify both buttons are clickable links navigating to `/contact`
  - [ ] 4.4 Verify responsive behavior at mobile, tablet, and desktop breakpoints
  - [ ] 4.5 Verify no double padding between FreeBadge and CtaBanner

## Dev Notes

### This Story is a Composition, Not a Build

This story composes two existing shared components (`C-06` CtaBanner, `C-16` FreeBadge) that were already built in Epic 1 (Stories 1.6 and 1.16). Do NOT rebuild or duplicate any component logic. Only import and configure them with the correct props and data.

### Component Import Paths

```typescript
import { CtaBanner } from "@/components/cta-banner"     // C-06, Story 1.6
import { FreeBadge } from "@/components/free-badge"       // C-16, Story 1.16
```

**IMPORTANT:** Check the actual export names in each component file before importing. The components may use default exports or named exports. Adjust imports accordingly. If a component uses `export default`, use `import CtaBanner from "..."` (no braces).

### Component Props (from Epic 1 stories)

**CtaBanner** (Server Component):
```typescript
interface CtaBannerProps {
  heading: string
  subtext?: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  variant?: "default" | "prominent"
}
```

**FreeBadge** (Server Component):
```typescript
interface FreeBadgeProps {
  heading: string
  subtext: string
}
```

### Exact Data to Use

**FreeBadge:**
```typescript
<FreeBadge
  heading="COMPLETELY FREE FOR GPs AND SPECIALISTS"
  subtext="No hidden fees or charges. No sign-up costs. Free iPad provided to all medical practitioners."
/>
```

**CtaBanner:**
```typescript
<CtaBanner
  heading="Transform the Way You Deliver Care"
  subtext="Join our community of health professionals and start collaborating seamlessly today."
  primaryCta={{ label: "Sign Up Free", href: "/contact" }}
  secondaryCta={{ label: "Request Demo", href: "/contact" }}
  variant="prominent"
/>
```

### Section Order and Spacing

The two components both have their own internal section padding:
- `FreeBadge`: `py-12 md:py-16` with `bg-primary text-primary-foreground`
- `CtaBanner` (prominent): `py-16 md:py-24` with `bg-primary text-primary-foreground`

Since both components use `bg-primary`, they will visually merge into one large colored block. This is intentional and creates a strong closing statement. The `HomeCtaFooter` wrapper should NOT add any extra vertical padding or spacing between children. Use a plain wrapper with no additional `py-*` or `space-y-*`.

If the two primary-background sections feel visually indistinct from each other, you may add a subtle `border-t border-primary-foreground/10` to the CtaBanner wrapper or a thin divider between them. But do NOT modify the shared components -- only adjust the wrapper.

### File Structure

```
components/
  sections/
    home-cta-footer.tsx      <-- NEW (this story)
  cta-banner.tsx             <-- EXISTS (Story 1.6)
  free-badge.tsx             <-- EXISTS (Story 1.16)
app/
  page.tsx                   <-- MODIFY (add HomeCtaFooter import + render)
```

The `components/sections/` directory was introduced in Story 2.4 for page-level section compositions. Create it if it does not exist yet.

### Project Structure Notes

- **Framework:** Next.js 16 App Router with RSC. The home page (`app/page.tsx`) is a Server Component. The section composition (`HomeCtaFooter`) is also a Server Component since both child components are Server Components.
- **Styling:** Tailwind CSS 4. Use utility classes only.
- **shadcn:** Style `radix-vega`, base color `mist`. Path aliases: `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).
- **No new dependencies.** This story only composes existing components. Do not install any package.

### Anti-Patterns to Avoid

- **Do NOT rebuild CtaBanner or FreeBadge.** They are already built. Import and use them.
- **Do NOT add `"use client"` to the section composition or the home page.** Both child components are Server Components.
- **Do NOT add extra wrapper padding** that creates double-spacing with the components' internal padding.
- **Do NOT install any new npm package.** Everything needed is already in the project.
- **Do NOT hardcode button styles or create custom buttons.** The CtaBanner already handles button rendering via the shadcn Button + Link pattern internally.
- **Do NOT create separate data files** for just 2 component invocations. Keep the props inline in the section component.
- **Do NOT modify `cta-banner.tsx` or `free-badge.tsx`.** This is a composition story only.

### Previous Story Intelligence

From Story 2.4 (Home Social Proof -- the most recent previous story in this epic):
- Section compositions go in `components/sections/` directory
- The pattern is: create a section component that imports shared components, passes correct data as props, and wraps them in a `<section>` with an `id`
- The home page (`app/page.tsx`) imports these section compositions and renders them in order
- No `"use client"` needed at the section or page level
- Each shared component handles its own internal padding -- wrappers should not add extra spacing
- Placeholder data is kept inline in the section component file (not in separate data files)
- The `components/sections/` directory may need to be created if no previous story has been implemented yet

From Story 1.6 (CtaBanner):
- CtaBanner is a Server Component in `components/cta-banner.tsx`
- It exports both `CtaBanner` and `CtaBannerProps`
- The `variant="prominent"` gives `bg-primary text-primary-foreground` styling
- Buttons use the `asChild` + `<Link>` pattern internally

From Story 1.16 (FreeBadge):
- FreeBadge is a Server Component in `components/free-badge.tsx`
- It exports both `FreeBadge` and `FreeBadgeProps`
- Uses `bg-primary text-primary-foreground` styling (same as CtaBanner prominent)
- No buttons -- purely informational heading + subtext

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- the project is in early stage
- No Epic 1 or Epic 2 components appear to be committed yet (only `theme-provider.tsx` and `ui/button.tsx` exist in `components/`)
- The dev agent MUST verify that `components/cta-banner.tsx` and `components/free-badge.tsx` exist before attempting to import them. If they do not exist, report that Epic 1 stories 1.6 and 1.16 must be implemented first -- do NOT rebuild them

### Blocker Check

Before implementing, the dev agent must confirm these files exist:
1. `components/cta-banner.tsx` (from Story 1.6)
2. `components/free-badge.tsx` (from Story 1.16)

If either file is missing, this story is BLOCKED. Do not recreate these components -- they belong to Epic 1 and must be built there first.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 2.7, Home CTA & Footer Integration]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 2, Home Page overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.6, CtaBanner C-06 props and behavior]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.16, FreeBadge C-16 props and behavior]
- [Source: _bmad-output/implementation-artifacts/1-6-cta-banner.md -- CtaBanner implementation details, variant styling, props]
- [Source: _bmad-output/implementation-artifacts/1-16-free-badge.md -- FreeBadge implementation details, styling, props]
- [Source: _bmad-output/implementation-artifacts/2-4-home-social-proof.md -- Previous story patterns and section composition approach]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, no additional dependencies]
- [Source: tsconfig.json -- @/* path alias]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
