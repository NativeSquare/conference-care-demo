import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { CtaBanner } from "@/components/cta-banner"
import { Heart, Stethoscope, FlaskConical } from "lucide-react"

const researchProjects = [
  "A Randomised Controlled Trial Evaluating the Impact of GP-Led Case Conferencing on Chronic Disease Management",
  "A Cost-Effectiveness Analysis of Medicare-Funded GP Case Conferencing for Chronic Conditions",
  "A Controlled Study of Case Conferencing Versus Standard Care for Postoperative Outcomes in Total Knee Arthroplasty",
  "Multidisciplinary Case Conferencing for Developmental and Neurodivergent Children in Rural Australia: A Pilot Study",
]

export function HomeResearchCommunity() {
  return (
    <section id="research-community" className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Our Research */}
        <SectionHeading
          heading="Our Research"
          subtext="Evidence-based innovation backed by leading research partnerships"
        />

        {/* Partner logo placeholders */}
        <div className="grid grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex aspect-[3/2] items-center justify-center rounded-lg bg-muted"
            >
              <FlaskConical className="size-8 text-muted-foreground/40" />
            </div>
          ))}
        </div>

        {/* Research project titles */}
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {researchProjects.map((title, i) => (
            <Card key={i} size="sm">
              <CardContent className="flex items-start gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <p className="text-sm text-muted-foreground md:text-base">
                  {title}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-4 text-center">
          <Button asChild variant="link">
            <Link href="/who-we-are">
              Learn more about our mission
            </Link>
          </Button>
        </div>

        {/* Community support blocks */}
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl border border-primary/10 bg-primary/5 p-6 md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <Heart className="size-6 text-primary" />
              <h3 className="text-xl font-bold">
                Supporting Indigenous Communities
              </h3>
            </div>
            <p className="text-muted-foreground">
              Conference.care provides a free service to all Indigenous health
              practitioners and Aboriginal Medical Centres, supporting the Close
              the Gap initiative.
            </p>
          </div>

          <div className="rounded-xl border border-accent bg-accent/50 p-6 md:p-8">
            <div className="mb-4 flex items-center gap-3">
              <Stethoscope className="size-6 text-accent-foreground" />
              <h3 className="text-xl font-bold">Supporting Rural GPs</h3>
            </div>
            <p className="text-muted-foreground">
              We are rolling out our platform to GPs in rural and regional
              areas, ensuring equitable access to multidisciplinary case
              conferencing across Australia.
            </p>
          </div>
        </div>

        {/* Australia map placeholder */}
        <div className="mt-16">
          <SectionHeading heading="Where We're Active" />

          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl bg-muted p-8 md:min-h-[400px] md:p-12">
            <svg
              viewBox="0 0 400 350"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full max-w-md"
              aria-label="Map of Australia with active locations"
            >
              {/* Simplified Australia outline */}
              <path
                d="M80 80 L120 60 L160 50 L200 45 L240 50 L280 55 L310 70 L330 90 L350 120 L360 160 L355 200 L340 230 L320 260 L290 280 L260 290 L230 295 L200 290 L170 285 L140 275 L120 290 L100 310 L85 300 L75 280 L65 250 L55 220 L50 190 L55 160 L60 130 L65 110 L75 90 Z"
                className="fill-muted-foreground/10 stroke-muted-foreground/30"
                strokeWidth="1.5"
              />
              {/* Tasmania */}
              <path
                d="M270 310 L290 305 L300 315 L295 325 L280 330 L270 320 Z"
                className="fill-muted-foreground/10 stroke-muted-foreground/30"
                strokeWidth="1.5"
              />

              {/* City markers */}
              {/* Sydney */}
              <circle cx="320" cy="200" r="6" className="fill-primary" />
              <text
                x="320"
                y="218"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Sydney
              </text>

              {/* Melbourne */}
              <circle cx="290" cy="250" r="6" className="fill-primary" />
              <text
                x="290"
                y="268"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Melbourne
              </text>

              {/* Brisbane */}
              <circle cx="330" cy="150" r="6" className="fill-primary" />
              <text
                x="330"
                y="143"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Brisbane
              </text>

              {/* Perth */}
              <circle cx="70" cy="210" r="6" className="fill-primary" />
              <text
                x="70"
                y="228"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Perth
              </text>

              {/* Adelaide */}
              <circle cx="230" cy="240" r="6" className="fill-primary" />
              <text
                x="230"
                y="258"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Adelaide
              </text>

              {/* Darwin */}
              <circle cx="200" cy="55" r="5" className="fill-primary/70" />
              <text
                x="200"
                y="48"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Darwin
              </text>

              {/* Hobart */}
              <circle cx="285" cy="318" r="5" className="fill-primary/70" />
              <text
                x="285"
                y="338"
                textAnchor="middle"
                className="fill-muted-foreground text-[10px]"
              >
                Hobart
              </text>
            </svg>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Connecting healthcare professionals across Australia
            </p>
          </div>
        </div>
      </div>

      {/* Join Us CTA */}
      <div className="mt-16">
        <CtaBanner
          heading="Join Us"
          subtext="Ready to transform how you deliver care? Get in touch with our team."
          primaryCta={{ label: "Contact Us", href: "/contact" }}
          variant="prominent"
        />
      </div>
    </section>
  )
}
