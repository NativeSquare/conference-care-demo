"use client"

import { useRef } from "react"
import { cn } from "@/lib/utils"
import { Ripple } from "@/components/ui/ripple"
import { AnimatedBeam } from "@/components/ui/animated-beam"

export interface IntegrationsGridProps {
  heading: string
  subtext: string
  logos: { src: string; alt: string }[]
  className?: string
}

const PMS_LABELS = [
  "BP Premier",
  "MedicalDirector",
  "Helix",
  "Zedmed",
  "Pracsoft",
] as const

type PmsLabel = (typeof PMS_LABELS)[number]

/* ── Typographic wordmarks per PMS vendor ──
   Each mark is rendered as dark-ink typography so all 5 nodes sit in
   the same visual key. Not intended as exact brand replicas — replace
   with the vendor's official SVG from their media kit for production. */
const INK = "#131722"

function PmsMark({ label }: { label: PmsLabel }) {
  switch (label) {
    case "BP Premier":
      return (
        <div className="relative z-10 flex flex-col items-center leading-none">
          <span
            className="text-[22px] font-black tracking-[-0.06em]"
            style={{ color: INK }}
          >
            bp
          </span>
          <span
            className="mt-[3px] text-[6.5px] font-bold uppercase tracking-[0.22em]"
            style={{ color: "#5C6370" }}
          >
            Premier
          </span>
        </div>
      )
    case "MedicalDirector":
      return (
        <div className="relative z-10 flex flex-col items-center leading-[1]">
          <span
            className="text-[10.5px] font-bold tracking-tight"
            style={{ color: INK }}
          >
            Medical
          </span>
          <span
            className="text-[10.5px] font-bold tracking-tight"
            style={{ color: INK }}
          >
            Director
          </span>
        </div>
      )
    case "Helix":
      return (
        <div className="relative z-10 flex items-center gap-[3px] leading-none">
          {/* Tiny helix-inspired glyph: 2 interwoven dots */}
          <svg viewBox="0 0 14 14" className="size-[11px]" aria-hidden>
            <path
              d="M3 2c3 2 5 4 8 10"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M11 2c-3 2-5 4-8 10"
              stroke={INK}
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
              opacity="0.55"
            />
          </svg>
          <span
            className="text-[14px] font-bold tracking-tight"
            style={{ color: INK }}
          >
            helix
          </span>
        </div>
      )
    case "Zedmed":
      return (
        <span
          className="relative z-10 text-[13px] font-extrabold lowercase tracking-tight"
          style={{ color: INK }}
        >
          zedmed
        </span>
      )
    case "Pracsoft":
      return (
        <span
          className="relative z-10 text-[13px] font-bold tracking-tight"
          style={{ color: INK }}
        >
          Pracsoft
        </span>
      )
  }
}

/* ── Neumorphic PMS circle ── */
function PmsNode({
  label,
  nodeRef,
}: {
  label: PmsLabel
  nodeRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div ref={nodeRef} className="flex flex-col items-center gap-2">
      <div
        className="relative flex h-[90px] w-[90px] items-center justify-center rounded-full"
        style={{
          background: "radial-gradient(circle at 50% 40%, #ffffff 0%, #f0f2f5 100%)",
          boxShadow:
            "0 2px 8px rgba(148,163,184,0.15), 0 8px 32px rgba(148,163,184,0.1), 0 20px 60px rgba(148,163,184,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
          border: "1px solid #d8dbe0",
        }}
      >
        {/* Outer thin ring */}
        <div
          className="absolute inset-[-7px] rounded-full"
          style={{ border: "0.8px solid #e0e0e0" }}
        />
        {/* Inner highlight */}
        <div
          className="absolute inset-[1px] rounded-full"
          style={{ border: "0.5px solid rgba(255,255,255,0.4)" }}
        />
        {/* Top highlight arc — simulated with a pseudo-gradient */}
        <div
          className="absolute top-[3px] left-1/2 -translate-x-1/2 h-[20px] w-[50px] rounded-full"
          style={{
            background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.7) 0%, transparent 70%)",
          }}
        />
        <PmsMark label={label} />
      </div>
    </div>
  )
}

export function IntegrationsGrid({
  heading,
  subtext,
  className,
}: IntegrationsGridProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const pmsRefs = [
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
    useRef<HTMLDivElement>(null),
  ]

  return (
    <section
      role="region"
      aria-label={heading}
      className={cn(
        "bg-gradient-to-b from-white to-[#f5f8ff] py-16 pb-8 md:py-24 md:pb-12",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* ── Header ── */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#4B7CF6]">
            Seamless Integrations
          </p>
          <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tighter text-[#131722] md:text-[44px] md:leading-[1.1]">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5C6370] md:text-lg">
            {subtext}
          </p>
        </div>

        {/* ── Network visualization ── */}
        <div
          ref={containerRef}
          className="relative mx-auto flex max-w-[800px] flex-col items-center gap-0"
          style={{ minHeight: "420px" }}
        >
          {/* PMS nodes row */}
          <div className="relative z-10 flex w-full items-start justify-between px-4">
            {PMS_LABELS.map((label, i) => (
              <PmsNode key={label} label={label} nodeRef={pmsRefs[i]} />
            ))}
          </div>

          {/* Center node with ripple */}
          <div className="relative z-10 mt-16 flex items-center justify-center overflow-visible md:mt-24"
            style={{ width: "400px", height: "280px" }}
          >
            <Ripple mainCircleSize={84} mainCircleOpacity={0.3} numCircles={5} sync />
            {/* Glowing logo */}
            <div
              ref={centerRef}
              className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full"
              style={{
                background: "radial-gradient(circle, #5B8AF7 0%, #3A62E0 100%)",
                boxShadow:
                  "0 0 50px rgba(75,124,246,0.6), 0 0 100px rgba(75,124,246,0.35), 0 0 150px rgba(75,124,246,0.2), 0 0 200px rgba(75,124,246,0.1)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-icon.svg"
                alt="conference.care"
                className="h-10 w-10"
                style={{
                  filter:
                    "brightness(0) invert(1) drop-shadow(0 0 16px rgba(255,255,255,0.8)) drop-shadow(0 0 30px rgba(75,124,246,0.7))",
                }}
              />
            </div>
          </div>

          {/* AnimatedBeams — cubic Bézier waterfall (original path), with
              white-dominant comet + ripple synced to beam arrival */}
          {pmsRefs.map((ref, i) => (
            <AnimatedBeam
              key={`beam-${i}`}
              containerRef={containerRef}
              fromRef={ref}
              toRef={centerRef}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
