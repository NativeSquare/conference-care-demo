import Link from "next/link"
import {
  Settings,
  ShieldCheck,
  Signal,
  MonitorSpeaker,
  Tablet,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface IpadSectionProps {
  audienceLabel: string
}

const features = [
  {
    icon: Settings,
    title: "Fully configured and ready to use",
    description: "Arrives pre-loaded with the Conference.care app",
  },
  {
    icon: Signal,
    title: "Preloaded with cellular data",
    description: "Reliable conferencing from anywhere, anytime",
  },
  {
    icon: MonitorSpeaker,
    title: "Crisp HD audio and video",
    description: "Clear communication every time",
  },
  {
    icon: ShieldCheck,
    title: "Fully encrypted",
    description: "Meets Australian privacy and security standards",
  },
]

export function IpadSection({ audienceLabel }: IpadSectionProps) {
  const label = audienceLabel || "clinicians"

  return (
    <section aria-label="Free iPad offering" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              All {label} receive a free iPad
            </h2>

            <p className="mt-4 text-lg text-muted-foreground">
              Every {label} who joins our platform receives a free latest
              generation iPad to conduct their case conferences.
            </p>

            <div className="mt-8 space-y-6">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon
                      aria-hidden="true"
                      className="size-5 text-primary"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      {feature.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild variant="default" size="lg">
                <Link href="#">Receive Your Free iPad</Link>
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "flex aspect-[4/3] items-center justify-center rounded-xl bg-muted"
            )}
          >
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <Tablet aria-hidden="true" className="size-12" />
              <span className="text-sm">iPad mockup</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
