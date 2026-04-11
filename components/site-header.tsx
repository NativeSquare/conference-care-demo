"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { NAV_ITEMS, ACTION_BUTTONS } from "@/lib/navigation"
import type { NavItem } from "@/lib/navigation"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

function useScrolled() {
  const [scrolled, setScrolled] = React.useState(false)

  React.useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 0)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return scrolled
}

function isActiveRoute(pathname: string, href: string) {
  if (href === "#" || href === "/") return false
  return pathname === href || pathname.startsWith(href + "/")
}

function MobileNavItem({
  item,
  pathname,
}: {
  item: NavItem
  pathname: string
}) {
  const [open, setOpen] = React.useState(false)

  if (item.children) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            "flex w-full items-center justify-between rounded-md px-3 py-2",
            "text-sm font-medium transition-colors",
            "hover:bg-muted"
          )}
        >
          {item.label}
          <ChevronDown
            className={cn(
              "size-4 transition-transform duration-200",
              open && "rotate-180"
            )}
          />
        </button>
        {open && (
          <div className="ml-3 flex flex-col gap-1 border-l border-border pt-1 pl-3">
            {item.children.map((child) => (
              <SheetClose key={child.href} asChild>
                <Link
                  href={child.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm transition-colors",
                    "hover:bg-muted",
                    isActiveRoute(pathname, child.href) &&
                      "font-medium text-primary"
                  )}
                >
                  {child.label}
                </Link>
              </SheetClose>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <SheetClose asChild>
      <Link
        href={item.href}
        className={cn(
          "rounded-md px-3 py-2 text-sm font-medium transition-colors",
          "hover:bg-muted",
          isActiveRoute(pathname, item.href) && "text-primary"
        )}
      >
        {item.label}
      </Link>
    </SheetClose>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const scrolled = useScrolled()
  const [mobileOpen, setMobileOpen] = React.useState(false)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 flex h-16 items-center",
        "transition-colors duration-200",
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto flex h-full items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-primary">
          conference.care
        </Link>

        {/* Desktop Navigation */}
        <NavigationMenu className="hidden lg:flex">
          <NavigationMenuList>
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuTrigger
                    className={cn(
                      item.children.some((child) =>
                        isActiveRoute(pathname, child.href)
                      ) && "text-primary"
                    )}
                  >
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-48 gap-1 p-2">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <NavigationMenuLink asChild>
                            <Link
                              href={child.href}
                              className={cn(
                                "block rounded-sm p-2 text-sm select-none",
                                "leading-none no-underline outline-none",
                                "transition-colors hover:bg-muted",
                                "focus:bg-muted",
                                isActiveRoute(pathname, child.href) &&
                                  "font-medium text-primary"
                              )}
                            >
                              {child.label}
                            </Link>
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        isActiveRoute(pathname, item.href) && "text-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              )
            )}
          </NavigationMenuList>
        </NavigationMenu>

        {/* Desktop Action Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          {ACTION_BUTTONS.map((action) => (
            <Button key={action.href} variant={action.variant} asChild>
              <Link href={action.href}>{action.label}</Link>
            </Button>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="flex flex-col">
            <SheetHeader>
              <SheetTitle>
                <Link
                  href="/"
                  className="text-xl font-bold text-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  conference.care
                </Link>
              </SheetTitle>
            </SheetHeader>

            {/* Mobile Nav Links */}
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2">
              {NAV_ITEMS.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  pathname={pathname}
                />
              ))}
            </nav>

            {/* Mobile Action Buttons */}
            <div className="flex flex-col gap-2 border-t border-border p-4">
              {ACTION_BUTTONS.map((action) => (
                <SheetClose key={action.href} asChild>
                  <Button variant={action.variant} asChild>
                    <Link href={action.href}>{action.label}</Link>
                  </Button>
                </SheetClose>
              ))}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
