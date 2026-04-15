import { ArrowRight, Quote } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"

const members = [
  {
    name: "Dr Daniel Nguyen FRACGP",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-1.webp",
    role: "Co-Founder & GP",
    yearsOfExperience: 10,
  },
  {
    name: "Trent Raykos",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
    role: "Co-Founder & Physiotherapist",
    yearsOfExperience: 8,
  },
  {
    name: "Jerome Gillbard",
    image:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
    role: "Psychologist",
    yearsOfExperience: 12,
  },
]

interface Team8Props {
  className?: string
}

const Team8 = ({ className }: Team8Props) => {
  return (
    <section className={cn("overflow-hidden py-32", className)}>
      <div className="container">
        {/* Co-founders quote */}
        <div className="mx-auto mb-20 max-w-3xl text-center">
          <Quote className="mx-auto mb-6 size-10 text-primary/30" />
          <blockquote className="text-2xl font-medium leading-relaxed tracking-tight text-foreground md:text-3xl">
            We saw firsthand how much time, effort, and opportunity is lost when
            healthcare providers can&apos;t collaborate easily. Our goal is
            simple: make communication and collaboration between disciplines
            effortless, so patients get the coordinated treatment they deserve.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-8">
            <div className="text-center">
              <p className="font-semibold text-foreground">
                Dr Daniel Nguyen
              </p>
              <p className="text-sm text-muted-foreground">GP, Co-Founder</p>
              {/* Signature placeholder */}
              <div className="mt-2 h-8 w-24 rounded bg-muted/50" />
            </div>
            <Separator orientation="vertical" className="h-12" />
            <div className="text-center">
              <p className="font-semibold text-foreground">Trent Raykos</p>
              <p className="text-sm text-muted-foreground">
                Physiotherapist, Co-Founder
              </p>
              {/* Signature placeholder */}
              <div className="mt-2 h-8 w-24 rounded bg-muted/50" />
            </div>
          </div>
        </div>

        {/* Second distinctive quote */}
        <div className="mx-auto mb-20 max-w-2xl border-l-4 border-primary py-2 pl-6">
          <p className="text-lg italic text-muted-foreground">
            &ldquo;We&apos;re not a tech company that decided to enter
            healthcare. We&apos;re healthcare professionals who decided to build
            better tech.&rdquo;
          </p>
        </div>

        {/* Vision & Commitment */}
        <div className="mx-auto mb-20 grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-border p-8">
            <h3 className="mb-4 text-2xl font-semibold text-foreground">
              Our Vision
            </h3>
            <p className="text-muted-foreground">
              We envision a healthcare system where health providers work
              together seamlessly, enabling patients to receive coordinated
              multidisciplinary care.
            </p>
          </div>
          <div className="rounded-xl border border-border p-8">
            <h3 className="mb-4 text-2xl font-semibold text-foreground">
              Our Commitments
            </h3>
            <p className="text-muted-foreground">
              To make multidisciplinary collaboration effortless for clinicians,
              so that complex patient care can be coordinated seamlessly.
            </p>
          </div>
        </div>

        {/* Team section */}
        <h2 className="text-5xl font-medium md:text-6xl">
          Our Leadership <br />
          <span className="text-primary/50">building better care</span>
        </h2>
        <p className="mt-6 max-w-md text-muted-foreground">
          Our leadership team brings together health practitioners, academics,
          and experienced healthcare executives.
        </p>
        <Carousel>
          <div className="mt-4 hidden items-center justify-end gap-4 md:flex">
            <CarouselPrevious className="static size-11 translate-x-0 translate-y-0" />
            <CarouselNext className="static size-11 translate-x-0 translate-y-0" />
          </div>
          <div className="mt-16 [&>div[data-slot=carousel-content]]:overflow-visible">
            <CarouselContent className="max-w-[min(calc(100vw-4rem),24rem)] select-none">
              {members.map((member, idx) => (
                <CarouselItem key={idx} className="max-w-72">
                  <div className="rounded-2xl border border-border bg-background p-7 text-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="mx-auto size-20 rounded-full border border-border"
                    />
                    <div className="mt-6 flex flex-col justify-center">
                      <p className="text-lg font-medium text-primary">
                        {member.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {member.role}
                      </p>
                    </div>
                    <Separator className="my-6 bg-linear-to-r from-background via-border to-background" />
                    <p className="text-sm text-muted-foreground">
                      {member.yearsOfExperience}+ years of experience
                    </p>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </div>
        </Carousel>

        {/* Meet our team CTA */}
        <div className="mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/who-we-are">
              Meet our team
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export { Team8 }
