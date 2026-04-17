import type { LucideIcon } from "lucide-react"
import {
  Activity,
  Building,
  Heart,
  Stethoscope,
  UserCheck,
} from "lucide-react"
import Link from "next/link"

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
    <section className={cn("bg-white py-24 md:py-16 sm:py-12", className)}>
      <div className="container flex flex-col items-center gap-14 md:gap-10 sm:gap-8">
        {/* Header */}
        <div className="flex max-w-[600px] flex-col items-center gap-4 text-center">
          <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
            Built for every role
          </span>
          <h2 className="text-[40px] font-medium leading-[1.1] tracking-tighter text-[#131722] md:text-[32px] sm:text-[28px]">
            I am a...
          </h2>
          <p className="max-w-[460px] text-base leading-snug tracking-tighter text-[#5C6370] sm:text-sm">
            Conference.care adapts to your role — whether you lead, participate, or benefit from case conferences.
          </p>
        </div>

        {/* Grid — 3 cols desktop, 2 cols tablet (last centered), 1 col mobile */}
        <ul className="grid w-full max-w-5xl grid-cols-3 gap-x-16 gap-y-10 md:grid-cols-2 md:gap-x-8 md:gap-y-8 sm:grid-cols-1 sm:gap-y-8">
          {incentives.map(({ title, text, icon: Icon, href }, index) => (
            <li
              key={index}
              className={cn(
                /* 5 items: last one alone → center it at every breakpoint */
                index === incentives.length - 1 && "col-start-2 md:col-span-2 md:col-start-auto md:mx-auto md:max-w-[50%] sm:col-span-1 sm:col-start-auto sm:max-w-none",
              )}
            >
              <Link
                href={href}
                className="group flex flex-col items-center gap-4 text-center sm:gap-3"
              >
                {/* Icon — navbar style */}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D0E8FA]/60 bg-white shadow-sm">
                  <Icon className="h-[18px] w-[18px] text-[#4B7CF6]" strokeWidth={1.8} />
                </span>
                <span className="text-xl font-medium leading-[1.1] tracking-tighter text-[#131722] transition-colors duration-200 group-hover:text-[#4B7CF6] md:text-lg">
                  {title}
                </span>
                <p className="max-w-[280px] text-base leading-snug tracking-tighter text-[#5C6370] sm:text-sm">
                  {text}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export { Incentives6 }
