"use client"

import NumberFlow from "@number-flow/react"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRef } from "react"

import { Button } from "@/components/ui/button"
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
    <section className={cn("py-24", className)}>
      <div className="container flex justify-center">
        <div className="flex w-full flex-col justify-between gap-4 lg:flex-row">
          <div className="w-full lg:w-1/3">
            <h1 className="w-full text-6xl font-medium tracking-tighter text-[#131722]">
              Real Impact. Real Numbers.
            </h1>
            <p className="my-4 text-lg font-light tracking-tighter text-[#303236]">
              Conference.care is helping Australian healthcare teams collaborate
              better every day. Here are the numbers that prove it.
            </p>
            <Button
              variant="secondary"
              className="text-md group mt-10 flex w-fit items-center justify-center gap-2 rounded-full px-6 py-1 tracking-tight shadow-none"
              asChild
            >
              <Link href="/signup">
                <span>Join Our Network</span>
                <ArrowRight className="size-4 -rotate-45 transition-all ease-out group-hover:ml-3 group-hover:rotate-0" />
              </Link>
            </Button>
            <div className="mt-10 lg:w-[115%]">
              <Graph />
            </div>
          </div>
          <div ref={ref} className="flex w-full flex-col items-end lg:w-1/2">
            <h1 className="font-calSans text-8xl leading-0 lg:text-[10rem]">
              <NumberFlow
                value={stats.ConferenceParticipations}
                suffix="+"
                className="font-calSans"
              />
            </h1>
            <div className="mb-6 flex flex-col items-center justify-center gap-6 lg:flex-row lg:gap-17">
              <p className="font-light tracking-tighter text-[#303236]">Conference participations facilitated</p>
            </div>
            <div className="mt-auto mb-10 grid w-full grid-cols-2 gap-14">
              <div className="text-left">
                <h2 className="text-4xl font-medium lg:text-6xl">
                  <NumberFlow value={stats.HealthcarePractices} suffix="+" />
                </h2>
                <p className="font-light tracking-tighter text-[#5C6370]">Healthcare practices</p>
              </div>
              <div className="text-right">
                <h2 className="text-4xl font-medium tracking-tighter lg:text-6xl">
                  <NumberFlow value={stats.DisciplinesConnected} suffix="+" />
                </h2>
                <p className="font-light tracking-tighter text-[#5C6370]">
                  Disciplines connected
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Stats12 }

function Graph() {
  return (
    <div className="wrapper">
      <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 644 388"
        initial={{
          clipPath: "inset(0px 100% 0px 0px)",
        }}
        animate={{
          clipPath: "inset(0px 0% 0px 0px)",
        }}
        transition={{
          duration: 1,
          type: "spring",
          damping: 18,
        }}
      >
        <g clipPath="url(#grad)">
          <path
            d="M1 118.5C1 118.5 83.308 102.999 114.735 89.4998C146.162 76.0008 189.504 87.7868 235.952 77.4998C273.548 69.1718 294.469 62.4938 329.733 46.9998C409.879 11.7848 452.946 30.9998 483.874 22.4998C514.802 13.9998 635.97 0.84884 644 1.49984"
            stroke="#0090FF"
            strokeWidth="2"
          />
          <path
            d="M113.912 89.4888C82.437 102.988 1 118.487 1 118.487V438.477H644V1.49977C635.957 0.849773 514.601 13.9988 483.625 22.4978C452.649 30.9958 409.515 11.7838 329.245 46.9938C293.926 62.4868 272.973 69.1638 235.318 77.4908C188.798 87.7768 145.388 75.9908 113.912 89.4888Z"
            fill="url(#grad)"
          />
        </g>
        <defs>
          <linearGradient
            id="grad"
            x1="321.5"
            y1="0.476773"
            x2="321.5"
            y2="387.477"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#138EED" stopOpacity="0.4" />
            <stop offset="1" stopColor="#058FFB" stopOpacity="0" />
          </linearGradient>
        </defs>
      </motion.svg>
    </div>
  )
}
