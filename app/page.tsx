import type { Metadata } from "next"

import { About28 } from "@/components/about28"
import { ClinicalSupportTeam } from "@/components/clinical-support-team"
import { Compare8 } from "@/components/compare8"
import { ComplianceSection } from "@/components/compliance-section"
import { Cta17 } from "@/components/cta17"
import { Cta32 } from "@/components/cta32"
import { Faq7 } from "@/components/faq7"
import { Feature97 } from "@/components/feature97"
import { FreeBanner } from "@/components/free-banner"
import { Hero195 } from "@/components/hero195"
import { Incentives6 } from "@/components/incentives6"
import { IntegrationsGrid } from "@/components/integrations-grid"
import { IpadSection } from "@/components/ipad-section"
import { JoinUsSection } from "@/components/join-us-section"
import { Logos2 } from "@/components/logos2"
import { Logos11 } from "@/components/logos11"
import { MapSection } from "@/components/map-section"
import { Stats12 } from "@/components/stats12"
import { Team8 } from "@/components/team8"
import { Testimonial28 } from "@/components/testimonial28"

export const metadata: Metadata = {
  title: "Conference.care — Connected Care. Better Care.",
  description:
    "Conference.care connects GPs, specialists, and allied health professionals through Medicare-funded case conferences. Improve patient outcomes, boost revenue, and save time. Completely free for GPs and specialists.",
  openGraph: {
    title: "Conference.care — Connected Care. Better Care.",
    description:
      "Conference.care connects GPs, specialists, and allied health professionals through Medicare-funded case conferences.",
    type: "website",
    url: "https://conference.care",
  },
}

const supportMembers = [
  { name: "Dr Daniel Nguyen FRACGP", title: "General Practitioner" },
  { name: "Trent Raykos", title: "Physiotherapist" },
  { name: "Jerome Gillbard", title: "Psychologist" },
]

const supportTopics = [
  "Conference planning",
  "Technical troubleshooting",
  "Suitable patients",
  "Medicare compliance",
]

const gpIntegrationLogos = [
  { src: "/logos/bp-premier.svg", alt: "BP Premier" },
  { src: "/logos/medical-director.svg", alt: "MedicalDirector" },
  { src: "/logos/helix.svg", alt: "Helix" },
  { src: "/logos/zedmed.svg", alt: "Zedmed" },
  { src: "/logos/pracsoft.svg", alt: "Pracsoft" },
]

export default function Page() {
  return (
    <main>
      <Hero195 />
      <Incentives6 />
      <About28 />
      <Logos11 />
      <Stats12 />
      <Compare8 />
      <IpadSection audienceLabel="GPs" />
      <ClinicalSupportTeam
        audienceLabel="Health practitioners"
        members={supportMembers}
        assistTopics={supportTopics}
      />
      <ComplianceSection />
      <IntegrationsGrid
        heading="Integrates with BP Premier, MedicalDirector, and More"
        subtext="Our platform fully integrates with all major Australian GP practice management systems, enabling clinical information to be shared effortlessly between your PMS and your case conference team."
        logos={gpIntegrationLogos}
      />
      <Team8 />
      <Testimonial28 />
      <Feature97 />
      <Logos2 />
      <Cta32 />
      <MapSection />
      <JoinUsSection />
      <FreeBanner />
      <Faq7 />
      <Cta17 />
    </main>
  )
}
