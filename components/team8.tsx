"use client"

import { motion } from "motion/react"
import { ArrowRight, Eye, HeartHandshake } from "lucide-react"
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
  "shadow-[0_20px_50px_-18px_rgba(44,114,137,0.18),0_8px_20px_-10px_rgba(44,114,137,0.1),0_0_0_1px_rgba(44,114,137,0.06)]"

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
                <div className="mx-auto mt-2 h-8 w-24 rounded bg-white/70 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]" />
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
                <div className="mx-auto mt-2 h-8 w-24 rounded bg-white/70 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]" />
              </motion.div>
            </motion.div>

            {/* Second distinctive quote — fade-up on view */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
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

      <div className="relative bg-gradient-to-b from-white via-[#f4f9fc] to-white">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(44,114,137,0.08),transparent_60%)]" />

        <div className="container relative py-28">
          {/* Vision & Commitment */}
          <div className="mx-auto mb-24 grid max-w-5xl gap-6 md:grid-cols-2">
            <div
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-card p-8",
                softCardShadow,
              )}
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(44,114,137,0.1),transparent_70%)]" />
              <div className="relative">
                <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#e4eff5] to-[#cfe0ea] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6),0_1px_2px_rgba(44,114,137,0.15)]">
                  <Eye className="size-5 text-primary" strokeWidth={1.8} />
                </div>
                <h3 className="mb-3 text-2xl font-semibold tracking-tight text-foreground">
                  Our Vision
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  We envision a healthcare system where health providers work
                  together seamlessly, enabling patients to receive coordinated
                  multidisciplinary care.
                </p>
              </div>
            </div>

            <div
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-card p-8",
                softCardShadow,
              )}
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(44,114,137,0.1),transparent_70%)]" />
              <div className="relative">
                <div className="mb-5 inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#e4eff5] to-[#cfe0ea] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.6),0_1px_2px_rgba(44,114,137,0.15)]">
                  <HeartHandshake className="size-5 text-primary" strokeWidth={1.8} />
                </div>
                <h3 className="mb-3 text-2xl font-semibold tracking-tight text-foreground">
                  Our Commitments
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  To make multidisciplinary collaboration effortless for clinicians,
                  so that complex patient care can be coordinated seamlessly.
                </p>
              </div>
            </div>
          </div>

          {/* Leadership */}
          <div className="mx-auto max-w-5xl">
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-medium tracking-tight text-primary">
                  <span className="size-1.5 rounded-full bg-primary" />
                  Our Leadership
                </div>
                <h2 className="mt-5 text-4xl font-semibold tracking-tight text-foreground md:text-5xl lg:text-[56px] lg:leading-[1.05]">
                  Building better care,{" "}
                  <span className="text-primary">together</span>
                </h2>
                <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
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
                    "bg-gradient-to-b from-white to-[#dde9f0]",
                    "shadow-[0_2px_6px_rgba(44,114,137,0.18),0_1px_2px_rgba(44,114,137,0.12),inset_0_0_0_1px_rgba(255,255,255,0.6)]",
                    "hover:from-white hover:to-[#cfe0ea]",
                  )}
                />
                <CarouselNext
                  className={cn(
                    "static size-11 translate-x-0 translate-y-0 border-0",
                    "bg-gradient-to-b from-white to-[#dde9f0]",
                    "shadow-[0_2px_6px_rgba(44,114,137,0.18),0_1px_2px_rgba(44,114,137,0.12),inset_0_0_0_1px_rgba(255,255,255,0.6)]",
                    "hover:from-white hover:to-[#cfe0ea]",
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
                            className="absolute inset-0 -z-10 scale-110 rounded-full bg-[radial-gradient(circle,rgba(44,114,137,0.22),transparent_65%)] blur-xl"
                          />
                          <img
                            src={member.image}
                            alt={member.name}
                            className="size-24 rounded-full bg-white ring-4 ring-white shadow-[0_8px_20px_rgba(44,114,137,0.22)]"
                          />
                        </div>
                        <p className="mt-6 text-lg font-semibold tracking-tight text-foreground">
                          {member.name}
                        </p>
                        <p className="mt-1 text-sm text-primary">{member.role}</p>
                        <Separator className="my-6 bg-gradient-to-r from-transparent via-[rgba(44,114,137,0.2)] to-transparent" />
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1 text-xs font-medium tracking-tight text-primary/80 ring-1 ring-primary/10">
                          <span className="size-1 rounded-full bg-primary/60" />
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
                  "rounded-full border-0 bg-gradient-to-b from-white to-[#dde9f0]",
                  "text-foreground",
                  "shadow-[0_2px_6px_rgba(44,114,137,0.18),0_1px_2px_rgba(44,114,137,0.12),inset_0_0_0_1px_rgba(255,255,255,0.6)]",
                  "hover:from-white hover:to-[#cfe0ea] hover:text-foreground",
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
