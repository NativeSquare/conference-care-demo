import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface CtaBannerProps {
  heading: string
  subtext?: string
  primaryCta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
  variant?: "default" | "prominent"
}

export function CtaBanner({
  heading,
  subtext,
  primaryCta,
  secondaryCta,
  variant = "default",
}: CtaBannerProps) {
  const isProminent = variant === "prominent"

  return (
    <section
      className={cn(
        "py-16 md:py-24",
        isProminent
          ? "bg-primary text-primary-foreground"
          : "bg-muted text-foreground"
      )}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          {heading}
        </h2>

        {subtext ? (
          <p
            className={cn(
              "mt-4 text-center text-lg",
              isProminent
                ? "text-primary-foreground/80"
                : "text-muted-foreground"
            )}
          >
            {subtext}
          </p>
        ) : null}

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            asChild
            variant={isProminent ? "secondary" : "default"}
            size="lg"
          >
            <Link href={primaryCta.href}>{primaryCta.label}</Link>
          </Button>

          {secondaryCta ? (
            <Button
              asChild
              variant="outline"
              size="lg"
              className={
                isProminent
                  ? "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                  : undefined
              }
            >
              <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  )
}
