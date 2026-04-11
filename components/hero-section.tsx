import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface HeroSectionProps {
  tag?: string
  title: string
  subtitle: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  alignment?: "center" | "left"
}

export function HeroSection({
  tag,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  alignment = "center",
}: HeroSectionProps) {
  const isCenter = alignment === "center"

  return (
    <section className="py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div
          className={cn(
            "flex flex-col gap-6",
            isCenter ? "items-center text-center" : "items-start text-left"
          )}
        >
          {tag ? (
            <span className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">
              {tag}
            </span>
          ) : null}

          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {title}
          </h1>

          <p
            className={cn(
              "text-lg leading-relaxed text-muted-foreground md:text-xl",
              isCenter ? "max-w-2xl" : "max-w-xl"
            )}
          >
            {subtitle}
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" asChild>
              <Link href={primaryCta.href}>{primaryCta.label}</Link>
            </Button>
            {secondaryCta ? (
              <Button variant="outline" size="lg" asChild>
                <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
