import { FlaskConical, Heart, Microscope, Stethoscope } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Feature97Props {
  className?: string
}

const Feature97 = ({ className }: Feature97Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container">
        <div className="mx-auto flex max-w-xl flex-col gap-6 text-center">
          <h2 className="text-4xl font-medium tracking-tighter text-[#131722]">Our Research Projects</h2>
          <p className="text-lg font-light tracking-tighter text-[#303236]">
            We&apos;re building the evidence base for team-based care in
            Australia, in partnership with world-leading research institutions.
          </p>
          <div className="flex flex-col justify-center gap-2 sm:flex-row">
            <Button variant="outline" asChild>
              <Link href="/who-we-are">Learn More</Link>
            </Button>
          </div>
        </div>
        <div className="mx-auto mt-20 grid max-w-5xl gap-20 md:grid-cols-2">
          <div className="text-center">
            <FlaskConical className="mx-auto h-auto w-7" />
            <h3 className="mt-4 mb-2 text-xl font-medium tracking-tighter text-[#131722]">
              GP-Led Case Conferencing
            </h3>
            <p className="font-light tracking-tighter text-[#303236]">
              A Randomised Controlled Trial Evaluating the Impact of GP-Led Case
              Conferencing on Chronic Disease Management.
            </p>
          </div>
          <div className="text-center">
            <Microscope className="mx-auto h-auto w-7" />
            <h3 className="mt-4 mb-2 text-xl font-medium tracking-tighter text-[#131722]">
              Cost-Effectiveness Analysis
            </h3>
            <p className="font-light tracking-tighter text-[#303236]">
              A Cost-Effectiveness Analysis of Medicare-Funded GP Case
              Conferencing for Chronic Conditions.
            </p>
          </div>
          <div className="text-center">
            <Stethoscope className="mx-auto h-auto w-7" />
            <h3 className="mt-4 mb-2 text-xl font-medium tracking-tighter text-[#131722]">
              Postoperative Outcomes
            </h3>
            <p className="font-light tracking-tighter text-[#303236]">
              A Controlled Study of Case Conferencing Versus Standard Care for
              Postoperative Outcomes in Total Knee Arthroplasty.
            </p>
          </div>
          <div className="text-center">
            <Heart className="mx-auto h-auto w-7" />
            <h3 className="mt-4 mb-2 text-xl font-medium tracking-tighter text-[#131722]">
              Rural & Neurodivergent Children
            </h3>
            <p className="font-light tracking-tighter text-[#303236]">
              Multidisciplinary Case Conferencing for Developmental and
              Neurodivergent Children in Rural Australia: A Pilot Study.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Feature97 }
