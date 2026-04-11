import Link from "next/link"
import { Globe, Link2, Mail, Rss, Share2 } from "lucide-react"

import { cn } from "@/lib/utils"

const footerNav = [
  {
    heading: "Who We Are",
    links: [{ label: "Who We Are", href: "/who-we-are" }],
  },
  {
    heading: "Why Case Conferencing",
    links: [
      { label: "For Providers", href: "/why-case-conferencing/providers" },
      { label: "For Patients", href: "/why-case-conferencing/patients" },
    ],
  },
  {
    heading: "Our Platform",
    links: [
      { label: "For GPs", href: "/platform/gps" },
      { label: "For Allied Health", href: "/platform/allied-health" },
      { label: "For Specialists", href: "/platform/specialists" },
      {
        label: "For Practice Owners",
        href: "/platform/practice-owners",
      },
    ],
  },
  {
    heading: "More",
    links: [
      { label: "Our Clinicians", href: "/clinicians" },
      { label: "Contact", href: "/contact" },
    ],
  },
]

const socialLinks = [
  { label: "Facebook", href: "#", icon: Globe },
  { label: "Twitter", href: "#", icon: Share2 },
  { label: "LinkedIn", href: "#", icon: Link2 },
  { label: "Instagram", href: "#", icon: Rss },
]

export function SiteFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div
          className={cn(
            "grid gap-8",
            "grid-cols-1 sm:grid-cols-2 lg:grid-cols-6"
          )}
        >
          {/* Logo + Tagline column */}
          <div className="sm:col-span-2">
            <Link href="/" className="text-xl font-bold text-primary">
              Conference.care
            </Link>
            <p className="mt-2 text-sm text-muted-foreground">
              Connected Care. Better Care.
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Supporting Indigenous communities
            </p>
          </div>

          {/* Navigation columns */}
          {footerNav.map((column) => (
            <nav
              key={column.heading}
              aria-label={`${column.heading} navigation`}
            >
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                {column.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "text-sm text-muted-foreground",
                        "transition-colors hover:text-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Contact + Social */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-muted-foreground" />
            <a
              href="mailto:gp@conference.care"
              className={cn(
                "text-sm text-muted-foreground",
                "transition-colors hover:text-foreground"
              )}
            >
              gp@conference.care
            </a>
          </div>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className={cn(
                  "text-muted-foreground",
                  "transition-colors hover:text-primary"
                )}
              >
                <social.icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        {/* Copyright + Legal */}
        <div
          className={cn(
            "mt-8 flex flex-col gap-2 border-t border-border pt-8",
            "sm:flex-row sm:items-center sm:justify-between"
          )}
        >
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} Conference.care. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy-policy"
              className={cn(
                "text-sm text-muted-foreground",
                "transition-colors hover:text-foreground"
              )}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className={cn(
                "text-sm text-muted-foreground",
                "transition-colors hover:text-foreground"
              )}
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
