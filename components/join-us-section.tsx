"use client"

import DottedMap from "dotted-map"
import { motion } from "motion/react"
import Link from "next/link"
import { useMemo } from "react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface JoinUsSectionProps {
  className?: string
}

interface GeoPoint {
  lat: number
  lng: number
  label?: string
}

interface Arc {
  start: GeoPoint
  end: GeoPoint
}

/* Australia region bounds — used both for dotted map and arc projection */
const AUS_BOUNDS = {
  lat: { min: -44, max: -10 },
  lng: { min: 112, max: 154 },
}

/* Australia-centric arcs — GPs and specialists connecting across the country */
const ARCS: Arc[] = [
  {
    start: { lat: -33.8688, lng: 151.2093, label: "Sydney" },
    end: { lat: -37.8136, lng: 144.9631, label: "Melbourne" },
  },
  {
    start: { lat: -33.8688, lng: 151.2093, label: "Sydney" },
    end: { lat: -31.9523, lng: 115.8613, label: "Perth" },
  },
  {
    start: { lat: -27.4698, lng: 153.0251, label: "Brisbane" },
    end: { lat: -34.9285, lng: 138.6007, label: "Adelaide" },
  },
  {
    start: { lat: -37.8136, lng: 144.9631, label: "Melbourne" },
    end: { lat: -12.4634, lng: 130.8456, label: "Darwin" },
  },
  {
    start: { lat: -27.4698, lng: 153.0251, label: "Brisbane" },
    end: { lat: -16.9186, lng: 145.7781, label: "Cairns" },
  },
  {
    start: { lat: -33.8688, lng: 151.2093, label: "Sydney" },
    end: { lat: -42.8821, lng: 147.3272, label: "Hobart" },
  },
]

/* Matches the viewBox produced by DottedMap with height=40 + AUS_BOUNDS */
const VIEW_W = 43
const VIEW_H = 40

function project({ lat, lng }: GeoPoint) {
  const { lat: la, lng: lo } = AUS_BOUNDS
  return {
    x: ((lng - lo.min) / (lo.max - lo.min)) * VIEW_W,
    y: ((la.max - lat) / (la.max - la.min)) * VIEW_H,
  }
}

function arcPath(start: GeoPoint, end: GeoPoint) {
  const a = project(start)
  const b = project(end)
  const mx = (a.x + b.x) / 2
  const dx = Math.abs(b.x - a.x)
  const lift = Math.max(2.5, dx * 0.35)
  const my = Math.min(a.y, b.y) - lift
  return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
}

function JoinUsSection({ className }: JoinUsSectionProps) {
  const mapSvg = useMemo(() => {
    const map = new DottedMap({
      height: 40,
      grid: "diagonal",
      region: AUS_BOUNDS,
    })
    return map.getSVG({
      radius: 0.3,
      color: "#3A62E0",
      shape: "circle",
      backgroundColor: "transparent",
    })
  }, [])

  const endpoints = useMemo(() => {
    const seen = new Map<string, GeoPoint>()
    for (const arc of ARCS) {
      const keyA = `${arc.start.lat},${arc.start.lng}`
      const keyB = `${arc.end.lat},${arc.end.lng}`
      if (!seen.has(keyA)) seen.set(keyA, arc.start)
      if (!seen.has(keyB)) seen.set(keyB, arc.end)
    }
    return [...seen.values()]
  }, [])

  return (
    <section className={cn("relative overflow-hidden py-28 md:py-32", className)}>
      {/* Map + arcs layer — Australia only, edge-faded */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[620px] w-[680px] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(ellipse_70%_65%_at_50%_50%,black_45%,transparent_95%)] md:h-[520px] md:w-[580px] sm:h-[400px] sm:w-[400px]"
      >
        {/* Dotted Australia map */}
        <div
          className="absolute inset-0 opacity-70 [&>svg]:h-full [&>svg]:w-full"
          dangerouslySetInnerHTML={{ __html: mapSvg }}
        />

        {/* Animated arcs — same viewBox so they align with the dots */}
        <svg
          viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
          preserveAspectRatio="xMidYMid meet"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            {/* Beam gradient: fades at ends so arcs feel like light streaks */}
            <linearGradient id="beam-blue" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3A62E0" stopOpacity="0" />
              <stop offset="50%" stopColor="#5B8AF7" stopOpacity="1" />
              <stop offset="100%" stopColor="#3A62E0" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beam-white" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            {/* Soft outer bloom */}
            <filter
              id="beam-bloom"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="0.45" />
            </filter>
            {/* Wider, more diffuse halo */}
            <filter
              id="beam-halo"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="0.9" />
            </filter>
          </defs>

          {ARCS.map((arc, i) => {
            const d = arcPath(arc.start, arc.end)
            /* Comet-style traveling beam: short visible dash runs along the path on loop */
            const cycle = 3.6
            const delay = i * 0.55
            const sharedLoop = {
              duration: cycle,
              repeat: Infinity,
              ease: "easeInOut" as const,
              delay,
            }
            return (
              <g key={`arc-${i}`}>
                {/* Static faint rail so the route is always readable */}
                <path
                  d={d}
                  fill="none"
                  stroke="#3A62E0"
                  strokeOpacity={0.2}
                  strokeWidth={0.1}
                  strokeLinecap="round"
                />
                {/* Outer blue halo — wide + heavy blur */}
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#beam-blue)"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  filter="url(#beam-halo)"
                  opacity={0.6}
                  pathLength={1}
                  strokeDasharray="0.35 1"
                  animate={{ strokeDashoffset: [1.35, -0.35] }}
                  transition={sharedLoop}
                />
                {/* Mid blue bloom */}
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#beam-blue)"
                  strokeWidth={0.7}
                  strokeLinecap="round"
                  filter="url(#beam-bloom)"
                  pathLength={1}
                  strokeDasharray="0.35 1"
                  animate={{ strokeDashoffset: [1.35, -0.35] }}
                  transition={sharedLoop}
                />
                {/* White glow */}
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#beam-white)"
                  strokeWidth={0.32}
                  strokeLinecap="round"
                  filter="url(#beam-bloom)"
                  opacity={0.9}
                  pathLength={1}
                  strokeDasharray="0.35 1"
                  animate={{ strokeDashoffset: [1.35, -0.35] }}
                  transition={sharedLoop}
                />
                {/* Sharp white core */}
                <motion.path
                  d={d}
                  fill="none"
                  stroke="url(#beam-white)"
                  strokeWidth={0.14}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.35 1"
                  animate={{ strokeDashoffset: [1.35, -0.35] }}
                  transition={sharedLoop}
                />
              </g>
            )
          })}

          {endpoints.map((pt, i) => {
            const { x, y } = project(pt)
            return (
              <g key={`pt-${i}`}>
                {/* Outer expanding ping */}
                <circle cx={x} cy={y} r={0.5} fill="#5B8AF7" opacity={0.5}>
                  <animate
                    attributeName="r"
                    values="0.5;1.8;0.5"
                    dur="2.4s"
                    begin={`${i * 0.3}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.55;0;0.55"
                    dur="2.4s"
                    begin={`${i * 0.3}s`}
                    repeatCount="indefinite"
                  />
                </circle>
                {/* Bloom halo (blurred) */}
                <circle
                  cx={x}
                  cy={y}
                  r={0.75}
                  fill="#5B8AF7"
                  opacity={0.5}
                  filter="url(#beam-bloom)"
                />
                {/* Solid blue core */}
                <circle cx={x} cy={y} r={0.5} fill="#3A62E0" />
                {/* White highlight */}
                <circle cx={x} cy={y} r={0.22} fill="#ffffff" />
              </g>
            )
          })}
        </svg>
      </div>

      {/* Strong halo behind copy to keep text legible over the map */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[460px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(247,247,247,0.98)_0%,rgba(247,247,247,0.92)_32%,rgba(247,247,247,0.55)_55%,transparent_78%)]"
      />

      <div className="container flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-[18px] font-medium leading-none tracking-tighter text-[#4B7CF6] md:text-[16px] sm:text-[14px]"
        >
          Join the movement
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.05 }}
          className="mt-3 max-w-[720px] text-center text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[40px] md:text-[36px] sm:text-[28px]"
        >
          Join us in transforming healthcare across Australia
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="relative z-10 mt-6 max-w-[600px] text-center text-[18px] leading-snug tracking-tighter text-[#5C6370] md:text-[16px] sm:mt-4 sm:max-w-[420px]"
        >
          Sign up in minutes and start coordinating Medicare-funded case
          conferences with specialists and allied health professionals.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="mt-8 flex flex-col items-center gap-2 sm:flex-row sm:gap-3"
        >
          <Button size="lg" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/contact">Request a Demo</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

export { JoinUsSection }
