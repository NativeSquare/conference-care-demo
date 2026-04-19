"use client"

import NumberFlow from "@number-flow/react"
import { useInView } from "framer-motion"
import { useRef } from "react"

import {
  STATS as DEFAULT_STATS,
  ZERO_STATS,
  type StatsData,
} from "@/lib/data/stats"
import { cn } from "@/lib/utils"

interface Stats12Props {
  className?: string
  stats?: StatsData
}

const Stats12 = ({ className, stats: statsProp = DEFAULT_STATS }: Stats12Props) => {
  const ref = useRef(null)
  const isInView = useInView(ref)
  const stats = isInView ? statsProp : ZERO_STATS

  return (
    <section className={cn("bg-white py-24", className)}>
      <div className="container mx-auto max-w-7xl">
        <div
          ref={ref}
          className="grid w-full grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-6"
        >
          <div className="text-center">
            <h2 className="text-5xl font-medium tracking-tighter text-[#131722] md:text-6xl lg:text-7xl">
              <NumberFlow value={stats.ConferenceParticipations} suffix="+" />
            </h2>
            <p className="mt-3 font-light tracking-tighter text-[#5C6370]">
              Conference participations facilitated
            </p>
          </div>
          <div className="text-center">
            <h2 className="text-5xl font-medium tracking-tighter text-[#131722] md:text-6xl lg:text-7xl">
              <NumberFlow value={stats.HealthcarePractices} suffix="+" />
            </h2>
            <p className="mt-3 font-light tracking-tighter text-[#5C6370]">
              Healthcare practices
            </p>
          </div>
          <div className="text-center">
            <h2 className="text-5xl font-medium tracking-tighter text-[#131722] md:text-6xl lg:text-7xl">
              <NumberFlow value={stats.DisciplinesConnected} suffix="+" />
            </h2>
            <p className="mt-3 font-light tracking-tighter text-[#5C6370]">
              Disciplines connected
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Stats12 }
