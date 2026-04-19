"use client"

import { useId } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

/* ─────────────────────────────────────────────────────────
   WIREFRAME — "How it works" (4 horizontal steps)
   Inspired by Cluely Figma node 8:22 (Meeting notes in 3 steps).
   Pattern: centred title+subtext, then a row of step cards, each
   with mockup on top / number + title + description below.
   SVG arrow connectors between steps.

   Differences vs Cluely:
   - 4 steps instead of 3 (our case conference flow)
   - Responsive: 4 cols desktop → 2 cols tablet → 1 col mobile
   ───────────────────────────────────────────────────────── */

interface HowItWorksStepsProps {
  className?: string
}

interface Step {
  n: number
  title: string
  description: string
  mockup: string /* placeholder label — real SVGs in asset pass */
}

const STEPS: Step[] = [
  {
    n: 1,
    title: "Select a time",
    description:
      "Pick a slot that suits you — we'll find specialists who are free.",
    mockup: "calendar picker",
  },
  {
    n: 2,
    title: "Add patients",
    description:
      "Add the patient(s) to discuss. Records pulled from your PMS automatically.",
    mockup: "add-patient form",
  },
  {
    n: 3,
    title: "Choose specialists",
    description:
      "Browse matched specialists and allied health. Invite them in one click.",
    mockup: "specialist directory",
  },
  {
    n: 4,
    title: "Join & collaborate",
    description:
      "Meet face-to-face in real time. Notes and Medicare claim handled for you.",
    mockup: "live conference",
  },
]

function ArrowConnector() {
  return (
    <svg
      viewBox="0 0 48 39"
      fill="none"
      className="h-[22px] w-[28px] shrink-0 text-[#7D8390] opacity-50"
      aria-hidden
    >
      <path
        d="M2 19.5 H40 M32 10 L44 19.5 L32 29"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

/* Shared SOFT_BG frame style for every step mockup — matches the
   "Specialist network" bento card so the two sections read as one
   design language. */
const STEP_FRAME_BG =
  "radial-gradient(circle at 50% 99%, rgba(221,226,238,0.4) 59%, rgba(187,197,221,0.4) 100%)"

/* Inner highlight overlay — same recipe as CardInnerGlow in the bento. */
function FrameInnerGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-plus-lighter"
      style={{
        boxShadow:
          "inset 1.899px 1.77px 8.174px 0 rgba(255,255,255,0.13), inset 1.007px 0.939px 4.087px 0 rgba(255,255,255,0.13)",
      }}
    />
  )
}

/* ── Step 1 mockup — "Select a time".
   Adapted from the `CalendarAsset` in the Compare8 "standard
   practice" card (tilted paper calendar). Positive counterpart:
   conflict dates dropped, a single selected date highlighted in
   brand blue, a floating time-slot chip, and a green confirmation
   badge in place of the red exclamation. */
function SelectTimeMockup() {
  /* useId gives a unique prefix per component instance — critical
     because this mockup is rendered three times (desktop/tablet/mobile
     layouts) and SVG url(#id) references are document-scoped. Without
     unique IDs, browsers resolve filter/gradient refs to the first
     matching element, which may sit inside a display:none subtree and
     fail to paint the shadow/gradient on the visible instance. */
  const uid = useId().replace(/:/g, "")
  const shadowId = `s1-shadow-${uid}`
  const glowId = `s1-glow-${uid}`
  const glassId = `s1-glass-${uid}`
  const selId = `s1-sel-${uid}`
  return (
    <div
      className="relative aspect-[572/522] w-full overflow-hidden rounded-[16px] border border-[rgba(54,57,63,0.05)]"
      style={{ containerType: "inline-size", background: STEP_FRAME_BG }}
      aria-hidden
    >
      {/* Tilted calendar — centred, sized in container-query units so
          it scales with the step frame. Both width and height declared
          explicitly (cqw-based) because percent-width on an absolutely
          positioned SVG doesn't resolve a height, collapsing the SVG
          on narrow containers (mobile + tablet step frames). */}
      <svg
        viewBox="-10 -10 220 230"
        fill="none"
        overflow="visible"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ width: "72cqw", height: "75.27cqw" }}
      >
        <defs>
          <filter id={shadowId} x="-30%" y="-20%" width="160%" height="160%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="10"
              floodColor="#64748b"
              floodOpacity="0.22"
            />
          </filter>
          <filter id={glowId} x="-80%" y="-80%" width="260%" height="260%">
            <feDropShadow
              dx="0"
              dy="0"
              stdDeviation="4"
              floodColor="#0F7E45"
              floodOpacity="0.4"
            />
          </filter>
          <linearGradient id={glassId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </linearGradient>
          <radialGradient id={selId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5B8AF7" />
            <stop offset="100%" stopColor="#3A62E0" />
          </radialGradient>
        </defs>
        <g filter={`url(#${shadowId})`} transform="rotate(-6, 100, 110)">
          <rect
            x="10"
            y="10"
            width="160"
            height="170"
            rx="12"
            fill={`url(#${glassId})`}
            stroke="#e2e8f0"
            strokeWidth="1.2"
          />
          <rect x="10" y="10" width="160" height="32" rx="12" fill="#f8fafc" />
          <rect x="10" y="40" width="160" height="1" fill="#e5e7eb" />
          <text
            x="90"
            y="31"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="#94a3b8"
          >
            March 2026
          </text>
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <text
              key={d + i}
              x={28 + i * 20}
              y="55"
              textAnchor="middle"
              fontSize="6"
              fontWeight="500"
              fill="#cbd5e1"
            >
              {d}
            </text>
          ))}
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4, 5, 6].map((col) => {
              const day = row * 7 + col + 1
              if (day > 31) return null
              const isSelected = day === 12
              const hasSlotDot = [4, 7, 15, 20, 23].includes(day)
              return (
                <g key={`d-${day}`}>
                  {isSelected && (
                    <circle
                      cx={28 + col * 20}
                      cy={62 + row * 18}
                      r="9"
                      fill={`url(#${selId})`}
                    />
                  )}
                  <text
                    x={28 + col * 20}
                    y={62 + row * 18 + 4}
                    textAnchor="middle"
                    fontSize="7"
                    fontWeight={isSelected ? "700" : "400"}
                    fill={isSelected ? "white" : "#94a3b8"}
                  >
                    {day}
                  </text>
                  {hasSlotDot && (
                    <circle
                      cx={28 + col * 20}
                      cy={62 + row * 18 + 7}
                      r="1"
                      fill="#3A62E0"
                      opacity="0.55"
                    />
                  )}
                </g>
              )
            }),
          )}
        </g>
        {/* Confirmation badge — green check (positive counterpart to
            the red "!" in the compare8 CalendarAsset).
            Expanding halo behind + gentle breathing on the badge. */}
        <circle
          className="hiw-check-halo"
          cx="32"
          cy="18"
          r="9"
          fill="#0F7E45"
          opacity="0.4"
        />
        <g className="hiw-check-pulse" filter={`url(#${glowId})`}>
          <circle cx="32" cy="18" r="9" fill="#0F7E45" />
          <path
            d="M28 18.5 L31 21.5 L36.5 15"
            stroke="white"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      </svg>

      {/* Floating time-slot chip */}
      <div
        className="absolute flex items-center rounded-full bg-white"
        style={{
          top: "20%",
          right: "10%",
          paddingInline: "2.5cqw",
          paddingBlock: "1.2cqw",
          gap: "1.2cqw",
          boxShadow:
            "0 1.4cqw 4.2cqw 0 rgba(15,23,42,0.18), 0 0 0 1px rgba(15,23,42,0.04)",
        }}
      >
        <span
          className="rounded-full bg-[#0F7E45]"
          style={{ width: "1.5cqw", height: "1.5cqw" }}
        />
        <span
          className="whitespace-nowrap font-medium text-[#131722]"
          style={{ fontSize: "2.45cqw", lineHeight: "3.5cqw" }}
        >
          Tue · 10:30
        </span>
      </div>

      <FrameInnerGlow />
    </div>
  )
}

/* ── Step 2 mockup — "Add patients".
   Autocomplete-style patient picker. Central white card hosts the
   input with a matched result highlighted in the dropdown; a
   "Pulled from BP Premier" source chip hints at the PMS auto-import. */
function AddPatientsMockup() {
  const matches = [
    { name: "Parker, Mrs. J.", meta: "DOB 12/03/1952 · F · MRN 4821" },
    { name: "Parkinson, Mr. R.", meta: "DOB 08/07/1968 · M · MRN 1136" },
    { name: "Park, Ms. S.", meta: "DOB 22/11/1989 · F · MRN 7402" },
  ]

  return (
    <div
      className="relative aspect-[572/522] w-full overflow-hidden rounded-[16px] border border-[rgba(54,57,63,0.05)]"
      style={{ containerType: "inline-size", background: STEP_FRAME_BG }}
      aria-hidden
    >
      {/* Patient picker card — centred, 76% of frame width */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[16px] bg-white"
        style={{
          width: "76%",
          boxShadow:
            "0 2.5cqw 6.5cqw 0 rgba(15,23,42,0.12), 0 0 0 1px rgba(15,23,42,0.04)",
        }}
      >
        {/* Input row */}
        <div
          className="flex items-center border-b border-[#eef0f4]"
          style={{ padding: "3cqw 3.5cqw", gap: "2cqw" }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="shrink-0 text-[#94a3b8]"
            style={{ width: "3.2cqw", height: "3.2cqw" }}
            aria-hidden
          >
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <span
            className="text-[#131722]"
            style={{ fontSize: "2.8cqw", lineHeight: "4cqw" }}
          >
            Park
          </span>
          <span
            className="h-[3.5cqw] w-px animate-pulse bg-[#3A62E0]"
            style={{ width: "0.18cqw", height: "3.5cqw" }}
          />
          <div className="flex-1" />
          {/* PMS source chip */}
          <div
            className="flex items-center rounded-full bg-[#eef2fb]"
            style={{
              paddingInline: "1.8cqw",
              paddingBlock: "0.8cqw",
              gap: "0.8cqw",
            }}
          >
            <span
              className="rounded-full bg-[#3A62E0]"
              style={{ width: "1.1cqw", height: "1.1cqw" }}
            />
            <span
              className="whitespace-nowrap font-medium text-[#3A62E0]"
              style={{ fontSize: "1.9cqw", lineHeight: "2.6cqw" }}
            >
              BP Premier
            </span>
          </div>
        </div>

        {/* Autocomplete results — cycles the active state across the
            three rows on a 6s loop (CSS-only, see globals.css). */}
        <ul
          className="flex flex-col"
          style={{ padding: "1.5cqw", gap: "0.5cqw" }}
        >
          {matches.map((m, i) => (
            <li
              key={m.name}
              className={cn(
                "flex items-center rounded-[10px]",
                `picker-row-${i}`,
              )}
              style={{ padding: "2cqw 2.2cqw", gap: "2.2cqw" }}
            >
              <div
                className="flex shrink-0 items-center justify-center rounded-full bg-[#e8eefb] font-medium text-[#3A62E0]"
                style={{
                  width: "5.8cqw",
                  height: "5.8cqw",
                  fontSize: "2cqw",
                }}
              >
                {m.name.charAt(0)}
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className="truncate font-medium text-[#131722]"
                  style={{ fontSize: "2.5cqw", lineHeight: "3.4cqw" }}
                >
                  {m.name}
                </div>
                <div
                  className="truncate text-[#8C929D]"
                  style={{ fontSize: "1.95cqw", lineHeight: "2.8cqw" }}
                >
                  {m.meta}
                </div>
              </div>
              <span
                className={cn(
                  "flex items-center rounded-full bg-[#3A62E0] font-medium text-white",
                  `picker-pill-${i}`,
                )}
                style={{
                  paddingInline: "1.8cqw",
                  paddingBlock: "0.7cqw",
                  fontSize: "1.9cqw",
                  lineHeight: "2.6cqw",
                }}
              >
                + Add
              </span>
            </li>
          ))}
        </ul>
      </div>

      <FrameInnerGlow />
    </div>
  )
}

/* ── Step 3 mockup — "Choose specialists".
   Mini specialist list echoing the SpecialistsWidget in the
   ConferenceMadeEasy bento (same avatars, same aesthetic), framed
   as a picker where two specialists are already invited. */
interface MiniSpecialist {
  initials: string
  name: string
  specialty: string
  avatarUrl: string
  avatarBg: string
  state: "invited" | "available"
}

const MINI_SPECIALISTS: MiniSpecialist[] = [
  {
    initials: "ET",
    name: "Dr Emma Tran",
    specialty: "Cardiology",
    avatarUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #E8F4FD 0%, #BDDCF7 100%)",
    state: "invited",
  },
  {
    initials: "JP",
    name: "Dr James Patel",
    specialty: "Endocrinology",
    avatarUrl:
      "https://images.unsplash.com/photo-1612349316228-5942a9b489c2?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #F1ECFB 0%, #CFB8E8 100%)",
    state: "invited",
  },
  {
    initials: "SC",
    name: "Sarah Chen",
    specialty: "Physiotherapy",
    avatarUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #F3EDE7 0%, #DCC4AD 100%)",
    state: "available",
  },
  {
    initials: "NR",
    name: "Dr Nina Rodriguez",
    specialty: "Dietitian",
    avatarUrl:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #E7F4EC 0%, #B8DAC5 100%)",
    state: "available",
  },
]

function ChooseSpecialistsMockup() {
  return (
    <div
      className="relative aspect-[572/522] w-full overflow-hidden rounded-[16px] border border-[rgba(54,57,63,0.05)]"
      style={{ containerType: "inline-size", background: STEP_FRAME_BG }}
      aria-hidden
    >
      {/* Specialist picker — centred, 80% frame width. Frosted-glass
          ring matching the bento SpecialistsWidget recipe. */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[20px] backdrop-blur-xl"
        style={{
          width: "80%",
          padding: "3cqw",
          background: "rgba(255,255,255,0.55)",
          boxShadow: [
            "0 0 0 1px rgba(54,57,63,0.08)",
            "inset 0 1px 0 rgba(255,255,255,1)",
            "2cqw 4cqw 8cqw 0 rgba(34,43,78,0.12)",
          ].join(", "),
        }}
      >
        <div
          className="flex flex-col overflow-hidden rounded-[14px] bg-white"
          style={{ gap: "0.5cqw", padding: "1.5cqw" }}
        >
          {MINI_SPECIALISTS.map((s) => (
            <div
              key={s.name}
              className="flex items-center rounded-[10px]"
              style={{ padding: "2cqw 2cqw", gap: "2.5cqw" }}
            >
              <div
                className="relative shrink-0 overflow-hidden rounded-full"
                style={{
                  width: "7cqw",
                  height: "7cqw",
                  background: s.avatarBg,
                }}
              >
                <span
                  className="absolute inset-0 flex items-center justify-center font-medium text-[#263043]"
                  style={{ fontSize: "2.2cqw" }}
                >
                  {s.initials}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.avatarUrl}
                  alt=""
                  loading="lazy"
                  className="relative h-full w-full object-cover"
                  onError={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.display =
                      "none"
                  }}
                />
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className="truncate font-medium text-[#131722]"
                  style={{ fontSize: "2.5cqw", lineHeight: "3.4cqw" }}
                >
                  {s.name}
                </div>
                <div
                  className="truncate text-[#8C929D]"
                  style={{ fontSize: "1.95cqw", lineHeight: "2.8cqw" }}
                >
                  {s.specialty}
                </div>
              </div>
              {s.state === "invited" ? (
                <span
                  className="flex items-center rounded-full bg-[#E7F4EC] font-medium text-[#0B6A3A]"
                  style={{
                    paddingInline: "1.8cqw",
                    paddingBlock: "0.7cqw",
                    gap: "0.7cqw",
                    fontSize: "1.9cqw",
                    lineHeight: "2.6cqw",
                  }}
                >
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    style={{ width: "2.2cqw", height: "2.2cqw" }}
                    aria-hidden
                  >
                    <path
                      d="M3 8.5l3 3L13 4.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Invited
                </span>
              ) : (
                <span
                  className="rounded-full bg-[#3A62E0] font-medium text-white"
                  style={{
                    paddingInline: "1.8cqw",
                    paddingBlock: "0.7cqw",
                    fontSize: "1.9cqw",
                    lineHeight: "2.6cqw",
                  }}
                >
                  Invite
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <FrameInnerGlow />
    </div>
  )
}

/* ── Step 4 mockup — faithful reproduction of Cluely Figma node 5:86106.
   Only the centre-badge logo is swapped (Cluely → conference.care);
   all other assets (portrait, X icon, bot icon, mask) are downloaded
   from the Figma file and served from /public/how-it-works/step4/.
   Dimensions are expressed relative to the 572×522 Figma frame using
   container-query units (cqw) so text/icons scale with the card. */
function JoinCollaborateMockup() {
  return (
    <div
      className="relative aspect-[572/522] w-full overflow-hidden rounded-[16px] border border-[rgba(54,57,63,0.05)]"
      style={{ containerType: "inline-size", background: STEP_FRAME_BG }}
      aria-hidden
    >
      {/* Participant portrait behind the tile, masked by the exact
          Figma diagonal gradient (opaque top-right → transparent
          bottom-left). Positioned at left:-96px bottom:-128px size
          572×442 in the original; converted to % of the frame. */}
      <div
        className="absolute w-full"
        style={{
          left: "-16.78%",
          bottom: "-24.52%",
          height: "84.67%",
          WebkitMaskImage: "url('/how-it-works/step4/mask.svg')",
          maskImage: "url('/how-it-works/step4/mask.svg')",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/how-it-works/step4/portrait.png"
          alt=""
          className="absolute top-0 h-full max-w-none"
          style={{ left: "-15.18%", width: "115.18%" }}
        />
      </div>

      {/* Title */}
      <div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center font-medium text-black"
        style={{
          top: "15.42%",
          fontSize: "6.29cqw",
          lineHeight: "8.57cqw",
          letterSpacing: "-0.157cqw",
        }}
      >
        Live case conference
      </div>

      {/* Subtitle with check icon (green — the positive counterpart
          to the gray X used in the Cluely reference) */}
      <div
        className="absolute left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap"
        style={{ top: "24.15%", gap: "0.7cqw" }}
      >
        <svg
          viewBox="0 0 20 20"
          fill="none"
          className="shrink-0"
          style={{ width: "3.5cqw", height: "3.5cqw" }}
          aria-hidden
        >
          <circle cx="10" cy="10" r="10" fill="#0F7E45" />
          <path
            d="M6 10.2l2.8 2.8L14.2 7.6"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="text-[#4e5667]"
          style={{ fontSize: "2.80cqw", lineHeight: "4.57cqw" }}
        >
          Your full care team in one secure room
        </span>
      </div>

      {/* Video-call tile */}
      <div
        className="absolute overflow-hidden border-2 border-white/20"
        style={{
          left: "10%",
          right: "10%",
          top: "32.78%",
          aspectRatio: "457.59 / 302.88",
          borderRadius: "2.80cqw",
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(61,91,163,1) 0%, rgba(44,79,155,1) 100%)",
          boxShadow: "0 6.31cqw 21.04cqw 0 rgba(53,59,79,0.4)",
        }}
      >
        {/* WhatsApp-style "speaking" rings — three concentric ring
            outlines emanating from the badge with staggered delays */}
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={cn(
              "hiw-logo-ring pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-white/80",
              `hiw-logo-ring-${n}`,
            )}
            style={{
              width: "11.19cqw",
              height: "11.19cqw",
              borderWidth: "0.35cqw",
            }}
          />
        ))}

        {/* Centered white badge with conference.care logo */}
        <div
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
          style={{ width: "11.19cqw", height: "11.19cqw" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-icon.svg"
            alt=""
            style={{ width: "6.99cqw", height: "6.99cqw" }}
          />
        </div>

        {/* Bottom-left label + bot-icon badge group.
            In the Figma the two are sibling absolutes (label at
            left≈18px, badge at left=176.16px). Flex with gap
            reproduces the horizontal arrangement. */}
        <div
          className="absolute flex items-center"
          style={{
            left: "3.9%",
            bottom: "3.96%",
            gap: "1.05cqw",
          }}
        >
          <span
            className="whitespace-nowrap font-medium text-white"
            style={{ fontSize: "2.80cqw", lineHeight: "4.19cqw" }}
          >
            Dr Any GP
          </span>
          <div
            className="flex items-center justify-center rounded-full bg-white/20"
            style={{ width: "4.19cqw", height: "4.19cqw" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/how-it-works/step4/bot-icon.svg"
              alt=""
              style={{ width: "2.80cqw", height: "2.80cqw" }}
            />
          </div>
        </div>
      </div>

      <FrameInnerGlow />
    </div>
  )
}

function StepCard({ step, index }: { step: Step; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.15 + index * 0.1,
      }}
      className="flex flex-1 flex-col"
    >
      {step.n === 1 ? (
        <SelectTimeMockup />
      ) : step.n === 2 ? (
        <AddPatientsMockup />
      ) : step.n === 3 ? (
        <ChooseSpecialistsMockup />
      ) : step.n === 4 ? (
        <JoinCollaborateMockup />
      ) : (
        /* Mockup placeholder — real SVG product screenshot comes later.
           Aspect matches the Cluely step-card frames (572×522). */
        <div
          className="flex aspect-[572/522] w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#cdd4e0] bg-[#f7f8fb]"
          aria-hidden
        >
          <span className="text-xs tracking-tight text-[#8C929D]">
            mockup — {step.mockup}
          </span>
        </div>
      )}

      {/* Number + title */}
      <div className="mt-6 flex items-baseline gap-3">
        <span className="text-[30px] font-light leading-none tracking-tighter text-black/40">
          {step.n}
        </span>
        <h3 className="text-[22px] font-light leading-none tracking-tighter text-black md:text-[20px]">
          {step.title}
        </h3>
      </div>

      {/* Description — min-height reserves 3 lines on the lg 4-col
          row so titles/cards under each step stay on the same baseline
          even when descriptions wrap differently. */}
      <p className="mt-3 max-w-[280px] text-[15px] leading-[1.5] tracking-tighter text-[#7D8390] md:text-[14px] lg:min-h-[66px]">
        {step.description}
      </p>
    </motion.div>
  )
}

function HowItWorksSteps({ className }: HowItWorksStepsProps) {
  return (
    <section className={cn("bg-white py-28 md:py-20 sm:py-14", className)}>
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* ── Centred header ── */}
        <div className="mb-16 flex flex-col items-center text-center md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-[48px] font-medium leading-[1.25] tracking-tighter md:text-[36px] sm:text-[28px]"
            style={{
              background:
                "linear-gradient(90deg, #19191D 0%, #31343E 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            How it works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="mt-4 max-w-[460px] text-[20px] leading-[1.5] tracking-tighter text-black/50 md:text-[18px] sm:text-[16px]"
          >
            From scheduling to Medicare claim — four steps, start to finish.
          </motion.p>
        </div>

        {/* ── Steps row — desktop: 4 cols with arrows ── */}
        <div className="hidden items-start gap-4 lg:flex">
          {STEPS.map((step, i) => (
            <div key={step.n} className="flex items-start gap-4">
              <StepCard step={step} index={i} />
              {i < STEPS.length - 1 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.5,
                    ease: "easeOut",
                    delay: 0.35 + i * 0.1,
                  }}
                  className="flex h-[260px] shrink-0 items-center"
                >
                  <ArrowConnector />
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* ── Tablet: 2×2 grid (no arrows, would be messy) ── */}
        <div className="hidden grid-cols-2 gap-x-8 gap-y-12 md:grid lg:hidden">
          {STEPS.map((step, i) => (
            <StepCard key={step.n} step={step} index={i} />
          ))}
        </div>

        {/* ── Mobile: single column stack ── */}
        <div className="flex flex-col gap-10 md:hidden">
          {STEPS.map((step, i) => (
            <StepCard key={step.n} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { HowItWorksSteps }
