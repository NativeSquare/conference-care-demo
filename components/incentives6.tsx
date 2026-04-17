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
    <section className={cn("bg-white py-24", className)}>
      <div className="container mb-10">
        <h2 className="text-center text-3xl font-medium tracking-tighter text-[#131722] md:text-4xl">
          I am a...
        </h2>
      </div>
      <div className="container">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {incentives.map(({ title, text, icon: Icon, href }, index) => (
            <Link
              href={href}
              key={index}
              className="group flex flex-col items-center gap-3 rounded-2xl border border-[#e5e7eb] bg-white p-8 shadow-sm transition-all duration-200 hover:border-[#4B7CF6]/30 hover:shadow-lg hover:shadow-[#4B7CF6]/5"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF]">
                <Icon className="h-6 w-6 text-[#4B7CF6]" strokeWidth={1.6} />
              </div>
              <h3 className="text-center text-lg font-medium tracking-tighter text-[#131722]">
                {title}
              </h3>
              <p className="max-w-[200px] text-center text-sm font-light leading-snug tracking-tighter text-[#303236]">
                {text}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export { Incentives6 }
