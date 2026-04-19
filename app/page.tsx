import type { Metadata } from "next"

// import { About28 } from "@/components/about28"
import { ClinicalSupportTeam } from "@/components/clinical-support-team"
import { Compare8 } from "@/components/compare8"
import { ComplianceSection } from "@/components/compliance-section"
import { ConferenceMadeEasy } from "@/components/conference-made-easy"
import { Cta32 } from "@/components/cta32"
import { Faq7 } from "@/components/faq7"
import { Footer15 } from "@/components/footer15"
import { GetPaidMedicare } from "@/components/get-paid-medicare"
import { Hero195 } from "@/components/hero195"
import { HowItWorksSteps } from "@/components/how-it-works-steps"
// import { Incentives6 } from "@/components/incentives6"
import { IntegrationsGrid } from "@/components/integrations-grid"

import { JoinUsSection } from "@/components/join-us-section"
import { Logos11 } from "@/components/logos11"
import { ResearchProjects } from "@/components/research-projects"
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
      {/* <Incentives6 /> */}
      {/* <About28 /> — replaced by ConferenceMadeEasy + GetPaidMedicare + HowItWorksSteps */}
      <ConferenceMadeEasy />
      <Stats12 />
      <GetPaidMedicare />
      <HowItWorksSteps />
      <Cta32 />
      {/* <Compare8 /> — only the "All GPs receive a free iPad" card remains
          inside Compare8; commented for now, the rest was already hidden. */}
      {/* <ComplianceSection /> */}
      <IntegrationsGrid
        heading="Integrates with BP Premier, MedicalDirector, and More"
        subtext="Our platform fully integrates with all major Australian GP practice management systems, enabling clinical information to be shared effortlessly between your PMS and your case conference team."
        logos={gpIntegrationLogos}
      />
      <Team8 />
      <ClinicalSupportTeam
        audienceLabel="Health practitioners"
        members={supportMembers}
        assistTopics={supportTopics}
      />
      <Testimonial28 />
      <ResearchProjects />
      <Faq7 />

      {/* Shared bottom surface — CTA + Footer rendered inside a single
          container that hosts the hero-bg image once, so the two
          sections read as one continuous block (the image scrolls
          with them instead of the parallax-style fixed attachment). */}
      <div
        className="relative isolate bg-[#f7f7f7]"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center 18%",
          backgroundRepeat: "no-repeat",
        }}
      >
        {/* Tall top fade — holds the FAQ body colour (#f7f7f7) solid
            well into the section before easing to transparent, so
            the image emerges gradually and the seam with the section
            above is erased. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 -z-[15] h-[900px] bg-gradient-to-b from-[#f7f7f7] from-0% via-[#f7f7f7] via-35% to-transparent to-100%"
        />
        <JoinUsSection />
        <Footer15 />
      </div>
    </main>
  )
}
