"use client"

import { motion } from "framer-motion"
import {
  Activity,
  ArrowRight,
  Building,
  Heart,
  Stethoscope,
  UserCheck,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { cn } from "@/lib/utils"

type Role = {
  id: string
  title: string
  tagline: string
  text: string
  icon: LucideIcon
  href: string
  /* Placeholder "image" — soft light gradient + tinted accent */
  gradient: string
  accent: string
}

type Incentives6Props = {
  roles?: Role[]
  className?: string
}

const ROLES_DEFAULT: Role[] = [
  {
    id: "gps",
    title: "For GPs",
    tagline: "Lead the case conference",
    text: "Get specialist input easily. 100% free. Free iPad provided.",
    icon: Stethoscope,
    href: "/platform/gps",
    gradient:
      "linear-gradient(135deg,#EAF1FE 0%,#D7E4FC 55%,#C3D6FA 100%)",
    accent: "#4B7CF6",
  },
  {
    id: "specialists",
    title: "For Specialists",
    tagline: "Coordinate or participate",
    text: "Coordinate or participate in case conferences. 100% free.",
    icon: Activity,
    href: "/platform/specialists",
    gradient:
      "linear-gradient(135deg,#EEF0FE 0%,#DDE1FC 55%,#C7CEFA 100%)",
    accent: "#5B64F0",
  },
  {
    id: "allied",
    title: "For Allied Health",
    tagline: "Grow your referrals",
    text: "Get invited to conferences. Grow your referrals. Get paid.",
    icon: Heart,
    href: "/platform/allied-health",
    gradient:
      "linear-gradient(135deg,#E8F3F7 0%,#D1E6EF 55%,#B5D6E4 100%)",
    accent: "#4DA5C0",
  },
  {
    id: "owners",
    title: "For Practice Owners",
    tagline: "Boost clinic revenue",
    text: "Increase clinic revenue and reduce admin time.",
    icon: Building,
    href: "/platform/practice-owners",
    gradient:
      "linear-gradient(135deg,#ECEDF3 0%,#DCDEE7 55%,#C6C9D7 100%)",
    accent: "#5F6B8A",
  },
  {
    id: "patients",
    title: "For Patients",
    tagline: "Coordinated care, free",
    text: "Coordinated care. No cost to you. Medicare-covered.",
    icon: UserCheck,
    href: "/why-case-conferencing/patients",
    gradient:
      "linear-gradient(135deg,#EEF2FB 0%,#DEE5F8 55%,#C9D4F3 100%)",
    accent: "#4B7CF6",
  },
]

const Incentives6 = ({
  roles = ROLES_DEFAULT,
  className,
}: Incentives6Props) => {
  const [active, setActive] = useState(2)

  return (
    <section
      className={cn(
        "relative overflow-hidden bg-white py-24 md:py-16 sm:py-12",
        className,
      )}
    >
      {/* Soft radial wash — centered below the header so it never touches
          either section edge (top or bottom), keeping junctions seamless */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[980px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E3ECFB] opacity-50 blur-3xl"
      />

      <div className="container relative flex flex-col gap-14 md:gap-10 sm:gap-8">
        {/* Header */}
        <div className="max-w-[540px]">
          <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
            Built for every role
          </span>
          <h2 className="mt-3 text-[48px] font-medium leading-[1.05] tracking-tighter text-[#131722] md:text-[40px] sm:text-[32px]">
            I am a...
          </h2>
          <p className="mt-3 max-w-[480px] text-[18px] leading-snug tracking-tight text-[#5C6370] md:text-base sm:text-sm">
            Conference.care adapts to your role — whether you lead,
            participate, or benefit from case conferences.
          </p>
        </div>

        {/* ── Desktop: expandable card row ────────────────────────── */}
        <ul className="hidden w-full gap-x-3 lg:flex">
          {roles.map((role, index) => {
            const isActive = active === index
            const Icon = role.icon
            return (
              <motion.li
                key={role.id}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                animate={{ flexGrow: isActive ? 3 : 1 }}
                transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
                className="relative h-[420px] min-w-0 flex-1 cursor-pointer overflow-hidden rounded-2xl lg:h-[380px]"
              >
                <Link
                  href={role.href}
                  className="absolute inset-0 z-20"
                  aria-label={role.title}
                  tabIndex={isActive ? 0 : -1}
                />

                {/* Placeholder "image" — gradient backdrop */}
                <div
                  className="absolute inset-0"
                  style={{ background: role.gradient }}
                />

                {/* Subtle grid pattern overlay */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-[0.35] mix-blend-multiply"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(19,23,34,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(19,23,34,0.06) 1px,transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />

                {/* Soft radial glow in active-card accent color */}
                <motion.div
                  aria-hidden
                  animate={{ opacity: isActive ? 0.7 : 0.25 }}
                  transition={{ duration: 0.45 }}
                  className="pointer-events-none absolute -right-20 -top-20 h-[320px] w-[320px] rounded-full blur-3xl"
                  style={{ background: `${role.accent}33` }}
                />

                {/* Icon — centered when collapsed, top-left when active */}
                <motion.div
                  animate={{
                    top: isActive ? 24 : "50%",
                    left: isActive ? 24 : "50%",
                    x: isActive ? 0 : "-50%",
                    y: isActive ? 0 : "-50%",
                    scale: isActive ? 0.85 : 1,
                  }}
                  transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
                  className="absolute z-10"
                >
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-[0_8px_24px_rgba(19,23,34,0.08),0_2px_6px_rgba(19,23,34,0.05)] ring-1 ring-black/[0.04]"
                  >
                    <Icon
                      className="h-[26px] w-[26px]"
                      style={{ color: role.accent }}
                      strokeWidth={1.8}
                    />
                  </span>
                </motion.div>

                {/* Vertical role label — visible only when collapsed */}
                <motion.div
                  animate={{ opacity: isActive ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2"
                >
                  <span className="whitespace-nowrap text-[13px] font-medium tracking-tight text-[#131722]/85">
                    {role.title.replace("For ", "")}
                  </span>
                </motion.div>

                {/* Expanded content — bottom */}
                <motion.div
                  animate={{
                    opacity: isActive ? 1 : 0,
                    y: isActive ? 0 : 12,
                  }}
                  transition={{
                    duration: 0.35,
                    delay: isActive ? 0.15 : 0,
                  }}
                  className="absolute inset-x-6 bottom-6 z-[5] flex flex-col items-start"
                >
                  <span
                    className="rounded-full border border-black/5 bg-white/80 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] backdrop-blur-sm"
                    style={{ color: role.accent }}
                  >
                    {role.tagline}
                  </span>
                  <h3 className="mt-3 max-w-[320px] text-[26px] font-medium leading-[1.1] tracking-tighter text-[#131722] lg:text-[22px]">
                    {role.title}
                  </h3>
                  <p className="mt-2 max-w-[340px] text-[15px] leading-snug tracking-tight text-[#5C6370]">
                    {role.text}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium leading-none tracking-tight text-[#131722]">
                    <span>Learn more</span>
                    <ArrowRight
                      className="size-[14px]"
                      style={{ color: role.accent }}
                    />
                  </div>
                </motion.div>
              </motion.li>
            )
          })}
        </ul>

        {/* ── Mobile / tablet: stacked cards ──────────────────────── */}
        <ul className="flex w-full flex-col gap-3 lg:hidden">
          {roles.map((role) => {
            const Icon = role.icon
            return (
              <li key={role.id}>
                <Link
                  href={role.href}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl p-5"
                  style={{ background: role.gradient }}
                >
                  <span className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_4px_12px_rgba(19,23,34,0.06)] ring-1 ring-black/[0.04]">
                    <Icon
                      className="h-6 w-6"
                      style={{ color: role.accent }}
                      strokeWidth={1.8}
                    />
                  </span>
                  <div className="relative min-w-0 flex-1">
                    <h3 className="text-[17px] font-medium leading-tight tracking-tighter text-[#131722]">
                      {role.title}
                    </h3>
                    <p className="mt-0.5 text-[13px] leading-snug text-[#5C6370]">
                      {role.text}
                    </p>
                  </div>
                  <ArrowRight
                    className="relative size-5 flex-shrink-0 transition-transform group-hover:translate-x-0.5"
                    style={{ color: role.accent }}
                  />
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export { Incentives6 }
