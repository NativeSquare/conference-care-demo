import type { LucideIcon } from "lucide-react"
import {
  Activity,
  Building,
  Heart,
  Stethoscope,
  UserCheck,
} from "lucide-react"
import Link from "next/link"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { cn } from "@/lib/utils"

type Incentive = {
  title: string
  icon: LucideIcon
  text: string
  href: string
}

type Incentives6Props = {
  incentives?: Incentive[]
  className?: string
}

const INCENTIVES_SECTION: Incentive[] = [
  {
    title: "For GPs",
    text: "Get specialist input easily. 100% free. Free iPad provided.",
    icon: Stethoscope,
    href: "/platform/gps",
  },
  {
    title: "For Specialists",
    text: "Coordinate or participate in case conferences. 100% free.",
    icon: Activity,
    href: "/platform/specialists",
  },
  {
    title: "For Allied Health",
    text: "Get invited to conferences. Grow your referrals. Get paid.",
    icon: Heart,
    href: "/platform/allied-health",
  },
  {
    title: "For Practice Owners",
    text: "Increase clinic revenue and reduce admin time.",
    icon: Building,
    href: "/platform/practice-owners",
  },
  {
    title: "For Patients",
    text: "Coordinated care. No cost to you. Medicare-covered.",
    icon: UserCheck,
    href: "/why-case-conferencing/patients",
  },
]

const Incentives6 = ({
  incentives = INCENTIVES_SECTION,
  className,
}: Incentives6Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container mb-10">
        <h2 className="text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          I am a...
        </h2>
      </div>
      <div className="max-sm:border-y">
        <div className="container">
          <Carousel
            opts={{
              breakpoints: {
                "(min-width: 640px)": {
                  active: false,
                },
              },
            }}
          >
            <CarouselContent className="ml-0 py-px sm:grid sm:grid-cols-2 lg:grid-cols-5 sm:[&>div]:overflow-auto">
              {incentives.map(({ title, text, icon: Icon, href }, index) => (
                <CarouselItem
                  className="pl-0 not-last:-mr-px sm:-mb-px sm:max-lg:odd:-mr-px"
                  key={index}
                >
                  <Link href={href} className="block h-full">
                    <Item
                      className="h-full rounded-none py-16 transition-colors hover:bg-accent/50 max-sm:border-transparent"
                      variant="outline"
                    >
                      <ItemContent className="items-center">
                        <ItemMedia className="mx-auto mb-3">
                          <Icon className="stroke-1.5 size-7 stroke-muted-foreground" />
                        </ItemMedia>
                        <ItemTitle className="text-center font-serif text-xl text-foreground">
                          {title}
                        </ItemTitle>
                        <ItemDescription className="line-clamp-none max-w-80 text-center">
                          {text}
                        </ItemDescription>
                      </ItemContent>
                    </Item>
                  </Link>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex items-center justify-center sm:hidden">
              <CarouselPrevious
                variant="ghost"
                className="static size-12 translate-0"
              />
              <CarouselNext
                variant="ghost"
                className="static size-12 translate-0"
              />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  )
}

export { Incentives6 }
