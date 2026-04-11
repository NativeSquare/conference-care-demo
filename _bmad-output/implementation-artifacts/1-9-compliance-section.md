# Story 1.9: ComplianceSection

Status: ready-for-dev

## Story

As a site visitor exploring a platform page (GP, Allied Health, Specialist, or Practice Owner),
I want to see clearly presented compliance and security credentials (Medicare, Privacy Act, Data Security),
so that I trust Conference.care meets healthcare regulatory standards before I sign up.

## Acceptance Criteria

1. **Three blocks rendered with correct content** — Medicare Compliant, Privacy Act Compliant, and Healthcare-Grade Certified Data Security blocks each display their heading, bullet points, certification logos, and optional link.
2. **Logos displayed** — Each block shows the correct certification logo placeholders (Avant Legal + Medicare for block 1; OAIC for block 2; SMB Platinum + Essential 8 for block 3).
3. **Responsive layout** — Blocks are stacked vertically on mobile and displayed in a three-column row on desktop (`md` or `lg` breakpoint).
4. **Content accuracy** — All bullet points and link text match the specification exactly (see Content Details below).
5. **Links functional** — Each block's "Read our full..." or "View our..." link renders as a clickable anchor (href placeholder `"#"` for now).

## Content Details

### Block 1 — 100% Medicare Compliant

- Heading: "100% Medicare Compliant"
- Bullet points:
  - Built in direct consultation with Medicare and Avant Legal
  - Automatic time tracking
  - Participant attendance logs
  - Medicare-compliant documentation
  - Embedded automatic billing guidance
  - Full audit trails and downloadable compliance reports
- Link: "Read our full 102-page Medicare framework policy here" (href: `"#"`)
- Logos: Avant Legal, Medicare

### Block 2 — 100% Privacy Act Compliant

- Heading: "100% Privacy Act Compliant"
- Bullet points:
  - Strict controls around clinician access
  - Minimal data retention
  - Strong consent and authorisation controls
  - Regular independent privacy audits
- Link: "Read our full Patient Privacy framework policy here" (href: `"#"`)
- Logos: OAIC (with "APP compliant" label)

### Block 3 — Healthcare-Grade Certified Data Security

- Heading: "Healthcare-Grade Certified Data Security"
- Bullet points:
  - Data fully encrypted in transit and at rest
  - Strict role-based access controls
  - Bank-grade authentication and login protections
  - Regular independent security audits
  - Securely hosted within Australia
- Secondary bullet group:
  - Certified at Australian SMB 1001 Platinum
  - Fully aligned with ACSC Essential Eight
- Link: "View our official data security certification here" (href: `"#"`)
- Logos: SMB Platinum, Essential 8

## Tasks / Subtasks

- [ ] Task 1: Create the ComplianceSection component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/compliance-section.tsx` as a React Server Component (no `"use client"` needed — this is a static content display component with no interactivity)
  - [ ] 1.2 Define and export the `ComplianceBlock` type and `ComplianceSectionProps` interface (see Props Interface below)
  - [ ] 1.3 Define the three compliance blocks as a static data array inside the component (or accept via props for flexibility — see Dev Notes)
  - [ ] 1.4 Render a responsive grid: `grid grid-cols-1 lg:grid-cols-3 gap-8` (stacked on mobile, three columns on `lg`)
  - [ ] 1.5 For each block, render: icon area (Lucide icon), heading, bullet list, logo placeholders, and link
  - [ ] 1.6 Render logo placeholders as styled `div` elements with alt text (actual logo images not yet provided — use `bg-muted rounded p-2 text-xs text-muted-foreground` placeholder boxes showing the logo name)
  - [ ] 1.7 Render links as `<a>` tags with `href="#"` and styled with `text-primary hover:underline text-sm`
  - [ ] 1.8 Handle Block 3's secondary bullet group visually distinct from the primary bullets (e.g., with a subtle separator or different styling like `font-semibold` or a badge treatment)
- [ ] Task 2: Style the component (AC: #3)
  - [ ] 2.1 Wrap in `<section>` with consistent section spacing (`py-16 md:py-24`) and an optional `bg-muted/30` or `bg-card` background to visually distinguish the compliance section
  - [ ] 2.2 Each block: use shadcn `Card` component or a card-like container (`bg-card rounded-xl p-6 md:p-8 shadow-sm border border-border`)
  - [ ] 2.3 Heading: `text-lg md:text-xl font-semibold text-foreground` with a Lucide icon above or beside it
  - [ ] 2.4 Bullet points: `text-sm text-muted-foreground` with Lucide `Check` or `CheckCircle` icons in `text-primary`
  - [ ] 2.5 Logos area: `flex gap-3 items-center mt-4` at the bottom of each card
  - [ ] 2.6 Ensure equal card heights on desktop using `flex flex-col` with content pushed to fill space
- [ ] Task 3: Add appropriate Lucide icons per block (AC: #1)
  - [ ] 3.1 Block 1 (Medicare): `ShieldCheck` or `FileCheck`
  - [ ] 3.2 Block 2 (Privacy): `Lock` or `Eye`
  - [ ] 3.3 Block 3 (Security): `Shield` or `Server`
- [ ] Task 4: Accessibility (AC: #1, #5)
  - [ ] 4.1 Add `role="region"` and `aria-label="Compliance and Security"` on the outer `<section>`
  - [ ] 4.2 Use semantic heading hierarchy (`h3` for each block heading, assuming the section sits under a page-level `h2`)
  - [ ] 4.3 Logo placeholders: include `aria-label` with the certification name
  - [ ] 4.4 Links: ensure descriptive text (already descriptive by content)

## Dev Notes

### Component Architecture

- **File location:** `components/compliance-section.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** This component does NOT need `"use client"` — it renders static content with no state, effects, or event handlers. This keeps it consistent with the RSC-first approach of the project.
- **Static content:** Since the compliance content is identical across all platform pages (5-8), the data should be hardcoded inside the component. There is no need for props to pass the block data — the component is a self-contained compliance display. However, export a minimal props interface for future extensibility if needed (e.g., `className` prop).

### Props Interface

```typescript
// Minimal props — content is static and identical across all pages
interface ComplianceSectionProps {
  className?: string
}
```

Internal data structure for each block:

```typescript
interface ComplianceBlock {
  icon: LucideIcon
  heading: string
  bullets: string[]
  secondaryBullets?: string[]  // Block 3 has certification-specific bullets
  link: { label: string; href: string }
  logos: { name: string; label?: string }[]  // label for sub-text like "APP compliant"
}
```

### Content is Static, Not Prop-Driven

The epics file states this section is "Identical across pages 5-8." The PlatformPage template (Story 3.1) config type has `compliance: ComplianceSectionProps // static, same for all`. This means:

- Hardcode all three blocks' content directly in the component
- The parent page simply renders `<ComplianceSection />` with no data props
- This avoids duplication of the same compliance data across 4 page configs
- If the client later wants per-page variations, the component can be refactored to accept props

### Logo Placeholders

Actual logo image files are NOT yet available (listed in the epics Appendix as pending client assets). Implement placeholder boxes:

```
[Avant Legal logo]  [Medicare logo]
```

Each placeholder: a `div` with `bg-muted rounded-md px-3 py-2 text-xs text-muted-foreground font-medium inline-flex items-center gap-1.5` displaying the certification name. When real logos arrive, these will be swapped for `next/image` elements.

For Block 2 (OAIC), include a sub-label "APP compliant" below or beside the logo name.

### Suggested Lucide Icons

- Block 1 (Medicare): `ShieldCheck` — conveys verified compliance
- Block 2 (Privacy): `Lock` — conveys data privacy/protection
- Block 3 (Security): `Shield` — conveys security; or `Server` for data infrastructure feel

Import only the icons used: `import { ShieldCheck, Lock, Shield, Check } from "lucide-react"`

### Card Layout Pattern

Use the same card treatment as other components in the project. Based on the shadcn mist theme and existing patterns:

```tsx
<div className="bg-card rounded-xl border border-border p-6 md:p-8 shadow-sm flex flex-col">
  {/* Icon */}
  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
    <Icon className="h-6 w-6 text-primary" />
  </div>
  {/* Heading */}
  <h3 className="text-lg font-semibold text-foreground md:text-xl">{heading}</h3>
  {/* Bullets */}
  <ul className="mt-4 space-y-2 flex-1">
    {bullets.map(b => (
      <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>{b}</span>
      </li>
    ))}
  </ul>
  {/* Link */}
  <a href="#" className="mt-4 text-sm text-primary hover:underline">{link.label}</a>
  {/* Logos */}
  <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-4">
    {/* logo placeholders */}
  </div>
</div>
```

Use `flex-1` on the bullet list `<ul>` to push logos and links to the bottom, ensuring equal card heights in the grid.

### Block 3 — Secondary Bullets Treatment

Block 3 has two groups of bullets: general security features and certification-specific items. Visually distinguish them:

- Primary bullets: same `Check` icon treatment as other blocks
- Secondary bullets (certifications): use a slightly different treatment, e.g., `Award` or `Badge` Lucide icon, or bold text, or a subtle divider (`<hr className="my-3 border-border" />`) between the groups

### Section Wrapper

```tsx
<section
  role="region"
  aria-label="Compliance and Security"
  className={cn("py-16 md:py-24", className)}
>
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Optional section heading */}
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Three blocks */}
    </div>
  </div>
</section>
```

Consider adding a `SectionHeading` (C-17, Story 1.17) above the grid if it has been built by then. If not yet available, use a simple `h2` or omit the section-level heading (the individual block headings are descriptive enough).

### Project Structure Notes

- Component file: `components/compliance-section.tsx`
- This is shared component `C-09`, used on platform pages 5-8 (Stories 3.2-3.5)
- No page route is created in this story — the component is built in isolation
- The `@/*` path alias maps to project root (see `tsconfig.json`)
- Existing components in `components/`: `theme-provider.tsx`. UI primitives in `components/ui/`: `button.tsx`
- Previously built shared components (Stories 1.1-1.8): SiteHeader, SiteFooter, HeroSection, LogoSlider, StatRow, CtaBanner, FaqAccordion, TestimonialSlider — all in `components/`

### Dependencies (already installed, do NOT add new ones)

- `react` ^19.2.4
- `next` 16.1.7 (App Router, RSC by default)
- `lucide-react` ^1.8.0 — `ShieldCheck`, `Lock`, `Shield`, `Check`
- `@/lib/utils` — `cn()` helper for conditional classnames
- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css` — `--primary`, `--muted`, `--foreground`, `--card`, `--border`, etc.
- No additional packages needed

### Previous Story Intelligence (Story 1.8 - TestimonialSlider)

Key patterns established:
- Components placed directly in `components/` (not `components/ui/`)
- Client components use `"use client"` directive; server components omit it
- Props interfaces exported from the component file
- Consistent section spacing: `py-16 md:py-24`
- Use `next/image` for images, Lucide for icons
- Mock data approach: define inline for development, real data supplied later
- `cn()` used for conditional classnames
- shadcn mist palette tokens used throughout

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.9, ComplianceSection]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-09: used on pages 5, 6, 7, 8]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1: PlatformPage template, compliance field is static]
- [Source: _bmad-output/planning-artifacts/epics.md — Appendix: pending client assets include logo files and PDF links]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/layout.tsx — Inter font configured as --font-sans]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette tokens]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
