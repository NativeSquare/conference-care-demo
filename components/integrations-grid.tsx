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

/* ── PMS integrations ──
   Each entry uses the vendor's icon only (no wordmark), extracted or
   cropped from their official logo files in /public/logos. Original
   brand colours are kept; each node gets a subtly tinted background
   that echoes the icon's colour to add visual variety between nodes. */
interface PmsEntry {
  label: string
  src: string
  /* Per-icon width nudge (different aspect ratios / crop areas) */
  wClass: string
  /* Soft coloured background (tinted by the brand) painted behind the
     icon. Chosen light/pastel so the icon still pops. */
  bg: string
  ringColor: string
}

const PMS_ITEMS: PmsEntry[] = [
  {
    label: "BP Premier",
    src: "/logos/bp-icon.svg",
    wClass: "w-[58%]",
    bg: "radial-gradient(circle at 50% 40%, #ffffff 0%, #dde9fb 100%)",
    ringColor: "#c7d7f4",
  },
  {
    label: "MedicalDirector",
    src: "/logos/md-icon.svg",
    wClass: "w-[53%]",
    bg: "radial-gradient(circle at 50% 40%, #ffffff 0%, #dde9fb 100%)",
    ringColor: "#c7d7f4",
  },
  {
    label: "Helix",
    src: "/logos/helix-icon.svg",
    wClass: "w-[53%]",
    bg: "radial-gradient(circle at 50% 40%, #ffffff 0%, #e1f0ec 100%)",
    ringColor: "#bddcd4",
  },
  {
    label: "Zedmed",
    src: "/logos/zedmed-icon.svg",
    wClass: "w-[62%]",
    bg: "radial-gradient(circle at 50% 40%, #ffffff 0%, #fde4e4 100%)",
    ringColor: "#f6c6c6",
  },
  {
    label: "Pracsoft",
    src: "/logos/pracsoft-icon.svg",
    wClass: "w-[53%]",
    bg: "radial-gradient(circle at 50% 40%, #ffffff 0%, #eae3f7 100%)",
    ringColor: "#d4c9ef",
  },
]

/* ── Neumorphic PMS circle ── */
function PmsNode({
  item,
  nodeRef,
}: {
  item: PmsEntry
  nodeRef: React.RefObject<HTMLDivElement | null>
}) {
  return (
    <div ref={nodeRef} className="flex flex-col items-center gap-2">
      <div
        className="relative flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-full sm:h-[76px] sm:w-[76px] md:h-[90px] md:w-[90px]"
        style={{
          background: item.bg,
          boxShadow:
            "0 2px 8px rgba(148,163,184,0.15), 0 8px 32px rgba(148,163,184,0.1), 0 20px 60px rgba(148,163,184,0.08), inset 0 1px 0 rgba(255,255,255,0.9)",
          border: `1px solid ${item.ringColor}`,
        }}
      >
        {/* Outer thin ring (tinted by brand) */}
        <div
          className="pointer-events-none absolute inset-[-7px] rounded-full"
          style={{ border: `0.8px solid ${item.ringColor}` }}
        />
        {/* Inner highlight */}
        <div
          className="pointer-events-none absolute inset-[1px] rounded-full"
          style={{ border: "0.5px solid rgba(255,255,255,0.5)" }}
        />
        {/* Top highlight arc — simulated with a pseudo-gradient */}
        <div
          className="pointer-events-none absolute top-[3px] left-1/2 -translate-x-1/2 h-[20px] w-[50px] rounded-full"
          style={{
            background: "radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.85) 0%, transparent 70%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.src}
          alt={item.label}
          className={cn("relative z-10 h-auto object-contain", item.wClass)}
        />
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
            {PMS_ITEMS.map((item, i) => (
              <PmsNode key={item.label} item={item} nodeRef={pmsRefs[i]} />
            ))}
          </div>

          {/* Center node with ripple */}
          <div
            className="relative z-10 mt-16 flex h-[220px] w-full max-w-[400px] items-center justify-center overflow-visible sm:h-[260px] md:mt-24 md:h-[280px]"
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
