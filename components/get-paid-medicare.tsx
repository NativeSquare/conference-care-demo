"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, type Variants } from "framer-motion"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* ─────────────────────────────────────────────────────────
   "Get paid for coordinating care"
   Full-width CTA-style block, frosted-glass Medicare card
   visual on one side. Palette matches the site (soft gray
   SOFT_BG, inner glow) — same treatment as the "Specialist
   network" bento card in ConferenceMadeEasy.
   ───────────────────────────────────────────────────────── */

interface GetPaidMedicareProps {
  className?: string
}

/* Background matching the "Specialist network" bento card in
   conference-made-easy.tsx, for visual cohesion. */
const SOFT_BG =
  "radial-gradient(circle at 50% 99%, rgba(221,226,238,0.4) 59%, rgba(187,197,221,0.4) 100%)"

/* Inner white glow overlay — same recipe as CardInnerGlow in
   conference-made-easy.tsx to mirror the bento card aesthetic. */
function CardInnerGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-plus-lighter"
      style={{
        boxShadow:
          "inset 1.899px 1.77px 8.174px 0 rgba(255,255,255,0.13), inset 1.007px 0.939px 4.087px 0 rgba(255,255,255,0.13)",
      }}
    />
  )
}

/* Stylised Australian Medicare card — frosted-glass body, dark
   ink text. Keeps the iconic italic "medicare" wordmark and
   card layout so AU GPs still recognise it, but drops the green
   branding in favour of the site's cool neutral palette. */
function MedicareCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[24px] border border-[rgba(54,57,63,0.06)] shadow-[0_24px_60px_-20px_rgba(15,23,42,0.18),0_8px_20px_-8px_rgba(15,23,42,0.08)] backdrop-blur-xl",
        "aspect-[400/250] w-full",
        className,
      )}
      style={{ background: SOFT_BG }}
      aria-hidden
    >
      <CardInnerGlow />

      <div className="relative flex h-full flex-col p-6 md:p-7">
        {/* "medicare" wordmark */}
        <div
          className="text-[36px] font-bold italic leading-none text-[#263043] md:text-[40px]"
          style={{ fontFamily: "Georgia, serif" }}
        >
          medicare
        </div>
        <div className="mt-1 text-[9px] tracking-[0.2em] text-[#8C929D]">
          FOR ALL AUSTRALIANS
        </div>

        {/* Card number */}
        <div
          className="mt-auto text-[20px] tracking-[0.25em] text-[#131722] md:text-[22px]"
          style={{ fontFamily: "ui-monospace, monospace" }}
        >
          2345 67890 1
        </div>

        {/* Name + valid */}
        <div className="mt-3 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2 text-[10px] text-[#8C929D]">
              <span>REF</span>
              <span className="text-[14px] font-medium text-[#263043]">1</span>
            </div>
            <div className="text-[14px] font-medium text-[#263043]">
              DR ANY GP
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] tracking-[0.1em] text-[#8C929D]">
              VALID TO
            </div>
            <div className="text-[14px] font-medium text-[#263043]">
              12/2030
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* Entrance variants — text fades in gently (feels "already there"),
   card slides in from the right. Only opacity + transform, staggered
   for cohesion with the ConferenceMadeEasy section above. */
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
}

const textFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

const cardSlide: Variants = {
  hidden: { opacity: 0, x: 64, rotate: 25 },
  visible: {
    opacity: 1,
    x: 0,
    rotate: -4,
    transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
  },
}

function GetPaidMedicare({ className }: GetPaidMedicareProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-white py-28 md:py-20 sm:py-14",
        className,
      )}
    >
      <motion.div
        className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy — left */}
          <motion.div variants={textFade}>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#3A62E0]">
              Medicare rebates
            </span>
            <h2 className="mt-4 text-[52px] font-medium leading-[1.05] tracking-tighter text-[#131722] md:text-[40px] sm:text-[32px]">
              Get paid for
              <br />
              coordinating care.
            </h2>
            <p className="mt-6 max-w-[520px] text-[18px] leading-[1.5] tracking-tighter text-[#5C6370] sm:text-[16px]">
              Case conferences are rebated by Medicare, allowing GPs to get
              compensated for the time they already spend coordinating care.
              Rebates are generous:{" "}
              <span className="font-medium text-[#131722]">
                up to $423.15 per hour
              </span>{" "}
              of case conferencing.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-[#3A62E0] text-white hover:bg-[#4B7CF6]"
              >
                <Link href="/mbs-item-numbers" className="group">
                  See MBS items
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Link
                href="/why-case-conferencing/providers"
                className="text-[15px] font-medium text-[#3A62E0] underline-offset-4 hover:underline"
              >
                How rebates work →
              </Link>
            </div>
          </motion.div>

          {/* Medicare card — right. Rotation animates from +25° to
              -4° (final tilt) as the card slides in from the right.
              Horizontal padding around the card on narrow viewports
              leaves room for the rotated bounding box so the tilted
              corners aren't clipped by the section's overflow-hidden. */}
          <div className="relative flex items-center justify-center px-6 sm:px-4 lg:px-0">
            <motion.div
              className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[440px] lg:max-w-[480px]"
              variants={cardSlide}
            >
              <MedicareCard className="h-auto w-full" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export { GetPaidMedicare }
