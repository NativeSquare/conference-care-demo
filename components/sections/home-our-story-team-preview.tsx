import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const cofounders = [
  { name: "Dr Daniel Nguyen", role: "GP & Co-founder", signature: "/placeholder.svg" },
  { name: "Trent Raykos", role: "Physiotherapist & Co-founder", signature: "/placeholder.svg" },
]

const teamMembers = [
  { name: "Dr Daniel Nguyen", role: "Co-founder & GP", photo: "/placeholder.svg" },
  { name: "Trent Raykos", role: "Co-founder & Physiotherapist", photo: "/placeholder.svg" },
  { name: "Jane Smith", role: "Head of Product", photo: "/placeholder.svg" },
  { name: "Alex Johnson", role: "Head of Operations", photo: "/placeholder.svg" },
]

const mainQuote =
  "We saw firsthand how much time, effort, and opportunity is lost when healthcare providers can't collaborate easily. Our goal is simple: make communication and collaboration between disciplines effortless, so patients get the coordinated treatment they deserve."

const secondQuote =
  "We're not a tech company that decided to enter healthcare. We're healthcare professionals who decided to build better tech."

const visionStatement =
  "We envision a healthcare system where health providers work together seamlessly, enabling patients to receive coordinated multidisciplinary care."

export function HomeOurStoryTeamPreview() {
  return (
    <section id="our-story" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {/* Co-founders block with main quote */}
        <div className="mx-auto max-w-3xl space-y-8 text-center">
          <blockquote className="text-xl font-light italic text-foreground md:text-2xl lg:text-3xl">
            &ldquo;{mainQuote}&rdquo;
          </blockquote>

          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
            {cofounders.map((cofounder) => (
              <div key={cofounder.name} className="flex flex-col items-center gap-2">
                <p className="font-semibold text-foreground">{cofounder.name}</p>
                <p className="text-sm text-muted-foreground">{cofounder.role}</p>
                <Image
                  src={cofounder.signature}
                  alt={`${cofounder.name} signature`}
                  width={120}
                  height={40}
                  className="h-10 w-auto opacity-70"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Second distinctive quote */}
        <div className="mx-auto mt-12 max-w-2xl border-l-4 border-primary pl-4 md:mt-16 md:pl-6">
          <blockquote className="text-lg font-light italic text-muted-foreground md:text-xl">
            &ldquo;{secondQuote}&rdquo;
          </blockquote>
        </div>

        {/* Our Leadership heading + team cards grid */}
        <div className="mt-16 md:mt-20">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground md:mb-12 md:text-3xl">
            Our Leadership
          </h2>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <Card key={member.name} className="items-center text-center">
                <CardContent className="flex flex-col items-center gap-3 pt-2">
                  <div className="relative h-24 w-24 overflow-hidden rounded-full">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-base text-foreground">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Meet our team CTA */}
        <div className="mt-10 text-center">
          <Button variant="outline" asChild>
            <Link href="/who-we-are">
              Meet our team
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Vision statement block */}
        <div className="mt-16 rounded-xl bg-muted px-6 py-12 md:mt-20 md:px-12 md:py-16">
          <p className="mx-auto max-w-3xl text-center text-lg font-medium text-foreground md:text-xl">
            {visionStatement}
          </p>
        </div>
      </div>
    </section>
  )
}
