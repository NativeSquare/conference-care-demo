"use client"

import { useEffect, useRef, useState } from "react"

import { useCountUp } from "@/hooks/use-count-up"

interface StatItemProps {
  value: string
  label: string
  enabled: boolean
}

function parseValue(value: string) {
  const match = value.match(/^(\d[\d,]*\.?\d*)(.*)$/)
  if (!match) return null
  const numStr = match[1].replace(/,/g, "")
  const target = parseFloat(numStr)
  if (isNaN(target)) return null
  return {
    target,
    suffix: match[2],
    hasCommas: match[1].includes(","),
  }
}

function StatItem({ value, label, enabled }: StatItemProps) {
  const parsed = parseValue(value)
  const animated = useCountUp(
    parsed?.target ?? 0,
    2000,
    enabled && parsed !== null
  )

  let displayValue = value
  if (parsed) {
    const formatted =
      parsed.hasCommas || parsed.target >= 1000
        ? animated.toLocaleString()
        : String(animated)
    displayValue = `${formatted}${parsed.suffix}`
  }

  return (
    <div className="text-center">
      <p className="text-4xl font-bold text-foreground md:text-5xl">
        {displayValue}
      </p>
      <p className="text-sm text-muted-foreground md:text-base">{label}</p>
    </div>
  )
}

export interface StatRowProps {
  stats: { value: string; label: string }[]
}

export function StatRow({ stats }: StatRowProps) {
  const ref = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 gap-6 md:flex md:flex-row md:justify-evenly md:gap-8">
          {stats.map((stat) => (
            <StatItem
              key={`${stat.value}-${stat.label}`}
              value={stat.value}
              label={stat.label}
              enabled={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
