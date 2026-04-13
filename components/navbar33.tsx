"use client"

import { ChevronRight } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"

interface DropdownItem {
  title: string
  href: string
  description: string
}

interface NavItem {
  label: string
  href: string
  dropdownItems?: DropdownItem[]
}

interface Navbar33Props {
  className?: string
}

const NAV_ITEMS: NavItem[] = [
  { label: "Who We Are", href: "/who-we-are" },
  {
    label: "Why Case Conferencing",
    href: "#",
    dropdownItems: [
      {
        title: "For Providers",
        href: "/why-case-conferencing/providers",
        description:
          "Learn how case conferencing improves outcomes, billings, and collaboration for health practitioners.",
      },
      {
        title: "For Patients",
        href: "/why-case-conferencing/patients",
        description:
          "Understand how case conferencing brings your care team together for better, coordinated treatment.",
      },
    ],
  },
  {
    label: "Our Platform",
    href: "#",
    dropdownItems: [
      {
        title: "For GPs",
        href: "/platform/gps",
        description:
          "Get specialist input easily. 100% free. Free iPad provided.",
      },
      {
        title: "For Specialists",
        href: "/platform/specialists",
        description:
          "Coordinate or participate in case conferences. 100% free.",
      },
      {
        title: "For Allied Health",
        href: "/platform/allied-health",
        description:
          "Get invited to conferences, grow your referrals, and get paid.",
      },
      {
        title: "For Practice Owners",
        href: "/platform/practice-owners",
        description:
          "Increase clinic revenue, reduce admin time, and improve satisfaction.",
      },
    ],
  },
  { label: "Our Clinicians", href: "/clinicians" },
  { label: "Contact", href: "/contact" },
]

const Navbar33 = ({ className }: Navbar33Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <header
      className={cn(
        "fixed left-1/2 z-50 w-[min(95%,1100px)] -translate-x-1/2 rounded-4xl border bg-background/70 backdrop-blur-md transition-all duration-300",
        "top-5 lg:top-6",
        className
      )}
    >
      <div className="flex items-center justify-between px-8 py-4">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <span className="text-lg font-bold text-primary">
            conference.care
          </span>
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="max-lg:hidden whitespace-nowrap">
          <NavigationMenuList>
            {NAV_ITEMS.map((link) =>
              link.dropdownItems ? (
                <NavigationMenuItem key={link.label}>
                  <NavigationMenuTrigger className="bg-transparent px-3 data-[state=open]:bg-accent/50">
                    {link.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="w-[400px] space-y-2 p-4">
                      {link.dropdownItems.map((item) => (
                        <li key={item.title}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={item.href}
                              className="group flex items-center gap-4 rounded-md p-3 leading-none no-underline outline-hidden transition-colors select-none hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                            >
                              <div className="space-y-1.5 transition-transform duration-300 group-hover:translate-x-1">
                                <div className="text-sm font-medium leading-none">
                                  {item.title}
                                </div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                  {item.description}
                                </p>
                              </div>
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={link.label}>
                  <Link
                    href={link.href}
                    className="relative bg-transparent px-3 text-sm font-medium transition-opacity hover:opacity-75"
                  >
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              )
            )}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Auth Buttons */}
        <div className="flex items-center gap-2.5">
          <Link href="/login" className="max-lg:hidden">
            <Button variant="outline" size="sm">
              Log In
            </Button>
          </Link>
          <Link href="/signup" className="max-lg:hidden">
            <Button size="sm">Sign Up</Button>
          </Link>

          {/* Hamburger Menu Button (Mobile Only) */}
          <button
            className="relative flex size-8 text-muted-foreground lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="sr-only">Open main menu</span>
            <div className="absolute top-1/2 left-1/2 block w-[18px] -translate-x-1/2 -translate-y-1/2">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out",
                  isMenuOpen ? "rotate-45" : "-translate-y-1.5"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out",
                  isMenuOpen && "opacity-0"
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  "absolute block h-0.5 w-full rounded-full bg-current transition duration-500 ease-in-out",
                  isMenuOpen ? "-rotate-45" : "translate-y-1.5"
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Navigation */}
      <div
        className={cn(
          "fixed inset-x-0 top-[calc(100%+1rem)] flex flex-col rounded-2xl border bg-background p-6 transition-all duration-300 ease-in-out lg:hidden",
          isMenuOpen
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-4 opacity-0"
        )}
      >
        <nav className="flex flex-1 flex-col divide-y divide-border">
          {NAV_ITEMS.map((link) =>
            link.dropdownItems ? (
              <div key={link.label} className="py-4 first:pt-0 last:pb-0">
                <button
                  onClick={() =>
                    setOpenDropdown(
                      openDropdown === link.label ? null : link.label
                    )
                  }
                  className="flex w-full items-center justify-between text-base font-medium text-primary"
                >
                  {link.label}
                  <ChevronRight
                    className={cn(
                      "size-4 transition-transform duration-200",
                      openDropdown === link.label && "rotate-90"
                    )}
                  />
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300",
                    openDropdown === link.label
                      ? "mt-4 max-h-[1000px] opacity-100"
                      : "max-h-0 opacity-0"
                  )}
                >
                  <div className="space-y-3 rounded-lg bg-muted/50 p-4">
                    {link.dropdownItems.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="group block rounded-md p-2 transition-colors hover:bg-accent"
                        onClick={() => {
                          setIsMenuOpen(false)
                          setOpenDropdown(null)
                        }}
                      >
                        <div className="transition-transform duration-200 group-hover:translate-x-1">
                          <div className="font-medium text-primary">
                            {item.title}
                          </div>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href}
                className="py-4 text-base font-medium text-primary transition-colors first:pt-0 last:pb-0 hover:text-primary/80"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
        <div className="mt-6 flex flex-col gap-2">
          <Link href="/login">
            <Button variant="outline" className="w-full">
              Log In
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="w-full">Sign Up Free</Button>
          </Link>
        </div>
      </div>
    </header>
  )
}

export { Navbar33 }
