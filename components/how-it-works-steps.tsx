"use client"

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
      style={{
        containerType: "inline-size",
        background:
          "radial-gradient(circle at 50% 99%, rgba(221,226,238,0.4) 59%, rgba(187,197,221,0.4) 100%)",
      }}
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

      {/* Inner highlight overlay — matches the Figma shadow stack */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-plus-lighter"
        style={{
          boxShadow:
            "inset 1.899px 1.77px 8.174px 0 rgba(255,255,255,0.13), inset 1.007px 0.939px 4.087px 0 rgba(255,255,255,0.13)",
        }}
      />
    </div>
  )
}

function StepCard({ step }: { step: Step }) {
  return (
    <div className="flex flex-1 flex-col">
      {step.n === 4 ? (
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

      {/* Description */}
      <p className="mt-3 max-w-[280px] text-[15px] leading-[1.5] tracking-tighter text-[#7D8390] md:text-[14px]">
        {step.description}
      </p>
    </div>
  )
}

function HowItWorksSteps({ className }: HowItWorksStepsProps) {
  return (
    <section className={cn("bg-white py-28 md:py-20 sm:py-14", className)}>
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* ── Centred header ── */}
        <div className="mb-16 flex flex-col items-center text-center md:mb-12">
          <h2
            className="text-[48px] font-medium leading-[1.25] tracking-tighter md:text-[36px] sm:text-[28px]"
            style={{
              background:
                "linear-gradient(90deg, #19191D 0%, #31343E 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            How it works
          </h2>
          <p className="mt-4 max-w-[460px] text-[20px] leading-[1.5] tracking-tighter text-black/50 md:text-[18px] sm:text-[16px]">
            From scheduling to Medicare claim — four steps, start to finish.
          </p>
        </div>

        {/* ── Steps row — desktop: 4 cols with arrows ── */}
        <div className="hidden items-start gap-4 lg:flex">
          {STEPS.map((step, i) => (
            <div key={step.n} className="flex items-start gap-4">
              <StepCard step={step} />
              {i < STEPS.length - 1 && (
                <div className="flex h-[260px] shrink-0 items-center">
                  <ArrowConnector />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Tablet: 2×2 grid (no arrows, would be messy) ── */}
        <div className="hidden grid-cols-2 gap-x-8 gap-y-12 md:grid lg:hidden">
          {STEPS.map((step) => (
            <StepCard key={step.n} step={step} />
          ))}
        </div>

        {/* ── Mobile: single column stack ── */}
        <div className="flex flex-col gap-10 md:hidden">
          {STEPS.map((step) => (
            <StepCard key={step.n} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}

export { HowItWorksSteps }
