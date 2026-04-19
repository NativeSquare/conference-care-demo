"use client"

import Image from "next/image"
import { Check, Headset, Mail, MessageCircle } from "lucide-react"

import { cn } from "@/lib/utils"

export interface TeamMember {
  name: string
  title: string
  photo?: string
}

export interface ClinicalSupportTeamProps {
  audienceLabel: string
  members: TeamMember[]
  assistTopics: string[]
  className?: string
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

/* ── Icon box — gradient border matching Bindplane pattern ── */
function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md"
      style={{
        background: "linear-gradient(180deg, white 0%, #cccccc 100%)",
        boxShadow:
          "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div
        className="absolute inset-px flex items-center justify-center rounded-[5px]"
        style={{
          background: "linear-gradient(180deg, #fafafa 0%, #f0f0f0 100%)",
        }}
      >
        {children}
      </div>
    </div>
  )
}

export function ClinicalSupportTeam({
  audienceLabel,
  members,
  assistTopics,
  className,
}: ClinicalSupportTeamProps) {
  return (
    <section
      role="region"
      aria-label="Clinical support team"
      className={cn(
        "relative overflow-hidden bg-white py-24 lg:py-20 md:py-16 sm:py-12",
        className
      )}
    >
      <div className="container relative mx-auto max-w-7xl">
        {/* Two-column layout: text left, illustration right */}
        <div className="relative flex flex-col items-center gap-10 md:gap-12 lg:flex-row lg:items-center lg:gap-8">
          {/* Left column — text content, ~50% width on lg+; full width
              below so the illustration stacks cleanly underneath. */}
          <div className="relative z-10 w-full max-w-none shrink-0 lg:w-1/2 lg:max-w-[540px]">
            {/* Section eyebrow */}
            <span className="block text-[18px] font-medium leading-none tracking-tighter text-[#4B7CF6] md:text-[16px] sm:text-[14px]">
              Support
            </span>

            {/* Heading */}
            <h2 className="mt-2.5 text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[36px] md:mt-3 md:text-[32px] sm:mt-1.5 sm:text-[26px]">
              Clinically-trained support team
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-xl text-lg leading-snug tracking-tighter text-[#5C6370] lg:mt-4 md:mt-4 md:text-base sm:mt-3.5">
              {audienceLabel} have direct access to our clinician-led support team
              for guidance on clinical, administrative, and compliance aspects of
              case conferencing.
            </p>

            {/* ── Contact methods — vertical stack ──── */}
            <ul className="mt-10 flex flex-col gap-6 md:mt-8">
              <li className="flex items-start gap-4">
                <IconBox>
                  <Mail className="relative z-10 h-4 w-4 text-[#4B7CF6]" />
                </IconBox>
                <div>
                  <h3 className="text-[18px] font-medium leading-tight tracking-tighter text-[#131722]">
                    Email us
                  </h3>
                  <p className="mt-1 text-[15px] leading-snug tracking-tighter text-[#5C6370]">
                    Email{" "}
                    <a
                      className="font-medium tracking-tighter text-[#4B7CF6] transition-colors duration-200 hover:text-[#3A62E0]"
                      href="mailto:support@conference.care"
                    >
                      support@conference.care
                    </a>{" "}
                    and we&apos;ll respond promptly.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <IconBox>
                  <Headset className="relative z-10 h-4 w-4 text-[#4B7CF6]" />
                </IconBox>
                <div>
                  <h3 className="text-[18px] font-medium leading-tight tracking-tighter text-[#131722]">
                    Call us
                  </h3>
                  <p className="mt-1 text-[15px] leading-snug tracking-tighter text-[#5C6370]">
                    Speak directly with a clinician-trained support specialist during business hours.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <IconBox>
                  <MessageCircle className="relative z-10 h-4 w-4 text-[#4B7CF6]" />
                </IconBox>
                <div>
                  <h3 className="text-[18px] font-medium leading-tight tracking-tighter text-[#131722]">
                    Live chat
                  </h3>
                  <p className="mt-1 text-[15px] leading-snug tracking-tighter text-[#5C6370]">
                    Open the chat in the corner to talk to an agent right away.
                  </p>
                </div>
              </li>
            </ul>

            {/* ── Team members — avatar row ─────────────────── */}
            <div className="mt-10 md:mt-8">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {members.map((member) => (
                    <div key={member.name} className="relative">
                      {member.photo ? (
                        <Image
                          src={member.photo}
                          alt={member.name}
                          width={44}
                          height={44}
                          className="h-11 w-11 rounded-full border-2 border-white object-cover shadow-sm"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#EFF6FF] text-xs font-semibold text-[#4B7CF6] shadow-sm">
                          {getInitials(member.name)}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-sm font-medium tracking-tighter text-[#5C6370]">
                  Our clinical support team
                </p>
              </div>
            </div>

            {/* ── Support topics — pill badges ──────────────── */}
            <ul role="list" className="mt-6 flex flex-wrap gap-2.5">
              {assistTopics.map((topic) => (
                <li
                  key={topic}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium tracking-tighter text-[#131722]"
                >
                  <Check className="h-3.5 w-3.5 text-[#4B7CF6]" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — illustration. Flex item on lg+ (not
              absolute) so the parent's `items-center` vertically
              centers it against the text column. Negative right
              margin lets the image bleed past the container edge at
              larger viewports the way the old absolute offset did. */}
          <div className="pointer-events-none relative w-full max-w-[360px] self-center sm:max-w-[420px] md:max-w-[460px] lg:w-[560px] lg:max-w-none lg:shrink-0 lg:self-center lg:mr-[-16px] xl:w-[680px] xl:mr-[-96px] 2xl:mr-[-176px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt=""
              src="/images/support-illustration.svg"
              width={748}
              height={660}
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
