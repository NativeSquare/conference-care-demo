"use client"

import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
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
import { TextReveal } from "@/components/ui/text-reveal"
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
    <section className={cn(className)}>
      {/* Co-founders quote — scroll-revealed, matches hero DA */}
      <div className="relative bg-[linear-gradient(180deg,#f7f7f7_0%,#EDEDED_8%,#E5E5E5_30%,rgba(253,253,253,0.4)_92%)]">
        {/* Blob isolated in its own overflow-hidden layer so sticky still works on siblings */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[10%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-white opacity-60 blur-3xl" />
        </div>

        <div className="relative">
          {/* Eyebrow label */}
          <div className="container pt-24">
            <div className="mx-auto flex w-fit items-center gap-x-2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
              <span className="size-1.5 rounded-full bg-[#3A62E0]" />
              <span className="text-sm font-medium tracking-tight text-gray-700">
                From the founders
              </span>
            </div>
          </div>

          {/* Scroll-revealed quote */}
          <TextReveal>
            We saw firsthand how much time, effort, and opportunity is lost when healthcare providers can&apos;t collaborate easily. Our goal is simple: make communication and collaboration between disciplines effortless, so patients get the coordinated treatment they deserve.
          </TextReveal>

          {/* Attribution */}
          <div className="container pb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mx-auto flex max-w-3xl items-center justify-center gap-8"
            >
              <div className="text-center">
                <p className="font-semibold text-foreground">Dr Daniel Nguyen</p>
                <p className="text-sm text-muted-foreground">GP, Co-Founder</p>
                <div className="mx-auto mt-2 h-8 w-24 rounded bg-white/70 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]" />
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <p className="font-semibold text-foreground">Trent Raykos</p>
                <p className="text-sm text-muted-foreground">Physiotherapist, Co-Founder</p>
                <div className="mx-auto mt-2 h-8 w-24 rounded bg-white/70 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]" />
              </div>
            </motion.div>

            {/* Second distinctive quote — animated on view */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="relative mx-auto mt-20 max-w-2xl rounded-xl border border-gray-200 bg-white/70 p-8 backdrop-blur-sm shadow-[0_4px_20px_rgba(48,106,162,0.06)]"
            >
              <span aria-hidden className="absolute -top-4 left-6 font-serif text-7xl leading-none text-[#3A62E0]/30">&ldquo;</span>
              <p className="text-lg italic leading-relaxed text-gray-700">
                We&apos;re not a tech company that decided to enter healthcare. We&apos;re healthcare professionals who decided to build better tech.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="container py-32">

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
