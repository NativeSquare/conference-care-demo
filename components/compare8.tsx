"use client"

import { Check, X } from "lucide-react"
import Link from "next/link"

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

/* ── SVG: Calendar conflict + phone ringing (chaos) ────── */
function ChaosAsset({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" fill="none" className={className}>
      <defs>
        <filter id="cp-s1" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#64748b" floodOpacity="0.22" />
        </filter>
        <filter id="cp-s2" x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#64748b" floodOpacity="0.18" />
        </filter>
        <filter id="cp-red" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#ef4444" floodOpacity="0.35" />
        </filter>
        <linearGradient id="cp-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>

      {/* ── Calendar card (back, tilted) ── */}
      <g filter="url(#cp-s2)" transform="rotate(-6, 100, 120)">
        <rect x="20" y="20" width="160" height="170" rx="12" fill="url(#cp-glass)" stroke="#e2e8f0" strokeWidth="1.2" />
        {/* Calendar header */}
        <rect x="20" y="20" width="160" height="32" rx="12" fill="#f8fafc" />
        <rect x="20" y="50" width="160" height="1" fill="#e5e7eb" />
        <text x="100" y="41" textAnchor="middle" fontSize="10" fontWeight="600" fill="#94a3b8">March 2026</text>
        {/* Calendar grid — 7 cols */}
        {["M","T","W","T","F","S","S"].map((d, i) => (
          <text key={d+i} x={38 + i * 20} y="65" textAnchor="middle" fontSize="6" fontWeight="500" fill="#cbd5e1">{d}</text>
        ))}
        {/* Date cells */}
        {[0,1,2,3,4].map((row) =>
          [0,1,2,3,4,5,6].map((col) => {
            const day = row * 7 + col + 1
            if (day > 31) return null
            const isConflict = [5, 12, 13, 19, 26].includes(day)
            return (
              <g key={`d-${day}`}>
                {isConflict && (
                  <rect x={28 + col * 20 - 7} y={72 + row * 18 - 6} width="14" height="14" rx="3" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.6" />
                )}
                <text x={28 + col * 20} y={72 + row * 18 + 4} textAnchor="middle" fontSize="7"
                  fontWeight={isConflict ? "700" : "400"} fill={isConflict ? "#ef4444" : "#94a3b8"}>
                  {day}
                </text>
              </g>
            )
          })
        )}
      </g>

      {/* ── Phone card (front, tilted other way) ── */}
      <g filter="url(#cp-s1)" transform="rotate(8, 175, 140)">
        <rect x="130" y="70" width="90" height="145" rx="14" fill="url(#cp-glass)" stroke="#d1d5db" strokeWidth="1.2" />
        {/* Screen */}
        <rect x="136" y="82" width="78" height="110" rx="4" fill="#f8fafc" />
        {/* Missed call UI */}
        <text x="175" y="100" textAnchor="middle" fontSize="7" fontWeight="600" fill="#94a3b8">Missed Calls</text>
        {/* Call entries */}
        {[
          { name: "Dr. Smith", time: "9:15 AM", y: 112 },
          { name: "Physio Clinic", time: "10:30 AM", y: 128 },
          { name: "Patient J.M.", time: "11:45 AM", y: 144 },
          { name: "Allied Hth", time: "2:00 PM", y: 160 },
        ].map((call) => (
          <g key={call.name}>
            <circle cx="146" cy={call.y} r="4" fill="#fef2f2" stroke="#fca5a5" strokeWidth="0.5" />
            {/* Phone icon (tiny) */}
            <text x="146" y={call.y + 2.5} textAnchor="middle" fontSize="5" fill="#ef4444">✆</text>
            <text x="155" y={call.y + 1} fontSize="6" fontWeight="500" fill="#64748b">{call.name}</text>
            <text x="207" y={call.y + 1} textAnchor="end" fontSize="5" fill="#94a3b8">{call.time}</text>
          </g>
        ))}
        {/* Home indicator */}
        <rect x="160" y="200" width="30" height="3" rx="1.5" fill="#d1d5db" />
      </g>

      {/* ── Red notification badges ── */}
      <g filter="url(#cp-red)">
        <circle cx="212" cy="78" r="10" fill="#ef4444" />
        <text x="212" y="82" textAnchor="middle" fontSize="9" fontWeight="700" fill="white">4</text>
      </g>
      <g filter="url(#cp-red)">
        <circle cx="42" cy="28" r="8" fill="#ef4444" />
        <text x="42" y="31" textAnchor="middle" fontSize="7" fontWeight="700" fill="white">!</text>
      </g>
    </svg>
  )
}

/* ── SVG: iPad with video conference UI (platform) ─────── */
function PlatformDevice({ className }: { className?: string }) {
  const participants = [
    { label: "Dr. Nguyen", role: "GP", x: 28, y: 22, w: 98, h: 64 },
    { label: "Dr. Patel", role: "Spec", x: 130, y: 22, w: 98, h: 64 },
    { label: "S. Williams", role: "Physio", x: 28, y: 90, w: 98, h: 64 },
    { label: "K. Tanaka", role: "Diet", x: 130, y: 90, w: 98, h: 64 },
  ]

  return (
    <svg viewBox="0 0 260 230" fill="none" className={className}>
      <defs>
        <filter id="pd-device" x="-8%" y="-5%" width="116%" height="116%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000" floodOpacity="0.3" />
        </filter>
        <filter id="pd-beam" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="pd-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <clipPath id="pd-clip">
          <rect x="22" y="16" width="212" height="158" rx="10" />
        </clipPath>
      </defs>

      {/* Ambient glow */}
      <ellipse cx="128" cy="95" rx="100" ry="75" fill="white" opacity="0.1" filter="url(#pd-glow)" />

      {/* iPad frame */}
      <g filter="url(#pd-device)">
        <rect x="16" y="10" width="224" height="170" rx="14"
          fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />
        <rect x="22" y="16" width="212" height="158" rx="10"
          fill="rgba(255,255,255,0.06)" />
      </g>

      {/* Video tiles */}
      <g clipPath="url(#pd-clip)">
        {participants.map((p, i) => (
          <g key={p.label}>
            {/* Tile bg */}
            <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="5"
              fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.18)" strokeWidth="0.7" />
            {/* Avatar placeholder */}
            <circle cx={p.x + p.w / 2} cy={p.y + 22} r="12"
              fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
            {/* Head silhouette */}
            <circle cx={p.x + p.w / 2} cy={p.y + 19} r="5" fill="rgba(255,255,255,0.2)" />
            <ellipse cx={p.x + p.w / 2} cy={p.y + 30} rx="8" ry="5" fill="rgba(255,255,255,0.15)" />
            {/* Name */}
            <text x={p.x + 6} y={p.y + p.h - 5} fontSize="6" fontWeight="500" fill="rgba(255,255,255,0.7)">
              {p.label}
            </text>
            {/* Role badge */}
            <rect x={p.x + p.w - 26} y={p.y + p.h - 14} width="22" height="10" rx="3"
              fill="rgba(255,255,255,0.12)" />
            <text x={p.x + p.w - 15} y={p.y + p.h - 7} textAnchor="middle" fontSize="5" fontWeight="600" fill="rgba(255,255,255,0.6)">
              {p.role}
            </text>
            {/* Active speaker border on first */}
            {i === 0 && (
              <rect x={p.x} y={p.y} width={p.w} height={p.h} rx="5"
                fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" />
            )}
          </g>
        ))}

        {/* Status bar at top */}
        <rect x="22" y="16" width="212" height="4" rx="0" fill="rgba(255,255,255,0.06)" />

        {/* Bottom toolbar */}
        <g>
          <rect x="22" y="160" width="212" height="14" fill="rgba(0,0,0,0.08)" />
          {/* Mic */}
          <circle cx="90" cy="167" r="4.5" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <rect x="88.5" y="163.5" width="3" height="4.5" rx="1.5" fill="rgba(255,255,255,0.35)" />
          {/* Camera */}
          <circle cx="108" cy="167" r="4.5" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
          <rect x="105" y="164.5" width="6" height="4" rx="1" fill="rgba(255,255,255,0.35)" />
          {/* Timer */}
          <text x="128" y="169.5" textAnchor="middle" fontSize="5" fontWeight="500" fill="rgba(255,255,255,0.5)">12:34</text>
          {/* End call */}
          <rect x="144" y="163" width="16" height="8" rx="4" fill="rgba(255,100,100,0.5)" />
          <text x="152" y="169" textAnchor="middle" fontSize="5" fontWeight="600" fill="rgba(255,255,255,0.8)">End</text>
          {/* Participants count */}
          <text x="175" y="169.5" textAnchor="middle" fontSize="5" fontWeight="500" fill="rgba(255,255,255,0.4)">4/4</text>
        </g>
      </g>

      {/* Connection beams from device edges */}
      {[
        { ex: 2, ey: 50, label: "Psych" },
        { ex: 0, ey: 130, label: "" },
        { ex: 250, ey: 35, label: "Allied" },
        { ex: 258, ey: 110, label: "" },
        { ex: 128, ey: 218, label: "Patient" },
      ].map((end, i) => (
        <g key={`c-${i}`}>
          <line x1="128" y1="95" x2={end.ex} y2={end.ey}
            stroke="rgba(255,255,255,0.12)" strokeWidth="0.8"
            strokeDasharray="200" strokeDashoffset="200"
            style={{ animation: `draw-line 1s ease-out ${0.6 + i * 0.15}s forwards` }} />
          <circle r="2.5" fill="white" opacity="0" filter="url(#pd-beam)">
            <animateMotion dur={`${2.5 + i * 0.35}s`} repeatCount="indefinite" begin={`${1.2 + i * 0.5}s`}
              path={`M128,95 L${end.ex},${end.ey}`} />
            <animate attributeName="opacity" values="0;0.7;0.7;0"
              dur={`${2.5 + i * 0.35}s`} repeatCount="indefinite" begin={`${1.2 + i * 0.5}s`} />
          </circle>
          {/* Endpoint dot */}
          <circle cx={end.ex} cy={end.ey} r="5"
            fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.7" />
          {end.label && (
            <text x={end.ex} y={end.ey + 12} textAnchor="middle" fontSize="5" fontWeight="500" fill="rgba(255,255,255,0.4)">
              {end.label}
            </text>
          )}
        </g>
      ))}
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
          <div className="relative overflow-hidden rounded-2xl border border-white bg-gradient-to-b from-white from-40% to-[#f8f9fa]/80 pb-36 shadow-[0px_4px_14px_0px_rgba(23,25,28,.08)] md:rounded-xl md:pb-28 sm:pb-24">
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

            {/* Asset — bottom right, cropped */}
            <div className="absolute -bottom-4 -right-2 opacity-70 md:-bottom-2 md:right-0">
              <ChaosAsset className="h-[320px] w-[320px] md:h-[270px] md:w-[270px]" />
            </div>
          </div>

          {/* ── Conference.care card ──────────────────── */}
          <div
            className="relative overflow-hidden rounded-2xl border border-[#3A62E0]/20 pb-36 shadow-[0px_8px_30px_-4px_rgba(59,99,224,0.45),0px_2px_8px_0px_rgba(59,99,224,0.2)] md:rounded-xl md:pb-28 sm:pb-24"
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

            {/* Asset — bottom right, cropped */}
            <div className="absolute -bottom-6 -right-2 opacity-50 md:-bottom-4 md:right-0">
              <PlatformDevice className="h-[340px] w-[340px] md:h-[290px] md:w-[290px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { Compare8 }
