import { HeartHandshake, MapPin, type LucideIcon } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Commitment {
  title: string
  description: string
  icon: LucideIcon
}

interface Cta32Props {
  className?: string
  eyebrow?: string
  heading?: string
  subheading?: string
  commitments?: Commitment[]
}

const DEFAULT_COMMITMENTS: Commitment[] = [
  {
    title: "Supporting Indigenous Communities",
    description:
      "Our service is free for all Indigenous health practitioners and Aboriginal Medical Centres, ensuring patients receive high-quality, culturally safe, coordinated care.",
    icon: HeartHandshake,
  },
  {
    title: "Supporting Rural GPs",
    description:
      "We're rolling out to rural and regional GPs so patients access the same quality care as metropolitan areas through timely specialist advice.",
    icon: MapPin,
  },
]

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="relative inline-flex shrink-0 items-center justify-center">
      <div
        aria-hidden
        className="absolute -inset-1.5 rounded-[14px] bg-[#dde5fd] opacity-60 blur-[6px]"
      />
      <div className="relative flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-b from-[#f3f6fe] to-[#e2e9fd] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7),0_1px_2px_rgba(58,98,224,0.06)] md:h-[52px] md:w-[52px]">
        <Icon className="h-6 w-6 text-[#3A62E0]" strokeWidth={2} />
      </div>
    </div>
  )
}

const Cta32 = ({
  className,
  eyebrow = "Our Commitment",
  heading = "Bridging gaps in care",
  subheading = "We're committed to making healthcare collaboration accessible to everyone across Australia — from Indigenous communities to rural and regional practitioners.",
  commitments = DEFAULT_COMMITMENTS,
}: Cta32Props) => {
  return (
    <section
      className={cn(
        "commitment relative mt-[185px] overflow-hidden px-[env(safe-area-inset-left)] lg:mt-[145px] md:mt-[105px] sm:mt-[95px]",
        className,
      )}
    >
      <div className="container grid grid-cols-12 gap-x-8">
        <header className="col-span-10 col-start-2 text-left lg:col-span-10 sm:col-span-full sm:mx-auto sm:max-w-md">
          <span className="block text-[18px] font-medium leading-none tracking-tighter text-[#4B7CF6] md:text-[16px] sm:text-[14px]">
            {eyebrow}
          </span>
          <h2 className="mt-2.5 text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[40px] md:mt-3 md:text-[36px] sm:mt-1.5 sm:text-[32px]">
            {heading}
          </h2>
          <p className="mt-6 max-w-[640px] text-[18px] leading-snug tracking-tighter text-[#303236] lg:mt-3.5 md:mt-4 md:text-[16px] sm:mt-3.5">
            {subheading}
          </p>
        </header>

        <ul className="col-span-10 col-start-2 mt-16 divide-y divide-[#e4eaf5] sm:col-span-full sm:mx-auto sm:max-w-md md:col-span-full md:col-start-1 md:mx-0 md:max-w-none md:mt-14">
          {commitments.map((commitment) => (
            <li
              key={commitment.title}
              className="flex flex-col gap-4 py-6 first:pt-0 md:grid md:grid-cols-10 md:gap-8 md:py-5"
            >
              <div className="flex flex-col items-start gap-4 md:col-span-4 md:flex-row md:items-center md:gap-5">
                <IconBadge icon={commitment.icon} />
                <h3 className="text-[22px] font-medium leading-[1.08] tracking-tighter text-[#131722] md:text-[20px] lg:text-[22px]">
                  {commitment.title}
                </h3>
              </div>
              <div className="md:col-span-6 md:flex md:items-center">
                <p className="text-[18px] leading-snug tracking-tighter text-[#303236] md:text-[16px] lg:text-[18px]">
                  {commitment.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="col-span-10 col-start-2 mt-12 flex flex-row flex-wrap items-center gap-3 sm:col-span-full sm:mx-auto sm:max-w-md md:col-span-full md:col-start-1 md:mx-0 md:max-w-none">
          <Button asChild>
            <Link href="/contact">Join Us</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/who-we-are">Learn More</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export { Cta32 }
