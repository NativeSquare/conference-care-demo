import Image from "next/image"

import { cn } from "@/lib/utils"

export interface LogoSliderProps {
  logos: { src: string; alt: string }[]
  heading?: string
  speed?: "slow" | "normal" | "fast"
}

const speedDuration: Record<NonNullable<LogoSliderProps["speed"]>, string> = {
  slow: "60s",
  normal: "40s",
  fast: "20s",
}

export function LogoSlider({
  logos,
  heading,
  speed = "normal",
}: LogoSliderProps) {
  const duration = speedDuration[speed]

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {heading ? (
          <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
            {heading}
          </p>
        ) : null}

        <div className="group relative overflow-hidden">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent md:w-24" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent md:w-24" />

          {/* Scrolling track */}
          <div
            className="flex w-max items-center gap-8 will-change-transform group-hover:[animation-play-state:paused] md:gap-12 lg:gap-16"
            style={{
              animation: `scroll ${duration} linear infinite`,
            }}
          >
            {/* Render logos twice for seamless loop */}
            {[...logos, ...logos].map((logo, index) => (
              <div
                key={`${logo.alt}-${index}`}
                className="flex shrink-0 items-center justify-center"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={160}
                  height={48}
                  loading="lazy"
                  className={cn(
                    "h-8 w-auto object-contain md:h-10 lg:h-12",
                    "opacity-60 grayscale transition-all duration-300",
                    "hover:opacity-100 hover:grayscale-0"
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
