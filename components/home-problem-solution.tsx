"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

import { useCountUp } from "@/hooks/use-count-up"
import { SectionHeading } from "@/components/section-heading"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

function FractionStat({
  numerator,
  denominator,
  description,
  enabled,
}: {
  numerator: number
  denominator: number
  description: string
  enabled: boolean
}) {
  const animatedNumerator = useCountUp(numerator, 2000, enabled)
  const animatedDenominator = useCountUp(denominator, 2000, enabled)

  return (
    <div className="text-center">
      <p className="text-5xl font-bold text-primary md:text-6xl">
        {animatedNumerator}{" "}
        <span className="text-3xl text-muted-foreground md:text-4xl">in</span>{" "}
        {animatedDenominator}
      </p>
      <p className="mt-3 text-sm text-muted-foreground md:text-base">
        {description}
      </p>
    </div>
  )
}

const PLATFORM_LINKS = [
  { label: "For GPs", href: "/platform/gps" },
  { label: "For Specialists", href: "/platform/specialists" },
  { label: "For Allied Health", href: "/platform/allied-health" },
  { label: "For Practice Owners", href: "/platform/practice-owners" },
] as const

export function HomeProblemSolution() {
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
    <section ref={ref} aria-label="Problem and solution" className="py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Statistics */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-12">
          <FractionStat
            numerator={1}
            denominator={5}
            description="Australians see three or more health professionals for the same condition"
            enabled={isVisible}
          />
          <FractionStat
            numerator={1}
            denominator={6}
            description="of these experience issues due to poor communication and collaboration between their care providers"
            enabled={isVisible}
          />
        </div>

        {/* Problem copy */}
        <div className="mt-12 rounded-xl bg-muted/50 p-6 md:p-8">
          <SectionHeading heading="Today's Problem" alignment="left" />
          <p className="text-muted-foreground leading-relaxed">
            Australian GPs are managing increasingly complex patients —
            communication across disciplines remains poor. GPs are left to
            manage complex patients without real input from specialists, leading
            to fragmented care, missed diagnoses, and worse outcomes for
            patients.
          </p>
        </div>

        {/* Solution copy */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
            <span className="text-primary">
              Care works best when health providers collaborate.
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed md:text-lg">
            At Conference.care, we connect GPs, specialists, and allied health
            clinicians through case conferences — bringing the right expertise
            to every patient, at the right time.
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <Button variant="outline" asChild>
            <Link href="/why-case-conferencing/providers">
              Why Case Conferencing?
            </Link>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>
                Explore our platform
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {PLATFORM_LINKS.map((link) => (
                <DropdownMenuItem key={link.href} asChild>
                  <Link href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </section>
  )
}
