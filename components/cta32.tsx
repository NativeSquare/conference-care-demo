import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface Cta32Props {
  className?: string
}

const Cta32 = ({ className }: Cta32Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="relative z-10 container grid border-2 border-dashed border-muted p-0 md:grid-cols-2">
        <div className="relative m-2 flex flex-col justify-center gap-6 overflow-hidden rounded-lg border border-primary bg-background/70 p-8 backdrop-blur-sm lg:m-8">
          <div className="relative z-10">
            <h2 className="text-3xl font-medium tracking-tighter">
              Bridging Gaps{" "}
              <span className="text-primary">in Care</span>
            </h2>
            <p className="mt-2 font-light tracking-tighter text-[#303236]">
              We&apos;re committed to making healthcare collaboration accessible
              to everyone — supporting Indigenous communities and rural
              practitioners across Australia.
            </p>
          </div>
          <div className="relative z-10 flex gap-4">
            <Button asChild>
              <Link href="/contact">Join Us</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/who-we-are">Learn More</Link>
            </Button>
          </div>
        </div>

        <div className="grid border-t-2 border-dashed border-muted md:border-t-0 md:border-l-2">
          <div className="border-b-2 border-dashed border-muted p-6">
            <p className="text-2xl font-medium tracking-tighter text-primary">
              Supporting Indigenous Communities
            </p>
            <p className="mt-2 text-sm font-light tracking-tighter text-[#303236]">
              We offer our service free of charge to all Indigenous health
              practitioners and Aboriginal Medical Centres, supporting
              Australia&apos;s Close the Gap initiative and ensuring all patients
              receive high-quality, culturally safe, and coordinated care.
            </p>
          </div>
          <div className="p-6">
            <p className="text-2xl font-medium tracking-tighter text-primary">
              Supporting Rural GPs
            </p>
            <p className="mt-2 text-sm font-light tracking-tighter text-[#303236]">
              We&apos;re rolling out our platform to GPs in rural and regional
              areas to reduce health disparities and ensure patients receive the
              same high-quality care available in metropolitan areas through
              timely, accessible specialist advice.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Cta32 }
