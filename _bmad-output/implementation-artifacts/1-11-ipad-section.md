# Story 1.11: IpadSection

Status: ready-for-dev

## Story

As a site visitor,
I want to see a feature showcase for the free iPad offering with audience-specific messaging,
so that I understand the tangible value of joining Conference.care and am motivated to sign up.

## Acceptance Criteria

1. **All features listed** — The four features (pre-configured, cellular data, HD audio/video, encrypted) are each displayed with an icon, title, and description.
2. **Image placeholder rendered** — A device image placeholder (finger clicking on an iPad with platform mockup) is displayed with appropriate aspect ratio and alt text.
3. **`audienceLabel` correctly inserted** — The heading and copy dynamically use the `audienceLabel` prop (e.g., "GPs", "Specialists", "GPs and specialists") to personalize the messaging.
4. **Responsive** — The component adapts from mobile (stacked layout) to desktop (side-by-side features + image), maintaining readability and visual balance at all breakpoints.
5. **CTA button rendered** — A "Receive Your Free iPad" button is displayed, using the shadcn `Button` component.

## Tasks / Subtasks

- [ ] Task 1: Create the IpadSection component (AC: #1, #2, #3, #4, #5)
  - [ ] 1.1 Create file `components/ipad-section.tsx` as a React Server Component (no `"use client"` — this component has no client-side interactivity, just props-driven rendering)
  - [ ] 1.2 Define and export `IpadSectionProps` TypeScript interface with `audienceLabel: string`
  - [ ] 1.3 Implement the heading: `"All {audienceLabel} receive a free iPad"` using template literal or JSX interpolation
  - [ ] 1.4 Implement the copy paragraph: `"Every {audienceLabel} who joins our platform receives a free latest generation iPad to conduct their case conferences."`
  - [ ] 1.5 Implement the feature list as a mapped array of 4 feature objects, each rendered with a Lucide icon, bold title, and description text
  - [ ] 1.6 Implement the device image placeholder using `next/image` with a placeholder `div` (gray background with Lucide `Tablet` icon and descriptive text) until a real image asset is provided
  - [ ] 1.7 Implement the CTA button "Receive Your Free iPad" using shadcn `Button` component with `href="#"` placeholder
  - [ ] 1.8 Handle edge cases: empty `audienceLabel` string (fallback to "clinicians")
- [ ] Task 2: Style and responsive layout (AC: #4)
  - [ ] 2.1 Wrap in `<section>` with consistent section spacing (`py-16 md:py-24`) matching other components
  - [ ] 2.2 Desktop layout: two-column grid (`grid grid-cols-1 lg:grid-cols-2 gap-12`) — features on one side, device image on the other
  - [ ] 2.3 Feature items: icon on the left (`flex gap-4 items-start`), title + description stacked on the right; vertical stack of all 4 features with `space-y-6`
  - [ ] 2.4 Device image placeholder: `aspect-[4/3] rounded-xl bg-muted` with centered icon and text
  - [ ] 2.5 CTA button: placed below the feature list, full-width on mobile, auto-width on desktop
  - [ ] 2.6 Mobile: single column, image below features, CTA at bottom
- [ ] Task 3: Accessibility (AC: #1, #2)
  - [ ] 3.1 Add `aria-label` on the `<section>` element: `"Free iPad offering"`
  - [ ] 3.2 Ensure feature icons have `aria-hidden="true"` (decorative)
  - [ ] 3.3 Image placeholder: descriptive `alt` text for when real image is added
  - [ ] 3.4 CTA button: clear accessible label (button text is self-describing)

## Dev Notes

### Component Architecture

- **File location:** `components/ipad-section.tsx` (root-level `components/` folder, NOT inside `components/ui/` which is reserved for shadcn primitives)
- **Server Component:** This component does NOT need `"use client"` — it has no state, effects, or event handlers. It receives `audienceLabel` as a prop and renders static content. This is consistent with other static section components.
- **No new dependencies.** Use only what is already installed: `lucide-react`, `next/image`, shadcn `Button`.

### Props Interface

```typescript
interface IpadSectionProps {
  audienceLabel: string // "GPs", "Specialists", "GPs and specialists"
}
```

### Feature Data (hardcoded inside component)

```typescript
const features = [
  {
    icon: Settings, // or TabletSmartphone from lucide-react
    title: "Fully configured and ready to use",
    description: "Arrives pre-loaded with the Conference.care app",
  },
  {
    icon: Signal, // or Wifi
    title: "Preloaded with cellular data",
    description: "Reliable conferencing from anywhere, anytime",
  },
  {
    icon: MonitorSpeaker, // or Volume2 or AudioLines
    title: "Crisp HD audio and video",
    description: "Clear communication every time",
  },
  {
    icon: ShieldCheck, // or Lock
    title: "Fully encrypted",
    description: "Meets Australian privacy and security standards",
  },
]
```

Choose semantically appropriate Lucide icons. Good candidates:
- "Fully configured" -> `TabletSmartphone`, `Settings`, or `CheckCircle`
- "Cellular data" -> `Signal`, `Wifi`, or `Radio`
- "HD audio/video" -> `MonitorSpeaker`, `Video`, or `AudioLines`
- "Encrypted" -> `ShieldCheck`, `Lock`, or `KeyRound`

### Layout Pattern

```
[Section: py-16 md:py-24]
  [Container: max-w-6xl mx-auto px-4]
    [Grid: grid-cols-1 lg:grid-cols-2 gap-12 items-center]
      [Left Column]
        [Heading: text-3xl md:text-4xl font-bold tracking-tight]
        [Copy: text-lg text-muted-foreground mt-4]
        [Features: space-y-6 mt-8]
          [Feature: flex gap-4 items-start]
            [Icon Container: shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center]
              [Lucide Icon: w-5 h-5 text-primary]
            [Text]
              [Title: font-semibold text-foreground]
              [Desc: text-sm text-muted-foreground]
        [CTA Button: mt-8]
          [Button variant="default" size="lg"]
      [Right Column]
        [Image Placeholder: aspect-[4/3] rounded-xl bg-muted flex items-center justify-center]
          [Lucide Tablet icon + "iPad mockup" text in muted-foreground]
```

### Styling Tokens (mist palette)

- Heading: `text-foreground` (oklch dark)
- Copy: `text-muted-foreground`
- Feature title: `font-semibold text-foreground`
- Feature description: `text-sm text-muted-foreground`
- Icon container: `bg-primary/10` with `text-primary` icon
- Image placeholder: `bg-muted` background
- CTA: shadcn `Button` default variant (uses `--primary` / `--primary-foreground`)

### Audience Label Usage

The `audienceLabel` prop is interpolated in two places:
1. Heading: `All ${audienceLabel} receive a free iPad`
2. Copy: `Every ${audienceLabel} who joins our platform receives a free latest generation iPad to conduct their case conferences.`

Usage by pages (from epics.md):
- Page 5 (GPs): `audienceLabel="GPs"`
- Page 7 (Specialists): `audienceLabel="Specialists"`
- Page 8 (Practice Owners): `audienceLabel="GPs and specialists"`
- Page 6 (Allied Health): NOT used (iPad section excluded)

### Project Structure Notes

- Component file: `components/ipad-section.tsx`
- This is a shared component (`C-11`) used on pages: For GPs (5), For Specialists (7), For Practice Owners (8). NOT used on For Allied Health (6).
- No page route is created in this story — the component is built in isolation.
- The project root uses `@/*` path alias mapped to `./*` (see `tsconfig.json`).
- Existing components in `components/`: `theme-provider.tsx`. Existing UI in `components/ui/`: `button.tsx`.
- Previously built shared components (stories 1.1-1.8): `SiteHeader`, `SiteFooter`, `HeroSection`, `LogoSlider`, `StatRow`, `CtaBanner`, `FaqAccordion`, `TestimonialSlider` — all in `components/`.

### Dependencies (already installed, do NOT add new ones)

- `react` ^19.2.4
- `next/image` — for image placeholder (ready for real asset later)
- `lucide-react` ^1.8.0 — `ShieldCheck`, `Signal`, `MonitorSpeaker`, `Settings` (or alternatives listed above), `Tablet` (for placeholder)
- `@/lib/utils` — `cn()` helper for conditional classnames
- `@/components/ui/button` — shadcn Button component
- Tailwind CSS 4 — all styling via utility classes
- shadcn style tokens from `globals.css` — `--primary`, `--muted`, `--foreground`, etc.

### What NOT To Do

- Do NOT add `"use client"` — this is a static rendering component
- Do NOT install any new npm packages
- Do NOT create files in `components/ui/` — that directory is for shadcn primitives only
- Do NOT hardcode audience-specific text — always use the `audienceLabel` prop
- Do NOT create a page route — this story is component-only, built in isolation

### References

- [Source: _bmad-output/planning-artifacts/epics.md — Story 1.11, IpadSection]
- [Source: _bmad-output/planning-artifacts/epics.md — Component Inventory, C-11 (used on pages 5, 7, 8)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.1 (PlatformPage template, ipad is optional section #8)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.2 (GP page: iPad included)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.3 (AH page: iPad NOT included)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.4 (Specialist page: iPad included)]
- [Source: _bmad-output/planning-artifacts/epics.md — Story 3.5 (Practice Owner page: iPad included, "GPs and specialists")]
- [Source: components.json — shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css — Tailwind 4 theme with oklch mist palette]
- [Source: package.json — Next.js 16.1.7, Tailwind 4.2.1, lucide-react 1.8.0]
- [Source: tsconfig.json — @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md — Previous story patterns and conventions]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
