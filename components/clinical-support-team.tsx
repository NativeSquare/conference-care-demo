import Image from "next/image"
import { Check, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"

export interface TeamMember {
  name: string
  title: string
  photo?: string
}

export interface ClinicalSupportTeamProps {
  audienceLabel: string
  members: TeamMember[]
  assistTopics: string[]
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

// Example usage:
// <ClinicalSupportTeam
//   audienceLabel="GPs"
//   members={[
//     { name: "Dr Daniel Nguyen FRACGP", title: "General Practitioner" },
//     { name: "Trent Raykos", title: "Physiotherapist" },
//     { name: "Jerome Gillbard", title: "Psychologist" },
//   ]}
//   assistTopics={[
//     "Conference planning",
//     "Technical troubleshooting",
//     "Suitable patients",
//     "Medicare compliance",
//   ]}
// />

export function ClinicalSupportTeam({
  audienceLabel,
  members,
  assistTopics,
}: ClinicalSupportTeamProps) {
  return (
    <section
      role="region"
      aria-label="Clinical support team"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Left column */}
          <div className="space-y-6">
            {/* Pulsing badge */}
            <div className="mb-4">
              <span
                className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700"
                aria-label="Available 24 hours a day, 7 days a week"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                Available 24/7
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl font-bold text-foreground md:text-3xl">
              Clinically-Trained Support Team
            </h2>

            {/* Dynamic copy */}
            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {audienceLabel} have direct access to our clinician-led support
              team for guidance on clinical, administrative, and compliance
              aspects of case conferencing.
            </p>

            {/* Team member cards */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {members.map((member) => (
                <div
                  key={member.name}
                  className="flex flex-col items-center text-center"
                >
                  {member.photo ? (
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={80}
                      height={80}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted font-semibold text-muted-foreground">
                      {getInitials(member.name)}
                    </div>
                  )}
                  <p className="mt-3 font-semibold text-foreground">
                    {member.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {member.title}
                  </p>
                </div>
              ))}
            </div>

            {/* Support topics */}
            <ul role="list" className="flex flex-wrap gap-3">
              {assistTopics.map((topic) => (
                <li
                  key={topic}
                  className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-sm text-foreground"
                >
                  <Check className="h-3.5 w-3.5 text-primary" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — Platform mockup placeholder */}
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-border bg-muted/50 p-8">
            <p className="mb-4 text-sm text-muted-foreground">
              Platform screenshot
            </p>
            <Button variant="default">
              <Phone className="mr-2 h-4 w-4" />
              Call Support
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
