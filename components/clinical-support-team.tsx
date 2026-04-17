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

/* ── Support illustration SVG — headset/chat bubbles ─────── */
function SupportIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 748 660"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="sup-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4B7CF6" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#3A62E0" stopOpacity="0.02" />
        </linearGradient>
        <filter id="sup-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="24" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="sup-shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="16" floodColor="#4B7CF6" floodOpacity="0.15" />
        </filter>
        <linearGradient id="sup-card" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>

      {/* Central headset circle */}
      <circle cx="374" cy="310" r="140" fill="url(#sup-bg)" stroke="#4B7CF6" strokeWidth="1" strokeOpacity="0.15" />
      <circle cx="374" cy="310" r="100" fill="white" fillOpacity="0.6" filter="url(#sup-shadow)" />

      {/* Headset icon */}
      <g transform="translate(334, 270)" stroke="#4B7CF6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M4 48V36a36 36 0 0 1 72 0v12" />
        <rect x="0" y="44" width="16" height="24" rx="4" fill="#EFF6FF" stroke="#4B7CF6" />
        <rect x="64" y="44" width="16" height="24" rx="4" fill="#EFF6FF" stroke="#4B7CF6" />
        <path d="M76 68v4a8 8 0 0 1-8 8H48" />
      </g>

      {/* Floating chat bubbles */}
      <g filter="url(#sup-shadow)">
        <rect x="480" y="160" width="180" height="72" rx="16" fill="url(#sup-card)" stroke="#e2e8f0" strokeWidth="1" />
        <circle cx="508" cy="196" r="12" fill="#EFF6FF" />
        <text x="508" y="200" textAnchor="middle" fontSize="11" fontWeight="600" fill="#4B7CF6">GP</text>
        <rect x="530" y="184" width="110" height="8" rx="4" fill="#f1f5f9" />
        <rect x="530" y="198" width="80" height="8" rx="4" fill="#f1f5f9" />
      </g>

      <g filter="url(#sup-shadow)">
        <rect x="500" y="260" width="190" height="72" rx="16" fill="url(#sup-card)" stroke="#e2e8f0" strokeWidth="1" />
        <circle cx="528" cy="296" r="12" fill="#F0FDF4" />
        <text x="528" y="300" textAnchor="middle" fontSize="9" fontWeight="600" fill="#16a34a">AH</text>
        <rect x="550" y="284" width="120" height="8" rx="4" fill="#f1f5f9" />
        <rect x="550" y="298" width="90" height="8" rx="4" fill="#f1f5f9" />
      </g>

      <g filter="url(#sup-shadow)">
        <rect x="460" y="360" width="170" height="72" rx="16" fill="url(#sup-card)" stroke="#e2e8f0" strokeWidth="1" />
        <circle cx="488" cy="396" r="12" fill="#FFF7ED" />
        <text x="488" y="400" textAnchor="middle" fontSize="9" fontWeight="600" fill="#ea580c">Sp</text>
        <rect x="510" y="384" width="100" height="8" rx="4" fill="#f1f5f9" />
        <rect x="510" y="398" width="70" height="8" rx="4" fill="#f1f5f9" />
      </g>

      {/* Connection lines from center to bubbles */}
      <line x1="474" y1="280" x2="500" y2="200" stroke="#4B7CF6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
      <line x1="474" y1="310" x2="500" y2="296" stroke="#4B7CF6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />
      <line x1="474" y1="340" x2="460" y2="396" stroke="#4B7CF6" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="4 4" />

      {/* Decorative dots */}
      <circle cx="200" cy="180" r="3" fill="#4B7CF6" fillOpacity="0.15" />
      <circle cx="160" cy="400" r="4" fill="#4B7CF6" fillOpacity="0.1" />
      <circle cx="620" cy="480" r="3" fill="#4B7CF6" fillOpacity="0.12" />
      <circle cx="580" cy="140" r="2.5" fill="#4B7CF6" fillOpacity="0.1" />
    </svg>
  )
}

/* ── Icon box — gradient border matching Bindplane pattern ── */
function IconBox({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md md:h-9 md:w-9"
      style={{
        background: "linear-gradient(180deg, white 0%, #e2e8f0 100%)",
        boxShadow:
          "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)",
      }}
    >
      <div
        className="absolute inset-px flex items-center justify-center rounded-md"
        style={{
          background: "linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)",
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
        "relative overflow-hidden bg-[#D0E8FA] px-5 pb-[160px] pt-[140px] lg:pb-32 lg:pt-[104px] md:pb-24 md:pt-[88px] sm:pb-20 sm:pt-16",
        className
      )}
    >
      {/* ── Radial gradient blobs for depth ───────────────── */}
      <span
        className="pointer-events-none absolute left-[48%] top-0 h-[764px] w-[1724px] -translate-x-1/2 -translate-y-1/3 scale-[1.02] rounded-[100%] opacity-90 blur-3xl md:scale-[0.6] sm:-top-14 sm:left-3/4 sm:h-[396px] sm:w-[690px] sm:-translate-x-full sm:-translate-y-0 sm:scale-100"
        style={{
          background:
            "radial-gradient(at 50% 50%, white 0%, rgba(255,255,255,.25) 100%)",
        }}
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute left-1/2 top-12 h-[862px] w-[1652px] -translate-x-1/2 -translate-y-1/3 rounded-[100%] opacity-90 blur-3xl md:scale-[0.6] sm:hidden"
        style={{
          background:
            "radial-gradient(at 50% 50%, white 0%, rgba(255,255,255,.25) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Noise texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          mixBlendMode: "overlay",
          backgroundRepeat: "repeat",
          backgroundSize: "128px auto",
          backgroundImage:
            "url(https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png)",
        }}
        aria-hidden="true"
      />

      {/* ── Content grid ─────────────────────────────────── */}
      <div className="container relative z-10 mx-auto grid max-w-7xl grid-cols-12 items-center gap-x-8 md:grid-cols-1">
        {/* SVG illustration — absolute right on large screens, relative centered on small */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt=""
          src="/images/support-illustration.svg"
          width="748"
          height="660"
          className="relative mx-auto w-[264px] lg:absolute lg:-right-[124px] lg:-top-11 lg:mx-0 lg:w-auto"
        />

        {/* Left column — text content */}
        <div className="relative z-10 col-span-5 col-start-2 max-w-[440px] lg:col-span-6 md:col-span-full md:-mt-4 md:max-w-none">
          {/* Pulsing badge */}
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/60 px-3 py-1 text-xs font-semibold tracking-tight text-[#131722] backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            Available 24/7
          </span>

          {/* Heading */}
          <h2 className="mt-6 text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[36px] md:text-center md:text-[32px] sm:text-[28px]">
            Clinically-Trained Support Team
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-xl text-lg leading-snug tracking-tighter text-[#2E3038]/80 lg:mt-4 md:mx-auto md:mt-4 md:max-w-xl md:text-center md:text-base sm:mt-3.5">
            {audienceLabel} have direct access to our clinician-led support team
            for guidance on clinical, administrative, and compliance aspects of
            case conferencing.
          </p>

          {/* ── Contact methods — Bindplane-style icon list ──── */}
          <ul className="relative mt-10 grid grid-cols-1 gap-x-8 gap-y-[22px] md:mt-9 md:grid md:grid-cols-3 sm:grid-cols-1 sm:gap-y-8">
            <li className="relative z-10 flex gap-4 md:flex-col md:items-center sm:gap-y-2.5">
              <IconBox>
                <Mail className="relative z-10 h-4 w-4 text-[#4B7CF6]" />
              </IconBox>
              <div>
                <h3 className="block pt-1 text-[20px] font-medium leading-tight tracking-tighter text-[#131722] md:pt-0 md:text-center md:text-lg">
                  Email us
                </h3>
                <p className="mt-1 text-[15px] font-normal leading-snug tracking-tighter text-[#5C6370] md:mt-3 md:text-center sm:mt-2 sm:max-w-md">
                  Email{" "}
                  <a
                    className="inline-flex items-center font-medium tracking-tighter text-[#4B7CF6] transition-colors duration-200 hover:text-[#3A62E0]"
                    href="mailto:support@conference.care"
                  >
                    support@conference.care
                  </a>{" "}
                  and we&apos;ll respond promptly.
                </p>
              </div>
            </li>

            <li className="relative z-10 flex gap-4 md:flex-col md:items-center sm:gap-y-2.5">
              <IconBox>
                <Headset className="relative z-10 h-4 w-4 text-[#4B7CF6]" />
              </IconBox>
              <div>
                <h3 className="block pt-1 text-[20px] font-medium leading-tight tracking-tighter text-[#131722] md:pt-0 md:text-center md:text-lg">
                  Call us
                </h3>
                <p className="mt-1 text-[15px] font-normal leading-snug tracking-tighter text-[#5C6370] md:mt-3 md:text-center sm:mt-2 sm:max-w-md">
                  Speak directly with a clinician-trained support specialist during business hours.
                </p>
              </div>
            </li>

            <li className="relative z-10 flex gap-4 md:flex-col md:items-center sm:gap-y-2.5">
              <IconBox>
                <MessageCircle className="relative z-10 h-4 w-4 text-[#4B7CF6]" />
              </IconBox>
              <div>
                <h3 className="block pt-1 text-[20px] font-medium leading-tight tracking-tighter text-[#131722] md:pt-0 md:text-center md:text-lg">
                  Live chat
                </h3>
                <p className="mt-1 text-[15px] font-normal leading-snug tracking-tighter text-[#5C6370] md:mt-3 md:text-center sm:mt-2 sm:max-w-md">
                  Open the chat in the corner to talk to an agent right away.
                </p>
              </div>
            </li>
          </ul>

          {/* ── Team members — avatar row ─────────────────── */}
          <div className="mt-10 md:mt-8">
            <div className="flex items-center gap-4 md:justify-center">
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
              <p className="text-sm font-medium tracking-tight text-[#2E3038]/70">
                Our clinical support team
              </p>
            </div>
          </div>

          {/* ── Support topics — pill badges ──────────────── */}
          <ul role="list" className="mt-6 flex flex-wrap gap-2.5 md:justify-center">
            {assistTopics.map((topic) => (
              <li
                key={topic}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/50 px-3 py-1.5 text-sm font-medium tracking-tight text-[#131722] backdrop-blur-sm"
                style={{
                  boxShadow:
                    "0 1px 2px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.6)",
                }}
              >
                <Check className="h-3.5 w-3.5 text-[#4B7CF6]" />
                {topic}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Bottom gradient blob ─────────────────────────── */}
      <span
        className="pointer-events-none absolute left-1/2 top-full h-[764px] w-[1464px] -translate-x-1/2 -translate-y-1/4 rounded-[100%] opacity-90 blur-3xl sm:top-1/2 sm:h-[396px] sm:w-[690px]"
        style={{
          background:
            "radial-gradient(at 50% 50%, white 0%, rgba(255,255,255,.5) 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  )
}
