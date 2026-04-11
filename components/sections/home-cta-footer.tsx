import { CtaBanner } from "@/components/cta-banner"
import { FreeBadge } from "@/components/free-badge"

export function HomeCtaFooter() {
  return (
    <section id="cta">
      <FreeBadge
        heading="COMPLETELY FREE FOR GPs AND SPECIALISTS"
        subtext="No hidden fees or charges. No sign-up costs. Free iPad provided to all medical practitioners."
      />
      <CtaBanner
        heading="Transform the Way You Deliver Care"
        subtext="Join our community of health professionals and start collaborating seamlessly today."
        primaryCta={{ label: "Sign Up Free", href: "/contact" }}
        secondaryCta={{ label: "Request Demo", href: "/contact" }}
        variant="prominent"
      />
    </section>
  )
}
