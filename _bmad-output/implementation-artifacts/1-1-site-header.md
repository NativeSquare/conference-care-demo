# Story 1.1: Site Header & Navigation

Status: ready-for-dev

## Story

As a **site visitor**,
I want a responsive, sticky header with navigation links, dropdown menus, and action buttons,
so that I can easily navigate the site on any device and quickly access sign-up, login, or demo requests.

## Acceptance Criteria

1. **Desktop navigation**: All nav items visible in the header bar; dropdown menus for "Why Case Conferencing" and "Our Platform" open on hover and close on mouse leave.
2. **Mobile hamburger menu**: A hamburger icon triggers a slide-in drawer containing all navigation links, nested dropdowns (tap to expand), and action buttons.
3. **Sticky behavior**: Header sticks to the top of the viewport on scroll with a subtle backdrop blur (`backdrop-blur-md`) and a semi-transparent background.
4. **Active route highlighting**: The current route's nav link is visually distinguished (e.g., `text-primary` or underline) using `usePathname()`.
5. **Responsive at all breakpoints**: Seamless transition between mobile drawer (below `lg`) and desktop nav bar (`lg` and above).

## Navigation Data Structure

```typescript
// File: lib/navigation.ts

export type NavItem = {
  label: string
  href: string
  children?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Who We Are", href: "/who-we-are" },
  {
    label: "Why Case Conferencing",
    href: "#",
    children: [
      { label: "For Providers", href: "/why-case-conferencing/providers" },
      { label: "For Patients", href: "/why-case-conferencing/patients" },
    ],
  },
  {
    label: "Our Platform",
    href: "#",
    children: [
      { label: "For GPs", href: "/platform/gps" },
      { label: "For Allied Health", href: "/platform/allied-health" },
      { label: "For Specialists", href: "/platform/specialists" },
      { label: "For Practice Owners", href: "/platform/practice-owners" },
    ],
  },
  { label: "Our Clinicians", href: "/clinicians" },
  { label: "Contact", href: "/contact" },
]

export const ACTION_BUTTONS = [
  { label: "Sign Up", href: "/sign-up", variant: "default" as const },
  { label: "Log In", href: "/login", variant: "outline" as const },
  { label: "Request Demo", href: "/request-demo", variant: "secondary" as const },
]
```

## Tasks / Subtasks

- [ ] **Task 1: Install shadcn NavigationMenu** (AC: #1, #2)
  - [ ] Run `npx shadcn@latest add navigation-menu sheet` to install the NavigationMenu and Sheet (drawer) components
  - [ ] Verify `components/ui/navigation-menu.tsx` and `components/ui/sheet.tsx` are created

- [ ] **Task 2: Create navigation data** (AC: #1, #2)
  - [ ] Create `lib/navigation.ts` with `NavItem` type, `NAV_ITEMS` array, and `ACTION_BUTTONS` array as specified above

- [ ] **Task 3: Build SiteHeader component** (AC: #1, #3, #4, #5)
  - [ ] Create `components/site-header.tsx` as a **client component** (`"use client"`)
  - [ ] Implement sticky header: `fixed top-0 inset-x-0 z-50` with scroll-dependent background transition (transparent at top, `bg-background/80 backdrop-blur-md border-b` when scrolled)
  - [ ] Use a scroll listener (`useEffect` + `useState`) to toggle the scrolled state
  - [ ] Desktop nav (`hidden lg:flex`): render `NavigationMenu` with `NavigationMenuList`, `NavigationMenuItem`, `NavigationMenuTrigger` (for dropdowns), `NavigationMenuContent`, and `NavigationMenuLink`
  - [ ] Active link detection: use `usePathname()` from `next/navigation` and apply active style when pathname starts with the nav item's `href`
  - [ ] Render action buttons using shadcn `Button` with `asChild` wrapping `next/link` `Link`
  - [ ] Add `h-16` height and proper padding; export a spacer `<div className="h-16" />` or use body padding to prevent content hiding under the fixed header

- [ ] **Task 4: Build mobile drawer** (AC: #2, #4, #5)
  - [ ] Use shadcn `Sheet` (side="left") triggered by a hamburger button (`Menu` icon from `lucide-react`), visible only below `lg` breakpoint (`lg:hidden`)
  - [ ] Inside the sheet: render logo, all nav items as vertical list, dropdowns as collapsible sections (use `Collapsible` from radix or simple `useState` toggle with `ChevronDown` rotation)
  - [ ] Include action buttons at bottom of drawer
  - [ ] Close drawer on link click (use `onOpenChange` state or `SheetClose` wrappers)

- [ ] **Task 5: Add logo** (AC: #1, #2)
  - [ ] Place a placeholder logo (text "conference.care" styled with `font-bold text-xl text-primary`) wrapped in `next/link` linking to `/`
  - [ ] When a real SVG/image logo is provided, swap the text for `next/image` with proper `alt` text

- [ ] **Task 6: Integrate in layout** (AC: #3, #5)
  - [ ] Import `SiteHeader` in `app/layout.tsx` and render it above `{children}` inside the `<body>` (within `ThemeProvider`)
  - [ ] Add a spacer `<div className="h-16" />` after `<SiteHeader />` to offset fixed positioning

- [ ] **Task 7: Manual smoke test** (AC: #1-#5)
  - [ ] `pnpm dev` -- verify desktop nav renders, dropdowns open on hover, sticky blur on scroll
  - [ ] Resize to mobile -- verify hamburger appears, drawer slides in, all links present, drawer closes on click
  - [ ] Navigate between routes -- verify active link highlighting updates
  - [ ] Run `pnpm typecheck` and `pnpm lint` -- zero errors

## Dev Notes

### Architecture & Tech Stack

- **Next.js 16** with App Router and React Server Components (RSC) -- however `SiteHeader` must be a **client component** because it uses `usePathname()`, `useState`, `useEffect` for scroll detection, and interactive Sheet/NavigationMenu components.
- **Tailwind CSS 4** -- use utility classes directly; the project uses `tw-animate-css` for animation utilities.
- **shadcn radix-vega style, mist base color** -- all UI primitives come from `@/components/ui/`. The Button component is already installed. NavigationMenu and Sheet must be added via `npx shadcn@latest add`.
- **Radix UI** -- imported as `radix-ui` (v1.4.3 monorepo package). shadcn components wrap Radix primitives.
- **Lucide React** -- use `Menu`, `ChevronDown`, `X` icons. Import from `lucide-react`.
- **Inter font** -- already configured as `--font-sans` in `app/layout.tsx`.
- **Path aliases**: `@/components`, `@/lib`, `@/hooks` -- defined in `tsconfig.json` and `components.json`.

### Critical Implementation Rules

1. **DO NOT install any external navigation or drawer library.** Use only shadcn `NavigationMenu` (Radix NavigationMenu) and shadcn `Sheet` (Radix Dialog).
2. **DO NOT create a custom CSS file** for the header. Use Tailwind utilities exclusively.
3. **DO NOT use `"use server"` directives** in this component. It is a client component.
4. **Use `next/link`** for all internal navigation -- not `<a>` tags. This ensures client-side navigation with prefetching.
5. **The header height is `h-16` (4rem / 64px).** This is the standard for the entire site. All page content must account for this offset.
6. **Scroll listener cleanup**: always return a cleanup function from `useEffect` to remove the scroll event listener.
7. **`cn()` utility**: use `cn()` from `@/lib/utils` for conditional class merging -- it is already installed and uses `clsx` + `tailwind-merge`.

### shadcn NavigationMenu Usage (radix-vega style)

The shadcn NavigationMenu for the `radix-vega` style uses these key exports:
- `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`
- `NavigationMenuTrigger` -- for dropdown parent items (renders a button with chevron)
- `NavigationMenuContent` -- the dropdown panel that appears
- `NavigationMenuLink` -- for leaf items inside content or standalone links
- `navigationMenuTriggerStyle()` -- a utility function to style standalone links like triggers

For standalone links (non-dropdown), wrap `Link` in `NavigationMenuLink` and apply `navigationMenuTriggerStyle()`.

For dropdown items, use `NavigationMenuTrigger` + `NavigationMenuContent` containing a list of `NavigationMenuLink` items.

### shadcn Sheet Usage

- `Sheet`, `SheetTrigger`, `SheetContent`, `SheetHeader`, `SheetTitle`, `SheetClose`
- Use `side="left"` for the slide-in direction
- `SheetTitle` is **required** for accessibility (even if visually hidden with `sr-only`)

### File Structure

```
components/
  site-header.tsx          # Main SiteHeader client component
  ui/
    button.tsx             # Already exists
    navigation-menu.tsx    # Added by shadcn CLI
    sheet.tsx              # Added by shadcn CLI
lib/
  navigation.ts            # Nav data + types
  utils.ts                 # Already exists (cn utility)
app/
  layout.tsx               # Import and render SiteHeader here
```

### Project Structure Notes

- All custom components go in `components/` (not in `app/` or a separate `src/` directory -- there is no `src/` in this project).
- UI primitives from shadcn go in `components/ui/`.
- Shared data/types/config go in `lib/`.
- The project uses `pnpm` as package manager.

### Existing Patterns from Codebase

- `app/layout.tsx` wraps children in `<ThemeProvider>` -- the SiteHeader goes inside this provider.
- Font setup: Inter as `--font-sans`, Geist Mono as `--font-mono`. The header uses the default sans font.
- The globals.css uses `@import "shadcn/tailwind.css"` for design tokens -- all color variables (`--primary`, `--background`, etc.) are available.
- Dark mode is supported via `next-themes` with class-based toggling (`.dark` class on `<html>`).

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 1.1]
- [Source: components.json] -- shadcn config (radix-vega, mist, rsc: true)
- [Source: package.json] -- dependency versions
- [Source: app/layout.tsx] -- existing layout structure
- [Source: app/globals.css] -- CSS variable definitions

## Dev Agent Record

### Agent Model Used

(to be filled during implementation)

### Debug Log References

### Completion Notes List

### File List
