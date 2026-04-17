import { Check, X } from "lucide-react"
import React from "react"

import { cn } from "@/lib/utils"

type ComparisonRow = {
  challenge: string
  solution: string
}

const comparisons: ComparisonRow[] = [
  {
    challenge: "Difficulty coordinating clinician schedules",
    solution: "View real-time availability and one-click invites",
  },
  {
    challenge: "Complex MBS compliance requirements",
    solution: "Built-in tools ensure correct item numbers and full compliance",
  },
  {
    challenge: "Cumbersome documentation",
    solution: "Docs completed collaboratively and with AI assistance",
  },
  {
    challenge: "Difficulty involving patient in process",
    solution: "Automatic consent process, patient recall SMS, and meeting summaries. No attendance required.",
  },
  {
    challenge: "Meeting in person, commuting",
    solution: "Secure online conferences from anywhere",
  },
  {
    challenge: "Choppy internet, poor quality",
    solution: "Free iPads with cellular data and HD audio/video",
  },
]

interface Compare8Props {
  className?: string
}

const Compare8 = ({ className }: Compare8Props) => {
  return (
    <section className={cn("bg-white py-24", className)}>
      <div className="container">
        <h2 className="mb-4 text-center text-4xl font-medium tracking-tighter text-[#131722]">
          Logistics: Solved. Medicare compliance: Guaranteed.
        </h2>
        <p className="mb-8 text-center font-light tracking-tighter text-[#303236]">
          See how Conference.care compares to standard care coordination.
        </p>
        <div className="mx-auto max-w-4xl divide-y divide-[#e5e7eb] overflow-x-auto rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
          <div className="hidden rounded-t-2xl bg-[#EFF6FF] text-left text-base font-medium tracking-tighter text-[#131722] sm:flex">
            <div className="w-10 px-4 py-4"></div>
            <div className="flex-1 px-6 py-4">Standard Practice</div>
            <div className="w-10 px-4 py-4"></div>
            <div className="flex-1 px-6 py-4">Conference.care</div>
          </div>
          {comparisons.map((row) => (
            <div
              key={row.challenge}
              className="flex flex-col items-start text-left sm:flex-row sm:items-center"
            >
              <div className="flex w-10 items-center justify-center px-4 pt-4 sm:py-4">
                <X className="size-5 text-destructive" />
              </div>
              <div className="flex-1 px-6 pb-2 sm:py-4">
                <div className="text-sm font-light tracking-tighter text-[#5C6370]">
                  {row.challenge}
                </div>
              </div>
              <div className="flex w-10 items-center justify-center px-4 sm:py-4">
                <Check className="size-5 text-green-600" />
              </div>
              <div className="flex-1 px-6 pb-4 sm:py-4">
                <div className="text-sm font-medium tracking-tighter">{row.solution}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Compare8 }
