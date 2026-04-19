"use client"

import { cn } from "@/lib/utils"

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
function CardInnerGlow() {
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
  return (
    <div
      className={cn(
        /* Outer frame — a visible 20px frosted-glass ring around the
           content panel. Translucent white + backdrop-blur gives the
           glass feel; thin outer hairline + inner highlight define the
           edge on both sides of the frame. */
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
      {/* Inner panel — the actual list, sits on top of the frosted ring */}
      <div
        className="relative rounded-2xl bg-white/95 px-4 pt-3 pb-2"
        style={{
          boxShadow: [
            "0 0 0 1px rgba(54,57,63,0.05)",
            "inset 0 1px 0 rgba(255,255,255,1)",
            "0 4px 12px rgba(34,43,78,0.05)",
          ].join(", "),
        }}
      >
        <ul className="flex flex-col divide-y divide-[#eef0f4]">
          {SPECIALISTS.map((s) => (
            <li key={s.name} className="flex items-center gap-3 py-2">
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

/* Card shells for the two tiers (hero blue / soft gray) */
const HERO_BG =
  "radial-gradient(circle at 79% 0%, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0) 100%), radial-gradient(circle at 7% 100%, #3A62E0 0%, #5B8AF7 100%)"
const SOFT_BG =
  "radial-gradient(circle at 50% 99%, rgba(221,226,238,0.4) 59%, rgba(187,197,221,0.4) 100%)"

function ConferenceMadeEasy({ className }: ConferenceMadeEasyProps) {
  return (
    <section className={cn("bg-white py-24 md:py-20 sm:py-14", className)}>
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* ── Heading ── */}
        <div className="mb-12 max-w-[680px]">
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
        </div>

        {/* ── Bento 2×2 ── */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-rows-[500px_330px]">
          {/* [0,0] Hero — Scheduling */}
          <div
            className="relative flex flex-col overflow-hidden rounded-[32px] p-10 text-white md:p-8 sm:p-6"
            style={{ background: HERO_BG }}
          >
            <CardInnerGlow />
            <div className="pointer-events-none absolute inset-6 bottom-[42%]">
              <MockupPlaceholder label="mockup — calendar + auto-match" dark />
            </div>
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
          </div>

          {/* [0,1] Billing */}
          <div
            className="relative flex flex-col overflow-hidden rounded-[32px] border border-[rgba(54,57,63,0.05)] p-10 md:p-8 sm:p-6"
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
            <div className="pointer-events-none relative z-10 mt-6 flex-1">
              <MockupPlaceholder label="mockup — Medicare claim / invoice" />
            </div>
          </div>

          {/* [1,0] Network — Cluely "Beautiful meeting notes" composition:
              widget flush with top of card on md+ (cropped by the card's
              rounded corner / overflow-hidden), text anchors bottom-left.
              Widget and text are horizontally separated so no overlay. */}
          <div
            className="relative overflow-hidden rounded-[32px] border border-[rgba(54,57,63,0.05)] min-h-[420px] md:min-h-[330px]"
            style={{ background: SOFT_BG }}
          >
            <CardInnerGlow />

            {/* Widget — cropped above card top on md+ (Cluely composition:
                first row partially cut by the card's rounded edge), stacked
                on mobile. Mask-gradient fades the bottom aggressively to
                fully transparent so the widget never reads as a hard-edged
                overlay. */}
            <div
              className="pointer-events-none relative z-[5] px-6 pt-6 md:absolute md:left-[38%] md:right-[6%] md:top-[-38px] md:px-0 md:pt-0"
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
            <div className="relative z-10 flex flex-col p-6 md:absolute md:bottom-8 md:left-8 md:max-w-[35%] md:p-0">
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
          </div>

          {/* [1,1] Compliance */}
          <div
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
          </div>
        </div>
      </div>
    </section>
  )
}

export { ConferenceMadeEasy }
