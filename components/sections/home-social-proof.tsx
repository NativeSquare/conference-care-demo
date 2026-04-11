import { LogoSlider } from "@/components/logo-slider"
import { StatRow } from "@/components/stat-row"
import { TestimonialSlider } from "@/components/testimonial-slider"

const logos = [
  { src: "/placeholder.svg", alt: "Sydney Medical Centre" },
  { src: "/placeholder.svg", alt: "Melbourne Allied Health" },
  { src: "/placeholder.svg", alt: "Brisbane Physiotherapy Group" },
  { src: "/placeholder.svg", alt: "Perth Specialist Clinic" },
  { src: "/placeholder.svg", alt: "Adelaide GP Network" },
  { src: "/placeholder.svg", alt: "Canberra Health Partners" },
  { src: "/placeholder.svg", alt: "Gold Coast Medical Hub" },
  { src: "/placeholder.svg", alt: "Hobart Wellness Centre" },
  { src: "/placeholder.svg", alt: "Darwin Health Collective" },
  { src: "/placeholder.svg", alt: "Newcastle Practitioners" },
  { src: "/placeholder.svg", alt: "Wollongong Care Group" },
  { src: "/placeholder.svg", alt: "Geelong Medical Practice" },
]

const stats = [
  { value: "5,000+", label: "Conference participations facilitated" },
  { value: "80+", label: "Healthcare practices" },
  { value: "20+", label: "Disciplines connected" },
]

const testimonials = [
  {
    quote:
      "Conference.care has transformed how we coordinate patient care. The platform makes it incredibly easy to bring the right specialists together.",
    name: "Dr Sarah Chen",
    title: "General Practitioner, Sydney",
    photo: "/placeholder.svg",
  },
  {
    quote:
      "As a physiotherapist, having direct access to GPs and specialists through case conferencing has dramatically improved my patients' outcomes.",
    name: "James Mitchell",
    title: "Physiotherapist, Melbourne",
  },
  {
    quote:
      "The simplicity of the platform means I can focus on patient care rather than administrative coordination. It's been a game changer for our practice.",
    name: "Dr Priya Sharma",
    title: "Specialist Physician, Brisbane",
    photo: "/placeholder.svg",
  },
]

export function HomeSocialProof() {
  return (
    <section id="social-proof">
      <LogoSlider
        logos={logos}
        heading="Trusted by health practitioners at 100+ Australian practices"
      />
      <StatRow stats={stats} />
      <TestimonialSlider testimonials={testimonials} />
    </section>
  )
}
