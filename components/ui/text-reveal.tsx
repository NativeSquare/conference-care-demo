"use client"

import { useEffect, useRef, type ComponentPropsWithoutRef, type FC } from "react"

import { cn } from "@/lib/utils"

export interface TextRevealProps extends ComponentPropsWithoutRef<"div"> {
  children: string
}

export const TextReveal: FC<TextRevealProps> = ({ children, className }) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([])

  if (typeof children !== "string") {
    throw new Error("TextReveal: children must be a string")
  }

  const words = children.split(" ")

  useEffect(() => {
    const INITIAL_OPACITY = 0.15
    let rafId = 0

    const compute = () => {
      rafId = 0
      const section = sectionRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight
      // Progress 0 → 1 over the sticky-pinned period:
      //   scrolled = how far the section top has moved above viewport top
      //   total   = section.height - viewport.height (= pinned scroll distance)
      const scrolled = -rect.top
      const total = rect.height - viewportHeight
      if (total <= 0) return
      const progress = Math.max(0, Math.min(1, scrolled / total))

      for (let i = 0; i < wordRefs.current.length; i++) {
        const el = wordRefs.current[i]
        if (!el) continue
        const start = i / words.length
        const end = (i + 1) / words.length
        let opacity = INITIAL_OPACITY
        if (progress >= end) {
          opacity = 1
        } else if (progress > start) {
          const t = (progress - start) / (end - start)
          opacity = INITIAL_OPACITY + t * (1 - INITIAL_OPACITY)
        }
        el.style.opacity = String(opacity)
      }
    }

    const onScroll = () => {
      if (rafId) return
      rafId = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [words.length])

  return (
    <div ref={sectionRef} className={cn("relative h-[200vh]", className)}>
      <div className="sticky top-0 mx-auto flex h-screen max-w-4xl items-center px-4 py-20">
        <p className="flex flex-wrap p-5 text-2xl font-medium leading-snug tracking-tight text-foreground md:p-8 md:text-3xl lg:p-10 lg:text-4xl xl:text-5xl">
          {words.map((word, i) => (
            <span
              key={i}
              ref={(el) => {
                wordRefs.current[i] = el
              }}
              className="mx-[0.25ch] inline-block"
              style={{ opacity: 0.15 }}
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
