"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export interface Testimonial {
  quote: string
  name: string
  title: string
  photo?: string
}

export interface TestimonialSliderProps {
  testimonials: Testimonial[]
  autoplay?: boolean
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function TestimonialSlider({
  testimonials,
  autoplay = true,
}: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const count = testimonials.length

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const startTimer = useCallback(() => {
    clearTimer()
    if (!autoplay || count <= 1) return
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count)
    }, 5000)
  }, [autoplay, count, clearTimer])

  useEffect(() => {
    if (isPaused) {
      clearTimer()
      return
    }
    startTimer()
    return clearTimer
  }, [isPaused, startTimer, clearTimer])

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(index)
      if (!isPaused) {
        startTimer()
      }
    },
    [isPaused, startTimer]
  )

  const goPrev = useCallback(() => {
    goTo((activeIndex - 1 + count) % count)
  }, [activeIndex, count, goTo])

  const goNext = useCallback(() => {
    goTo((activeIndex + 1) % count)
  }, [activeIndex, count, goTo])

  if (count === 0) return null

  const showNav = count > 1

  return (
    <section
      role="region"
      aria-label="Testimonials"
      className="py-16 md:py-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl">
          {/* Card area */}
          <div
            className="relative min-h-[280px] md:min-h-[240px]"
            aria-live="polite"
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={cn(
                  "absolute inset-0 flex flex-col items-center text-center transition-opacity duration-500 ease-in-out",
                  index === activeIndex
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                )}
                aria-hidden={index !== activeIndex}
              >
                {/* Avatar */}
                <div className="mb-6">
                  {testimonial.photo ? (
                    <Image
                      src={testimonial.photo}
                      alt={testimonial.name}
                      width={64}
                      height={64}
                      className="h-12 w-12 rounded-full object-cover md:h-16 md:w-16"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground md:h-16 md:w-16 md:text-base">
                      {getInitials(testimonial.name)}
                    </div>
                  )}
                </div>

                {/* Quote decoration */}
                <span
                  className="mb-2 font-serif text-4xl leading-none text-primary/30 select-none"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>

                {/* Quote text */}
                <blockquote className="text-lg leading-relaxed text-foreground italic md:text-xl">
                  {testimonial.quote}
                </blockquote>

                {/* Attribution */}
                <div className="mt-6">
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation */}
          {showNav ? (
            <div className="mt-8 flex items-center justify-center gap-4">
              {/* Previous arrow — hidden on mobile */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial"
                className="hidden rounded-full border border-border bg-background p-2 transition-colors hover:bg-accent sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              {/* Dots */}
              <div className="flex items-center justify-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    aria-current={index === activeIndex ? "true" : undefined}
                    className={cn(
                      "h-2.5 w-2.5 cursor-pointer rounded-full transition-colors",
                      index === activeIndex
                        ? "bg-primary"
                        : "bg-muted hover:bg-muted-foreground/30"
                    )}
                  />
                ))}
              </div>

              {/* Next arrow — hidden on mobile */}
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial"
                className="hidden rounded-full border border-border bg-background p-2 transition-colors hover:bg-accent sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
