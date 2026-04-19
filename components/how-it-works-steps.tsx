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

function StepCard({ step }: { step: Step }) {
  return (
    <div className="flex flex-1 flex-col">
      {/* Mockup placeholder — real SVG product screenshot comes later */}
      <div
        className="flex aspect-[350/294] w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-[#cdd4e0] bg-[#f7f8fb]"
        aria-hidden
      >
        <span className="text-xs tracking-tight text-[#8C929D]">
          mockup — {step.mockup}
        </span>
      </div>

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
