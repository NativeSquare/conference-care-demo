"use client"

import { useEffect, useRef, useState } from "react"

export function useCountUp(target: number, duration = 2000, enabled = false) {
  const [current, setCurrent] = useState(0)
  const hasStarted = useRef(false)
  const prefersReducedMotionRef = useRef(false)

  useEffect(() => {
    prefersReducedMotionRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
  }, [])

  useEffect(() => {
    if (!enabled || hasStarted.current) return
    hasStarted.current = true

    if (prefersReducedMotionRef.current) {
      requestAnimationFrame(() => setCurrent(target))
      return
    }

    let startTime: number | null = null
    let rafId: number

    function step(timestamp: number) {
      if (startTime === null) {
        startTime = timestamp
      }
      const elapsed = timestamp - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)

      setCurrent(Math.round(eased * target))

      if (progress < 1) {
        rafId = requestAnimationFrame(step)
      }
    }

    rafId = requestAnimationFrame(step)

    return () => cancelAnimationFrame(rafId)
  }, [enabled, target, duration])

  return current
}
