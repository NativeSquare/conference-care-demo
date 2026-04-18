"use client"

import { useEffect, useId, useState, type RefObject } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface AnimatedBeamProps {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
  /** Perpendicular offset (in px) applied to the quadratic control point —
      positive/negative flips which side the beam bows toward. */
  curvature?: number
  reverse?: boolean
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  delay?: number
  duration?: number
  repeat?: number
  repeatDelay?: number
  startXOffset?: number
  startYOffset?: number
  endXOffset?: number
  endYOffset?: number
}

interface PathInfo {
  d: string
  w: number
  h: number
}

export const AnimatedBeam: React.FC<AnimatedBeamProps> = ({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 3.4,
  delay = 0,
  pathColor = "#4B7CF6",
  pathWidth = 2.2,
  pathOpacity = 0.2,
  gradientStartColor = "#A9C3FF",
  gradientStopColor = "#D8E3FB",
  repeat = Infinity,
  repeatDelay = 0.6,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
}) => {
  const id = useId()
  const [pathInfo, setPathInfo] = useState<PathInfo>({ d: "", w: 0, h: 0 })

  useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const rectA = fromRef.current.getBoundingClientRect()
        const rectB = toRef.current.getBoundingClientRect()

        const w = containerRect.width
        const h = containerRect.height

        const sx =
          rectA.left - containerRect.left + rectA.width / 2 + startXOffset
        const sy =
          rectA.top - containerRect.top + rectA.height / 2 + startYOffset
        const ex =
          rectB.left - containerRect.left + rectB.width / 2 + endXOffset
        const ey =
          rectB.top - containerRect.top + rectB.height / 2 + endYOffset

        /* Perpendicular offset from midpoint — creates a natural bow
           regardless of endpoint orientation. Sign picks the bow side. */
        const dx = ex - sx
        const dy = ey - sy
        const len = Math.sqrt(dx * dx + dy * dy) || 1
        const nx = -dy / len
        const ny = dx / len
        const mx = (sx + ex) / 2 + nx * curvature
        const my = (sy + ey) / 2 + ny * curvature

        setPathInfo({
          d: `M ${sx},${sy} Q ${mx},${my} ${ex},${ey}`,
          w,
          h,
        })
      }
    }

    const resizeObserver = new ResizeObserver(() => updatePath())

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }
    updatePath()

    return () => resizeObserver.disconnect()
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ])

  const tightId = `beam-tight-${id}`
  const midId = `beam-mid-${id}`
  const haloId = `beam-halo-${id}`

  /* ── Comet travel — mirrors join-us CTA arcs ──
     Head leads, tail trails. Single arrival per cycle (baseFrom=1.6 to
     baseTo=-0.6 means offset crosses the "head at end" position once). */
  const cycle = 2
  const segments = [
    { dash: `0.04 ${cycle - 0.04}`, shift: 0, alpha: 1 }, // bright head
    { dash: `0.1 ${cycle - 0.1}`, shift: 0.05, alpha: 0.8 }, // mid trail
    { dash: `0.22 ${cycle - 0.22}`, shift: 0.17, alpha: 0.5 }, // long faint tail
    { dash: `0.38 ${cycle - 0.38}`, shift: 0.38, alpha: 0.25 }, // far wisp
  ]
  const baseFrom = reverse ? -0.6 : 1.6
  const baseTo = reverse ? 1.6 : -0.6
  const travelTransition = {
    delay,
    duration,
    ease: "easeInOut" as const,
    repeat,
    repeatDelay,
  }

  const BeamLayer = ({
    strokeWidth: sw,
    filterId,
    opacity,
    stroke,
  }: {
    strokeWidth: number
    filterId?: string
    opacity?: number
    stroke: string
  }) => (
    <>
      {segments.map((seg, i) => {
        const dir = reverse ? 1 : -1
        const from = baseFrom + dir * seg.shift
        const to = baseTo + dir * seg.shift
        return (
          <motion.path
            key={i}
            d={pathInfo.d}
            strokeWidth={sw}
            stroke={stroke}
            strokeLinecap="round"
            fill="none"
            filter={filterId ? `url(#${filterId})` : undefined}
            opacity={(opacity ?? 1) * seg.alpha}
            pathLength={1}
            strokeDasharray={seg.dash}
            animate={{ strokeDashoffset: [from, to] }}
            transition={travelTransition}
          />
        )
      })}
    </>
  )

  /* Blur radii tuned for pixel-space rendering. White dominates the
     stack — the blue halo is just a whisper of ambient tint so the beam
     never reads as "blue", only as a white streak with warmth. */
  const haloBlur = pathWidth * 7
  const midBlur = pathWidth * 3
  const tightBlur = pathWidth * 1.2

  return (
    <svg
      fill="none"
      width={pathInfo.w}
      height={pathInfo.h}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute top-0 left-0 transform-gpu",
        className
      )}
      viewBox={`0 0 ${pathInfo.w} ${pathInfo.h}`}
    >
      <defs>
        <filter
          id={tightId}
          x="0"
          y="0"
          width={pathInfo.w || 1}
          height={pathInfo.h || 1}
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation={tightBlur} />
        </filter>
        <filter
          id={midId}
          x="0"
          y="0"
          width={pathInfo.w || 1}
          height={pathInfo.h || 1}
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation={midBlur} />
        </filter>
        <filter
          id={haloId}
          x="0"
          y="0"
          width={pathInfo.w || 1}
          height={pathInfo.h || 1}
          filterUnits="userSpaceOnUse"
        >
          <feGaussianBlur stdDeviation={haloBlur} />
        </filter>
      </defs>

      {/* Static rail — thin blue hint so the route reads even when no
          comet is passing. Matches the 0.22-opacity rail in join-us. */}
      <path
        d={pathInfo.d}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />

      {/* Outer ambient — just enough blue tint on the far edges so the
          comet has a touch of warmth against a light backdrop. */}
      <BeamLayer
        strokeWidth={pathWidth * 8}
        filterId={haloId}
        opacity={0.18}
        stroke={gradientStopColor}
      />
      {/* Wider white halo — big soft bloom that reads as "glow" */}
      <BeamLayer
        strokeWidth={pathWidth * 5}
        filterId={haloId}
        opacity={0.7}
        stroke="#ffffff"
      />
      {/* Mid white bloom — the "ellipse" shape around the core */}
      <BeamLayer
        strokeWidth={pathWidth * 3}
        filterId={midId}
        opacity={1}
        stroke="#ffffff"
      />
      {/* Tight white bloom — near-core halo, near-sharp */}
      <BeamLayer
        strokeWidth={pathWidth * 1.8}
        filterId={tightId}
        opacity={1}
        stroke="#ffffff"
      />
      {/* Sharp white core — the visible beam itself */}
      <BeamLayer strokeWidth={pathWidth} stroke="#ffffff" />
    </svg>
  )
}
