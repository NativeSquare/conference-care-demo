# Story 1.10: ClinicalSupportTeam

Status: ready-for-dev

## Story

As a site visitor evaluating Conference.care,
I want to see a dedicated clinical support team section with an animated "Available 24/7" badge, team member photos, and a list of support topics,
so that I feel confident that expert clinical support is available around the clock if I sign up.

## Acceptance Criteria

1. **Badge animates** — A pulsing "Available 24/7" badge is rendered above the heading with a visible, continuous pulse animation (CSS-driven, no JS).
2. **Team members displayed** — Each member in the `members` array is rendered as a card with circular photo (or placeholder fallback), name, and title.
3. **`audienceLabel` correctly inserted into copy** — The descriptive paragraph dynamically interpolates the `audienceLabel` prop (e.g. "GPs", "Allied health clinicians", "Specialists") into the sentence: "{audienceLabel} have direct access to our clinician-led support team for guidance on clinical, administrative, and compliance aspects of case conferencing."
4. **Responsive** — The component adapts from mobile (stacked layout) to desktop (multi-column layout) at all breakpoints, maintaining readability and visual balance.
5. **Support topics listed** — The `assistTopics` string array renders as a visible list of topic items.
6. **Platform mockup placeholder** — A styled placeholder block representing the platform screenshot with a "Call Support" button is rendered.

## Tasks / Subtasks

- [ ] Task 1: Create the ClinicalSupportTeam component (AC: #1, #2, #3, #4, #5, #6)
  - [ ] 1.1 Create file `components/clinical-support-team.tsx` — Server Component (no `"use client"` needed; no state or event handlers required; the pulse animation is pure CSS)
  - [ ] 1.2 Define and export `ClinicalSupportTeamProps` TypeScript interface:
    ```typescript
    interface TeamMember {
      name: string
      title: string
      photo?: string
    }

    interface ClinicalSupportTeamProps {
      audienceLabel: string
      members: TeamMember[]
      assistTopics: string[]
    }
    ```
  - [ ] 1.3 Implement the pulsing "Available 24/7" badge:
    - Use a `<span>` with `inline-flex items-center gap-1.5 rounded-full bg-green-100 text-green-700 text-xs font-semibold px-3 py-1` (or `bg-primary/10 text-primary`)
    - Add a pulsing dot before the text: a small `<span>` with `w-2 h-2 rounded-full bg-green-500 animate-pulse` (Tailwind's built-in `animate-pulse` keyframe)
    - Position above the heading, centered or left-aligned depending on section layout
  - [ ] 1.4 Render the heading: "Clinically-Trained Support Team" using consistent heading typography (`text-2xl md:text-3xl font-bold text-foreground`)
  - [ ] 1.5 Render the dynamic copy paragraph interpolating `audienceLabel`:
    ```
    {audienceLabel} have direct access to our clinician-led support team for guidance on clinical, administrative, and compliance aspects of case conferencing.
    ```
    Style: `text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl`
  - [ ] 1.6 Render team member cards in a responsive grid (`grid grid-cols-1 sm:grid-cols-3 gap-6`)
    - Each card: circular photo (or initial fallback), name (font-semibold), title (text-sm text-muted-foreground)
    - Use `next/image` for photos with `width={80} height={80} className="rounded-full object-cover"`
    - Fallback when `photo` is undefined: initials circle (same pattern as TestimonialSlider Story 1.8 — `name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)` on `rounded-full bg-muted flex items-center justify-center text-muted-foreground font-semibold w-20 h-20`)
  - [ ] 1.7 Render the support topics list from `assistTopics` array:
    - Use Lucide `Check` or `CheckCircle` icon next to each topic for visual reinforcement
    - Layout: `flex flex-wrap gap-3` as pill badges, or a vertical list with check icons — pills are preferred for compactness
    - Each pill: `inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm text-foreground`
  - [ ] 1.8 Render the platform mockup placeholder:
    - A `div` with `rounded-xl border border-border bg-muted/50 p-8 flex flex-col items-center justify-center min-h-[200px]`
    - Placeholder text: "Platform screenshot" in `text-muted-foreground text-sm`
    - "Call Support" button using shadcn `Button` component: `<Button variant="default">Call Support</Button>` — non-functional placeholder (no onClick needed)
    - Optionally use Lucide `Phone` icon inside the button: `<Phone className="mr-2 h-4 w-4" />`

- [ ] Task 2: Layout and responsive design (AC: #4)
  - [ ] 2.1 Wrap in `<section>` with consistent section spacing: `py-16 md:py-24`
  - [ ] 2.2 Inner container: `max-w-6xl mx-auto px-4 md:px-6`
  - [ ] 2.3 Desktop layout (md+): two-column grid — left column contains badge + heading + copy + team members + topics; right column contains the platform mockup placeholder. Use `grid grid-cols-1 md:grid-cols-2 gap-12 items-center`
  - [ ] 2.4 Mobile layout (< md): single column, everything stacked vertically with appropriate spacing (`space-y-6`)
  - [ ] 2.5 Ensure the badge is visually above the heading with `mb-4` spacing

- [ ] Task 3: Accessibility
  - [ ] 3.1 Add `role="region"` and `aria-label="Clinical support team"` on the outer `<section>`
  - [ ] 3.2 Heading: use `<h2>` for "Clinically-Trained Support Team"
  - [ ] 3.3 Team member photos: `alt={member.name}` on each image
  - [ ] 3.4 Support topics list: wrap in a `<ul>` with `role="list"` for semantic clarity
  - [ ] 3.5 Badge: add `aria-label="Available 24 hours a day, 7 days a week"` for screen readers

- [ ] Task 4: Create mock data for development verification
  - [ ] 4.1 Create a development preview or demo usage comment showing default props:
    ```typescript
    // Example usage:
    <ClinicalSupportTeam
      audienceLabel="GPs"
      members={[
        { name: "Dr Daniel Nguyen FRACGP", title: "General Practitioner" },
        { name: "Trent Raykos", title: "Physiotherapist" },
        { name: "Jerome Gillbard", title: "Psychologist" },
      ]}
      assistTopics={[
        "Conference planning",
        "Technical troubleshooting",
        "Suitable patients",
        "Medicare compliance",
      ]}
    />
    ```

## Dev Notes

### Component Architecture

- **File location:** `components/clinical-support-team.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** This component does NOT need `"use client"`. There is no state, no event handlers, and no browser-only APIs. The pulse animation is pure CSS via Tailwind's `animate-pulse` utility. This keeps the component zero-JS on the client.
- **Shared component `C-10`:** Used on platform pages 5 (GPs), 6 (Allied Health), 7 (Specialists), 8 (Practice Owners) via the `PlatformPage` template (Story 3.1). It sits at position 9 in the section order of the platform page template.

### Pulsing Badge Implementation

Use Tailwind's built-in `animate-pulse` class on a small dot element. This uses the `@keyframes pulse` already defined in Tailwind (`opacity: 1 -> 0.5 -> 1` over 2s). No custom keyframes needed.

```tsx
<span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
  <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
  Available 24/7
</span>
```

If the project prefers to stay within the mist color token system rather than hardcoded green, use `bg-primary/10 text-primary` for the pill and `bg-primary` for the dot. Green is more universally associated with "available/online" status, so green is the recommended choice.

### Photo Fallback Pattern (Reuse from Story 1.8)

Same initials-based fallback used in TestimonialSlider:
- Extract initials: `name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)`
- Render: `div` with `rounded-full bg-muted flex items-center justify-center text-muted-foreground font-semibold` sized `w-20 h-20`

When `photo` IS provided:
- Use `next/image` with `width={80} height={80}`, `className="rounded-full object-cover"`, `alt={member.name}`

### Content from Documentation

Default team members (to be passed as props by consuming pages):
1. Dr Daniel Nguyen FRACGP — General Practitioner
2. Trent Raykos — Physiotherapist
3. Jerome Gillbard — Psychologist

Default support topics:
1. Conference planning
2. Technical troubleshooting
3. Suitable patients
4. Medicare compliance

### Platform Mockup Placeholder

This is intentionally a placeholder — the actual platform screenshot will be provided later by the client. The placeholder should look polished (rounded border, muted background, centered content) to demonstrate the intended layout. The "Call Support" button inside the mockup should use shadcn `Button` to stay consistent with the design system but does NOT need a click handler.

### Styling Tokens (mist palette)

- Heading: `text-foreground` via `text-2xl md:text-3xl font-bold`
- Body copy: `text-muted-foreground`
- Badge pill background: `bg-green-100` (or `bg-primary/10`)
- Badge pill text: `text-green-700` (or `text-primary`)
- Pulsing dot: `bg-green-500` (or `bg-primary`)
- Team member name: `font-semibold text-foreground`
- Team member title: `text-sm text-muted-foreground`
- Topic pills: `bg-muted text-foreground`
- Mockup placeholder: `border border-border bg-muted/50 rounded-xl`
- Section background: transparent (inherits page background)

### Project Structure Notes

- Component file: `components/clinical-support-team.tsx`
- Existing components in `components/`: `theme-provider.tsx`, and previously built shared components from stories 1.1-1.8 (`SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider`)
- Existing UI components in `components/ui/`: `button.tsx`
- No page route is created in this story — the component is built in isolation
- The project root uses `@/*` path alias mapped to `./*` (`tsconfig.json`)

### Dependencies (already installed, do NOT add new ones)

- `react` ^19.2.4
- `next` 16.1.7 — `next/image` for team member photos
- `lucide-react` ^1.8.0 — `Check` or `CheckCircle` for topic list, `Phone` for Call Support button
- `@/lib/utils` — `cn()` helper for conditional classnames
- `@/components/ui/button` — shadcn `Button` for the "Call Support" placeholder button
- Tailwind CSS 4 — all styling via utility classes, `animate-pulse` built-in
- shadcn style tokens from `globals.css` — `--primary`, `--muted`, `--foreground`, etc.

**DO NOT install any new npm packages. Everything needed is already available.**

### Anti-Patterns to Avoid

- **DO NOT** use `"use client"` — this component has no client-side interactivity
- **DO NOT** add custom `@keyframes` for the pulse — use Tailwind's built-in `animate-pulse`
- **DO NOT** create a separate CSS file — all styling via Tailwind utility classes
- **DO NOT** place the file in `components/ui/` — that directory is reserved for shadcn primitives
- **DO NOT** hardcode the audience label, team members, or topics — all are props
- **DO NOT** install any new dependencies

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.10, ClinicalSupportTeam]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-10 (used on pages 5, 6, 7, 8)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template, section order position 9)]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md — Photo fallback pattern, styling conventions]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias mapped to ./]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
