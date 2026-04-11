import Image from "next/image"

import { cn } from "@/lib/utils"

export interface IntegrationsGridProps {
  heading: string
  subtext: string
  logos: { src: string; alt: string }[]
  className?: string
}

export function IntegrationsGrid({
  heading,
  subtext,
  logos,
  className,
}: IntegrationsGridProps) {
  if (logos.length === 0) {
    return null
  }

  return (
    <section
      role="region"
      aria-label={heading}
      className={cn("py-16 md:py-24", className)}
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            {subtext}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 md:gap-8 lg:grid-cols-5">
          {logos.map((logo) => (
            <div
              key={logo.alt}
              className="flex aspect-[3/2] items-center justify-center rounded-lg border border-border bg-card p-4"
            >
              <div className="relative h-full w-full">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
