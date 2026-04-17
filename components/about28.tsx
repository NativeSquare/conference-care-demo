import {
  ChevronDown,
  Clock,
  FileCheck,
  Users,
} from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface About28Props {
  className?: string
}

const About28 = ({ className }: About28Props) => {
  return (
    <section className={cn("bg-white py-28 md:py-20 sm:py-14", className)}>
      <div className="container mx-auto max-w-7xl">
        <div className="grid gap-24 lg:grid-cols-2 lg:gap-20 md:gap-16">
          {/* ── The Problem ──────────────────────────── */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
                The challenge
              </span>
              <h2 className="text-[36px] font-medium leading-[1.1] tracking-tighter text-[#131722] md:text-[28px] sm:text-[24px]">
                Healthcare is fragmented
              </h2>
              <p className="max-w-lg text-base leading-relaxed tracking-tighter text-[#5C6370]">
                GPs manage increasingly complex patients across multiple
                clinicians — yet communication remains poor, with limited
                real-time collaboration.
              </p>
            </div>

            {/* Visual stat blocks */}
            <div className="grid grid-cols-2 gap-5 sm:gap-4">
              <div className="flex flex-col gap-3 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-6 sm:p-4">
                <span className="text-[48px] font-medium leading-none tracking-tighter text-[#131722] sm:text-[36px]">
                  1 in 5
                </span>
                <p className="text-sm leading-snug tracking-tighter text-[#5C6370]">
                  Australians see 3+ health professionals for the same condition
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-6 sm:p-4">
                <span className="text-[48px] font-medium leading-none tracking-tighter text-[#131722] sm:text-[36px]">
                  1 in 6
                </span>
                <p className="text-sm leading-snug tracking-tighter text-[#5C6370]">
                  experience issues from poor provider communication
                </p>
              </div>
            </div>

            <p className="max-w-lg text-sm leading-relaxed tracking-tighter text-[#8A919E]">
              The result: patients fall through the cracks, GPs are
              overwhelmed, and specialists are left out of the loop.
            </p>
          </div>

          {/* ── Our Solution ─────────────────────────── */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
                Our solution
              </span>
              <h2 className="text-[36px] font-medium leading-[1.1] tracking-tighter text-[#131722] md:text-[28px] sm:text-[24px]">
                Care works best when providers collaborate
              </h2>
              <p className="max-w-lg text-base leading-relaxed tracking-tighter text-[#5C6370]">
                Conference.care connects GPs, specialists, and allied health
                clinicians through Medicare-funded case conferences.
              </p>
            </div>

            {/* Feature list with icons */}
            <ul className="flex flex-col gap-5">
              {[
                {
                  icon: Users,
                  title: "Real-time collaboration",
                  text: "Share information and make decisions together with the patient at the center.",
                },
                {
                  icon: Clock,
                  title: "Effortless scheduling",
                  text: "One-click invites with real-time availability across all providers.",
                },
                {
                  icon: FileCheck,
                  title: "Built-in compliance",
                  text: "Medicare billing codes auto-applied, documentation handled automatically.",
                },
              ].map((item) => (
                <li key={item.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D0E8FA]/60 bg-white shadow-sm">
                    <item.icon
                      className="h-[18px] w-[18px] text-[#4B7CF6]"
                      strokeWidth={1.8}
                    />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="text-base font-medium leading-snug tracking-tighter text-[#131722]">
                      {item.title}
                    </span>
                    <p className="text-sm leading-snug tracking-tighter text-[#5C6370]">
                      {item.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-2 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/why-case-conferencing/providers">
                  Why Case Conferencing?
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="lg" variant="outline">
                    Explore our platform
                    <ChevronDown className="ml-2 size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem asChild>
                    <Link href="/platform/gps">For GPs</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/platform/specialists">For Specialists</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/platform/allied-health">
                      For Allied Health
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/platform/practice-owners">
                      For Practice Owners
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { About28 }
