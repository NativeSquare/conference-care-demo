"use client"

import { Fragment, useState } from "react"
import { motion, type Variants } from "framer-motion"

import { cn } from "@/lib/utils"

/* ── Entrance animation variants ──
   Staggered fade-up for the section on scroll. The section container
   triggers once when ~10% of it enters the viewport, then:
     1. heading block fades up
     2. bento grid enters and staggers its 4 cards
   Kept lightweight — transform + opacity only, so the ongoing CSS
   animations inside the cards (claim cycle, specialists scroll,
   schedule pulse) carry on without fighting the framer-motion
   transforms. */
const sectionStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
}

const bentoStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

/* ─────────────────────────────────────────────────────────
   WIREFRAME — "Conference.care made easy"
   Inspired by Cluely Figma node 5:86034 (bento 2×2).
   Grid: 2 columns, 2 rows. Row 1 = 500px, Row 2 = 330px.
   Card [0,0] is the "hero" (blue radial gradient, white text);
   the other 3 share a soft gray gradient. Mockups are placeholder
   boxes — real SVG product mockups come in a later asset pass.
   ───────────────────────────────────────────────────────── */

interface ConferenceMadeEasyProps {
  className?: string
}

function MockupPlaceholder({
  label,
  dark = false,
}: {
  label: string
  dark?: boolean
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center rounded-2xl border border-dashed",
        dark
          ? "border-white/20 bg-white/5 text-white/40"
          : "border-[#cdd4e0] bg-white/60 text-[#8C929D]",
      )}
    >
      <span className="text-xs tracking-tight">{label}</span>
    </div>
  )
}

/* Inner white glow overlay — Cluely card effect.
   Applied as an absolute overlay inside each bento card with
   mix-blend-plus-lighter so the inset shadows light up the
   top-left inner edge subtly. */
function CardInnerGlow({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-plus-lighter",
        className,
      )}
      style={{
        boxShadow:
          "inset 1.899px 1.77px 8.174px 0 rgba(255,255,255,0.13), inset 1.007px 0.939px 4.087px 0 rgba(255,255,255,0.13)",
      }}
    />
  )
}

/* ── Specialists widget ──
   Adapted from Cluely node 5:86053 ("Beautiful meeting notes").
   Floating panel listing matched specialists. Each row uses a
   real Unsplash healthcare portrait for the avatar, with an
   onError fallback to initials so the UI never breaks. */
interface Specialist {
  initials: string
  name: string
  specialty: string
  verified?: boolean
  available?: boolean
  avatarUrl: string
  avatarBg: string
}

/* Unsplash healthcare portraits — cropped to 120×120 square.
   Chosen from well-known long-standing photos. If any 404s, the
   onError falls back to a gradient + initials tile. */
const SPECIALISTS: Specialist[] = [
  {
    initials: "ET",
    name: "Dr Emma Tran",
    specialty: "Cardiology",
    verified: true,
    available: true,
    avatarUrl:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #E8F4FD 0%, #BDDCF7 100%)",
  },
  {
    initials: "JP",
    name: "Dr James Patel",
    specialty: "Endocrinology",
    verified: true,
    available: true,
    avatarUrl:
      "https://images.unsplash.com/photo-1612349316228-5942a9b489c2?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #F1ECFB 0%, #CFB8E8 100%)",
  },
  {
    initials: "SC",
    name: "Sarah Chen",
    specialty: "Physiotherapy",
    verified: true,
    available: false,
    avatarUrl:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #F3EDE7 0%, #DCC4AD 100%)",
  },
  {
    initials: "NR",
    name: "Dr Nina Rodriguez",
    specialty: "Dietitian",
    verified: true,
    available: true,
    avatarUrl:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #E7F4EC 0%, #B8DAC5 100%)",
  },
  {
    initials: "DK",
    name: "Dr David Kim",
    specialty: "Psychiatry",
    verified: true,
    available: true,
    avatarUrl:
      "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=120&h=120&fit=crop&q=80",
    avatarBg: "linear-gradient(180deg, #FCEBE3 0%, #F2B9A2 100%)",
  },
]

function VerifiedIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[14px] shrink-0 text-[#4B7CF6]" aria-hidden>
      <path
        fill="currentColor"
        d="M12 2l2.4 1.4 2.8-.4 1.2 2.6 2.2 1.8-.8 2.8 1 2.8-2 2-.4 2.8-2.8.8-2 2-2.6-1-2.6 1-2-2-2.8-.8-.4-2.8-2-2 1-2.8L1.4 7.4 3.6 5.6 4.8 3l2.8.4L10 2l2 2z"
      />
      <path
        fill="#ffffff"
        d="M10.6 14.2l-2.4-2.4L7 13l3.6 3.6L17 10.2l-1.2-1.2z"
      />
    </svg>
  )
}

function AvailabilityDot({ available }: { available: boolean }) {
  return (
    <span
      className={cn(
        "size-[8px] shrink-0 rounded-full",
        available ? "bg-[#10b981]" : "bg-[#cbd5e1]",
      )}
      title={available ? "Available" : "Busy"}
    />
  )
}

function Avatar({ specialist }: { specialist: Specialist }) {
  return (
    <div
      className="relative size-8 shrink-0 overflow-hidden rounded-full"
      style={{ background: specialist.avatarBg }}
    >
      {/* Initials fallback sits behind the img — visible if the
          image fails to load or while loading. */}
      <span
        className="absolute inset-0 flex items-center justify-center text-[11px] font-medium text-[#263043]"
        aria-hidden
      >
        {specialist.initials}
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={specialist.avatarUrl}
        alt=""
        loading="lazy"
        className="relative size-full object-cover"
        onError={(e) => {
          /* Hide broken image so the initials fallback shows through */
          ;(e.currentTarget as HTMLImageElement).style.display = "none"
        }}
      />
    </div>
  )
}

function SpecialistsWidget({ className }: { className?: string }) {
  /* Duplicate the list for a seamless loop — when the animation hits
     -50% translateY, the second half is identical to the first, so the
     jump back to 0 is invisible. */
  const loopList = [...SPECIALISTS, ...SPECIALISTS]

  return (
    <div
      className={cn(
        /* Outer frame — 20px frosted-glass ring around the content panel */
        "relative rounded-[28px] p-5 backdrop-blur-xl",
        className,
      )}
      style={{
        background: "rgba(255,255,255,0.35)",
        boxShadow: [
          "0 0 0 1px rgba(54,57,63,0.08)",
          "inset 0 0 0 1px rgba(255,255,255,0.9)",
          "inset 0 1px 0 rgba(255,255,255,1)",
          "inset 0 -1px 0 rgba(255,255,255,0.5)",
          "1.788px 11.623px 25.927px 0 rgba(34,43,78,0.12)",
          "6.258px 47.385px 47.385px 0 rgba(34,43,78,0.08)",
          "14.305px 106.392px 64.372px 0 rgba(34,43,78,0.06)",
        ].join(", "),
      }}
    >
      {/* Inner panel — scrolling viewport */}
      <div
        className="relative overflow-hidden rounded-2xl bg-white/95 px-4"
        style={{
          height: 172 /* clips ~4 rows, leaves room for scroll effect */,
          boxShadow: [
            "0 0 0 1px rgba(54,57,63,0.05)",
            "inset 0 1px 0 rgba(255,255,255,1)",
            "0 4px 12px rgba(34,43,78,0.05)",
          ].join(", "),
        }}
      >
        <ul className="specialists-scroll-list flex flex-col divide-y divide-[#eef0f4] will-change-transform">
          {loopList.map((s, i) => (
            <li
              key={`${s.name}-${i}`}
              className="flex items-center gap-3 rounded-lg px-1 py-2 transition-[background,box-shadow] duration-300 ease-out hover:bg-[radial-gradient(ellipse_at_center,rgba(148,163,184,0.14),transparent_75%)] hover:shadow-[inset_0_0_18px_rgba(148,163,184,0.14)]"
            >
              <Avatar specialist={s} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium leading-tight text-[#263043]">
                  {s.name}
                </p>
                <p className="truncate text-[11px] leading-tight text-[#8C929D]">
                  {s.specialty}
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                {s.verified && <VerifiedIcon />}
                <AvailabilityDot available={!!s.available} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/* ── Scheduling widget ──
   Adapted from Cluely node 5:86037 (the "Ask AI" blue-card
   composition). Dark-frosted calendar panel floating on the hero
   blue card — same frosted-glass recipe as SpecialistsWidget but
   inverted for a dark background. Shows an auto-matched case
   conference slot with a pulsing highlight on the proposed time. */
interface CalendarSlot {
  state: "booked" | "proposed" | "muted" | "empty"
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"]
const HOURS = [9, 10, 11, 12, 13]

/* Base slot map — "proposed" is handled by widget state, not here,
   so clicking a cell can move the pulsing slot dynamically. */
const SCHEDULE: Record<string, Exclude<CalendarSlot["state"], "proposed">> = {
  "0-10": "booked",
  "2-10": "booked",
  "3-11": "booked",
  "2-12": "booked",
  "4-12": "booked",
  "0-13": "muted",
  "3-13": "muted",
  "4-9": "muted",
}

const formatHour = (h: number) => `${h.toString().padStart(2, "0")}:00`

function AutoMatchingChip() {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-1">
      <span className="flex gap-[2px]">
        <span className="dot-pulse-1 size-[3px] rounded-full bg-white/80" />
        <span className="dot-pulse-2 size-[3px] rounded-full bg-white/80" />
        <span className="dot-pulse-3 size-[3px] rounded-full bg-white/80" />
      </span>
      <span className="text-[10px] font-medium text-white/85">
        Auto-matching
      </span>
    </div>
  )
}

function SchedulingWidget({ className }: { className?: string }) {
  /* Easter egg — the "proposed" pulsing slot follows the last clicked
     cell. Defaults to Tue · 11:00 so the widget reads correctly on
     first paint. */
  const [proposed, setProposed] = useState<{ dayIdx: number; hour: number }>({
    dayIdx: 1,
    hour: 11,
  })

  const getState = (dayIdx: number, hour: number): CalendarSlot["state"] => {
    if (proposed.dayIdx === dayIdx && proposed.hour === hour) return "proposed"
    return SCHEDULE[`${dayIdx}-${hour}`] ?? "empty"
  }

  return (
    <div
      className={cn(
        /* Outer frame — 10px frosted-glass ring (halved from 20px),
           stacked shadows: outer drop + inner top-sheen + inner bottom
           shade for a thinner yet lit glass feel. */
        "relative rounded-[22px] p-2.5 backdrop-blur-2xl",
        className,
      )}
      style={{
        background:
          "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.1) 100%)",
        boxShadow: [
          /* Crisp hairline ring */
          "0 0 0 1px rgba(255,255,255,0.28)",
          /* Inner glass depth */
          "inset 0 0 0 1px rgba(255,255,255,0.18)",
          "inset 0 1.5px 0 rgba(255,255,255,0.6)",
          "inset 0 -1.5px 0 rgba(255,255,255,0.1)",
          /* Top inner sheen (fades down) */
          "inset 0 24px 48px -24px rgba(255,255,255,0.4)",
          /* Bottom inner shade (depth) */
          "inset 0 -28px 56px -28px rgba(0,0,0,0.25)",
          /* Drop shadows (soft, layered) */
          "0 2px 4px rgba(0,0,0,0.12)",
          "2px 14px 30px 0 rgba(0,0,0,0.22)",
          "6px 40px 60px 0 rgba(0,0,0,0.16)",
          "16px 100px 80px 0 rgba(0,0,0,0.1)",
        ].join(", "),
      }}
    >
      {/* Glass sheen — top-left radial highlight for the "lit from
          above" feeling. Sits above the background, under content. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      >
        <div
          className="absolute -left-16 -top-16 size-56 rounded-full opacity-80"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.35), transparent 60%)",
            filter: "blur(18px)",
          }}
        />
      </div>

      {/* Inner panel — dark translucent scheduler UI */}
      <div
        className="relative overflow-hidden rounded-[16px] p-5"
        style={{
          background: "rgba(15, 24, 58, 0.55)",
          boxShadow: [
            "inset 0 0 0 1px rgba(255,255,255,0.05)",
            "inset 0 1px 0 rgba(255,255,255,0.12)",
          ].join(", "),
        }}
      >
        {/* Header — patient + conference context */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[13px] font-medium leading-tight text-white">
              Mrs. J. Parker
            </p>
            <p className="truncate text-[10px] leading-tight text-white/55">
              Type 2 diabetes · Care plan review
            </p>
          </div>
          <AutoMatchingChip />
        </div>

        {/* Calendar grid — week view, 5 days × 5 hour rows */}
        <div className="grid grid-cols-[26px_repeat(5,1fr)] gap-[4px]">
          <div />
          {DAYS.map((d) => (
            <div
              key={d}
              className="pb-1 text-center text-[10px] font-medium text-white/50"
            >
              {d}
            </div>
          ))}

          {HOURS.map((h) => (
            <Fragment key={h}>
              <div className="flex items-center justify-end pr-1 text-[9px] text-white/35">
                {h}
              </div>
              {DAYS.map((_, dIdx) => {
                const state = getState(dIdx, h)
                return (
                  <button
                    key={`${dIdx}-${h}`}
                    type="button"
                    aria-label={`${DAYS[dIdx]} ${formatHour(h)}`}
                    onClick={() => setProposed({ dayIdx: dIdx, hour: h })}
                    className={cn(
                      "h-[26px] cursor-pointer rounded-[6px] transition-colors duration-200",
                      state === "booked" &&
                        "bg-gradient-to-b from-[#7AAEF8]/80 to-[#4B7CF6]/70 hover:from-[#7AAEF8]/95 hover:to-[#4B7CF6]/85",
                      state === "proposed" &&
                        "schedule-pulse relative bg-white shadow-[0_0_12px_rgba(255,255,255,0.5)]",
                      state === "muted" &&
                        "bg-white/[0.06] hover:bg-white/[0.14]",
                      state === "empty" &&
                        "bg-white/[0.03] hover:bg-white/[0.12]",
                    )}
                  />
                )
              })}
            </Fragment>
          ))}
        </div>

        {/* Footer — participants + confirm chip */}
        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="flex -space-x-2">
            {SPECIALISTS.slice(0, 4).map((s, i) => (
              <div
                key={s.name}
                className="relative size-6 overflow-hidden rounded-full ring-2 ring-[#0F1A3C]"
                style={{ background: s.avatarBg, zIndex: 10 - i }}
              >
                <span
                  className="absolute inset-0 flex items-center justify-center text-[9px] font-medium text-[#263043]"
                  aria-hidden
                >
                  {s.initials}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.avatarUrl}
                  alt=""
                  loading="lazy"
                  className="relative size-full object-cover"
                  onError={(e) => {
                    ;(e.currentTarget as HTMLImageElement).style.display =
                      "none"
                  }}
                />
              </div>
            ))}
            <div className="relative z-0 flex size-6 items-center justify-center rounded-full bg-white/15 text-[9px] font-medium text-white/75 ring-2 ring-[#0F1A3C]">
              +1
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-md bg-white px-2.5 py-1 text-[11px] font-medium text-[#131722] shadow-[0_2px_6px_rgba(0,0,0,0.15)]">
            <span>
              {DAYS[proposed.dayIdx]} · {formatHour(proposed.hour)}
            </span>
            <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
              <path fill="currentColor" d="M6 4l4 4-4 4V4z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Billing widget ──
   Fanned stack of 3 Medicare claim cards. Visually tells the
   "auto-generated after every conference" story by showing a
   pile of recent rebates. Only animation is a subtle ping ring
   around the front card's green check — cheap, performant. */
interface Claim {
  patient: string
  mbs: string
  kind: string
  amount: string
  when: string
}

const CLAIMS: Claim[] = [
  {
    patient: "Mrs. J. Parker",
    mbs: "735",
    kind: "Case conference",
    amount: "$423.15",
    when: "Today",
  },
  {
    patient: "Mr. T. Nguyen",
    mbs: "739",
    kind: "Care plan review",
    amount: "$211.58",
    when: "Yesterday",
  },
  {
    patient: "Mrs. L. Chen",
    mbs: "737",
    kind: "Case conference",
    amount: "$158.30",
    when: "2 days ago",
  },
]

function ClaimCheckIcon() {
  return (
    <div className="relative flex size-7 shrink-0 items-center justify-center">
      {/* Ring ping — opacity drives visibility so it only pulses
          when its parent card is at the front slot of the cycle */}
      <span className="claim-front-ping pointer-events-none absolute inset-0 rounded-full bg-[#0B6A3A]/35" />
      {/* Check badge — pops (scale) at the moment of arrival at front */}
      <div className="claim-check-pop relative flex size-full items-center justify-center rounded-full bg-[#E7F4EC]">
        <svg viewBox="0 0 24 24" className="size-4 text-[#0B6A3A]" fill="none">
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  )
}

function ClaimCard({ claim }: { claim: Claim }) {
  return (
    <div
      className="w-[260px] rounded-[18px] bg-white p-4"
      style={{
        boxShadow:
          "0 14px 34px -14px rgba(15,23,42,0.22), 0 4px 12px -4px rgba(15,23,42,0.08), inset 0 0 0 1px rgba(54,57,63,0.05)",
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ClaimCheckIcon />
          <div className="flex flex-col leading-tight">
            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-[#8C929D]">
              Medicare rebate
            </span>
            <span className="text-[10px] text-[#B4B8C2]">{claim.when}</span>
          </div>
        </div>
        <div className="rounded-full bg-[#E7F4EC] px-2 py-0.5 text-[10px] font-semibold text-[#0B6A3A]">
          Paid
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium leading-tight text-[#263043]">
            {claim.patient}
          </p>
          <p className="truncate text-[11px] leading-tight text-[#8C929D]">
            MBS {claim.mbs} · {claim.kind}
          </p>
        </div>
        <p className="shrink-0 text-[20px] font-medium tracking-tight text-[#131722]">
          {claim.amount}
        </p>
      </div>
    </div>
  )
}

function BillingWidget({ className }: { className?: string }) {
  /* 3 claim cards cycling through 3 slots (back → middle → front).
     Each card runs the same `claim-stack-cycle` keyframes with a
     different delay so they occupy different slots at any moment.
     An inner `.claim-spread` wrapper composes an extra transform
     on card hover, creating the fan-out effect without conflicting
     with the ongoing cycle animation. */
  const variants = ["a", "b", "c"] as const
  return (
    <div className={cn("relative size-full min-h-[220px]", className)}>
      {variants.map((v, i) => (
        <div
          key={v}
          className={cn(
            "claim-anim absolute left-1/2 top-1/2 will-change-transform",
            `claim-anim-${v}`,
          )}
        >
          <div className={cn("claim-spread", `claim-spread-${v}`)}>
            <ClaimCard claim={CLAIMS[i]} />
          </div>
        </div>
      ))}
    </div>
  )
}

/* Card shells for the two tiers (hero blue / soft gray) */
const HERO_BG =
  "radial-gradient(circle at 79% 0%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 100%), radial-gradient(circle at 7% 100%, #3A62E0 0%, #5B8AF7 100%)"
const SOFT_BG =
  "radial-gradient(circle at 50% 99%, rgba(221,226,238,0.4) 59%, rgba(187,197,221,0.4) 100%)"

function ConferenceMadeEasy({ className }: ConferenceMadeEasyProps) {
  return (
    <section className={cn("bg-white py-24 md:py-20 sm:py-14", className)}>
      <motion.div
        className="container mx-auto max-w-7xl px-4 md:px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionStagger}
      >
        {/* ── Heading ── */}
        <motion.div className="mb-12 max-w-[680px]" variants={fadeUp}>
          <h2
            className="text-[52px] font-medium leading-[1.1] tracking-tighter md:text-[40px] sm:text-[32px]"
            style={{
              background: "linear-gradient(90deg, #19191D 0%, #62626E 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            How we make conferencing easy
          </h2>
          <p className="mt-4 text-[18px] leading-snug tracking-tighter text-[#5C6370] sm:text-[16px]">
            Everything you need to run and scale case conferences — scheduling,
            billing, network, and compliance, handled.
          </p>
        </motion.div>

        {/* ── Bento 2×2 ── */}
        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-rows-[500px_330px]"
          variants={bentoStagger}
        >
          {/* [0,0] Hero — Scheduling.
              Cluely node 5:86037 composition: frosted-glass UI panel
              floating in upper portion, title + copy anchored at
              bottom-left. */}
          <motion.div
            variants={fadeUp}
            className="relative flex flex-col overflow-hidden rounded-[32px] p-10 text-white md:p-8 sm:p-6"
            style={{ background: HERO_BG }}
          >
            {/* Widget — absolute on md+, stretched between top and
                text so it fills the available vertical space. */}
            <div className="relative z-[5] mb-6 lg:absolute lg:left-8 lg:right-8 lg:top-8 lg:mb-0">
              <SchedulingWidget />
            </div>

            {/* Copy — bottom */}
            <div className="relative z-10 mt-auto">
              <h3 className="text-[30px] font-medium leading-[1.18] tracking-tighter md:text-[24px]">
                Scheduling managed for you
              </h3>
              <p className="mt-3 max-w-[420px] text-[17px] leading-[1.4] tracking-tighter text-white/80 md:text-[15px]">
                We match your patient with available specialists and allied
                health, find a time that works, and send invites — so you don't
                have to.
              </p>
            </div>

            {/* Inner glow LAST so the top-left highlight paints on the
                widget edge (mirrors the Network card composition). */}
            <CardInnerGlow className="z-20" />
          </motion.div>

          {/* [0,1] Billing — `group/billing` enables the claim-stack
              hover spread. */}
          <motion.div
            variants={fadeUp}
            className="group/billing relative flex flex-col overflow-hidden rounded-[32px] border border-[rgba(54,57,63,0.05)] p-10 md:p-8 sm:p-6"
            style={{ background: SOFT_BG }}
          >
            <CardInnerGlow />
            <div className="relative z-10">
              <h3 className="text-[30px] font-medium leading-[1.2] tracking-tighter text-[#263043] md:text-[24px]">
                Billing handled
              </h3>
              <p className="mt-3 max-w-[440px] text-[16px] leading-[1.55] tracking-tighter text-[#8C929D]">
                Medicare claims auto-generated and submitted after every
                conference. You get paid without lifting a finger.
              </p>
            </div>
            <div className="relative z-10 mt-6 flex-1">
              <BillingWidget />
            </div>
          </motion.div>

          {/* [1,0] Network — Cluely "Beautiful meeting notes" composition:
              widget flush with top of card on md+ (cropped by the card's
              rounded corner / overflow-hidden), text anchors bottom-left.
              Widget and text are horizontally separated so no overlay.
              Scoped group/card so the widget's scroll animation pauses
              when the user hovers the card. */}
          <motion.div
            variants={fadeUp}
            className="specialists-card relative overflow-hidden rounded-[32px] border border-[rgba(54,57,63,0.05)] min-h-[420px] md:min-h-[330px]"
            style={{ background: SOFT_BG }}
          >
            {/* Widget — cropped above card top on md+ (Cluely composition:
                first row partially cut by the card's rounded edge), stacked
                on mobile. Mask-gradient fades the bottom aggressively to
                fully transparent so the widget never reads as a hard-edged
                overlay. */}
            <div
              className="relative z-[5] px-6 pt-6 lg:absolute lg:left-[38%] lg:right-[6%] lg:top-[-38px] lg:px-0 lg:pt-0"
              style={{
                maskImage:
                  "linear-gradient(180deg, #000 0%, #000 35%, rgba(0,0,0,0.45) 60%, transparent 80%)",
                WebkitMaskImage:
                  "linear-gradient(180deg, #000 0%, #000 35%, rgba(0,0,0,0.45) 60%, transparent 80%)",
              }}
            >
              <SpecialistsWidget />
            </div>

            {/* Copy — bottom-left on md+, below widget on mobile.
                On md+ limited to 40% width so it never touches the widget. */}
            <div className="relative z-10 flex flex-col p-6 lg:absolute lg:bottom-8 lg:left-8 lg:max-w-[35%] lg:p-0">
              <h3 className="mt-6 text-[26px] font-medium leading-[1.2] tracking-tighter text-[#263043] md:mt-0 md:text-[22px]">
                Specialist network
                <br />
                at your fingertips
              </h3>
              <p className="mt-3 text-[15px] leading-[1.55] tracking-tighter text-[#8C929D]">
                80+ practices, 20+ disciplines — or bring your own preferred
                clinicians.
              </p>
            </div>

            {/* Inner glow LAST so it paints on top of the widget/copy
                (mix-blend-plus-lighter lightens everything underneath).
                z-20 puts it above the widget (z-[5]) and copy (z-10) so
                the top-left highlight gently lights the widget's top edge. */}
            <CardInnerGlow className="z-20" />
          </motion.div>

          {/* [1,1] Compliance */}
          <motion.div
            variants={fadeUp}
            className="relative flex flex-col overflow-hidden rounded-[32px] border border-[rgba(54,57,63,0.05)] p-8 sm:min-h-[300px] md:flex-row md:p-6"
            style={{ background: SOFT_BG }}
          >
            <CardInnerGlow />
            <div className="relative z-10 flex flex-col justify-center pr-4 md:w-1/2">
              <h3 className="text-[26px] font-medium leading-[1.2] tracking-tighter text-[#263043] md:text-[22px]">
                Compliance
                <br />
                guaranteed
              </h3>
              <p className="mt-3 text-[15px] leading-[1.55] tracking-tighter text-[#8C929D]">
                Every conference meets Medicare requirements — documented,
                auditable, airtight.
              </p>
            </div>
            <div className="pointer-events-none relative z-10 mt-6 flex h-[160px] items-center justify-center md:mt-0 md:h-auto md:w-1/2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cert-iso.png"
                alt=""
                className="h-auto w-[160px] md:w-[180px] lg:w-[200px]"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export { ConferenceMadeEasy }
