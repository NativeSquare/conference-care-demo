# Story 1.2: Site Footer

Status: ready-for-dev

## Story

As a site visitor,
I want a consistent, informative footer on every page,
so that I can quickly navigate, find contact info, access legal pages, and connect on social media.

## Acceptance Criteria

1. **Responsive layout** -- columns on desktop (4+ columns), stacked on mobile
2. **All links functional** -- every navigation link, legal link, social icon, and email link works correctly
3. **Consistent with site color scheme** -- uses the mist/primary palette defined in globals.css via CSS custom properties

## Tasks / Subtasks

- [ ] Task 1: Create SiteFooter component file (AC: #1, #3)
  - [ ] 1.1 Create `components/site-footer.tsx` as a React Server Component (RSC)
  - [ ] 1.2 Import `Link` from `next/link` for internal navigation and Lucide icons for social placeholders
  - [ ] 1.3 Structure the footer into a responsive grid: Logo column, Navigation columns, Contact/Social column
- [ ] Task 2: Logo + tagline section (AC: #3)
  - [ ] 2.1 Render the Conference.care logo (text-based placeholder: "Conference.care" in bold)
  - [ ] 2.2 Add tagline text below the logo (e.g. "Connected Care. Better Care.")
  - [ ] 2.3 Add the "Supporting Indigenous communities" mention below the tagline
- [ ] Task 3: Navigation link columns (AC: #2)
  - [ ] 3.1 Create column "Who We Are" linking to `/who-we-are`
  - [ ] 3.2 Create column "Why Case Conferencing" with sub-links: For Providers (`/why-case-conferencing/providers`), For Patients (`/why-case-conferencing/patients`)
  - [ ] 3.3 Create column "Our Platform" with sub-links: For GPs (`/platform/gps`), For Allied Health (`/platform/allied-health`), For Specialists (`/platform/specialists`), For Practice Owners (`/platform/practice-owners`)
  - [ ] 3.4 Create column with links: Our Clinicians (`/clinicians`), Contact (`/contact`)
- [ ] Task 4: Contact + social links (AC: #2)
  - [ ] 4.1 Display `gp@conference.care` as a clickable mailto link
  - [ ] 4.2 Add social link icon placeholders using Lucide icons (Facebook, Twitter/X, LinkedIn, Instagram) -- href="#" for now
- [ ] Task 5: Copyright + legal row (AC: #2)
  - [ ] 5.1 Add copyright line: "(c) {currentYear} Conference.care. All rights reserved."
  - [ ] 5.2 Add Privacy Policy link (`/privacy-policy`)
  - [ ] 5.3 Add Terms link (`/terms`)
- [ ] Task 6: Responsive styling (AC: #1)
  - [ ] 6.1 Desktop: multi-column grid layout (logo col + 2-3 nav cols + contact col)
  - [ ] 6.2 Tablet: 2-column grid
  - [ ] 6.3 Mobile: single column, stacked sections
  - [ ] 6.4 Consistent spacing, separator line above footer
- [ ] Task 7: Integration into layout (AC: #1, #2, #3)
  - [ ] 7.1 Import and render `SiteFooter` in `app/layout.tsx` below `{children}`

## Dev Notes

### Technical Stack & Conventions

- **Framework:** Next.js 16 App Router with RSC -- the footer is purely presentational, so it MUST be a Server Component (no `"use client"` directive)
- **Styling:** Tailwind CSS 4 utility classes only. Use the CSS custom properties defined in `app/globals.css` (mist palette). Never hardcode colors -- always use semantic tokens: `text-foreground`, `text-muted-foreground`, `bg-muted`, `border-border`, etc.
- **Icons:** `lucide-react` (already installed v1.8.0). Import individual icons: `import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react"`
- **Links:** Use `next/link` `Link` component for all internal routes. Use `<a>` for external links and mailto.
- **Utility:** Use `cn()` from `@/lib/utils` for conditional class merging
- **shadcn style:** radix-vega style, mist base color. The footer does NOT need shadcn UI components (no Button, Card, etc.) -- it is plain HTML + Tailwind. Keep it simple.

### File Structure

| Action | Path | Notes |
|--------|------|-------|
| CREATE | `components/site-footer.tsx` | Main footer component (RSC, no "use client") |
| MODIFY | `app/layout.tsx` | Add `<SiteFooter />` import + render after `{children}` |

### Navigation Structure (mirror of header)

The footer nav columns must mirror the header navigation from Story 1.1:

```
Who We Are          -> /who-we-are
Why Case Conferencing
  For Providers     -> /why-case-conferencing/providers
  For Patients      -> /why-case-conferencing/patients
Our Platform
  For GPs           -> /platform/gps
  For Allied Health -> /platform/allied-health
  For Specialists   -> /platform/specialists
  For Practice Owners -> /platform/practice-owners
Our Clinicians      -> /clinicians
Contact             -> /contact
```

### Color & Theming Guidance

- Footer background: use `bg-muted` or `bg-muted/50` for subtle contrast against the page `bg-background`
- Heading text: `text-foreground` (bold)
- Link text: `text-muted-foreground` with `hover:text-foreground` transition
- Border/separator: `border-border`
- Social icons: `text-muted-foreground` with `hover:text-primary` transition
- Copyright text: `text-muted-foreground text-sm`

### Anti-Pattern Warnings

- DO NOT add `"use client"` -- this component has zero interactivity
- DO NOT use any external library for the footer layout (no grid libraries, no CSS-in-JS)
- DO NOT hardcode hex/oklch color values -- always use Tailwind semantic tokens
- DO NOT create a separate CSS file -- use Tailwind utilities only
- DO NOT add dark mode toggle logic in the footer -- `next-themes` handles this globally via `ThemeProvider` in `layout.tsx`
- DO NOT duplicate the navigation data as a separate config file for this story alone -- inline the links directly. A shared nav config may be extracted later when the header (Story 1.1) is also built
- DO NOT use `<Image>` from next/image for the logo unless an actual image asset exists -- use text placeholder for now

### Accessibility

- Use semantic HTML: `<footer>`, `<nav>`, `<ul>`, `<li>`, `<a>`
- Add `aria-label="Footer navigation"` on the `<nav>` element
- Social links must have `aria-label` attributes (e.g., `aria-label="Facebook"`) since they are icon-only
- Email link: use `href="mailto:gp@conference.care"`

### Project Structure Notes

- Alignment: component goes in `components/site-footer.tsx` at root level (not in `components/ui/` which is reserved for shadcn primitives)
- The `@/` path alias maps to project root per `tsconfig.json`
- Existing pattern from `components/theme-provider.tsx`: named export, function component

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.2 -- Site Footer]
- [Source: _bmad-output/planning-artifacts/epics.md#Reusable Components Inventory -- C-02]
- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.1 -- navigation structure reference]
- [Source: app/globals.css -- mist color palette CSS custom properties]
- [Source: components.json -- shadcn config: radix-vega style, mist base color, RSC enabled]
- [Source: app/layout.tsx -- layout integration point, Inter font, ThemeProvider wrapper]
- [Source: package.json -- lucide-react v1.8.0, next 16.1.7, tailwindcss 4.2.1]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
