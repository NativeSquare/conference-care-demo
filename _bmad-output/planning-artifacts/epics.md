# Conference.care — Epics & Stories

## Tech Stack

- **Framework:** Next.js 16 (App Router, RSC)
- **Styling:** Tailwind CSS 4 + shadcn (style `radix-vega`, base color `mist`)
- **Font:** Inter (sans-serif)
- **Icons:** Lucide React
- **Language:** TypeScript

## Reusable Components Inventory

These shared components are identified across pages and must be built as part of Epic 1 before page-level work begins.

| Component ID | Component | Used on pages |
|---|---|---|
| `C-01` | `SiteHeader` — Logo, nav links, dropdowns, Sign Up / Log In / Request Demo buttons, mobile menu | All |
| `C-02` | `SiteFooter` — Links, legal, socials, logo | All |
| `C-03` | `HeroSection` — Title, subtitle, CTA buttons, optional tag/badge | All |
| `C-04` | `LogoSlider` — Infinite scrolling client logo reel | 1, 2, 5, 6, 7, 8 |
| `C-05` | `StatRow` — Row of key figures with labels | 1, 2, 9 |
| `C-06` | `CtaBanner` — Heading + subtext + action buttons (Sign Up / Request Demo) | 1, 2, 3, 4, 5, 6, 7, 8 |
| `C-07` | `FaqAccordion` — Expandable Q&A list, data-driven | 3, 4, 5, 6, 7, 8 |
| `C-08` | `TestimonialSlider` — Rotating quotes with photo, name, title | 1, 5, 6, 7, 8, 10 |
| `C-09` | `ComplianceSection` — Three blocks: Medicare, Privacy Act, Data Security with logos | 5, 6, 7, 8 |
| `C-10` | `ClinicalSupportTeam` — Team photos + names + roles + "Available 24/7" badge | 5, 6, 7, 8 |
| `C-11` | `IpadSection` — Feature list + device image | 5, 7, 8 |
| `C-12` | `IntegrationsGrid` — PMS logos grid with heading | 5, 6, 7, 8 |
| `C-13` | `ComparisonTable` — "Standard vs Conference.care" two-column table | 5, 6, 7, 8 |
| `C-14` | `HowItWorks` — Numbered step-by-step with video/animation placeholders | 5, 6, 7, 8 |
| `C-15` | `RevenueCalculator` — Interactive slider(s) + bar chart + profession dropdown | 5, 6, 7, 8 |
| `C-16` | `FreeBadge` — Prominent "100% Free" banner with details | 5, 6, 7, 8 |
| `C-17` | `SectionHeading` — Consistent heading + optional subtext for page sections | All |
| `C-18` | `BenefitCards` — Grid of icon + title + description cards | 3, 4, 5, 6, 7, 8 |
| `C-19` | `ProcessSteps` — Animated/visual numbered process (patient journey) | 4 |
| `C-20` | `TeamMemberCard` — Photo + name + profession + location + availability badge | 9 |
| `C-21` | `ContactForm` — Toggle patient/provider, conditional fields, submission | 10 |

---

## Epic 1 — Shared Layout & Reusable Components

> Build the site shell (header, footer, navigation) and all identified reusable section components. Each component is a story. Components are built in isolation with mock data, ready to be composed into pages.

### Story 1.1 — Site Header & Navigation

**Component:** `C-01` `SiteHeader`

**Description:** Responsive header with logo, navigation links, and action buttons.

**Navigation structure:**
- Logo (links to home)
- Who We Are
- Why Case Conferencing (dropdown)
  - For Providers
  - For Patients
- Our Platform (dropdown)
  - For GPs
  - For Allied Health
  - For Specialists
  - For Practice Owners
- Our Clinicians
- Contact
- Buttons: Sign Up, Log In, Request Demo

**Requirements:**
- Sticky header on scroll with subtle background blur
- Mobile: hamburger menu with slide-in drawer
- Active link highlighting based on current route
- Dropdown menus on hover (desktop) / tap (mobile)
- Use shadcn `NavigationMenu` component as base

**Acceptance criteria:**
- [ ] Desktop: all nav items visible, dropdowns functional
- [ ] Mobile: hamburger opens drawer with all links
- [ ] Sticky behavior on scroll
- [ ] Active route highlighted
- [ ] Responsive at all breakpoints

---

### Story 1.2 — Site Footer

**Component:** `C-02` `SiteFooter`

**Description:** Site footer with navigation links, contact info, legal, and social links.

**Requirements:**
- Logo + tagline
- Link columns mirroring header navigation
- Contact: gp@conference.care
- Social links (placeholders — icons only for now)
- Copyright + legal links (Privacy Policy, Terms)
- "Supporting Indigenous communities" mention

**Acceptance criteria:**
- [ ] Responsive layout (columns on desktop, stacked on mobile)
- [ ] All links functional
- [ ] Consistent with site color scheme

---

### Story 1.3 — Hero Section

**Component:** `C-03` `HeroSection`

**Description:** Reusable hero component accepting title, subtitle, optional tag/badge, and CTA buttons via props.

**Props:**
- `tag?: string` — Small label above title (e.g. "FEATURES")
- `title: string`
- `subtitle: string`
- `primaryCta: { label: string; href: string }`
- `secondaryCta?: { label: string; href: string }`
- `alignment?: "center" | "left"`

**Requirements:**
- Large, impactful typography
- Responsive spacing
- Support for both centered (landing pages) and left-aligned (content pages) layouts
- Consistent with mist color palette

**Acceptance criteria:**
- [ ] Renders with all prop combinations
- [ ] Responsive on mobile/tablet/desktop
- [ ] Buttons use shadcn `Button` component

---

### Story 1.4 — Logo Slider

**Component:** `C-04` `LogoSlider`

**Description:** Infinite auto-scrolling carousel of client/partner logos.

**Props:**
- `logos: { src: string; alt: string }[]`
- `heading?: string` (e.g. "Trusted by 100+ Australian practices")
- `speed?: "slow" | "normal" | "fast"`

**Requirements:**
- CSS-driven infinite scroll animation (no JS interval)
- Pause on hover
- Grayscale logos by default, color on hover
- Handles 70+ logos gracefully
- No dependency on external carousel library

**Acceptance criteria:**
- [ ] Smooth infinite scroll without visual jumps
- [ ] Pause on hover
- [ ] Responsive: fewer visible logos on smaller screens

---

### Story 1.5 — Stat Row

**Component:** `C-05` `StatRow`

**Description:** Horizontal row of key statistics with animated count-up on scroll into view.

**Props:**
- `stats: { value: string; label: string }[]`

**Requirements:**
- Count-up animation triggered by Intersection Observer
- Responsive: horizontal on desktop, 2-column grid on mobile
- Large bold numbers, smaller label text

**Acceptance criteria:**
- [ ] Numbers animate on first scroll into view
- [ ] Responsive layout
- [ ] Accepts variable number of stats

---

### Story 1.6 — CTA Banner

**Component:** `C-06` `CtaBanner`

**Description:** Call-to-action section with heading, subtext, and action buttons.

**Props:**
- `heading: string`
- `subtext?: string`
- `primaryCta: { label: string; href: string }`
- `secondaryCta?: { label: string; href: string }`
- `variant?: "default" | "prominent"` — prominent = colored background

**Requirements:**
- Two visual variants: subtle (light bg) and prominent (primary bg with light text)
- Centered layout
- Buttons use shadcn `Button`

**Acceptance criteria:**
- [ ] Both variants render correctly
- [ ] Responsive
- [ ] Visually distinct from surrounding sections

---

### Story 1.7 — FAQ Accordion

**Component:** `C-07` `FaqAccordion`

**Description:** Expandable question/answer list.

**Props:**
- `items: { question: string; answer: string }[]`
- `heading?: string`

**Requirements:**
- Use shadcn `Accordion` component
- Single-expand or multi-expand mode
- Smooth open/close animation
- Schema.org FAQ structured data for SEO

**Acceptance criteria:**
- [ ] Accordion items expand/collapse
- [ ] Renders FAQ structured data in page head
- [ ] Responsive

---

### Story 1.8 — Testimonial Slider

**Component:** `C-08` `TestimonialSlider`

**Description:** Rotating testimonial cards with photo, quote, name, and title.

**Props:**
- `testimonials: { quote: string; name: string; title: string; photo?: string }[]`
- `autoplay?: boolean`

**Requirements:**
- Auto-advance with pause on hover
- Manual navigation dots/arrows
- Smooth crossfade or slide transition
- CSS-driven, no heavy carousel library

**Acceptance criteria:**
- [ ] Auto-rotates through testimonials
- [ ] Manual navigation works
- [ ] Responsive
- [ ] Graceful fallback when no photo provided

---

### Story 1.9 — Compliance Section

**Component:** `C-09` `ComplianceSection`

**Description:** Three compliance blocks: Medicare, Privacy Act, Data Security. Identical across pages 5-8.

**Requirements:**
- Three distinct blocks each with: heading, bullet points, certification logos, optional link
- Blocks: Medicare Compliant, Privacy Act Compliant, Healthcare-Grade Data Security
- Logo placeholders: Avant Legal, Medicare, OAIC, SMB Platinum, Essential 8

**Acceptance criteria:**
- [ ] Three blocks rendered with correct content
- [ ] Logos displayed
- [ ] Responsive (stacked on mobile, row on desktop)

---

### Story 1.10 — Clinical Support Team

**Component:** `C-10` `ClinicalSupportTeam`

**Description:** Team section with "Available 24/7" badge and team member photos.

**Props:**
- `audienceLabel: string` — e.g. "GPs", "Allied health clinicians", "Specialists"
- `members: { name: string; title: string; photo?: string }[]`
- `assistTopics: string[]`

**Requirements:**
- Pulsing "Available 24/7" animated badge
- Team member photos with name + title
- List of support topics
- Mockup placeholder for platform screenshot with "Call Support" button

**Acceptance criteria:**
- [ ] Badge animates
- [ ] Team members displayed
- [ ] `audienceLabel` correctly inserted into copy
- [ ] Responsive

---

### Story 1.11 — iPad Section

**Component:** `C-11` `IpadSection`

**Description:** Feature showcase for the free iPad offering.

**Props:**
- `audienceLabel: string` — "GPs", "Specialists", "GPs and specialists"

**Requirements:**
- Feature list: pre-configured, cellular data, HD audio/video, encrypted
- Device image placeholder
- CTA button "Receive Your Free iPad"

**Acceptance criteria:**
- [ ] All features listed
- [ ] Image placeholder rendered
- [ ] `audienceLabel` correctly inserted
- [ ] Responsive

---

### Story 1.12 — Integrations Grid

**Component:** `C-12` `IntegrationsGrid`

**Description:** Grid of PMS integration logos with heading.

**Props:**
- `heading: string`
- `subtext: string`
- `logos: { src: string; alt: string }[]`

**Requirements:**
- Responsive logo grid
- Consistent sizing across logos

**Acceptance criteria:**
- [ ] All logos displayed in grid
- [ ] Responsive: fewer columns on mobile

---

### Story 1.13 — Comparison Table

**Component:** `C-13` `ComparisonTable`

**Description:** Two-column "Standard vs Conference.care" comparison.

**Props:**
- `rows: { feature: string; standard: string; conferencecare: string }[]`

**Requirements:**
- Left column: pain point (muted/negative styling)
- Right column: solution (positive/highlighted styling)
- Use shadcn `Table` or custom styled table
- Check/cross icons for boolean comparisons

**Acceptance criteria:**
- [ ] Clear visual distinction between columns
- [ ] Responsive: scrollable or stacked on mobile
- [ ] Accepts variable number of rows

---

### Story 1.14 — How It Works (Step-by-Step)

**Component:** `C-14` `HowItWorks`

**Description:** Numbered steps with title, description, and video/animation placeholder.

**Props:**
- `steps: { number: number; title: string; description: string; mediaPlaceholder?: string }[]`
- `tabs?: { label: string; steps: Step[] }[]` — for tabbed variants (specialist page)

**Requirements:**
- Numbered vertical timeline or alternating left/right layout
- Video placeholder blocks with play icon
- Optional tabbed view for pages with multiple how-it-works flows
- Scroll-triggered reveal animations

**Acceptance criteria:**
- [ ] Steps render in order with numbers
- [ ] Video placeholders visible
- [ ] Tabbed variant works when `tabs` prop provided
- [ ] Responsive

---

### Story 1.15 — Revenue Calculator

**Component:** `C-15` `RevenueCalculator`

**Description:** Interactive slider-based revenue calculator with bar chart comparison.

**Props:**
- `variant: "gp" | "allied-health" | "specialist" | "practice-owner"`
- `professions: { label: string; hourlyRate: number; ccRate: number }[]`

**Requirements:**
- Dropdown to select profession
- Slider(s): hours per week (1-10), number of clinicians (practice owner variant)
- Live-updating revenue calculation: weekly + annual
- Bar chart comparing standard hourly rate vs case conferencing rate
- Disclaimer: "Assuming three 20-minute case conferences billed under MBS item X per hour and 48 working weeks per year"
- For practice owner: tabs to toggle GP / AH / Specialist

**Questions for client:**
- [ ] What are the standard hourly billing rates per profession? (GP bulk, GP mixed, GP private, each allied health discipline, each specialist discipline)
- [ ] What MBS item numbers and rebate amounts should be used for the calculator defaults?
- [ ] For the practice owner slider, what is the formula? (e.g., number of clinicians x hours x rate)
- [ ] Should the bar chart show a single profession at a time or multiple side-by-side?

**Acceptance criteria:**
- [ ] Slider(s) update calculation in real time
- [ ] Bar chart renders and updates dynamically
- [ ] Profession dropdown filters data
- [ ] Practice owner variant has clinician count slider + profession tabs
- [ ] Responsive

---

### Story 1.16 — Free Badge

**Component:** `C-16` `FreeBadge`

**Description:** Prominent banner announcing free service.

**Props:**
- `heading: string` — e.g. "100% Free for GPs. Always."
- `subtext: string`

**Requirements:**
- Visually prominent, distinct from surrounding content
- Clean, trustworthy design

**Acceptance criteria:**
- [ ] Renders heading + subtext
- [ ] Visually stands out
- [ ] Responsive

---

### Story 1.17 — Section Heading

**Component:** `C-17` `SectionHeading`

**Description:** Consistent section heading with optional subtext.

**Props:**
- `heading: string`
- `subtext?: string`
- `alignment?: "center" | "left"`

**Requirements:**
- Consistent typography scale across the site
- Optional subtext in muted color

**Acceptance criteria:**
- [ ] Both alignments work
- [ ] With and without subtext

---

### Story 1.18 — Benefit Cards

**Component:** `C-18` `BenefitCards`

**Description:** Grid of feature/benefit cards with icon, title, and description.

**Props:**
- `cards: { icon: LucideIcon; title: string; description: string }[]`
- `columns?: 2 | 3 | 4`

**Requirements:**
- Use shadcn `Card` component as base
- Lucide icons
- Responsive grid

**Acceptance criteria:**
- [ ] Cards render in grid
- [ ] Responsive column count
- [ ] Icons display correctly

---

## Epic 2 — Home Page

> The landing page aggregates content from other pages and serves as the primary entry point. It must convey the value proposition immediately and route visitors to the right audience-specific pages.

### Story 2.1 — Home Hero & Value Proposition

**Description:** Full-width hero section with the main Conference.care value proposition.

**Sections:**
- Hero with heading, subtext, and dual CTA (Sign Up / Request Demo)
- Animated visual or illustration placeholder

**Content:** Aggregated from doc — "Every day, Conference.care helps healthcare practitioners collaborate more effectively..."

**Requirements:**
- Visually impactful, sets the tone for the entire site
- Clear value proposition above the fold
- Dual CTA buttons: Sign Up Free + Book Demo

**Acceptance criteria:**
- [ ] Hero renders with copy and CTAs
- [ ] Visually polished, first-impression quality
- [ ] Responsive

---

### Story 2.2 — Home Audience Router

**Description:** Section that routes visitors to the right page based on their role.

**Sections:**
- "I am a..." with cards/tabs for: GP, Specialist, Allied Health, Practice Owner, Patient
- Each card links to the relevant platform or patient page

**Requirements:**
- Visually distinct cards per audience
- Clear iconography per role
- Hover/click interaction leading to the right page

**Acceptance criteria:**
- [ ] All 5 audience cards render
- [ ] Links navigate to correct pages
- [ ] Responsive

---

### Story 2.3 — Home Problem & Solution

**Description:** The "problem" statistics and "our solution" pitch.

**Sections:**
- Statistics graphics: "1 in 5 Australians...", "1 in 6 experience issues..."
- Solution copy: "Care works best when health providers collaborate"
- Buttons: "Why Case Conferencing?" + "Explore our platform" (dropdown)

**Requirements:**
- Animated statistics on scroll
- Clear problem/solution narrative flow
- "Explore our platform" button opens dropdown linking to GP/AH/Specialist/Practice Owner pages

**Acceptance criteria:**
- [ ] Stats animate on scroll
- [ ] Solution copy with CTAs renders
- [ ] Dropdown links work
- [ ] Responsive

---

### Story 2.4 — Home Social Proof

**Description:** Logos, stats, and testimonials aggregated on the home page.

**Sections:**
- `LogoSlider` — client logos
- `StatRow` — "5000+ conference participations", "80+ practices", "20+ disciplines"
- `TestimonialSlider` — selected testimonials

**Requirements:**
- Uses shared components `C-04`, `C-05`, `C-08`
- Smooth visual flow between sections

**Acceptance criteria:**
- [ ] Logo slider running
- [ ] Stats displayed and animated
- [ ] Testimonials rotating

---

### Story 2.5 — Home Our Story & Team Preview

**Description:** Founders quote, team preview, and vision section.

**Sections:**
- Co-founders block: Dr Daniel Nguyen & Trent Raykos with signatures and quote
- "Our Leadership" preview — 3-4 team cards linking to Who We Are page
- Vision statement

**Requirements:**
- Quote styled distinctively (large italic, signature images)
- Team cards use a simplified version of member cards
- "Meet our team" CTA linking to Who We Are

**Acceptance criteria:**
- [ ] Quote renders with co-founder info
- [ ] Team preview cards display
- [ ] Link to Who We Are works
- [ ] Responsive

---

### Story 2.6 — Home Research & Community

**Description:** Research partners, Indigenous support, rural GPs, and map.

**Sections:**
- "Our Research" — 6 research partner logo placeholders + project titles
- "Supporting Indigenous communities" block
- "Supporting rural GPs" block
- Interactive Australia map with location dots (placeholder)
- "Join us" CTA block

**Requirements:**
- Research logos grid
- Community support blocks with distinct visual treatment
- Map placeholder (interactive map implementation deferred)
- Join us block with contact page link

**Acceptance criteria:**
- [ ] Research section with logos + project titles
- [ ] Community blocks render
- [ ] Map placeholder visible
- [ ] Join us CTA links to contact page
- [ ] Responsive

---

### Story 2.7 — Home CTA & Footer Integration

**Description:** Final CTA banner before footer.

**Sections:**
- `CtaBanner` — "Transform the Way You Deliver Care" + Sign Up / Request Demo
- Prominent "COMPLETELY FREE FOR GPs AND SPECIALISTS" banner

**Requirements:**
- Uses shared components `C-06`, `C-16`

**Acceptance criteria:**
- [ ] CTA banner renders
- [ ] Free badge prominent
- [ ] Buttons functional

---

## Epic 3 — Platform Pages (Template-Driven)

> Pages 5-8 share the same structure with different content. Build a single `PlatformPage` template component driven by a config object per audience. One story for the template, one story per audience variant.

### Story 3.1 — PlatformPage Template

**Description:** Create the `PlatformPage` template component that composes all shared section components in the correct order, driven by a typed config object.

**Config type (TypeScript):**
```typescript
type PlatformPageConfig = {
  audience: "gp" | "allied-health" | "specialist" | "practice-owner"
  hero: HeroProps
  freeBadge: FreeBadgeProps
  logos: LogoSliderProps
  benefits: BenefitCardProps[]
  revenue: RevenueCalculatorProps
  comparison: ComparisonTableProps
  howItWorks: HowItWorksProps
  ipad?: IpadSectionProps  // not all audiences
  clinicalSupport: ClinicalSupportTeamProps
  compliance: ComplianceSectionProps // static, same for all
  integrations: IntegrationsGridProps
  testimonials: TestimonialSliderProps
  faq: FaqAccordionProps
  cta: CtaBannerProps
}
```

**Section order:**
1. Hero
2. Free Badge
3. Client Logos
4. Basic Info Recap (benefits)
5. Revenue Calculator
6. Comparison Table
7. How It Works
8. iPad (if applicable)
9. Clinical Support Team
10. Compliance
11. Integrations
12. Testimonials
13. FAQ
14. CTA Banner

**Requirements:**
- Sections conditionally rendered based on config
- Consistent spacing between sections
- SEO: unique meta title/description per page

**Acceptance criteria:**
- [ ] Template renders all sections in order
- [ ] Sections hide when config omits them
- [ ] Type-safe config

---

### Story 3.2 — Platform: For GPs (Page 5)

**Description:** Populate the PlatformPage config for the GP audience.

**Unique content:**
- Hero: "Connected Care. Better Care." / "makes getting specialist input easy"
- Free: "100% Free for GPs. Always. No hidden fees or charges. Free iPad provided."
- Benefits: Improve patient outcomes, Boost adherence, More effective care plans, Specialist advice faster, Build referral network, Increase billings
- How it works: 12 steps (coordinator flow: choose time, add patients, choose clinicians, invite patient, join, share records, document, refer, recall, consent, follow-up, view upcoming)
- iPad section: included
- Integrations: BP Premier, Medical Director, Helix, Zedmed, Pracsoft
- FAQ: 15 items (provided in doc)

**Revenue calculator data needed from client:**
- [ ] GP bulk billing hourly rate
- [ ] GP mixed billing hourly rate
- [ ] GP private billing hourly rate
- [ ] GP case conference MBS item numbers + rebate amounts per time tier (15/20/40 min)

**Acceptance criteria:**
- [ ] Page renders at `/platform/gps`
- [ ] All sections populated with GP-specific content
- [ ] Revenue calculator functional with GP data
- [ ] FAQ items all present

---

### Story 3.3 — Platform: For Allied Health (Page 6)

**Description:** Populate the PlatformPage config for the Allied Health audience.

**Unique content:**
- Hero: "makes it easy for allied health to collaborate with GPs and specialists"
- Free: "Free to Sign Up. No sign up fees or user fees."
- Benefits: same as GP but #4 = "Influence care decisions", #5 = "Grow your referrals"
- How it works: 10 steps (participant flow: create profile, set availability, get invited, request conferences, join, document, accept referrals, bulk billing consent, receive payment, view upcoming)
- iPad section: NOT included
- Integrations: Cliniko, Nookal, Halaxy, CorePlus, Power Diary
- FAQ: 12 items (provided in doc)

**Revenue calculator data needed from client:**
- [ ] Hourly billing rates per allied health discipline (physio, dietician, OT, exercise physio, podiatrist, psychologist, etc.)
- [ ] Allied health case conference MBS item numbers + rebate amounts per time tier (15/20/40 min)

**Acceptance criteria:**
- [ ] Page renders at `/platform/allied-health`
- [ ] All sections populated with AH-specific content
- [ ] No iPad section
- [ ] Revenue calculator with AH profession dropdown

---

### Story 3.4 — Platform: For Specialists (Page 7)

**Description:** Populate the PlatformPage config for the Specialist audience.

**Unique content:**
- Hero: same as GP
- Free: same as GP but "Specialists" instead of "GPs"
- Benefits: same as GP
- How it works: **TABBED** — Tab 1: "Coordinating" (GP flow with "Specialist"), Tab 2: "Participating" (AH flow with "Specialist")
- iPad section: included
- Integrations: Genie, Gentu, Xestro, Cliniko, Halaxy, Zedmed
- FAQ: 16 items (provided in doc)

**Revenue calculator data needed from client:**
- [ ] Standard specialist consult rates per discipline
- [ ] Specialist case conference MBS item numbers + rebate amounts per time tier (15/30/45 min)

**Acceptance criteria:**
- [ ] Page renders at `/platform/specialists`
- [ ] How it works has two functional tabs
- [ ] iPad section included
- [ ] Revenue calculator with specialist data

---

### Story 3.5 — Platform: For Practice Owners (Page 8)

**Description:** Populate the PlatformPage config for the Practice Owner audience.

**Unique content:**
- Hero: "makes it easy for your clinicians to collaborate with GPs, specialists, and allied health"
- Free: "100% Free for Practices. Always. Free iPad provided to all medical practitioners."
- Benefits: Improve clinician satisfaction, Boost referrals, Enhance patient satisfaction, Reduce admin time, Increase clinic billings
- How it works: Practice-specific flow with profession selector (GP/AH/Specialist practice), 10 steps (add clinicians, sync calendar, schedule/manage, oversee, view docs, review referrals, track consents, share resources, monitor performance)
- iPad section: included ("GPs and specialists")
- Integrations: ALL logos combined
- FAQ: reuse relevant items

**Revenue calculator:**
- Practice owner variant: tabs for GP/AH/Specialist + clinician count slider + hours/week slider
- Calculates weekly + annual revenue

**Revenue calculator data needed from client:**
- [ ] Same rates as above, applied to practice-level calculations

**Acceptance criteria:**
- [ ] Page renders at `/platform/practice-owners`
- [ ] How it works has practice type selector
- [ ] Revenue calculator has clinician count + hours sliders
- [ ] iPad section says "GPs and specialists"

---

## Epic 4 — Why Case Conferencing Pages

> Two distinct pages explaining case conferencing: one for providers (clinical, SEO-heavy), one for patients (simple, reassuring).

### Story 4.1 — Why Case Conferencing: For Providers (Page 3)

**Description:** Comprehensive provider-facing explainer page. SEO-optimized.

**Route:** `/why-case-conferencing/providers`

**Sections (in order):**
1. Hero: educational tone
2. What is a case conference (definition + info box)
3. Case conference vs standard collaboration (comparison table — reuse `C-13`)
4. How you might utilise case conferencing (visual cards — reuse `C-18`)
5. Common case conference teams and roles (visual diagrams: Chronic Pain, Diabetes, Geriatrics, Mental Health — with participants in ring/hub layout)
6. Benefits of case conferencing (3 sub-sections: Patient, Practitioner, Practice — reuse `C-18`)
7. How does a case conference work (visual diagram with coordinator in center)
8. Who can participate (visual layout of all professions by category)
9. Who can coordinate (visual with info box)
10. Patient attendance (short section)
11. Eligible patients (conditions list)
12. Particulars: participant counts, durations, frequency (visual tables)
13. How sessions are conducted (short + CTA)
14. **MBS Item Numbers interactive tool** (see Story 4.2)
15. Revenue section (slider + bar chart — reuse `C-15`)
16. Ensuring compliance (requirement vs platform feature table — reuse `C-13`)
17. Testimonial quotes (3 placeholders — reuse `C-08`)
18. CTA banner
19. FAQ (10+ items — reuse `C-07`)

**SEO requirements:**
- Target keywords: "case conferencing", "case conference Medicare", "MBS case conference"
- Rich structured data: FAQ schema, HowTo schema
- Comprehensive content — this is the authority page

**Acceptance criteria:**
- [ ] All 19 sections render
- [ ] SEO meta tags + structured data
- [ ] All visual diagrams render (team compositions, coordinator hub)
- [ ] Responsive

---

### Story 4.2 — MBS Item Numbers Interactive Tool

**Description:** Standalone interactive tool embedded in the For Providers page. Users select their profession to see relevant MBS item numbers, rebates, and claiming requirements.

**Route:** Embedded in `/why-case-conferencing/providers#mbs-item-numbers`

**Logic:**
1. Searchable dropdown: select profession (30+ options listed in doc)
2. **Conditional second field:**
   - If GP / Physician / Psychiatrist → show "Do you have any additional FRACP faculty specific training?" dropdown (Addiction, Pain, Palliative, Sexual health specialist)
   - If Occupational therapist → show "Are you an accredited mental health OT?" (Yes/No)
3. Display filtered item numbers table based on selections
4. Note: "Where a patient is an admitted patient of a hospital, 75% of the maximum rebate must be claimed"
5. Disclaimer text
6. Button: "Download MBS item number desk reference" (PDF generation — placeholder)

**Data needed from client:**
- [ ] Complete MBS item numbers dataset (referenced as "MBS Item Numbers.doc" in the sitemap doc — not yet provided)
- [ ] Mapping: profession + sub-specialty → applicable item numbers with rebate amounts

**Acceptance criteria:**
- [ ] Profession dropdown with 30+ options, searchable
- [ ] Conditional fields appear based on selection
- [ ] Table updates dynamically
- [ ] Disclaimer and hospital note displayed
- [ ] Download button present (placeholder action)
- [ ] Responsive

---

### Story 4.3 — Why Case Conferencing: For Patients (Page 4)

**Description:** Patient-facing explainer page. Simple, reassuring language. Linked from GP clinics and marketing materials.

**Route:** `/why-case-conferencing/patients`

**Sections (in order):**
1. Hero: "Working together for your health" / "How case conferencing can improve your care"
2. Safety badge line: "Safe. Secure. Medicare-covered. No cost to you."
3. What is a case conference (simple definition)
4. Why has my GP recommended one (bullet list of reasons)
5. How can it benefit me (benefit list — reuse `C-18`)
6. The research (stats list with citation numbers)
7. What happens during a case conference (4-step animated process — `C-19`)
8. Who may attend
9. FREE — zero cost banner (`C-16`)
10. Privacy assurance
11. Do I need to attend
12. What's next after the conference
13. What is Conference.care (brief explainer)
14. FAQ accordion (`C-07`)
15. Requesting a case conference (CTA with downloadable flyer — placeholder)

**Acceptance criteria:**
- [ ] All sections render with patient-friendly copy
- [ ] Process steps animated
- [ ] FAQ functional
- [ ] Flyer download button present (placeholder)
- [ ] Responsive
- [ ] Tone is warm, non-clinical, reassuring

---

## Epic 5 — Who We Are (Page 2)

### Story 5.1 — Who We Are Page

**Route:** `/who-we-are`

**Sections (in order):**
1. Hero: "Every day, Conference.care helps healthcare practitioners collaborate more effectively..."
2. Client logos (`C-04`)
3. The problem (statistics graphics)
4. Our solution (copy + CTA buttons with dropdown)
5. Stat row (`C-05`): 5000+ participations, 80+ practices, 20+ disciplines
6. Our story (co-founders + signatures + quote)
7. Our team — Leadership tiles with clickable bios (placeholder names/bios)
8. Our vision + commitments
9. Our research (6 partner logos + 4 project titles)
10. Bridging gaps: Indigenous communities + Rural GPs
11. Where we're active (Australia map placeholder)
12. Join us (CTA → Contact page)
13. CTA banner (`C-06`)

**Acceptance criteria:**
- [ ] All sections render
- [ ] Logo slider functional
- [ ] Stats animated
- [ ] Team tiles with hover/click bios
- [ ] Map placeholder
- [ ] Responsive

---

## Epic 6 — Our Clinicians (Page 9)

### Story 6.1 — Clinicians Directory Page

**Route:** `/clinicians`

**Description:** Filterable directory of allied health and specialist clinicians on the platform, pulling from an existing API.

**Sections (in order):**
1. Hero: "Australia's largest network of case conference-ready clinicians"
2. Short stat line: 100+ clinicians, 5 states, 15+ specialties
3. Filter bar: State/Territory dropdown + Specialty dropdown
4. Clinician card grid (`C-20`)

**API integration:**
- Endpoint: TBD (public API from the app team, not yet documented)
- Expected data per clinician: photo, name, profession, city, state, availability status, brief bio
- Fallback: mock data array until API is available

**Card behavior:**
- Photo, name, profession, location
- Green dot + "Available" badge
- Hover: shows brief bio tooltip/popover

**Requirements:**
- Client-side filtering by state + specialty
- Responsive grid: 4 columns desktop, 2 tablet, 1 mobile
- Loading skeleton while data fetches
- Empty state when filters return no results

**Questions for client:**
- [ ] What is the API endpoint URL and auth requirements?
- [ ] What fields are returned per clinician?
- [ ] Is pagination needed or will all clinicians load at once?
- [ ] Should the availability status be real-time or cached?

**Acceptance criteria:**
- [ ] Directory renders from mock data
- [ ] Filters work (state + specialty)
- [ ] Cards display all required info
- [ ] Hover shows bio
- [ ] Loading and empty states implemented
- [ ] Responsive grid
- [ ] Ready to swap mock data for real API

---

## Epic 7 — Contact Page (Page 10)

### Story 7.1 — Contact Page

**Route:** `/contact`

**Description:** Split-layout contact page with toggle form and testimonial sidebar.

**Layout:** Two-column: form (left) + image/testimonials (right)

**Left side:**
1. Heading: "Get in touch"
2. Subheading: "You can reach us anytime via gp@conference.care"
3. Toggle buttons: "I'm a patient" / "I'm a provider"
4. **Patient form** (on toggle):
   - Name, Email, Phone
   - Reason dropdown: 3 options (request conference, query, access info)
   - Freetext message
   - Submit → patients@conference.care
5. **Provider form** (on toggle):
   - Name, Email, Phone
   - Provider type dropdown: GP, Specialist, Allied health
   - Reason dropdown: 4 options (learn more, sign up self, sign up clinic, other)
   - Freetext message
   - Submit → clinicians@conference.care

**Right side:**
- Testimonial slider (`C-08`) with 3 testimonials
- "Book a Demo" button
- "Sign Up" button

**Requirements:**
- Form validation (required fields, email format, phone format)
- Accessible form labels and error messages
- Smooth toggle animation between patient/provider forms
- Form submission: server action or API route (email sending deferred — log to console for now)
- Use shadcn form components: `Input`, `Select`, `Textarea`, `Button`

**Acceptance criteria:**
- [ ] Toggle switches between patient and provider forms
- [ ] All fields render with correct types
- [ ] Validation works on submit
- [ ] Reason dropdowns have correct options per form
- [ ] Right side testimonials rotate
- [ ] Responsive: stacks vertically on mobile
- [ ] Form submission logs data (email integration deferred)

---

## Appendix: Client Questions to Resolve

These questions need answers from the Conference.care team before certain stories can be completed:

### Revenue Calculator (Stories 3.2–3.5, 4.1)
1. What are the standard hourly billing rates per profession? (GP bulk/mixed/private, each allied health discipline, each specialist discipline)
2. What MBS item numbers and rebate amounts should be used as defaults per profession and time tier?
3. For the practice owner calculator, confirm the formula: clinicians x hours x rate?

### MBS Item Numbers Tool (Story 4.2)
4. Please provide the MBS Item Numbers dataset (referenced as "MBS Item Numbers.doc")
5. Confirm the mapping: profession + sub-specialty → applicable item numbers

### Clinicians API (Story 6.1)
6. What is the API endpoint URL and authentication method?
7. What fields are returned per clinician?
8. Is pagination required?
9. Is availability status real-time or cached?

### Content / Assets
10. Co-founder signatures (for Who We Are + Home)
11. Team member names, titles, photos, and bios (leadership team)
12. Testimonial quotes (GP, specialist, allied health, practice owner)
13. Client logos (70+ logos for the slider)
14. Research partner logos (6)
15. Patient flyer PDF (for download on patient page)
16. Medicare framework policy PDF link
17. Privacy framework policy PDF link
18. SMB certification verification page link
