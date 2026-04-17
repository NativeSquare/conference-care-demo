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

  // Compute gradient animation along actual path direction
  const dx = pathInfo.ex - pathInfo.sx
  const dy = pathInfo.ey - pathInfo.sy
  // Gradient sweep range — from before start to after end
  const gradFrom = {
    x1: pathInfo.sx - dx * 0.15,
    y1: pathInfo.sy - dy * 0.15,
    x2: pathInfo.sx - dx * 0.25,
    y2: pathInfo.sy - dy * 0.25,
  }
  const gradTo = {
    x1: pathInfo.ex + dx * 0.25,
    y1: pathInfo.ey + dy * 0.25,
    x2: pathInfo.ex + dx * 0.15,
    y2: pathInfo.ey + dy * 0.15,
  }

  if (reverse) {
    // Swap from/to
    const tmp = { ...gradFrom }
    Object.assign(gradFrom, gradTo)
    Object.assign(gradTo, tmp)
  }

  return (
    <svg
      fill="none"
      width={pathInfo.w}
      height={pathInfo.h}
      xmlns="http://www.w3.org/2000/svg"
      className={cn(
        "pointer-events-none absolute top-0 left-0 transform-gpu stroke-2",
        className
      )}
      viewBox={`0 0 ${pathInfo.w} ${pathInfo.h}`}
    >
      <path
        d={pathInfo.d}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap="round"
      />
      <path
        d={pathInfo.d}
        strokeWidth={pathWidth}
        stroke={`url(#${id})`}
        strokeOpacity="1"
        strokeLinecap="round"
      />
      <defs>
        <motion.linearGradient
          className="transform-gpu"
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: gradFrom.x1,
            y1: gradFrom.y1,
            x2: gradFrom.x2,
            y2: gradFrom.y2,
          }}
          animate={{
            x1: [gradFrom.x1, gradTo.x1],
            y1: [gradFrom.y1, gradTo.y1],
            x2: [gradFrom.x2, gradTo.x2],
            y2: [gradFrom.y2, gradTo.y2],
          }}
          transition={{
            delay,
            duration,
            ease: [0.4, 0, 0.2, 1],
            repeat,
            repeatDelay,
          }}
        >
          {/* Leading edge: transparent → blue */}
          <stop offset="0%" stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="15%" stopColor={gradientStartColor} stopOpacity="0.4" />
          {/* Core: bright white center */}
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#e8f0fe" stopOpacity="0.8" />
          {/* Trailing edge: light blue → transparent */}
          <stop offset="70%" stopColor={gradientStopColor} stopOpacity="0.35" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  )
}
