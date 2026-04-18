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

const softCardShadow =
  "shadow-[0_20px_50px_-18px_rgba(58,98,224,0.18),0_8px_20px_-10px_rgba(58,98,224,0.1),0_0_0_1px_rgba(58,98,224,0.06)]"

const softButtonShadow =
  "shadow-[0_2px_6px_rgba(58,98,224,0.18),0_1px_2px_rgba(58,98,224,0.12),inset_0_0_0_1px_rgba(255,255,255,0.6)]"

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
      <div className="relative bg-[linear-gradient(180deg,#f5f8ff_0%,#ffffff_35%,#ffffff_100%)]">
        {/* Blob isolated in its own overflow-hidden layer so sticky still works on siblings */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[10%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-white opacity-60 blur-3xl" />
        </div>

        <div className="relative">
          {/* Eyebrow label */}
          <div className="container pt-24">
            <div className="mx-auto flex w-fit items-center gap-x-2 rounded-full border border-[#e4eaf5] bg-white px-4 py-2 shadow-[0_1px_2px_rgba(58,98,224,0.06)]">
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

          {/* Attribution — staggered fade-up per founder */}
          <div className="container pb-24">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15 } },
              }}
              className="mx-auto flex max-w-3xl items-center justify-center gap-8"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="text-center"
              >
                <p className="font-semibold text-foreground">Dr Daniel Nguyen</p>
                <p className="text-sm text-muted-foreground">GP, Co-Founder</p>
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, scaleY: 0 },
                  visible: { opacity: 1, scaleY: 1, transition: { duration: 0.4, ease: "easeOut" } },
                }}
                style={{ originY: 0.5 }}
              >
                <Separator orientation="vertical" className="h-12" />
              </motion.div>
              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
                }}
                className="text-center"
              >
                <p className="font-semibold text-foreground">Trent Raykos</p>
                <p className="text-sm text-muted-foreground">Physiotherapist, Co-Founder</p>
              </motion.div>
            </motion.div>

            {/* Second distinctive quote — fade-up on view */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
              className="relative mx-auto mt-20 max-w-2xl rounded-xl border border-[#e4eaf5] bg-white/70 p-8 backdrop-blur-sm shadow-[0_4px_20px_rgba(58,98,224,0.08)]"
            >
              <span
                aria-hidden
                className="absolute -top-6 left-6 font-serif text-8xl leading-none"
                style={{
                  backgroundImage: "linear-gradient(180deg,#3A62E0 0%,#5B8AF7 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                &ldquo;
              </span>
              <p className="text-lg italic leading-relaxed text-gray-700">
                We&apos;re not a tech company that decided to enter healthcare. We&apos;re healthcare professionals who decided to build better tech.
              </p>
            </motion.div>

            {/* Vision & Commitments — merged under the quote, same gradient bg */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
              }}
              className="mx-auto mt-8 grid max-w-2xl gap-4 md:grid-cols-2"
            >
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: -24 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
                }}
                className="group relative overflow-hidden rounded-xl border border-[#e4eaf5] bg-white/70 p-6 pt-8 backdrop-blur-sm shadow-[0_4px_20px_rgba(58,98,224,0.08)]"
              >
                <div className="absolute left-0 top-0 h-1 w-16 bg-gradient-to-r from-[#3A62E0] to-[#5B8AF7]" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-1 -top-5 select-none text-[110px] font-bold leading-none tracking-tighter text-[#3A62E0]/[0.07]"
                >
                  01
                </span>
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A62E0]">
                    Our Vision
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-tight tracking-tight text-foreground md:text-xl">
                    A system where clinicians work together seamlessly.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Health providers collaborating across disciplines, enabling
                    patients to receive truly coordinated multidisciplinary
                    care.
                  </p>
                </div>
              </motion.div>

              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 24 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
                }}
                className="group relative overflow-hidden rounded-xl border border-[#e4eaf5] bg-white/70 p-6 pt-8 backdrop-blur-sm shadow-[0_4px_20px_rgba(58,98,224,0.08)]"
              >
                <div className="absolute left-0 top-0 h-1 w-16 bg-gradient-to-r from-[#3A62E0] to-[#5B8AF7]" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-1 -top-5 select-none text-[110px] font-bold leading-none tracking-tighter text-[#3A62E0]/[0.07]"
                >
                  02
                </span>
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A62E0]">
                    Our Commitments
                  </p>
                  <h3 className="mt-2 text-lg font-semibold leading-tight tracking-tight text-foreground md:text-xl">
                    Making collaboration effortless.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Remove friction from case conferencing so complex patient
                    care can be coordinated — without adding to a
                    clinician&apos;s workload.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="relative bg-white">

        <div className="container relative py-28">
          {/* Leadership */}
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <h2 className="text-[40px] font-medium leading-[1.1] tracking-tighter text-[#131722] md:text-[32px] sm:text-[28px]">
                  Building better care,{" "}
                  <span className="text-[#4B7CF6]">together</span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-snug tracking-tighter text-[#5C6370] sm:text-sm">
                  Our leadership team brings together health practitioners,
                  academics, and experienced healthcare executives.
                </p>
              </div>
            </div>

            <Carousel className="mt-14">
              <div className="mb-8 hidden items-center justify-end gap-3 md:flex">
                <CarouselPrevious
                  className={cn(
                    "static size-11 translate-x-0 translate-y-0 border-0",
                    "bg-gradient-to-b from-white to-[#e7edfe]",
                    softButtonShadow,
                    "hover:from-white hover:to-[#d8e1fc]",
                  )}
                />
                <CarouselNext
                  className={cn(
                    "static size-11 translate-x-0 translate-y-0 border-0",
                    "bg-gradient-to-b from-white to-[#e7edfe]",
                    softButtonShadow,
                    "hover:from-white hover:to-[#d8e1fc]",
                  )}
                />
              </div>

              <div className="[&>div[data-slot=carousel-content]]:overflow-visible">
                <CarouselContent className="select-none">
                  {members.map((member, idx) => (
                    <CarouselItem
                      key={idx}
                      className="basis-full sm:basis-1/2 lg:basis-1/3"
                    >
                      <div
                        className={cn(
                          "relative flex flex-col items-center rounded-2xl bg-card p-8 text-center",
                          softCardShadow,
                        )}
                      >
                        <div className="relative">
                          <div
                            aria-hidden
                            className="absolute inset-0 -z-10 scale-110 rounded-full bg-[radial-gradient(circle,rgba(75,124,246,0.22),transparent_65%)] blur-xl"
                          />
                          <img
                            src={member.image}
                            alt={member.name}
                            className="size-24 rounded-full bg-white ring-4 ring-white shadow-[0_8px_20px_rgba(75,124,246,0.22)]"
                          />
                        </div>
                        <p className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                          {member.name}
                        </p>
                        <p className="mt-1 text-sm text-[#4B7CF6]">{member.role}</p>
                        <Separator className="my-6 bg-gradient-to-r from-transparent via-[rgba(75,124,246,0.25)] to-transparent" />
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-medium tracking-tight text-[#3A62E0] ring-1 ring-[rgba(75,124,246,0.15)]">
                          <span className="size-1 rounded-full bg-[#4B7CF6]" />
                          {member.yearsOfExperience}+ years of experience
                        </div>
                      </div>
                    </CarouselItem>
                  ))}
                </CarouselContent>
              </div>
            </Carousel>

            <div className="mt-14">
              <Button
                variant="outline"
                size="lg"
                asChild
                className={cn(
                  "rounded-full border-0 bg-gradient-to-b from-white to-[#e7edfe]",
                  "text-foreground",
                  softButtonShadow,
                  "hover:from-white hover:to-[#d8e1fc] hover:text-foreground",
                )}
              >
                <Link href="/who-we-are">
                  Meet our team
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Team8 }
