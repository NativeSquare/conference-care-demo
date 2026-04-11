export type NavItem = {
  label: string
  href: string
  children?: NavItem[]
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Who We Are", href: "/who-we-are" },
  {
    label: "Why Case Conferencing",
    href: "#",
    children: [
      { label: "For Providers", href: "/why-case-conferencing/providers" },
      { label: "For Patients", href: "/why-case-conferencing/patients" },
    ],
  },
  {
    label: "Our Platform",
    href: "#",
    children: [
      { label: "For GPs", href: "/platform/gps" },
      { label: "For Allied Health", href: "/platform/allied-health" },
      { label: "For Specialists", href: "/platform/specialists" },
      {
        label: "For Practice Owners",
        href: "/platform/practice-owners",
      },
    ],
  },
  { label: "Our Clinicians", href: "/clinicians" },
  { label: "Contact", href: "/contact" },
]

export const ACTION_BUTTONS = [
  { label: "Sign Up", href: "/sign-up", variant: "default" as const },
  { label: "Log In", href: "/login", variant: "outline" as const },
  {
    label: "Request Demo",
    href: "/request-demo",
    variant: "secondary" as const,
  },
]
