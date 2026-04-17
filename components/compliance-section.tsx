import { cn } from "@/lib/utils"

export interface ComplianceSectionProps {
  className?: string
}

const certBadges = [
  { src: "/images/cert-iso.png", alt: "ISO 27001:2022 certification badge" },
  { src: "/images/cert-soc.png", alt: "AICPA SOC certification badge" },
  { src: "/images/cert-ccpa.png", alt: "CCPA compliance badge" },
  { src: "/images/cert-gdpr.png", alt: "GDPR compliance badge" },
]

export function ComplianceSection({ className }: ComplianceSectionProps) {
  return (
    <section
      role="region"
      aria-label="Compliance and Security"
      className={cn("relative overflow-hidden bg-white py-24 lg:py-20 md:py-16 sm:py-12", className)}
    >
      <div className="container mx-auto max-w-7xl">
        {/* Header — centered, Bindplane style */}
        <header className="mx-auto max-w-[808px] text-center">
          <span className="block text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
            Secure &amp; Compliant
          </span>
          <h2 className="mt-3 text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[40px] md:mt-2 md:text-[32px] sm:mt-1.5 sm:text-[28px]">
            Medicare compliant. Privacy Act compliant. Healthcare-grade security.
          </h2>
          <p className="mx-auto mt-5 max-w-[640px] text-lg leading-snug tracking-tighter text-[#5C6370] lg:mt-4 md:text-base sm:mt-3.5">
            Built in consultation with Medicare, Avant Legal, and certified to the highest Australian data security standards.
          </p>
        </header>

        {/* Certification badges row */}
        <ul className="mx-auto mt-10 flex w-full flex-row flex-wrap items-center justify-center gap-x-9 gap-y-4 lg:mt-9 lg:gap-x-8 md:mt-8 md:gap-x-7">
          {certBadges.map((badge) => (
            <li key={badge.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt={badge.alt}
                src={badge.src}
                width={162}
                height={162}
                loading="lazy"
                className="size-[162px] md:size-[136px] sm:size-[128px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
