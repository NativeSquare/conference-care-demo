# Story 7.1: Contact Page

Status: ready-for-dev

## Story

As a site visitor (patient or healthcare provider),
I want a contact page with a toggle between patient and provider forms, plus a testimonial sidebar,
so that I can easily reach Conference.care with the right context for my enquiry and feel reassured by social proof while doing so.

## Acceptance Criteria

1. **Toggle switches between patient and provider forms** -- Two toggle buttons ("I'm a patient" / "I'm a provider") switch the displayed form. The active toggle is visually distinct. Transition between forms is smooth (animated).
2. **All fields render with correct types** -- Patient form: Name (text), Email (email), Phone (tel), Reason (select), Message (textarea). Provider form: Name (text), Email (email), Phone (tel), Provider type (select), Reason (select), Message (textarea).
3. **Validation works on submit** -- All fields are required. Email validates format (contains `@` and domain). Phone validates Australian format (digits, optional leading `+61` or `0`, 10+ digits). Validation errors display as accessible inline messages below each field.
4. **Reason dropdowns have correct options per form** -- Patient reasons: "I want to request a case conference", "I have a query about an upcoming or past case conference", "I wish to access my information". Provider reasons: "I wish to learn more", "I wish to sign up myself", "I wish to sign up my clinic", "Other".
5. **Provider type dropdown renders** -- Provider form includes a Provider type dropdown with options: "GP", "Specialist", "Allied health".
6. **Right side testimonials rotate** -- The right column uses the shared `TestimonialSlider` (C-08) with 3 placeholder testimonials. Auto-rotation and manual navigation work.
7. **Responsive: stacks vertically on mobile** -- Two-column layout on desktop (form left, testimonials right). Single column stacked on mobile (form first, then testimonials).
8. **Form submission logs data (email integration deferred)** -- On valid submit, form data is logged to the console including the target email address (`patients@conference.care` for patient form, `clinicians@conference.care` for provider form). A success message is shown. No actual email is sent.

## Tasks / Subtasks

- [ ] Task 1: Create the route and page file (AC: #1, #7)
  - [ ] 1.1 Create directory `app/contact/`
  - [ ] 1.2 Create `app/contact/page.tsx` as a React Server Component
  - [ ] 1.3 Export metadata: `title: "Contact | Conference.care"`, `description: "Get in touch with Conference.care. Patients and healthcare providers can reach us anytime."`
  - [ ] 1.4 Import and compose the two-column layout: `ContactFormSection` (left) + `ContactSidebar` (right)
  - [ ] 1.5 Layout: `<div className="container mx-auto px-4 py-16 md:py-24"><div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">` -- form left, sidebar right

- [ ] Task 2: Create the ContactFormSection component (AC: #1, #2, #3, #4, #5, #8)
  - [ ] 2.1 Create file `components/sections/contact-form-section.tsx` with `"use client"` directive (requires state for toggle, form fields, validation, submission)
  - [ ] 2.2 Render heading: `<h1 className="text-3xl md:text-4xl font-bold tracking-tight">Get in touch</h1>`
  - [ ] 2.3 Render subheading: `<p className="text-muted-foreground mt-2">You can reach us anytime via <a href="mailto:gp@conference.care" className="text-primary underline">gp@conference.care</a></p>`
  - [ ] 2.4 Implement toggle state: `const [formType, setFormType] = useState<"patient" | "provider">("patient")`
  - [ ] 2.5 Render toggle buttons using two shadcn `Button` components side by side in a `flex gap-2` container. Active button: `variant="default"`. Inactive button: `variant="outline"`. Labels: "I'm a patient" / "I'm a provider".
  - [ ] 2.6 Wrap the form area in an animated container. Use CSS `transition-opacity duration-300` or a simple fade transition when `formType` changes. Consider using a `key={formType}` on the form to trigger re-mount with CSS animation.
  - [ ] 2.7 **Patient form fields:**
    - Name: `<Input type="text" placeholder="Your name" required />`
    - Email: `<Input type="email" placeholder="your@email.com" required />`
    - Phone: `<Input type="tel" placeholder="04XX XXX XXX" required />`
    - Reason: `<Select>` with options: "I want to request a case conference", "I have a query about an upcoming or past case conference", "I wish to access my information"
    - Message: `<Textarea placeholder="Your message..." required />`
    - Submit button: `<Button type="submit" className="w-full">Submit</Button>`
  - [ ] 2.8 **Provider form fields:**
    - Name: `<Input type="text" placeholder="Your name" required />`
    - Email: `<Input type="email" placeholder="your@email.com" required />`
    - Phone: `<Input type="tel" placeholder="04XX XXX XXX" required />`
    - Provider type: `<Select>` with options: "GP", "Specialist", "Allied health"
    - Reason: `<Select>` with options: "I wish to learn more", "I wish to sign up myself", "I wish to sign up my clinic", "Other"
    - Message: `<Textarea placeholder="Your message..." required />`
    - Submit button: `<Button type="submit" className="w-full">Submit</Button>`
  - [ ] 2.9 Implement form state management using `useState` for each field OR a single state object. Reset form fields when toggle switches.
  - [ ] 2.10 Implement validation on submit:
    - All fields required -- check non-empty
    - Email: regex `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
    - Phone: regex `/^(\+?61|0)?[2-9]\d{8}$/` (strip spaces/dashes before validating)
    - Store errors in `Record<string, string>` state. Display errors below each field in `<p className="text-sm text-destructive mt-1">` with `role="alert"`
  - [ ] 2.11 Implement submission handler:
    - Prevent default
    - Run validation; if errors, set error state and return
    - Log to console: `console.log("Contact form submission:", { formType, fields, targetEmail: formType === "patient" ? "patients@conference.care" : "clinicians@conference.care" })`
    - Set success state: show a success message `<p className="text-sm text-primary mt-4">Thank you! Your message has been received.</p>`
    - Reset form after success
  - [ ] 2.12 Add accessible form labels: wrap each field in a `<div>` with a `<Label htmlFor="...">` from shadcn. Use matching `id` attributes on inputs.

- [ ] Task 3: Install required shadcn components (AC: #2, #4, #5)
  - [ ] 3.1 Install `input`: `npx shadcn@latest add input`
  - [ ] 3.2 Install `select`: `npx shadcn@latest add select`
  - [ ] 3.3 Install `textarea`: `npx shadcn@latest add textarea`
  - [ ] 3.4 Install `label`: `npx shadcn@latest add label`
  - [ ] 3.5 Verify `button` already exists at `components/ui/button.tsx`

- [ ] Task 4: Create the ContactSidebar component (AC: #6, #7)
  - [ ] 4.1 Create file `components/sections/contact-sidebar.tsx` as a Client Component (`"use client"`) if TestimonialSlider is a client component, OR as a Server Component if importing TestimonialSlider as a child
  - [ ] 4.2 Use the shared `TestimonialSlider` (C-08) from `@/components/testimonial-slider` (Story 1.8). If it does not exist yet, build an inline simplified testimonial rotator following the same pattern documented in Story 1.8.
  - [ ] 4.3 Pass 3 placeholder testimonials:
    ```typescript
    const testimonials = [
      {
        quote: "Conference.care transformed how our practice collaborates with specialists. The process is seamless and our patients are getting better outcomes.",
        name: "Dr Sarah Mitchell",
        title: "General Practitioner, Sydney",
      },
      {
        quote: "As a specialist, I can now easily contribute to case conferences without disrupting my schedule. It's been a game-changer for multidisciplinary care.",
        name: "Dr James Chen",
        title: "Cardiologist, Melbourne",
      },
      {
        quote: "The platform made it so easy for my GP to coordinate my care team. I finally feel like all my doctors are on the same page.",
        name: "Emma Thompson",
        title: "Patient, Brisbane",
      },
    ]
    ```
  - [ ] 4.4 Render "Book a Demo" button: `<Button variant="default" className="w-full" asChild><Link href="/contact">Book a Demo</Link></Button>`
  - [ ] 4.5 Render "Sign Up" button: `<Button variant="outline" className="w-full" asChild><Link href="/sign-up">Sign Up</Link></Button>`
  - [ ] 4.6 Stack buttons below the testimonial slider with `flex flex-col gap-3 mt-8`
  - [ ] 4.7 The sidebar should have a visually distinct background: `bg-muted/50 rounded-xl p-6 md:p-8 lg:p-10` to separate it from the form area

- [ ] Task 5: Accessibility (AC: #3)
  - [ ] 5.1 All form fields have associated `<Label>` elements with `htmlFor` matching the input `id`
  - [ ] 5.2 Error messages use `role="alert"` and `aria-describedby` linking to the input
  - [ ] 5.3 Toggle buttons use `aria-pressed` to indicate active state
  - [ ] 5.4 Form has `aria-label="Contact form"` on the `<form>` element
  - [ ] 5.5 Success message uses `role="status"` for screen reader announcement

- [ ] Task 6: Page composition and responsive verification (AC: #7)
  - [ ] 6.1 In `app/contact/page.tsx`, import `ContactFormSection` and `ContactSidebar`
  - [ ] 6.2 Verify two-column layout on desktop (`lg:grid-cols-2`)
  - [ ] 6.3 Verify single-column stack on mobile (form first, sidebar below)
  - [ ] 6.4 Verify consistent section spacing with rest of site

## Dev Notes

### Component C-21 Reference

The epics inventory lists `C-21 ContactForm` as a dedicated shared component. This story implements the full contact page which contains the form. The form logic lives in `components/sections/contact-form-section.tsx` as it is specific to this page (conditional patient/provider toggle with different field sets). If the form needs to be reused elsewhere later, it can be extracted to `components/contact-form.tsx`.

### Component Dependencies

```typescript
// Shared components from Epic 1 (may or may not exist yet)
import { TestimonialSlider } from "@/components/testimonial-slider"  // C-08, Story 1.8

// shadcn components
import { Button } from "@/components/ui/button"      // EXISTS
import { Input } from "@/components/ui/input"          // INSTALL: npx shadcn@latest add input
import { Label } from "@/components/ui/label"          // INSTALL: npx shadcn@latest add label
import { Textarea } from "@/components/ui/textarea"    // INSTALL: npx shadcn@latest add textarea
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"                         // INSTALL: npx shadcn@latest add select

// Next.js
import Link from "next/link"

// Lucide icons (optional, for visual polish)
import { Mail, Phone, Send } from "lucide-react"
```

**IMPORTANT:** Only `button.tsx` exists in `components/ui/`. Install `input`, `label`, `textarea`, and `select` before implementation:
```bash
npx shadcn@latest add input label textarea select
```

If the shared `TestimonialSlider` (C-08) from Story 1.8 does not exist at `@/components/testimonial-slider`, build a simplified inline testimonial rotator within the sidebar component. Follow the pattern from Story 1.8: `useState` for `activeIndex`, `useEffect` + `setInterval` for auto-advance (5s), pause on hover, navigation dots.

### File Structure

```
app/
  contact/
    page.tsx                              <-- NEW (this story)
components/
  sections/
    contact-form-section.tsx              <-- NEW (client component)
    contact-sidebar.tsx                   <-- NEW (client or server component)
  ui/
    button.tsx                            <-- EXISTS
    input.tsx                             <-- INSTALL
    label.tsx                             <-- INSTALL
    textarea.tsx                          <-- INSTALL
    select.tsx                            <-- INSTALL
```

### CSS / Tailwind Patterns

- Use Tailwind 4 utility classes only. No custom CSS files.
- Follow the mist color palette: `primary`, `muted`, `accent`, `foreground`, `muted-foreground`, `destructive` as defined in `globals.css` (oklch values).
- Use `container mx-auto px-4` for max-width centering.
- Section vertical rhythm: `py-16 md:py-24` for consistent spacing.
- Form field spacing: `space-y-4` or `flex flex-col gap-4` between fields.
- Error text: `text-sm text-destructive mt-1`.
- Toggle animation: `transition-all duration-300` on the form container.

### Validation Rules

| Field | Rule | Error message |
|-------|------|---------------|
| Name | Non-empty | "Name is required" |
| Email | Non-empty + `/^[^\s@]+@[^\s@]+\.[^\s@]+$/` | "Please enter a valid email address" |
| Phone | Non-empty + `/^(\+?61\|0)?[2-9]\d{8}$/` (after stripping spaces/dashes) | "Please enter a valid Australian phone number" |
| Provider type | Non-empty (provider form only) | "Please select a provider type" |
| Reason | Non-empty | "Please select a reason" |
| Message | Non-empty | "Message is required" |

### Form Data Shape

```typescript
// Patient form submission
{
  formType: "patient",
  name: string,
  email: string,
  phone: string,
  reason: "I want to request a case conference" | "I have a query about an upcoming or past case conference" | "I wish to access my information",
  message: string,
  targetEmail: "patients@conference.care"
}

// Provider form submission
{
  formType: "provider",
  name: string,
  email: string,
  phone: string,
  providerType: "GP" | "Specialist" | "Allied health",
  reason: "I wish to learn more" | "I wish to sign up myself" | "I wish to sign up my clinic" | "Other",
  message: string,
  targetEmail: "clinicians@conference.care"
}
```

### Project Structure Notes

- **Framework:** Next.js 16.1.7 App Router with RSC. Page is a Server Component; interactive sections (form, testimonial slider) are Client Components imported as children.
- **Styling:** Tailwind CSS 4.2.1 with oklch mist palette. CSS variables via Tailwind classes (`text-primary`, `bg-muted`, `text-destructive`, etc.).
- **shadcn:** Style `radix-vega`, base color `mist`. Aliases: `@/components`, `@/components/ui`, `@/lib/utils`.
- **Font:** Inter (configured in `app/layout.tsx` as `--font-sans`).
- **Icons:** Lucide React (`lucide-react` package, installed).
- **Path alias:** `@/*` maps to `./*` (from `tsconfig.json`).

### Anti-Patterns to Avoid

- **Do NOT use `react-hook-form` or `zod`.** These are not in the project dependencies. Use native `useState` for form state and manual validation.
- **Do NOT add `"use client"` to the page file** (`app/contact/page.tsx`). Only the section components that need interactivity should be Client Components.
- **Do NOT create separate data files** in `data/` or `constants/`. Keep placeholder data (testimonials, dropdown options) colocated in the component files.
- **Do NOT add external dependencies** (form libraries, carousel libraries, animation libraries). Everything needed is already in the project.
- **Do NOT use `<form action={serverAction}>` with a server action file.** For now, use a client-side `onSubmit` handler that logs to console. Server action / API route for email sending is deferred.
- **Do NOT use `<img>` tags.** Use `next/image` `<Image>` component for any images.
- **Do NOT build the form as a single monolithic component.** Keep form section and sidebar as separate files under `components/sections/`.

### Previous Story Intelligence

From Story 1.8 (TestimonialSlider):
- Component at `@/components/testimonial-slider.tsx` with `"use client"` directive
- Props: `testimonials: { quote, name, title, photo? }[]`, `autoplay?: boolean`
- Auto-advance 5s interval with pause on hover
- Navigation dots + previous/next arrows with Lucide `ChevronLeft`/`ChevronRight`
- Crossfade transition with `transition-opacity duration-500`
- Fallback avatar with initials when no photo
- `role="region"` + `aria-label="Testimonials"` + `aria-live="polite"`
- No external carousel library

From Story 5.1 (Who We Are Page):
- Page-level section composition pattern: server component page imports client component sections
- Section files in `components/sections/` directory
- `container mx-auto px-4` for centering, `py-16 md:py-24` for vertical rhythm
- `components/sections/` directory is the established pattern for page-specific sections

### Git Intelligence

- Only 1 commit exists (`feat: initial commit`) -- early stage project
- No Epic 1 components have been built yet (only `theme-provider.tsx` and `ui/button.tsx` exist in components)
- The `components/sections/` directory may not exist -- create it if needed
- The `app/contact/` directory does not exist -- create it
- Dev agent must handle missing `TestimonialSlider` gracefully: build inline equivalent if not found

### References

- [Source: _bmad-output/planning-artifacts/epics.md -- Story 7.1, Contact Page]
- [Source: _bmad-output/planning-artifacts/epics.md -- Epic 7, Contact Page overview]
- [Source: _bmad-output/planning-artifacts/epics.md -- Reusable Components Inventory (C-08 TestimonialSlider, C-21 ContactForm)]
- [Source: _bmad-output/planning-artifacts/epics.md -- Story 1.8, TestimonialSlider (component pattern)]
- [Source: _bmad-output/implementation-artifacts/1-8-testimonial-slider.md -- TestimonialSlider implementation details]
- [Source: _bmad-output/implementation-artifacts/5-1-who-we-are-page.md -- Page composition patterns, section file structure]
- [Source: components.json -- shadcn config: style radix-vega, base color mist, aliases]
- [Source: app/globals.css -- Tailwind 4 theme with oklch mist palette]
- [Source: package.json -- Next.js 16.1.7, Tailwind 4.2.1, lucide-react, radix-ui, shadcn 4.2.0]
- [Source: app/layout.tsx -- Inter font as --font-sans, ThemeProvider wrapper]

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
