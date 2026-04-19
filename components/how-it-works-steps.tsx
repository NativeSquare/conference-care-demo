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

/* ── Step 4 mockup — adapted from Cluely Figma node 5:86106.
   Blue video-call tile with a centered white badge containing the
   conference.care logo, blurred participant portrait behind.
   Wrapped in a SOFT_BG frame (matching the bento cards) so the step
   mockup reads as part of the same design language. */
function JoinCollaborateMockup() {
  return (
    <div
      className="group relative aspect-[350/294] w-full overflow-hidden rounded-2xl border border-[rgba(54,57,63,0.05)]"
      style={{
        background:
          "radial-gradient(circle at 50% 99%, rgba(221,226,238,0.4) 59%, rgba(187,197,221,0.4) 100%)",
      }}
      aria-hidden
    >
      {/* Blurred participant portrait cropped at bottom-left, masked
          to fade into the SOFT_BG — echoes the Figma mask-group.
          On hover: subtle parallax — portrait drifts slightly further
          out and scales up a touch more than the video tile, giving
          the composition a shallow sense of depth. */}
      <div
        className="absolute -bottom-[18%] -left-[14%] h-[78%] w-[62%] overflow-hidden rounded-[20px] transition-transform duration-700 ease-out will-change-transform group-hover:-translate-x-1 group-hover:-translate-y-0.5 group-hover:scale-[1.06]"
        style={{
          maskImage:
            "radial-gradient(ellipse 70% 60% at 45% 45%, #000 0%, #000 45%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 45% 45%, #000 0%, #000 45%, transparent 85%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&q=80"
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Video-call tile — drifts right/up a hair on hover, slightly
          less scale than the portrait so the two layers separate. */}
      <div
        className="absolute left-[10%] right-[10%] top-1/2 aspect-[457.59/302.88] -translate-y-1/2 rounded-[16px] border-2 border-white/20 shadow-[0px_36.108px_120.36px_0px_rgba(53,59,79,0.4)] transition-transform duration-700 ease-out will-change-transform group-hover:-translate-y-[54%] group-hover:translate-x-0.5 group-hover:scale-[1.03]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(61,91,163,1) 0%, rgba(44,79,155,1) 100%)",
        }}
      >
        {/* Centered logo badge */}
        <div className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-icon.svg" alt="" className="size-10" />
        </div>

        {/* Bottom-left label */}
        <div className="absolute bottom-3 left-4 text-[12px] font-medium leading-none tracking-tight text-white">
          Case conference — live
        </div>

        {/* Bottom-right participant badge */}
        <div className="absolute bottom-[11px] right-3 flex size-6 items-center justify-center rounded-full bg-white/20">
          <svg
            viewBox="0 0 16 16"
            fill="currentColor"
            className="size-3 text-white"
            aria-hidden
          >
            <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 1.5c-2.5 0-5 1.2-5 3.5V14h10v-1c0-2.3-2.5-3.5-5-3.5Z" />
          </svg>
        </div>
      </div>

      {/* Inner highlight overlay — same recipe as CardInnerGlow */}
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
        /* Mockup placeholder — real SVG product screenshot comes later */
        <div
          className="flex aspect-[350/294] w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#cdd4e0] bg-[#f7f8fb]"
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
