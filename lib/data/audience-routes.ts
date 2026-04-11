import type { LucideIcon } from "lucide-react"
import { Stethoscope, Microscope, HandHeart, Building2, User } from "lucide-react"

export type AudienceRoute = {
  label: string
  slug: string
  href: string
  description: string
  icon: LucideIcon
}

export const AUDIENCE_ROUTES: AudienceRoute[] = [
  {
    label: "GP",
    slug: "gp",
    href: "/platform/gps",
    description: "Coordinate care and boost your billings with specialist input.",
    icon: Stethoscope,
  },
  {
    label: "Specialist",
    slug: "specialist",
    href: "/platform/specialists",
    description: "Contribute your expertise to multidisciplinary case conferences.",
    icon: Microscope,
  },
  {
    label: "Allied Health",
    slug: "allied-health",
    href: "/platform/allied-health",
    description: "Collaborate with GPs and specialists to influence care decisions.",
    icon: HandHeart,
  },
  {
    label: "Practice Owner",
    slug: "practice-owner",
    href: "/platform/practice-owners",
    description: "Unlock new revenue streams and improve clinician satisfaction.",
    icon: Building2,
  },
  {
    label: "Patient",
    slug: "patient",
    href: "/why-case-conferencing/patients",
    description: "Learn how case conferencing can improve your care — at no cost.",
    icon: User,
  },
]
