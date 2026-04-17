"use client"

import { Check, X } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* ── Data ──────────────────────────────────────────────── */
const challenges = [
  "Difficulty coordinating clinician schedules",
  "Complex MBS compliance requirements",
  "Cumbersome documentation",
  "Difficulty involving patient in process",
  "Meeting in person, commuting",
  "Choppy internet, poor quality",
]

const solutions = [
  "View real-time availability and one-click invites",
  "Built-in tools ensure correct item numbers and full compliance",
  "Docs completed collaboratively and with AI assistance",
  "Automatic consent process, patient recall SMS, and meeting summaries",
  "Secure online conferences from anywhere",
  "Free iPads with cellular data and HD audio/video",
]

/* ── SVG: Calendar (tilted, with conflict dates + badge) ── */
function CalendarAsset({ className }: { className?: string }) {
  return (
    <svg viewBox="-10 -10 220 230" fill="none" className={className}>
      <defs>
        <filter id="cal-s" x="-30%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#64748b" floodOpacity="0.22" />
        </filter>
        <filter id="cal-red" x="-80%" y="-80%" width="260%" height="260%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#ef4444" floodOpacity="0.35" />
        </filter>
        <linearGradient id="cal-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>
      <g filter="url(#cal-s)" transform="rotate(-6, 100, 110)">
        <rect x="10" y="10" width="160" height="170" rx="12" fill="url(#cal-glass)" stroke="#e2e8f0" strokeWidth="1.2" />
        <rect x="10" y="10" width="160" height="32" rx="12" fill="#f8fafc" />
        <rect x="10" y="40" width="160" height="1" fill="#e5e7eb" />
        <text x="90" y="31" textAnchor="middle" fontSize="10" fontWeight="600" fill="#94a3b8">March 2026</text>
        {["M","T","W","T","F","S","S"].map((d, i) => (
          <text key={d+i} x={28 + i * 20} y="55" textAnchor="middle" fontSize="6" fontWeight="500" fill="#cbd5e1">{d}</text>
        ))}
        {[0,1,2,3,4].map((row) =>
          [0,1,2,3,4,5,6].map((col) => {
            const day = row * 7 + col + 1
            if (day > 31) return null
            const isConflict = [5, 12, 13, 19, 26].includes(day)
            return (
              <g key={`d-${day}`}>
                {isConflict && (
                  <rect x={28 + col * 20 - 7} y={62 + row * 18 - 6} width="14" height="14" rx="3" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.6" />
                )}
                <text x={28 + col * 20} y={62 + row * 18 + 4} textAnchor="middle" fontSize="7"
                  fontWeight={isConflict ? "700" : "400"} fill={isConflict ? "#ef4444" : "#94a3b8"}>
                  {day}
                </text>
              </g>
            )
          })
        )}
      </g>
      <g className="badge-hover-bounce" filter="url(#cal-red)" style={{ transformOrigin: "32px 18px", animation: "pop-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 1.4s both, pulse-badge 3s cubic-bezier(0.4, 0, 0.2, 1) 1.9s infinite" }}>
        <circle cx="32" cy="18" r="8" fill="#ef4444" />
        <text x="32" y="21" textAnchor="middle" fontSize="7" fontWeight="700" fill="white">!</text>
      </g>
    </svg>
  )
}

/* ── SVG: Phone with missed calls + badge ──────────────── */
function PhoneAsset({ className }: { className?: string }) {
  return (
    <svg viewBox="-10 -10 150 220" fill="none" className={className}>
      <defs>
        <filter id="ph-s" x="-30%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#64748b" floodOpacity="0.25" />
        </filter>
        <filter id="ph-red" x="-80%" y="-80%" width="260%" height="260%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#ef4444" floodOpacity="0.35" />
        </filter>
        <linearGradient id="ph-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>
      <g filter="url(#ph-s)" transform="rotate(8, 65, 100)">
        <rect x="15" y="15" width="90" height="155" rx="14" fill="url(#ph-glass)" stroke="#d1d5db" strokeWidth="1.2" />
        <rect x="21" y="28" width="78" height="118" rx="4" fill="#f8fafc" />
        <text x="60" y="46" textAnchor="middle" fontSize="7" fontWeight="600" fill="#94a3b8">Missed Calls</text>
        {[
          { name: "Dr. Smith", time: "9:15 AM", y: 60 },
          { name: "Physio Clinic", time: "10:30 AM", y: 76 },
          { name: "Patient J.M.", time: "11:45 AM", y: 92 },
          { name: "Allied Hth", time: "2:00 PM", y: 108 },
        ].map((call) => (
          <g key={call.name}>
            <circle cx="31" cy={call.y} r="4" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.5" />
            <text x="31" y={call.y + 2.5} textAnchor="middle" fontSize="5" fill="#ef4444">✆</text>
            <text x="40" y={call.y + 1} fontSize="6" fontWeight="500" fill="#64748b">{call.name}</text>
            <text x="92" y={call.y + 1} textAnchor="end" fontSize="5" fill="#94a3b8">{call.time}</text>
          </g>
        ))}
        <rect x="45" y="152" width="30" height="3" rx="1.5" fill="#d1d5db" />
      </g>
      <g className="badge-hover-bounce" filter="url(#ph-red)" style={{ transformOrigin: "100px 20px", animation: "pop-in 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) 0.8s both, pulse-badge 3s cubic-bezier(0.4, 0, 0.2, 1) 1.3s infinite" }}>
        <circle cx="100" cy="20" r="10" fill="#ef4444" />
        <text x="100" y="24" textAnchor="middle" fontSize="9" fontWeight="700" fill="white">4</text>
      </g>
    </svg>
  )
}

/* ── Network illustration with logo at center ──────────── */
function NetworkIllustration({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/network-bg.png" alt="" className="block h-full w-full" />

      {/* Glow layers on the central circle */}
      {/* Outer diffuse glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[40%] w-[40%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.06) 40%, transparent 70%)",
        }}
      />
      {/* Inner bright glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[22%] w-[22%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.35) 0%, rgba(255,255,255,0.12) 50%, transparent 80%)",
        }}
      />
      {/* Tight hot center glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[14%] w-[14%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.25) 0%, transparent 70%)",
          boxShadow: "0 0 40px 15px rgba(255,255,255,0.12), 0 0 80px 30px rgba(255,255,255,0.06)",
        }}
      />

      {/* Logo at center — with layered glow */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-icon.svg"
        alt=""
        className="absolute left-1/2 top-1/2 w-[12%] -translate-x-1/2 -translate-y-1/2"
        style={{
          filter: "brightness(0) invert(1) drop-shadow(0 0 8px rgba(255,255,255,0.8)) drop-shadow(0 0 20px rgba(255,255,255,0.4)) drop-shadow(0 0 40px rgba(255,255,255,0.2))",
        }}
      />
    </div>
  )
}

/* ── iPad SVG asset (frosted glass, layered shadows) ───── */
function IpadAsset({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 420" fill="none" className={className}>
      <defs>
        <filter id="ipad-shadow" x="-20%" y="-15%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#94a3b8" floodOpacity="0.08" />
          <feDropShadow dx="0" dy="8" stdDeviation="16" floodColor="#94a3b8" floodOpacity="0.1" />
          <feDropShadow dx="0" dy="24" stdDeviation="40" floodColor="#94a3b8" floodOpacity="0.12" />
        </filter>
        <filter id="ipad-inner" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="1" stdDeviation="2" floodColor="#94a3b8" floodOpacity="0.1" />
        </filter>
        <linearGradient id="ipad-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e8ecf1" />
        </linearGradient>
        <linearGradient id="ipad-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
        <linearGradient id="ipad-header" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4B7CF6" />
          <stop offset="100%" stopColor="#3A62E0" />
        </linearGradient>
      </defs>
      <g filter="url(#ipad-shadow)">
        <rect x="40" y="20" width="240" height="380" rx="24" fill="url(#ipad-body)" stroke="#d1d5db" strokeWidth="1" />
        <rect x="42" y="22" width="236" height="376" rx="23" fill="none" stroke="white" strokeWidth="0.5" opacity="0.6" />
        <rect x="52" y="40" width="216" height="340" rx="4" fill="url(#ipad-screen)" />
        <rect x="52" y="40" width="216" height="16" fill="#f8fafc" />
        <text x="160" y="51" textAnchor="middle" fontSize="6" fontWeight="500" fill="#94a3b8">9:41</text>
        <rect x="52" y="56" width="216" height="36" fill="url(#ipad-header)" />
        <circle cx="72" cy="74" r="8" fill="rgba(255,255,255,0.2)" />
        <text x="72" y="77" textAnchor="middle" fontSize="6" fontWeight="700" fill="white">C</text>
        <text x="86" y="77" fontSize="7" fontWeight="600" fill="white">conference.care</text>
        {[
          { x: 56, y: 98, w: 102, h: 72 },
          { x: 162, y: 98, w: 102, h: 72 },
          { x: 56, y: 174, w: 102, h: 72 },
          { x: 162, y: 174, w: 102, h: 72 },
        ].map((tile, i) => {
          const names = ["Dr. Nguyen", "Dr. Patel", "S. Williams", "K. Tanaka"]
          const roles = ["GP", "Specialist", "Physio", "Dietitian"]
          const colors = ["#E8F4FD", "#EFF6FF", "#F0FDF4", "#FFF7ED"]
          return (
            <g key={`tile-${i}`} filter="url(#ipad-inner)">
              <rect x={tile.x} y={tile.y} width={tile.w} height={tile.h} rx="6" fill={colors[i]} stroke="#e5e7eb" strokeWidth="0.5" />
              <circle cx={tile.x + tile.w / 2} cy={tile.y + 26} r="14" fill="white" stroke="#d1d5db" strokeWidth="0.8" />
              <circle cx={tile.x + tile.w / 2} cy={tile.y + 23} r="5" fill="#cbd5e1" />
              <ellipse cx={tile.x + tile.w / 2} cy={tile.y + 33} rx="8" ry="5" fill="#cbd5e1" />
              <text x={tile.x + tile.w / 2} y={tile.y + tile.h - 16} textAnchor="middle" fontSize="6" fontWeight="600" fill="#374151">{names[i]}</text>
              <text x={tile.x + tile.w / 2} y={tile.y + tile.h - 7} textAnchor="middle" fontSize="5" fill="#94a3b8">{roles[i]}</text>
              {i === 0 && <rect x={tile.x} y={tile.y} width={tile.w} height={tile.h} rx="6" fill="none" stroke="#4B7CF6" strokeWidth="2" />}
            </g>
          )
        })}
        <rect x="52" y="252" width="216" height="32" fill="#f8fafc" />
        <rect x="52" y="252" width="216" height="1" fill="#e5e7eb" />
        <circle cx="110" cy="268" r="10" fill="white" stroke="#e5e7eb" strokeWidth="0.8" />
        <rect x="108" y="262" width="4" height="7" rx="2" fill="#374151" />
        <circle cx="140" cy="268" r="10" fill="white" stroke="#e5e7eb" strokeWidth="0.8" />
        <rect x="135" y="264" width="10" height="7" rx="1.5" fill="#374151" />
        <rect x="160" y="259" width="28" height="18" rx="9" fill="#ef4444" />
        <text x="174" y="271" textAnchor="middle" fontSize="7" fontWeight="600" fill="white">End</text>
        <text x="210" y="271" textAnchor="middle" fontSize="7" fontWeight="500" fill="#94a3b8">12:34</text>
        <rect x="52" y="288" width="216" height="88" fill="white" />
        <rect x="62" y="296" width="100" height="8" rx="2" fill="#EFF6FF" />
        <text x="68" y="302" fontSize="5" fontWeight="600" fill="#4B7CF6">Medicare Item 735</text>
        <rect x="62" y="312" width="190" height="5" rx="2.5" fill="#f1f5f9" />
        <rect x="62" y="322" width="160" height="5" rx="2.5" fill="#f1f5f9" />
        <rect x="62" y="332" width="140" height="5" rx="2.5" fill="#f1f5f9" />
        <rect x="62" y="348" width="72" height="18" rx="9" fill="#F0FDF4" stroke="#86efac" strokeWidth="0.5" />
        <text x="98" y="360" textAnchor="middle" fontSize="6" fontWeight="600" fill="#16a34a">✓ Compliant</text>
      </g>
      <circle cx="160" cy="30" r="2.5" fill="#d1d5db" />
    </svg>
  )
}

/* ── Main component ───────────────────────────────────── */
interface Compare8Props {
  className?: string
}

const Compare8 = ({ className }: Compare8Props) => {
  return (
    <section className={cn("bg-white py-24", className)}>
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center text-center">
          <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
            Why switch
          </span>
          <h2 className="mt-4 max-w-[700px] text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] md:text-[36px] sm:text-[28px]">
            Logistics: Solved. Medicare compliance: Guaranteed.
          </h2>
          <p className="mt-3 max-w-md font-light tracking-tighter text-[#5C6370]">
            See how Conference.care compares to standard care coordination.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-8">
          {/* ── Standard Practice card ────────────────── */}
          <div className="group relative overflow-hidden rounded-2xl border border-white bg-gradient-to-b from-white from-40% to-[#f8f9fa]/80 pb-36 shadow-[0px_4px_14px_0px_rgba(23,25,28,.08)] transition-shadow duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] hover:shadow-[0px_8px_24px_-4px_rgba(23,25,28,.12),0px_2px_8px_0px_rgba(23,25,28,.06)] md:rounded-xl md:pb-28 sm:pb-24">
            <div className="relative z-10 p-7 md:p-6 sm:p-5">
              <h3 className="text-[24px] font-medium leading-tight tracking-tighter text-[#131722] md:text-[20px]">
                Standard Practice
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {challenges.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50">
                      <X className="size-3 text-red-500" strokeWidth={2.5} />
                    </span>
                    <span className="text-[15px] leading-snug tracking-tighter text-[#5C6370]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Calendar — bottom-right, offset left */}
            <div className="absolute -bottom-6 right-20 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:translate-x-2 group-hover:rotate-1 md:-bottom-4 md:right-14">
              <CalendarAsset className="h-[280px] w-[280px] md:h-[230px] md:w-[230px]" />
            </div>
            {/* Phone — bottom-right, offset right */}
            <div className="absolute -bottom-2 -right-4 transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-x-2 group-hover:-rotate-1 md:bottom-0 md:-right-2">
              <PhoneAsset className="h-[220px] w-[150px] md:h-[190px] md:w-[125px]" />
            </div>
          </div>

          {/* ── Conference.care card ──────────────────── */}
          <div
            className="relative overflow-hidden rounded-2xl border border-[#3A62E0]/10 pb-52 shadow-[0px_2px_4px_-1px_rgba(59,99,224,0.12),0px_8px_20px_-4px_rgba(59,99,224,0.18),0px_24px_56px_-8px_rgba(59,99,224,0.22)] md:rounded-xl md:pb-44 sm:pb-36"
            style={{
              background:
                "radial-gradient(84.32% 100% at 49.77% 0%, #5B8AF7 46.14%, #3A62E0 100%)",
            }}
          >
            <div className="relative z-10 p-7 md:p-6 sm:p-5">
              <h3 className="text-[24px] font-medium leading-tight tracking-tighter text-white md:text-[20px]">
                Conference.care
              </h3>
              <ul className="mt-5 flex flex-col gap-3.5">
                {solutions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/15">
                      <Check className="size-3 text-white" strokeWidth={2.5} />
                    </span>
                    <span className="text-[15px] leading-snug tracking-tighter text-white/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <div className="mt-6">
                <Link
                  href="/signup"
                  className="inline-flex h-10 items-center justify-center rounded-[6px] bg-white px-6 text-sm font-semibold tracking-[-0.04em] text-[#3A62E0] transition-colors hover:bg-white/90"
                >
                  Get Started Free
                </Link>
              </div>
            </div>

            {/* Light glow effect behind illustration */}
            <div
              className="absolute -bottom-20 -right-10 h-[500px] w-[500px] mix-blend-soft-light md:-bottom-14 md:-right-6 md:h-[400px] md:w-[400px]"
              style={{
                background: "radial-gradient(circle at center, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.15) 35%, transparent 65%)",
              }}
            />
            {/* Network illustration — bottom-right, large, pushed out */}
            <div className="absolute -bottom-[22rem] -right-[18rem] md:-bottom-[18rem] md:-right-[14rem]">
              <NetworkIllustration className="h-[800px] w-[800px] md:h-[640px] md:w-[640px]" />
            </div>
          </div>
          {/* ── iPad CTA card — full width bento bottom ─── */}
          <div
            className="relative isolate overflow-hidden rounded-3xl md:rounded-[20px]"
            style={{
              gridColumn: "1 / -1",
              backgroundImage: "linear-gradient(281.44deg, rgba(227,229,232,0.7) 24.04%, rgba(249,250,250,0.7) 80.08%, rgba(252,252,253,0.7)), linear-gradient(180deg, #FFFFFF 43.56%, #F9FAFA)",
              boxShadow:
                "0 20px 40px 0 rgba(8,81,154,0.10), 0 40px 80px 0 rgba(9,93,177,0.30)",
            }}
          >
            {/* iPad image — absolute right, like Bindplane */}
            <div className="absolute inset-y-0 -right-[30px] aspect-[721/399] h-full sm:max-md:hidden"
              style={{ maskImage: "linear-gradient(to right, transparent 0%, black 15%)", WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 15%)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/ipad-asset.png" alt="" className="h-full w-full object-cover object-right" />
            </div>
            {/* Text left */}
            <div className="relative z-10 flex min-h-[280px] flex-col justify-center py-10 pl-12 pr-8 text-left md:min-h-[240px] md:py-8 md:pl-8 md:pr-6" style={{ maxWidth: "50%" }}>
              <h3 className="text-left text-[28px] font-medium leading-tight tracking-tighter text-[#131722] md:text-[24px]">
                All GPs receive a free iPad
              </h3>
              <p className="mt-3 max-w-[400px] text-left leading-snug tracking-tighter text-[#5C6370]">
                Every GP who joins our platform receives a free latest generation iPad to conduct their case conferences.
              </p>
              <ul className="mt-5 flex flex-col items-start gap-2">
                {["Fully configured and ready to use", "Preloaded with cellular data", "Crisp HD audio and video", "Fully encrypted"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-left">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF]">
                      <Check className="size-3 text-[#4B7CF6]" strokeWidth={2.5} />
                    </span>
                    <span className="text-left text-[15px] leading-snug tracking-tighter text-[#303236]">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 text-left">
                <Button size="lg" asChild>
                  <Link href="/signup">Receive Your Free iPad</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Compare8 }
