"use client"

import { useEffect, useId, useState, type RefObject } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface AnimatedBeamProps {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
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
  reverse = false,
  duration = 3.4,
  delay = 0,
  pathColor = "#4B7CF6",
  pathWidth = 2,
  pathOpacity = 0.22,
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

        /* Cubic Bézier "waterfall" — both control points sit on the
           horizontal midline between start and end, directly below start
           and above end respectively. Creates a vertical-first flow that
           curves into the destination. */
        const cpY = (sy + ey) / 2
        setPathInfo({
          d: `M ${sx},${sy} C ${sx},${cpY} ${ex},${cpY} ${ex},${ey}`,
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
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ])

  const tightId = `beam-tight-${id}`
  const haloId = `beam-halo-${id}`

  /* ── Comet travel — single segment ──
     One bright head per layer. 5 beams × 1 segment × 3 layers = 15 paths.
     Single arrival per cycle thanks to baseFrom=1.6, baseTo=-0.6. */
  const cycle = 2
  const segments = [
    { dash: `0.04 ${cycle - 0.04}`, shift: 0, alpha: 1 }, // bright head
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

  const haloBlur = pathWidth * 6
  const tightBlur = pathWidth * 1.5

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

      {/* Static rail — faint route hint, visible between passes */}
      <path
        d={pathInfo.d}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />

      {/* Outer white halo — wide soft bloom, the "ellipse with blur" */}
      <BeamLayer
        strokeWidth={pathWidth * 5}
        filterId={haloId}
        opacity={0.8}
        stroke="#ffffff"
      />
      {/* Tight white bloom — near-core halo */}
      <BeamLayer
        strokeWidth={pathWidth * 2}
        filterId={tightId}
        opacity={1}
        stroke="#ffffff"
      />
      {/* Sharp white core — the beam itself */}
      <BeamLayer strokeWidth={pathWidth} stroke="#ffffff" />
    </svg>
  )
}
