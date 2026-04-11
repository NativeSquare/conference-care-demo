# Story 4.2: MBS Item Numbers Interactive Tool

Status: ready-for-dev

## Story

As a healthcare provider visiting the Conference.care website,
I want an interactive tool that lets me select my profession and see the relevant MBS item numbers, rebates, and claiming requirements,
so that I can quickly understand which case conference items I can claim and how much I will be reimbursed.

## Acceptance Criteria

1. **Profession dropdown with 30+ options, searchable** -- A searchable `Combobox`-style dropdown lists all 31 professions alphabetically. User can type to filter. Selecting a profession triggers the conditional logic and table update.
2. **Conditional fields appear based on selection** -- When GP / General physician / Prescribed medical practitioner / Psychiatrist is selected, a second dropdown appears: "Do you have any additional FRACP faculty specific training?" with options: None, Addiction specialist, Pain specialist, Palliative specialist, Sexual health specialist. When Occupational therapist is selected, a second field appears: "Are you an accredited mental health OT?" with Yes/No radio or select. For all other professions, no second field appears.
3. **Table updates dynamically** -- After profession (and optional sub-specialty) selection, a table displays matching MBS item numbers with columns: Item Number, Description, Duration/Tier, Schedule Fee, Medicare Rebate (85%), Hospital Rebate (75%). Data comes from a local placeholder dataset until real client data is provided.
4. **Disclaimer and hospital note displayed** -- Below the table: (a) a note reading "Where a patient is an admitted patient of a hospital, 75% of the maximum rebate must be claimed" and (b) a disclaimer: "Please refer to the Medicare Benefits Schedule for the full eligibility criteria and claiming requirements. The information provided here is a guide only and may not reflect the most recent updates."
5. **Download button present (placeholder action)** -- A "Download MBS item number desk reference" button is rendered below the table. On click, it shows a toast/alert: "PDF download coming soon" (placeholder).
6. **Responsive** -- The tool renders correctly on mobile (stacked layout), tablet, and desktop. The table is horizontally scrollable on small screens.

## Tasks / Subtasks

- [ ] Task 1: Create the MBS data module (AC: #1, #2, #3)
  - [ ] 1.1 Create file `lib/data/mbs-item-numbers.ts`
  - [ ] 1.2 Define TypeScript types:
    ```typescript
    type Profession = {
      id: string
      label: string
      category: "gp" | "specialist" | "allied-health" | "nursing" | "other"
      hasSubSpecialty?: "fracp" | "mental-health-ot"
    }

    type MbsItem = {
      itemNumber: string
      description: string
      duration: string          // e.g. "15-20 min", "20-40 min", ">40 min"
      scheduleFee: number       // in AUD cents or dollars
      medicareRebate: number    // 85% of schedule fee
      hospitalRebate: number    // 75% of schedule fee
    }

    type ProfessionMbsMapping = {
      professionId: string
      subSpecialty?: string     // null for base, or specific sub-specialty ID
      items: MbsItem[]
    }
    ```
  - [ ] 1.3 Populate the `PROFESSIONS` array with all 31 professions:
    ATSI/Aboriginal health worker, Audiologist, Cardiologist, Chiropractor, Diabetes educator, Dietician, Endocrinologist, Exercise physiologist, Gastroenterologist, General physician, General practitioner, Geriatrician, Haematologist, Immunologist, Mental health nurse, Mental health social worker, Nephrologist, Neurologist, Nurse practitioner, Occupational therapist, Oncologist, Osteopath, Paediatrician, Pharmacologist, Podiatrist, Prescribed medical practitioner, Psychiatrist, Psychologist, Rheumatologist, Sleep & respiratory physician, Speech pathologist
  - [ ] 1.4 Populate `FRACP_SUB_SPECIALTIES` array: None, Addiction specialist, Pain specialist, Palliative specialist, Sexual health specialist
  - [ ] 1.5 Create placeholder `MBS_MAPPINGS` array with representative item numbers per profession category. Use realistic-looking MBS item number ranges:
    - GP coordinating: 2820 (15-20 min), 2822 (20-40 min), 2824 (>40 min)
    - GP participating: 2826 (15-20 min), 2828 (20-40 min), 2830 (>40 min)
    - Specialist coordinating: 2832, 2834, 2836
    - Specialist participating: 2838, 2840, 2842
    - Allied health participating: 2844, 2846, 2848
    - Use placeholder schedule fees (e.g. $70, $130, $190 for 3 tiers) and compute 85%/75%
  - [ ] 1.6 Add a `TODO_CLIENT_DATA` comment at the top of the file: "Replace placeholder data with real MBS item numbers from client's MBS Item Numbers.doc"
  - [ ] 1.7 Export a `getMbsItems(professionId: string, subSpecialty?: string): MbsItem[]` function that filters and returns matching items

- [ ] Task 2: Create the MbsItemNumbersTool component (AC: #1, #2, #3, #4, #5, #6)
  - [ ] 2.1 Create file `components/mbs-item-numbers-tool.tsx`
  - [ ] 2.2 Add `"use client"` directive (component has interactive state)
  - [ ] 2.3 Implement component state:
    - `selectedProfession: string | null`
    - `selectedSubSpecialty: string | null`
    - `isMentalHealthOt: boolean | null`
  - [ ] 2.4 Profession dropdown: use shadcn `Popover` + `Command` (Combobox pattern) for searchable dropdown. Import from `@/components/ui/popover`, `@/components/ui/command`. If these shadcn components are not yet installed, install them first (see Task 4).
  - [ ] 2.5 Conditional second field logic:
    - Check if selected profession has `hasSubSpecialty === "fracp"` -> render FRACP dropdown
    - Check if selected profession has `hasSubSpecialty === "mental-health-ot"` -> render Yes/No select
    - Otherwise -> hide second field
  - [ ] 2.6 Reset second field value when profession changes
  - [ ] 2.7 Call `getMbsItems()` with current selections and render the results table

- [ ] Task 3: Build the results table (AC: #3, #4, #5, #6)
  - [ ] 3.1 Use shadcn `Table` component (`@/components/ui/table`) for the results display
  - [ ] 3.2 Columns: Item Number, Description, Duration, Schedule Fee, Medicare Rebate (85%), Hospital Rebate (75%)
  - [ ] 3.3 Format currency values as AUD (e.g. "$70.00")
  - [ ] 3.4 Show empty state message when no profession is selected: "Select your profession above to view applicable MBS item numbers"
  - [ ] 3.5 Wrap table in a `div` with `overflow-x-auto` for mobile horizontal scroll
  - [ ] 3.6 Below table, render the hospital note in a shadcn `Alert` or styled info box with an `Info` Lucide icon
  - [ ] 3.7 Below that, render the disclaimer in a muted/small text block
  - [ ] 3.8 Render "Download MBS item number desk reference" button using shadcn `Button` with `Download` Lucide icon. On click: `alert("PDF download coming soon")` or use `sonner`/toast if available

- [ ] Task 4: Install required shadcn components (AC: all)
  - [ ] 4.1 Check which shadcn UI components are already installed in `components/ui/`
  - [ ] 4.2 Install missing components needed by this tool. Run:
    - `npx shadcn@latest add popover` (for Combobox)
    - `npx shadcn@latest add command` (for searchable list)
    - `npx shadcn@latest add table` (for results table)
    - `npx shadcn@latest add select` (for FRACP dropdown and OT yes/no)
    - `npx shadcn@latest add alert` (for hospital note info box)
  - [ ] 4.3 Verify imports resolve after installation

- [ ] Task 5: Embed in the Providers page (AC: #1)
  - [ ] 5.1 Locate the For Providers page component (expected at `app/why-case-conferencing/providers/page.tsx` -- created by Story 4.1). If Story 4.1 is not yet implemented, create a minimal placeholder page at that route.
  - [ ] 5.2 Add an `id="mbs-item-numbers"` anchor wrapper `<section id="mbs-item-numbers">` around the tool
  - [ ] 5.3 Add a `SectionHeading` above the tool: heading = "MBS Item Numbers", subtext = "Find the Medicare item numbers applicable to your profession for case conferencing"
  - [ ] 5.4 Import and render `<MbsItemNumbersTool />` within the section
  - [ ] 5.5 Verify the `#mbs-item-numbers` hash link scrolls to the tool

- [ ] Task 6: Responsive and polish (AC: #6)
  - [ ] 6.1 Test layout on mobile viewport: dropdowns should be full-width, table scrollable
  - [ ] 6.2 Test layout on tablet: 2-column form fields if space allows, table fits
  - [ ] 6.3 Test layout on desktop: inline form fields, full table visible
  - [ ] 6.4 Ensure the Combobox popover does not overflow on mobile
  - [ ] 6.5 Verify all text uses the Inter font (inherited from layout)
  - [ ] 6.6 Ensure color scheme follows mist/radix-vega theme tokens

## Dev Notes

### Architecture & Tech Stack

- **Framework:** Next.js 16 with App Router and RSC
- **Styling:** Tailwind CSS 4 + shadcn (style: radix-vega, base color: mist)
- **Font:** Inter (configured in `app/layout.tsx` via `next/font/google`)
- **Icons:** Lucide React (`lucide-react` package already installed)
- **Language:** TypeScript strict
- **Package manager:** pnpm (inferred from `pnpm-lock.yaml`)

### Component Patterns

- This is a **client component** (`"use client"`) because it manages interactive state (dropdowns, conditional fields, dynamic table)
- The parent page (`/why-case-conferencing/providers`) is likely a server component that imports this client component
- Follow the shadcn Combobox pattern exactly: `Popover` + `Command` + `CommandInput` + `CommandList` + `CommandItem`. Do NOT use a plain `<select>` for the profession dropdown -- it must be searchable.
- shadcn components are located in `components/ui/` -- only `button.tsx` exists currently; other components must be added via `npx shadcn@latest add <component>`

### Existing Project Structure

```
app/
  layout.tsx          # Root layout with Inter font, ThemeProvider
  page.tsx            # Home page
  globals.css         # Tailwind 4 CSS with theme tokens
components/
  theme-provider.tsx  # next-themes provider
  ui/
    button.tsx        # Only shadcn component installed so far
lib/
  utils.ts            # cn() utility (clsx + tailwind-merge)
```

### Key Dependencies (from package.json)

- `radix-ui@1.4.3` -- Radix primitives (shadcn foundation)
- `lucide-react@1.8.0` -- Icon library
- `class-variance-authority@0.7.1` -- CVA for component variants
- `tailwind-merge@3.5.0` -- Merge Tailwind classes
- `clsx@2.1.1` -- Conditional classnames

### Critical Constraints

- **Data is placeholder:** The real MBS item numbers dataset has NOT been provided by the client yet (referenced as "MBS Item Numbers.doc"). All MBS item numbers, schedule fees, and rebate amounts in `lib/data/mbs-item-numbers.ts` are placeholders. Structure the data module so it is trivial to swap in real data.
- **No PDF generation yet:** The download button is a placeholder. Do NOT install a PDF library. Just show an alert/toast.
- **Story 4.1 dependency:** This tool is embedded in the For Providers page (Story 4.1). If that page does not exist yet, create a minimal page at `app/why-case-conferencing/providers/page.tsx` with just the MBS tool section. Do NOT build the full 19-section providers page -- that is Story 4.1's scope.
- **shadcn installation:** Run `npx shadcn@latest add` for each needed component. The project uses shadcn v4 with the new CLI. Do NOT manually create component files.

### Profession Categorization for Conditional Logic

Professions that trigger the FRACP sub-specialty dropdown (set `hasSubSpecialty: "fracp"`):
- General practitioner
- General physician
- Prescribed medical practitioner
- Psychiatrist

Profession that triggers the mental health OT question (set `hasSubSpecialty: "mental-health-ot"`):
- Occupational therapist

All other professions: no conditional second field.

### Project Structure Notes

- New file: `lib/data/mbs-item-numbers.ts` -- data module with types, professions list, placeholder MBS mappings, and getter function
- New file: `components/mbs-item-numbers-tool.tsx` -- the interactive client component
- Modified file: `app/why-case-conferencing/providers/page.tsx` -- embed the tool (create if not exists)
- New shadcn components in `components/ui/`: popover, command, table, select, alert (installed via CLI)

### References

- [Source: _bmad-output/planning-artifacts/epics.md#Story 4.2] -- Story requirements and acceptance criteria
- [Source: _bmad-output/planning-artifacts/epics.md#Story 4.1] -- Parent page context (For Providers, 19 sections, MBS tool is section 14)
- [Source: _bmad-output/planning-artifacts/epics.md#Epic 4] -- Epic context (Why Case Conferencing pages)
- [Source: _bmad-output/planning-artifacts/epics.md#Appendix] -- Client questions: MBS Item Numbers dataset pending
- [Source: package.json] -- Dependency versions
- [Source: app/layout.tsx] -- Font and theme configuration

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
