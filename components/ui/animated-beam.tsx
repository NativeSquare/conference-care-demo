"use client"

import { useEffect, useId, useState, type RefObject } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface AnimatedBeamProps {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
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
  /** Use cubic bezier (C) instead of quadratic (Q) — creates "waterfall" curves */
  cubicBezier?: boolean
}

interface PathInfo {
  d: string
  sx: number
  sy: number
  ex: number
  ey: number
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
  duration = 5,
  delay = 0,
  pathColor = "gray",
  pathWidth = 2,
  pathOpacity = 0.2,
  gradientStartColor = "#ffaa40",
  gradientStopColor = "#9c40ff",
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  cubicBezier = false,
}) => {
  const id = useId()
  const [pathInfo, setPathInfo] = useState<PathInfo>({
    d: "",
    sx: 0,
    sy: 0,
    ex: 0,
    ey: 0,
    w: 0,
    h: 0,
  })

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

        let d: string
        if (cubicBezier) {
          const cpY = (sy + ey) / 2
          d = `M ${sx},${sy} C ${sx},${cpY} ${ex},${cpY} ${ex},${ey}`
        } else {
          const controlY = sy - curvature
          d = `M ${sx},${sy} Q ${(sx + ex) / 2},${controlY} ${ex},${ey}`
        }

        setPathInfo({ d, sx, sy, ex, ey, w, h })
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
    cubicBezier,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ])

  const tightId = `beam-tight-${id}`
  const midId = `beam-mid-${id}`
  const haloId = `beam-halo-${id}`

  /* ── Comet travel ──
     Instead of a single symmetric dash, we stack three dashes that all travel
     together: a tiny bright HEAD at the leading edge, a medium MID trail
     behind it, and a long faint TAIL behind that. Each layer of the glow
     stack is rendered three times (once per comet segment) so the head
     stays sharp/bright and the tail fades out — asymmetric comet profile.

     Offsets extend past both ends so the motion loops smoothly without a
     visible jump at the boundary. */
  const cycle = 2 // full normalized path length between segments
  /* segments ordered from HEAD (leading edge) to TAIL (back) */
  const segments = [
    { dash: `0.04 ${cycle - 0.04}`, shift: 0, alpha: 1 }, // bright head
    { dash: `0.1 ${cycle - 0.1}`, shift: 0.05, alpha: 0.8 }, // mid trail
    { dash: `0.22 ${cycle - 0.22}`, shift: 0.17, alpha: 0.5 }, // long faint tail
    { dash: `0.38 ${cycle - 0.38}`, shift: 0.38, alpha: 0.25 }, // far wisp
  ]
  /* Extend past both path ends so head enters from before the start and
     the tail exits past the end — full smooth loop. */
  const baseFrom = reverse ? -1 : 2
  const baseTo = reverse ? 2 : -1
  const travelTransition = {
    delay,
    duration,
    ease: "easeInOut" as const,
    repeat,
    repeatDelay,
  }

  /* Glow stack (solid colors, exactly like the join-us map beams):
     blue layers sit OUTSIDE the white core, blur increases while
     contribution decreases outward. White is always present so the
     blue halo never reads alone. */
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
        /* direction-aware shift: head leads, tail trails behind it */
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

  /* Blur radii proportional to each layer's stroke width — wider stroke
     gets softer blur so the overall shape stays beam-like, not blobby. */
  const haloBlur = pathWidth * 2
  const midBlur = pathWidth * 1
  const tightBlur = pathWidth * 0.5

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
        {/* filterUnits=userSpaceOnUse so near-vertical paths (zero-width
            bbox) don't clip the blur — the region is defined in SVG user
            units, not a percentage of the path's bbox. */}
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

      {/* Static rail — sharp, no blur */}
      <path
        d={pathInfo.d}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />

      {/* Beam glow stack — blue halos kept subtle so they only support the
          white core, never read alone. White stays dominant at the beam. */}
      <BeamLayer
        strokeWidth={pathWidth * 7}
        filterId={haloId}
        opacity={0.22}
        stroke={gradientStopColor}
      />
      <BeamLayer
        strokeWidth={pathWidth * 3.5}
        filterId={midId}
        opacity={0.35}
        stroke={gradientStartColor}
      />
      <BeamLayer
        strokeWidth={pathWidth * 2.2}
        filterId={tightId}
        opacity={1}
        stroke="#ffffff"
      />
      {/* Sharp white core, no filter */}
      <BeamLayer strokeWidth={pathWidth} stroke="#ffffff" />
    </svg>
  )
}
