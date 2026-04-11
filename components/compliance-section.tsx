import type { LucideIcon } from "lucide-react"
import { Award, Check, Lock, Shield, ShieldCheck } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ComplianceSectionProps {
  className?: string
}

interface ComplianceBlock {
  icon: LucideIcon
  heading: string
  bullets: string[]
  secondaryBullets?: string[]
  link: { label: string; href: string }
  logos: { name: string; label?: string }[]
}

const complianceBlocks: ComplianceBlock[] = [
  {
    icon: ShieldCheck,
    heading: "100% Medicare Compliant",
    bullets: [
      "Built in direct consultation with Medicare and Avant Legal",
      "Automatic time tracking",
      "Participant attendance logs",
      "Medicare-compliant documentation",
      "Embedded automatic billing guidance",
      "Full audit trails and downloadable compliance reports",
    ],
    link: {
      label: "Read our full 102-page Medicare framework policy here",
      href: "#",
    },
    logos: [{ name: "Avant Legal" }, { name: "Medicare" }],
  },
  {
    icon: Lock,
    heading: "100% Privacy Act Compliant",
    bullets: [
      "Strict controls around clinician access",
      "Minimal data retention",
      "Strong consent and authorisation controls",
      "Regular independent privacy audits",
    ],
    link: {
      label: "Read our full Patient Privacy framework policy here",
      href: "#",
    },
    logos: [{ name: "OAIC", label: "APP compliant" }],
  },
  {
    icon: Shield,
    heading: "Healthcare-Grade Certified Data Security",
    bullets: [
      "Data fully encrypted in transit and at rest",
      "Strict role-based access controls",
      "Bank-grade authentication and login protections",
      "Regular independent security audits",
      "Securely hosted within Australia",
    ],
    secondaryBullets: [
      "Certified at Australian SMB 1001 Platinum",
      "Fully aligned with ACSC Essential Eight",
    ],
    link: {
      label: "View our official data security certification here",
      href: "#",
    },
    logos: [{ name: "SMB Platinum" }, { name: "Essential 8" }],
  },
]

export function ComplianceSection({ className }: ComplianceSectionProps) {
  return (
    <section
      role="region"
      aria-label="Compliance and Security"
      className={cn("py-16 md:py-24", className)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {complianceBlocks.map((block) => (
            <div
              key={block.heading}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm md:p-8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <block.icon className="h-6 w-6 text-primary" />
              </div>

              <h3 className="text-lg font-semibold text-foreground md:text-xl">
                {block.heading}
              </h3>

              <ul className="mt-4 flex-1 space-y-2">
                {block.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {block.secondaryBullets ? (
                <>
                  <hr className="my-3 border-border" />
                  <ul className="space-y-2">
                    {block.secondaryBullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-sm font-semibold text-muted-foreground"
                      >
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <a
                href={block.link.href}
                className="mt-4 text-sm text-primary hover:underline"
              >
                {block.link.label}
              </a>

              <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-4">
                {block.logos.map((logo) => (
                  <div
                    key={logo.name}
                    aria-label={`${logo.name} certification`}
                    className="inline-flex items-center gap-1.5 rounded-md bg-muted px-3 py-2 text-xs font-medium text-muted-foreground"
                  >
                    <span>{logo.name}</span>
                    {logo.label ? (
                      <span className="text-muted-foreground/70">
                        {logo.label}
                      </span>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
