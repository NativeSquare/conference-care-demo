# Sprint QA — Epic 1: Shared Layout & Reusable Components

---

## Story 1.1 — SiteHeader & Navigation

### Review Summary
- **Dev Agent**: All tasks implemented, typecheck + lint green
- **Review Agent**: APPROVED — 5/5 ACs pass, 0 CRITICAL, 0 HIGH, 1 MEDIUM (missing SheetDescription for a11y)

### QA Test Cases

#### TC-1.1.1: Desktop Navigation & Dropdowns

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC3, AC4 |
| **Prerequisites** | `pnpm dev` running, browser at desktop width (>1024px) |
| **Steps** | 1. Open `http://localhost:3000` in a desktop browser. 2. Verify the header is visible with logo, nav links (Who We Are, Why Case Conferencing, Our Platform, Our Clinicians, Contact), and action buttons (Sign Up, Log In, Request Demo). 3. Hover over "Why Case Conferencing" — verify dropdown opens with "For Providers" and "For Patients". 4. Move mouse away — verify dropdown closes. 5. Hover over "Our Platform" — verify dropdown with 4 sub-links. 6. Scroll down the page — verify header stays fixed at top with blur background effect. 7. Navigate to `/contact` — verify "Contact" link is visually highlighted as active. |
| **Expected** | Header sticky with blur on scroll, dropdowns open/close on hover, active route highlighted |
| **Pass/Fail** | [ ] |

#### TC-1.1.2: Mobile Drawer Navigation

| Field | Value |
|---|---|
| **ACs Covered** | AC2, AC4, AC5 |
| **Prerequisites** | `pnpm dev` running, browser resized below 1024px (or mobile device emulation) |
| **Steps** | 1. Resize browser below `lg` breakpoint (1024px). 2. Verify hamburger menu icon appears and desktop nav disappears. 3. Tap hamburger icon — verify slide-in drawer opens from the left with logo, all nav links, and action buttons. 4. Tap "Why Case Conferencing" — verify it expands to show child links with chevron rotation. 5. Tap "For Providers" — verify navigation occurs and drawer closes. 6. Re-open drawer — verify "For Providers" or its parent shows active state. 7. Resize back to desktop width — verify drawer disappears and desktop nav reappears seamlessly. |
| **Expected** | Drawer opens/closes, nested items expand on tap, drawer closes on link click, responsive transition is seamless |
| **Pass/Fail** | [ ] |

---

## Story 1.2 — SiteFooter

### Review Summary
- **Dev Agent**: All 7 tasks implemented, typecheck + lint green
- **Review Agent**: APPROVED — 3/3 ACs pass, 0 CRITICAL, 0 HIGH, 3 MEDIUM (social links placeholder, missing target/rel, generic icons)

### QA Test Cases

#### TC-1.2.1: Footer Layout, Links & Color Scheme

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Open any page and scroll to the bottom. 2. Verify footer is visible with logo ("Conference.care"), tagline, "Supporting Indigenous communities" mention. 3. Verify 4+ navigation columns on desktop: Who We Are, Why Case Conferencing (2 sub-links), Our Platform (4 sub-links), More (Clinicians + Contact). 4. Click "For GPs" link — verify navigation to `/platform/gps`. 5. Click email link `gp@conference.care` — verify mailto opens. 6. Verify social icons are present (4 icons with hover effect). 7. Verify copyright line with current year, Privacy Policy and Terms links. 8. Resize to mobile — verify columns stack into single column. 9. Verify all text uses mist palette colors (no hardcoded colors, muted tones for links, primary on hover). |
| **Expected** | Footer responsive (columns → stacked), all nav/legal/email links functional, color scheme consistent with mist palette |
| **Pass/Fail** | [ ] |

---

## Story 1.3 — HeroSection

### Review Summary
- **Dev Agent**: All tasks implemented, typecheck + lint green
- **Review Agent**: APPROVED — 6/6 ACs pass, 0 CRITICAL, 0 HIGH, 3 LOW

### QA Test Cases

#### TC-1.3.1: HeroSection Rendering & Responsiveness

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4, AC5, AC6 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Open homepage — verify hero section renders with tag, large title (Inter font, bold), subtitle (muted color), and two CTA buttons (Sign Up Free + Book Demo). 2. Verify primary CTA uses filled style, secondary uses outline style. 3. Click primary CTA — verify navigation works. 4. Resize to mobile — verify title scales down, CTA buttons stack vertically, padding adjusts. 5. Resize to tablet — verify intermediate sizing. 6. Inspect the hero — verify no hardcoded colors, all use semantic tokens. |
| **Expected** | Hero renders with all props, responsive typography and layout, buttons use shadcn Button, mist palette colors |
| **Pass/Fail** | [ ] |

---

## Story 1.4 — LogoSlider

### Review Summary
- **Dev Agent**: All tasks implemented, typecheck + lint green
- **Review Agent**: APPROVED — 6/6 ACs pass, 0 CRITICAL, 0 HIGH, 2 MEDIUM (empty array guard, prefers-reduced-motion)

### QA Test Cases

#### TC-1.4.1: Infinite Scroll, Hover & Responsiveness

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4, AC5, AC6 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Open homepage — verify logo slider is visible below the hero with heading "Trusted by health practitioners at 100+ Australian practices". 2. Observe logos scrolling left continuously — verify no visible jump or stutter at the loop point. 3. Hover over the slider — verify scrolling pauses. Move cursor away — verify scrolling resumes. 4. Hover over an individual logo — verify it transitions from grayscale to full color. 5. Resize to mobile — verify logos are smaller and fewer visible, still scrolling smoothly. 6. Open DevTools Network tab — verify no external carousel library loaded. |
| **Expected** | Smooth infinite CSS scroll, pause on hover, grayscale→color on logo hover, responsive sizing, no external deps |
| **Pass/Fail** | [ ] |

---

## Story 1.5 — StatRow

### Review Summary
- **Dev Agent**: All tasks implemented, typecheck + lint green
- **Review Agent**: APPROVED — 3/3 ACs pass, 1 MEDIUM fixed (initial state flash), 4 LOW

### QA Test Cases

#### TC-1.5.1: Count-Up Animation & Responsive Layout

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Open homepage and scroll down to the stat row section. 2. Observe the numbers animating from 0 to their target values (5000+, 80+, 20+) as the section enters the viewport. 3. Scroll away and back — verify animation does NOT replay (triggers once only). 4. Resize to mobile — verify stats display in 2-column grid. 5. Resize to desktop — verify stats display in a horizontal row. |
| **Expected** | Numbers count up on first scroll into view, animation plays once, responsive 2-col mobile / horizontal desktop |
| **Pass/Fail** | [ ] |

---

## Story 1.6 — CtaBanner

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green
- **Review Agent**: APPROVED — 3/3 ACs pass, 0 CRITICAL/HIGH, 1 MEDIUM (button override on prominent variant)

### QA Test Cases

#### TC-1.6.1: CTA Banner Variants & Responsiveness

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | Component rendered on a test page with both variants |
| **Steps** | 1. Render CtaBanner with variant="default" — verify light background (muted), dark text, two CTA buttons. 2. Render with variant="prominent" — verify primary-colored background, light text, button styles adapted for contrast. 3. Click primary CTA — verify navigation. 4. Resize to mobile — verify buttons stack vertically. 5. Verify visual distinction from surrounding page sections. |
| **Expected** | Both variants render distinctly, responsive button stacking, visually separated from content |
| **Pass/Fail** | [ ] |

---

## Story 1.7 — FaqAccordion

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green
- **Review Agent**: 1 HIGH fixed (XSS JSON-LD escape), 1 MEDIUM (empty array), 2 LOW. 3/3 ACs pass.

### QA Test Cases

#### TC-1.7.1: Accordion Expand/Collapse & Structured Data

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | Component rendered with 5+ FAQ items |
| **Steps** | 1. Render FaqAccordion with heading and 5+ items. 2. Click a question — verify answer expands with animation. 3. Click another question — verify first collapses (single mode). 4. Test with allowMultiple=true — verify multiple can be open simultaneously. 5. View page source or DevTools — verify `<script type="application/ld+json">` contains valid FAQPage schema. 6. Resize to mobile — verify accordion remains functional and readable. |
| **Expected** | Items expand/collapse smoothly, JSON-LD structured data present, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.8 — TestimonialSlider

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green
- **Review Agent**: APPROVED — 4/4 ACs pass, 0 CRITICAL/HIGH, 3 MEDIUM (keys, initials edge, image sizes)

### QA Test Cases

#### TC-1.8.1: Auto-Rotate, Navigation & Photo Fallback

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4 |
| **Prerequisites** | Component rendered with 3+ testimonials, mix of with/without photos |
| **Steps** | 1. Render TestimonialSlider with 3 testimonials (1 without photo). 2. Wait — verify auto-rotation every ~5 seconds with crossfade. 3. Hover over slider — verify rotation pauses. Move away — verify it resumes. 4. Click right arrow — verify next testimonial shows. Click left — verify previous. 5. Click a dot — verify direct navigation. 6. Find the testimonial without photo — verify initials avatar renders instead. 7. Resize to mobile — verify arrows hidden, dots still work, layout adapts. |
| **Expected** | Auto-rotate with pause on hover, arrows + dots navigate, initials fallback, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.9 — ComplianceSection

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green
- **Review Agent**: APPROVED — 3/3 ACs pass, 0 CRITICAL/HIGH, 1 MEDIUM (logo placeholders text-only)

### QA Test Cases

#### TC-1.9.1: Three Compliance Blocks

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | Component rendered on a page |
| **Steps** | 1. Verify 3 blocks visible: "100% Medicare Compliant", "100% Privacy Act Compliant", "Healthcare-Grade Certified Data Security". 2. Each block has icon, heading, bullet list, link, and logo placeholders. 3. Resize to mobile — verify blocks stack vertically. Desktop — verify 3-column grid. |
| **Expected** | Three distinct blocks with correct content, logos placeholders present, responsive layout |
| **Pass/Fail** | [ ] |

---

## Story 1.10 — ClinicalSupportTeam

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green
- **Review Agent**: APPROVED — 4/4 ACs pass, 0 CRITICAL/HIGH, 3 MEDIUM (empty guards, key uniqueness)

### QA Test Cases

#### TC-1.10.1: Support Team Display & Badge

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4 |
| **Prerequisites** | Component rendered with audienceLabel="GPs" |
| **Steps** | 1. Verify "Available 24/7" badge with pulsing green dot. 2. Verify 3 team members displayed (names, titles, photos/initials). 3. Verify copy says "GPs have direct access to...". 4. Verify support topics listed. 5. Resize — verify responsive layout. |
| **Expected** | Badge pulses, team displayed, audienceLabel injected, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.11 — IpadSection

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.11.1: iPad Feature List & CTA

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4 |
| **Prerequisites** | Component rendered with audienceLabel="GPs" |
| **Steps** | 1. Verify 4 features listed (configured, cellular, HD, encrypted). 2. Verify iPad image placeholder visible. 3. Verify heading says "All GPs receive a free iPad". 4. Verify CTA button "Receive Your Free iPad". 5. Resize — verify responsive. |
| **Expected** | Features listed, placeholder image, audienceLabel correct, CTA present, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.12 — IntegrationsGrid

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.12.1: Logo Grid Display

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2 |
| **Prerequisites** | Component rendered with 5+ logos |
| **Steps** | 1. Verify heading and subtext render. 2. Verify logos display in a responsive grid. 3. Resize — verify fewer columns on mobile (2), more on desktop (5). 4. Verify consistent logo sizing within cells. |
| **Expected** | Logos in responsive grid, consistent sizing |
| **Pass/Fail** | [ ] |

---

## Story 1.13 — ComparisonTable

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.13.1: Comparison Table Desktop & Mobile

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | Component rendered with 6 rows |
| **Steps** | 1. Desktop: verify semantic table with "Standard" (muted, X icons) and "Conference.care" (positive, check icons) columns. 2. Verify clear visual distinction between columns. 3. Resize to mobile — verify stacked card layout per row. 4. Add a row — verify table accepts variable count. |
| **Expected** | Clear distinction, responsive (table→cards), variable row count |
| **Pass/Fail** | [ ] |

---

## Story 1.14 — HowItWorks

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.14.1: Steps Timeline & Tabs

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4 |
| **Prerequisites** | Component rendered with steps data and tabbed variant |
| **Steps** | 1. Render with `steps` prop — verify numbered steps with titles, descriptions, video placeholders. 2. Scroll — verify fade-up animations trigger. 3. Render with `tabs` prop — verify tab buttons, clicking tabs switches step content. 4. Resize to mobile — verify stacked layout. |
| **Expected** | Steps numbered with timeline, scroll animations, tabs switch content, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.15 — RevenueCalculator

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.15.1: Calculator Sliders & Bar Chart

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4, AC5 |
| **Prerequisites** | Component rendered with GP variant |
| **Steps** | 1. Verify profession dropdown, hours slider (1-10), revenue cards (weekly + annual). 2. Move hours slider — verify revenue updates live. 3. Change profession — verify bar chart updates. 4. Switch to practice-owner variant — verify clinician count slider + profession tabs appear. 5. Verify disclaimer text at bottom. 6. Resize — verify responsive (stacked on mobile). |
| **Expected** | Sliders update live, bar chart renders, profession filters, practice-owner has extra controls, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.16 — FreeBadge

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.16.1: Free Badge Display

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | Component rendered |
| **Steps** | 1. Verify heading (e.g., "100% Free for GPs. Always.") and subtext render. 2. Verify primary-colored background with light text — visually prominent. 3. Resize — verify responsive. |
| **Expected** | Heading + subtext, visually stands out, responsive |
| **Pass/Fail** | [ ] |

---

## Story 1.17 — SectionHeading

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.17.1: Heading Alignment & Subtext

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2 |
| **Prerequisites** | Component rendered with various props |
| **Steps** | 1. Render with heading only, alignment="center" — verify centered h2. 2. Render with heading + subtext — verify subtext in muted color below. 3. Render with alignment="left" — verify left-aligned. 4. Omit alignment — verify defaults to center. |
| **Expected** | Both alignments work, subtext optional, default center |
| **Pass/Fail** | [ ] |

---

## Story 1.18 — BenefitCards

### Review Summary
- **Dev Agent**: All tasks, typecheck + lint green

### QA Test Cases

#### TC-1.18.1: Card Grid & Icons

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | Component rendered with 6 cards, columns=3 |
| **Steps** | 1. Verify 6 cards in a 3-column grid on desktop. 2. Each card has Lucide icon (primary color), title (bold), description. 3. Change columns to 2 — verify 2-column grid. 4. Resize to mobile — verify single column. 5. Verify cards use shadcn Card component styling. |
| **Expected** | Cards in responsive grid, correct column count, icons display, shadcn Card styling |
| **Pass/Fail** | [ ] |

---

# Sprint QA — Epic 2: Home Page

---

## Epic 2 Global Review Summary
- **Review Agent**: ALL ACs pass across 7 stories, 0 CRITICAL, 0 HIGH, 5 MEDIUM (container inconsistency, missing aria-labels, file location, double bg-primary, double CTA banners), 3 LOW

---

## Story 2.1 — Home Hero

### QA Test Cases

#### TC-2.1.1: Home Hero & CTAs

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Open `http://localhost:3000`. 2. Verify hero section with large title "Better Patient Outcomes Through Connected Care", subtitle, gradient background. 3. Verify "Sign Up Free" button (filled) and "Book a Demo" button (outline). 4. Click each CTA — verify navigation. 5. Resize to mobile — verify title scales, CTAs stack vertically. |
| **Expected** | Polished hero with CTAs, gradient bg, responsive |
| **Pass/Fail** | [ ] |

---

## Story 2.2 — Audience Router

#### TC-2.2.1: Audience Cards Navigation

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Scroll to "I am a..." section. 2. Verify 5 cards: GP, Specialist, Allied Health, Practice Owner, Patient. 3. Click "GP" card — verify navigates to `/platform/gps`. 4. Go back, click "Patient" — verify navigates to `/why-case-conferencing/patients`. 5. Resize to mobile — verify cards stack. |
| **Expected** | 5 cards with correct icons and links, responsive grid |
| **Pass/Fail** | [ ] |

---

## Story 2.3 — Problem & Solution

#### TC-2.3.1: Stats Animation & Dropdown

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Scroll to problem section — verify "1 in 5" and "1 in 6" stats animate on scroll. 2. Verify problem copy and solution copy sections. 3. Click "Why Case Conferencing?" — verify navigates to `/why-case-conferencing/providers`. 4. Click "Explore our platform" — verify dropdown opens with 4 links (GPs, Specialists, Allied Health, Practice Owners). 5. Click a dropdown link — verify navigation. 6. Resize to mobile — verify responsive. |
| **Expected** | Stats animate, copy renders, dropdown with 4 links works, responsive |
| **Pass/Fail** | [ ] |

---

## Story 2.4 — Social Proof

#### TC-2.4.1: Logos, Stats & Testimonials

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Scroll to social proof section. 2. Verify logo slider scrolling infinitely. 3. Verify stat row (5,000+ / 80+ / 20+) animates. 4. Verify testimonial slider auto-rotates with quotes, names, titles. |
| **Expected** | Logos scroll, stats animate, testimonials rotate |
| **Pass/Fail** | [ ] |

---

## Story 2.5 — Our Story & Team

#### TC-2.5.1: Co-Founders, Team Preview & Vision

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Scroll to "Our Story" section. 2. Verify co-founders quote block with Dr Daniel Nguyen + Trent Raykos. 3. Verify "We're not a tech company..." accent quote. 4. Verify 4 leadership team preview cards. 5. Click "Meet our team" — verify navigates to `/who-we-are`. 6. Verify vision statement block. |
| **Expected** | Quotes display, team cards render, CTA works, vision block present |
| **Pass/Fail** | [ ] |

---

## Story 2.6 — Research & Community

#### TC-2.6.1: Research, Community & Map

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3, AC4, AC5 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Scroll to research section. 2. Verify 6 research partner logo placeholders + 4 project titles. 3. Verify Indigenous communities and Rural GPs support blocks (distinct styling). 4. Verify Australia map SVG with city markers. 5. Verify "Join Us" CTA banner links to `/contact`. |
| **Expected** | Research grid, community blocks, map placeholder, CTA functional |
| **Pass/Fail** | [ ] |

---

## Story 2.7 — Home CTA & Footer

#### TC-2.7.1: Final CTA & Free Badge

| Field | Value |
|---|---|
| **ACs Covered** | AC1, AC2, AC3 |
| **Prerequisites** | `pnpm dev` running |
| **Steps** | 1. Scroll to bottom of home page (before footer). 2. Verify "COMPLETELY FREE FOR GPs AND SPECIALISTS" badge in primary color. 3. Verify "Transform the Way You Deliver Care" CTA banner. 4. Verify "Sign Up Free" and "Request Demo" buttons. 5. Click buttons — verify navigation. |
| **Expected** | Free badge prominent, CTA banner with buttons, both functional |
| **Pass/Fail** | [ ] |

---
