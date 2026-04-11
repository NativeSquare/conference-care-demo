# Story 1.7: FAQ Accordion

Status: ready-for-dev

## Story

As a site visitor,
I want to browse an expandable list of frequently asked questions,
so that I can quickly find answers without leaving the page and search engines can index the FAQ content for better discoverability.

## Acceptance Criteria

1. **Accordion items expand/collapse** — Clicking a question toggles its answer open/closed with a smooth animation. Both single-expand and multi-expand modes are supported via a prop.
2. **Renders FAQ structured data in page head** — The component outputs a `<script type="application/ld+json">` block containing valid Schema.org FAQPage structured data for all items, enabling rich results in search engines.
3. **Responsive** — The accordion layout adapts gracefully from mobile to desktop, with readable typography and adequate touch targets at all breakpoints.

## Tasks / Subtasks

- [ ] Task 1: Install shadcn Accordion component (AC: #1)
  - [ ] 1.1 Run `npx shadcn@latest add accordion` to scaffold `components/ui/accordion.tsx` with Radix primitives and project styling
  - [ ] 1.2 Verify the generated file uses the project's `radix-vega` style and `mist` color tokens
- [ ] Task 2: Create the FaqAccordion component (AC: #1, #2, #3)
  - [ ] 2.1 Create file `components/faq-accordion.tsx`
  - [ ] 2.2 Define the TypeScript props interface (see Dev Notes below)
  - [ ] 2.3 Render optional `heading` above the accordion using consistent section heading typography (`text-2xl font-semibold tracking-tight` or reuse `SectionHeading` if available by then)
  - [ ] 2.4 Use shadcn `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent` from `@/components/ui/accordion`
  - [ ] 2.5 Map `items` array to `AccordionItem` elements with `question` as trigger and `answer` as content
  - [ ] 2.6 Set `type` prop on `<Accordion>`: use `"single"` with `collapsible={true}` when `allowMultiple` is false/undefined; use `"multiple"` when `allowMultiple` is true
  - [ ] 2.7 Use stable `value` keys for each item (e.g., `faq-{index}`)
  - [ ] 2.8 Ensure answer text supports multi-paragraph content (render as `<p>` blocks or use `whitespace-pre-line` if answers contain newlines)
- [ ] Task 3: Add Schema.org FAQ structured data (AC: #2)
  - [ ] 3.1 Inside the component, render a `<script type="application/ld+json">` element containing the FAQPage schema
  - [ ] 3.2 Build the JSON-LD object: `@context: "https://schema.org"`, `@type: "FAQPage"`, `mainEntity` array with each item as `{ @type: "Question", name: question, acceptedAnswer: { @type: "Answer", text: answer } }`
  - [ ] 3.3 Use `dangerouslySetInnerHTML` with `JSON.stringify` to inject the script tag safely
  - [ ] 3.4 Sanitize question/answer strings (strip HTML tags if any) before inserting into JSON-LD to prevent injection
- [ ] Task 4: Create mock data for development (AC: #1, #3)
  - [ ] 4.1 Create a small mock FAQ array (5-8 items) to test the component in isolation — can be placed in a test page or storybook-like route
- [ ] Task 5: Export and verify (AC: #1, #2, #3)
  - [ ] 5.1 Export the component from `components/faq-accordion.tsx`
  - [ ] 5.2 Temporarily render on a test route to verify accordion behavior and validate JSON-LD output using browser dev tools or Google Rich Results Test

## Dev Notes

### Architecture & Conventions

- **Framework:** Next.js 16 App Router with RSC. This component can be a Server Component — Radix Accordion requires client interactivity, so the shadcn `accordion.tsx` in `components/ui/` will have `"use client"` already. The outer `FaqAccordion` wrapper can also be a client component or server component that composes the client accordion — since it uses the interactive `<Accordion>`, mark `faq-accordion.tsx` as `"use client"`.
- **Styling:** Tailwind CSS 4 utility classes exclusively. The project uses `tw-animate-css` for animations; shadcn Accordion already includes smooth open/close animations via Radix `data-[state=open]` / `data-[state=closed]` attributes with CSS transitions.
- **shadcn:** Style `radix-vega`, base color `mist`. Install accordion via `npx shadcn@latest add accordion`. This will create `components/ui/accordion.tsx`. The component aliases are: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Icons:** Lucide React (`lucide-react` v1.8.0). The shadcn Accordion trigger already includes a `ChevronDown` icon from Lucide that rotates on open.
- **Font:** Inter (sans-serif) set as `--font-sans` in layout.

### shadcn Accordion Usage

The shadcn Accordion wraps `@radix-ui/react-accordion` (v1.2.12, already in lockfile via `radix-ui` meta-package). Key API:

```tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

// Single-expand (default):
<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question text</AccordionTrigger>
    <AccordionContent>Answer text</AccordionContent>
  </AccordionItem>
</Accordion>

// Multi-expand:
<Accordion type="multiple">
  ...
</Accordion>
```

- `type="single"` + `collapsible` allows one item open at a time (clicking the open item closes it).
- `type="multiple"` allows any number of items open simultaneously.
- Animations are handled by shadcn's built-in styles using `data-[state=open]` and `data-[state=closed]` with height transitions. No additional animation code needed.

### Schema.org FAQ Structured Data

The JSON-LD block must follow this exact schema for Google rich results:

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is case conferencing?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Case conferencing is..."
      }
    }
  ]
}
```

**Implementation approach:** Render a `<script type="application/ld+json">` element directly inside the component's JSX. In Next.js App Router, this will be included in the server-rendered HTML and picked up by search engine crawlers. Use `dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}` to output the JSON safely.

**Important:** Do NOT use `next/head` or `next/script` for this — in App Router, use the `<script>` element directly in JSX or use the `metadata` export at the page level. Since this is a reusable component (not a page), rendering the script inline is the correct pattern.

### Props Interface

```typescript
interface FaqAccordionProps {
  items: { question: string; answer: string }[]
  heading?: string
  allowMultiple?: boolean  // false = single-expand (default), true = multi-expand
}
```

### Responsive Design

- Full width within its container, max-width constrained by the parent section/layout.
- On mobile: accordion triggers should have adequate padding (min 44px touch target height).
- Text sizes: question triggers in `text-base font-medium` (or shadcn default), answers in `text-sm` or `text-base text-muted-foreground`.
- The shadcn Accordion already provides responsive-friendly styling. No special breakpoint-based layout changes needed — it's a vertical list at all sizes.

### Project Structure Notes

- Component file: `components/faq-accordion.tsx`
- shadcn UI file (auto-generated): `components/ui/accordion.tsx`
- This is a shared component (`C-07`) used on pages: For Providers (3), For Patients (4), and all Platform pages (5, 6, 7, 8). It will be imported by those page compositions later.
- No page route is created in this story — the component is built in isolation.
- Path alias: `@/*` maps to `./*` (see `tsconfig.json`).
- Existing UI components: `components/ui/button.tsx`. Custom shared components go directly in `components/`.

### Previous Story Patterns

Stories 1.1-1.4 established these patterns to follow:
- Shared components live in `components/` (not `components/ui/`). The `ui/` subdirectory is reserved for shadcn-generated primitives.
- Props interfaces are defined in the same file as the component.
- Components are built in isolation with mock data, not wired to pages yet.
- Use `"use client"` directive only when the component needs client-side interactivity.

### What NOT To Do

- Do NOT install any third-party accordion library. Use shadcn's built-in Accordion component.
- Do NOT use `next/head` for the JSON-LD script — that's Pages Router. In App Router, use inline `<script>` in JSX.
- Do NOT hardcode FAQ content — the component must be fully data-driven via the `items` prop.
- Do NOT skip the `collapsible` prop when using `type="single"` — without it, users cannot close the last open item.

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.7]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/layout.tsx -- Inter font, ThemeProvider wrapper]
- [Source: app/globals.css -- Tailwind 4 theme with oklch colors, mist palette]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, radix-ui 1.4.3, lucide-react 1.8.0]
- [Source: pnpm-lock.yaml -- @radix-ui/react-accordion 1.2.12 already resolved]
- [Source: tsconfig.json -- @/* path alias]
- [Source: _bmad-output/implementation-artifacts/1-4-logo-slider.md -- previous story patterns]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
