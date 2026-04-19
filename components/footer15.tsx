"use client"

import { Globe, Link2, Share2 } from "lucide-react"
import Link from "next/link"

import { cn } from "@/lib/utils"

const SOCIAL_LINKS = [
  { icon: Globe, href: "#", label: "LinkedIn" },
  { icon: Share2, href: "#", label: "Facebook" },
  { icon: Link2, href: "#", label: "Twitter" },
]

const NAVIGATION = [
  {
    title: "Platform",
    links: [
      { name: "For GPs", href: "/platform/gps" },
      { name: "For Specialists", href: "/platform/specialists" },
      { name: "For Allied Health", href: "/platform/allied-health" },
      { name: "For Practice Owners", href: "/platform/practice-owners" },
    ],
  },
  {
    title: "Learn",
    links: [
      { name: "For Providers", href: "/why-case-conferencing/providers" },
      { name: "For Patients", href: "/why-case-conferencing/patients" },
      { name: "Our Clinicians", href: "/clinicians" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Who We Are", href: "/who-we-are" },
      { name: "Contact", href: "/contact" },
      { name: "Privacy Policy", href: "/privacy-policy" },
      { name: "Terms of Service", href: "/terms" },
    ],
  },
]

interface Footer15Props {
  className?: string
}

const Footer15 = ({ className }: Footer15Props) => {
  return (
    <section className={cn("relative pb-24 pt-12", className)}>
      <footer className="container relative z-10 mx-auto flex max-w-7xl flex-col gap-16 px-4 sm:px-6 lg:px-8">
        <div className="flex w-full flex-col justify-between gap-y-16 lg:flex-row lg:gap-x-16">
          <div className="flex shrink-0 grow-0 basis-auto flex-col items-start justify-start gap-6">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-icon.svg"
                alt=""
                className="h-6 w-6 shrink-0"
                style={{ filter: "brightness(0)" }}
              />
              <span className="text-xl font-bold tracking-tighter text-[#131722]">
                conference
                <span className="bg-[radial-gradient(84.32%_100%_at_49.77%_0%,#5B8AF7_46.14%,#3A62E0_100%)] bg-clip-text text-transparent">
                  .care
                </span>
              </span>
            </Link>
            <p className="w-full max-w-54 text-base font-light leading-normal tracking-tighter text-[#5C6370] md:text-lg">
              Connected Care. Better Care. Helping healthcare practitioners
              collaborate through case conferencing.
            </p>
            <a
              href="mailto:gp@conference.care"
              className="text-sm font-medium tracking-tighter text-[#4B7CF6] transition-opacity hover:opacity-70"
            >
              gp@conference.care
            </a>
            <div className="flex w-full items-center justify-start gap-7">
              {SOCIAL_LINKS.map((item, i) => (
                <a
                  href={item.href}
                  key={`social-link-${i}`}
                  aria-label={item.label}
                  className="flex size-6 opacity-100 transition-opacity hover:opacity-50"
                >
                  <item.icon className="m-auto size-full stroke-[#303236]" />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-24">
            <nav className="flex flex-wrap gap-12 md:gap-20 lg:gap-24">
              {NAVIGATION.map((section) => (
                <div
                  key={section.title}
                  className="flex flex-col items-start justify-start gap-4"
                >
                  <p className="mb-2 text-sm font-semibold tracking-tighter text-[#131722] md:text-base">
                    {section.title}
                  </p>
                  {section.links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className="text-sm font-medium leading-none tracking-tighter text-[#303236] transition-colors hover:text-[#5C6370]"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-y-4 md:flex-row">
          <div className="text-sm font-medium tracking-tighter text-[#5C6370]">
            &copy; {new Date().getFullYear()} Conference.care. All rights
            reserved.
          </div>
          <div className="flex items-center gap-2 text-sm font-medium tracking-tighter text-[#5C6370]">
            Made in Australia 🇦🇺
          </div>
        </div>
      </footer>
    </section>
  )
}

export { Footer15 }
