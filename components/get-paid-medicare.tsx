"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* ─────────────────────────────────────────────────────────
   WIREFRAME — "Get paid for coordinating care"
   Full-width CTA-style block, Australian Medicare card visual
   on one side. Green accent breaks the blue-dominant palette
   to make the revenue moment pop.
   ───────────────────────────────────────────────────────── */

interface GetPaidMedicareProps {
  className?: string
}

/* Stylised Australian Medicare card — green body, yellow text,
   reminiscent of the real physical card so AU GPs recognise it
   instantly. Pure SVG, no external assets. */
function MedicareCard({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="medicare-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0B6A3A" />
          <stop offset="100%" stopColor="#0F7E45" />
        </linearGradient>
        <filter id="medicare-shadow" x="-10%" y="-10%" width="120%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="18" floodColor="#0B6A3A" floodOpacity="0.2" />
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.08" />
        </filter>
      </defs>

      {/* Card body */}
      <g filter="url(#medicare-shadow)">
        <rect
          x="10"
          y="10"
          width="380"
          height="230"
          rx="16"
          fill="url(#medicare-body)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* "medicare" wordmark, yellow, iconic lowercase italic */}
        <text
          x="28"
          y="70"
          fontFamily="Georgia, serif"
          fontSize="40"
          fontStyle="italic"
          fontWeight="700"
          fill="#F6C441"
        >
          medicare
        </text>

        {/* Small "for all Australians" subscript feel */}
        <text x="30" y="90" fontSize="9" fill="#F6C441" opacity="0.7">
          FOR ALL AUSTRALIANS
        </text>

        {/* Card number row */}
        <text
          x="28"
          y="160"
          fontFamily="ui-monospace, monospace"
          fontSize="22"
          letterSpacing="4"
          fill="#ffffff"
          opacity="0.95"
        >
          2345 67890 1
        </text>

        {/* Name row */}
        <text x="28" y="195" fontSize="12" fill="#ffffff" opacity="0.7">
          REF
        </text>
        <text x="52" y="195" fontSize="14" fontWeight="500" fill="#ffffff">
          1
        </text>
        <text x="28" y="218" fontSize="14" fontWeight="500" fill="#ffffff">
          DR ANY GP
        </text>

        {/* Valid to */}
        <text x="290" y="195" fontSize="10" fill="#ffffff" opacity="0.7">
          VALID TO
        </text>
        <text x="290" y="218" fontSize="14" fontWeight="500" fill="#ffffff">
          12/2030
        </text>
      </g>
    </svg>
  )
}

function GetPaidMedicare({ className }: GetPaidMedicareProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden py-28 md:py-20 sm:py-14",
        className,
      )}
      style={{
        background:
          "linear-gradient(180deg, #F5FBF7 0%, #ECF6F0 100%)",
      }}
    >
      {/* Soft green ambient glow behind the card */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 -z-0 h-[600px] w-[600px] -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(15,126,69,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="container relative z-10 mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Copy — left */}
          <div>
            <span className="text-sm font-semibold uppercase tracking-widest text-[#0B6A3A]">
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
                className="bg-[#0B6A3A] text-white hover:bg-[#0F7E45]"
              >
                <Link href="/mbs-item-numbers" className="group">
                  See MBS items
                  <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Link
                href="/why-case-conferencing/providers"
                className="text-[15px] font-medium text-[#0B6A3A] underline-offset-4 hover:underline"
              >
                How rebates work →
              </Link>
            </div>
          </div>

          {/* Medicare card — right, tilted slightly */}
          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-[480px] rotate-[-4deg]">
              <MedicareCard className="h-auto w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { GetPaidMedicare }
