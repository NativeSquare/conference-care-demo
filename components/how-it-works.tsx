"use client"

import { useEffect, useRef, useState } from "react"
import { Play } from "lucide-react"

import { cn } from "@/lib/utils"

export type Step = {
  number: number
  title: string
  description: string
  mediaPlaceholder?: string
}

export interface HowItWorksProps {
  steps?: Step[]
  tabs?: { label: string; steps: Step[] }[]
}

function StepList({ steps }: { steps: Step[] }) {
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])
  const [visible, setVisible] = useState<Set<number>>(new Set())

  useEffect(() => {
    const refs = stepRefs.current

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-step-index"))
            setVisible((prev) => new Set(prev).add(index))
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )

    refs.forEach((ref) => ref && observer.observe(ref))
    return () => observer.disconnect()
  }, [steps])

  return (
    <div className="relative">
      {steps.map((step, index) => {
        const isEven = index % 2 === 1

        return (
          <div
            key={`${step.number}-${step.title}`}
            ref={(el) => {
              stepRefs.current[index] = el
            }}
            data-step-index={index}
            className={cn(
              "transition-all duration-700 ease-out",
              visible.has(index)
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            )}
            style={{
              transitionDelay: `${Math.min(index * 100, 500)}ms`,
            }}
          >
            {/* Mobile layout */}
            <div className="flex gap-4 md:hidden">
              <div className="flex flex-col items-center">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
                  aria-hidden="true"
                >
                  {step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className="mx-auto flex-1 border-l-2 border-border" />
                )}
              </div>
              <div className="flex-1 pb-8">
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {step.description}
                </p>
                <div
                  className="mt-4 flex aspect-video items-center justify-center rounded-lg bg-muted"
                  role="img"
                  aria-label={`Video placeholder: ${step.mediaPlaceholder || step.title}`}
                >
                  <Play
                    className="h-10 w-10 text-muted-foreground/50"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            {/* Desktop layout */}
            <div className="hidden items-center gap-8 md:grid md:grid-cols-[1fr_auto_1fr]">
              {isEven ? (
                <>
                  <div
                    className="flex aspect-video items-center justify-center rounded-xl bg-muted"
                    role="img"
                    aria-label={`Video placeholder: ${step.mediaPlaceholder || step.title}`}
                  >
                    <Play
                      className="h-12 w-12 text-muted-foreground/50"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="flex flex-col items-center self-stretch">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground"
                      aria-hidden="true"
                    >
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="mx-auto flex-1 border-l-2 border-border" />
                    )}
                  </div>
                  <div className="py-8">
                    <h3 className="text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="py-8 text-right">
                    <h3 className="text-xl font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-center self-stretch">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground"
                      aria-hidden="true"
                    >
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="mx-auto flex-1 border-l-2 border-border" />
                    )}
                  </div>
                  <div
                    className="flex aspect-video items-center justify-center rounded-xl bg-muted"
                    role="img"
                    aria-label={`Video placeholder: ${step.mediaPlaceholder || step.title}`}
                  >
                    <Play
                      className="h-12 w-12 text-muted-foreground/50"
                      aria-hidden="true"
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function HowItWorks({ steps, tabs }: HowItWorksProps) {
  const [activeTab, setActiveTab] = useState(0)

  if (!steps && !tabs) return null
  if (tabs && tabs.length === 0) return null

  const currentSteps = tabs ? tabs[activeTab]?.steps ?? [] : steps ?? []

  return (
    <section
      role="region"
      aria-label="How it works"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        {tabs && (
          <div className="mb-12 flex justify-center">
            <div
              className="flex gap-1 rounded-xl bg-muted/50 p-1"
              role="tablist"
            >
              {tabs.map((tab, i) => (
                <button
                  key={tab.label}
                  role="tab"
                  aria-selected={i === activeTab}
                  onClick={() => setActiveTab(i)}
                  className={cn(
                    "rounded-lg px-6 py-2.5 text-sm font-medium transition-colors",
                    i === activeTab
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div role={tabs ? "tabpanel" : undefined}>
          <StepList key={tabs ? activeTab : "default"} steps={currentSteps} />
        </div>
      </div>
    </section>
  )
}
