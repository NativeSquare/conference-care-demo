"use client"

import { motion } from "motion/react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface JoinUsSectionProps {
  className?: string
}

const cities = [
  { name: "Sydney", x: 83, y: 62 },
  { name: "Melbourne", x: 78, y: 74 },
  { name: "Brisbane", x: 87, y: 46 },
  { name: "Perth", x: 22, y: 60 },
  { name: "Adelaide", x: 63, y: 66 },
]

function JoinUsSection({ className }: JoinUsSectionProps) {
  return (
    <section className={cn("relative overflow-hidden py-24 md:py-32", className)}>
      {/* Soft gradient halo behind the whole section */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(58,98,224,0.08),transparent_65%)]" />

      <div className="container relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.18 } },
          }}
          className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2 md:gap-10"
        >
          {/* Left — Map */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -24 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.7, ease: "easeOut" },
              },
            }}
            className="relative mx-auto w-full max-w-md md:mx-0"
          >
            <div className="inline-flex items-center gap-x-2 rounded-full border border-[#e4eaf5] bg-white px-4 py-2 shadow-[0_1px_2px_rgba(58,98,224,0.06)]">
              <span className="size-1.5 rounded-full bg-[#3A62E0]" />
              <span className="text-sm font-medium tracking-tight text-gray-700">
                Nationwide
              </span>
            </div>

            <div className="mt-6">
              <svg
                viewBox="0 0 100 100"
                className="w-full"
                aria-label="Map of Australia showing active cities"
                role="img"
              >
                {/* Australia outline */}
                <path
                  d="M20,45 Q18,40 22,35 Q28,28 35,26 Q40,25 45,27 Q50,25 55,24 Q62,23 68,25 Q75,27 80,30 Q85,33 88,38 Q90,42 89,47 Q88,52 86,55 Q84,58 82,60 Q80,63 78,65 Q76,68 73,72 Q70,76 66,78 Q62,80 58,79 Q54,78 50,76 Q46,74 42,73 Q38,72 34,73 Q30,75 26,74 Q22,73 20,70 Q18,66 17,62 Q16,58 17,54 Q18,50 20,45 Z"
                  fill="rgba(58,98,224,0.08)"
                  stroke="rgba(58,98,224,0.3)"
                  strokeWidth="0.5"
                />
                {/* Tasmania */}
                <path
                  d="M76,82 Q78,80 80,81 Q82,83 80,85 Q78,86 76,85 Q75,84 76,82 Z"
                  fill="rgba(58,98,224,0.08)"
                  stroke="rgba(58,98,224,0.3)"
                  strokeWidth="0.5"
                />

                {/* City dots — pulse halo + solid core */}
                {cities.map((city, i) => (
                  <g key={city.name}>
                    <circle
                      cx={city.x}
                      cy={city.y}
                      r="3.5"
                      fill="rgba(58,98,224,0.25)"
                    >
                      <animate
                        attributeName="r"
                        values="3;5;3"
                        dur="2.8s"
                        begin={`${i * 0.35}s`}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.5;0;0.5"
                        dur="2.8s"
                        begin={`${i * 0.35}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                    <circle cx={city.x} cy={city.y} r="1.8" fill="#3A62E0" />
                    <text
                      x={city.x}
                      y={city.y - 4.5}
                      textAnchor="middle"
                      className="fill-foreground"
                      style={{ fontSize: "3px", fontWeight: 500 }}
                    >
                      {city.name}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </motion.div>

          {/* Right — Copy + CTA */}
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 24 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.7, ease: "easeOut" },
              },
            }}
            className="max-w-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A62E0]">
              Join the movement
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-foreground md:text-4xl lg:text-[44px]">
              Join us in transforming healthcare across Australia.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              We&apos;re always looking for passionate people who believe in
              better healthcare through collaboration. If you&apos;re driven by
              making care smarter and more connected, we&apos;d love to hear
              from you.
            </p>
            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/contact">Get in touch</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export { JoinUsSection }
