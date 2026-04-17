"use client"

import Link from "next/link"
import { Check } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface IpadSectionProps {
  audienceLabel: string
  className?: string
}

const features = [
  "Fully configured and ready to use",
  "Preloaded with cellular data",
  "Crisp HD audio and video",
  "Fully encrypted",
]

/* ── iPad SVG asset (frosted glass, layered shadows) ───── */
function IpadAsset({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 420" fill="none" className={className}>
      <defs>
        {/* Multi-layer shadow like Bindplane banner */}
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

      {/* iPad body */}
      <g filter="url(#ipad-shadow)">
        {/* Outer shell */}
        <rect x="40" y="20" width="240" height="380" rx="24"
          fill="url(#ipad-body)" stroke="#d1d5db" strokeWidth="1" />
        {/* Bezel highlight */}
        <rect x="42" y="22" width="236" height="376" rx="23"
          fill="none" stroke="white" strokeWidth="0.5" opacity="0.6" />

        {/* Screen */}
        <rect x="52" y="40" width="216" height="340" rx="4"
          fill="url(#ipad-screen)" />

        {/* ── App UI inside screen ── */}
        {/* Status bar */}
        <rect x="52" y="40" width="216" height="16" fill="#f8fafc" />
        <text x="160" y="51" textAnchor="middle" fontSize="6" fontWeight="500" fill="#94a3b8">9:41</text>
        <circle cx="248" cy="48" r="3" fill="none" stroke="#94a3b8" strokeWidth="0.8" />
        <rect x="252" y="46" width="10" height="4" rx="1" fill="none" stroke="#94a3b8" strokeWidth="0.8" />

        {/* App header bar — blue gradient */}
        <rect x="52" y="56" width="216" height="36" fill="url(#ipad-header)" />
        {/* Logo in header */}
        <circle cx="72" cy="74" r="8" fill="rgba(255,255,255,0.2)" />
        <text x="72" y="77" textAnchor="middle" fontSize="6" fontWeight="700" fill="white">C</text>
        <text x="86" y="77" fontSize="7" fontWeight="600" fill="white">conference.care</text>

        {/* Video call grid — 2x2 */}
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
              <rect x={tile.x} y={tile.y} width={tile.w} height={tile.h}
                rx="6" fill={colors[i]} stroke="#e5e7eb" strokeWidth="0.5" />
              {/* Avatar */}
              <circle cx={tile.x + tile.w / 2} cy={tile.y + 26} r="14"
                fill="white" stroke="#d1d5db" strokeWidth="0.8" />
              <circle cx={tile.x + tile.w / 2} cy={tile.y + 23} r="5" fill="#cbd5e1" />
              <ellipse cx={tile.x + tile.w / 2} cy={tile.y + 33} rx="8" ry="5" fill="#cbd5e1" />
              {/* Name + role */}
              <text x={tile.x + tile.w / 2} y={tile.y + tile.h - 16}
                textAnchor="middle" fontSize="6" fontWeight="600" fill="#374151">{names[i]}</text>
              <text x={tile.x + tile.w / 2} y={tile.y + tile.h - 7}
                textAnchor="middle" fontSize="5" fill="#94a3b8">{roles[i]}</text>
              {/* Active speaker ring on first */}
              {i === 0 && (
                <rect x={tile.x} y={tile.y} width={tile.w} height={tile.h}
                  rx="6" fill="none" stroke="#4B7CF6" strokeWidth="2" />
              )}
            </g>
          )
        })}

        {/* Call controls bar */}
        <rect x="52" y="252" width="216" height="32" rx="0" fill="#f8fafc" />
        <rect x="52" y="252" width="216" height="1" fill="#e5e7eb" />
        {/* Mic button */}
        <circle cx="110" cy="268" r="10" fill="white" stroke="#e5e7eb" strokeWidth="0.8" />
        <rect x="108" y="262" width="4" height="7" rx="2" fill="#374151" />
        {/* Camera button */}
        <circle cx="140" cy="268" r="10" fill="white" stroke="#e5e7eb" strokeWidth="0.8" />
        <rect x="135" y="264" width="10" height="7" rx="1.5" fill="#374151" />
        {/* End call */}
        <rect x="160" y="259" width="28" height="18" rx="9" fill="#ef4444" />
        <text x="174" y="271" textAnchor="middle" fontSize="7" fontWeight="600" fill="white">End</text>
        {/* Timer */}
        <text x="210" y="271" textAnchor="middle" fontSize="7" fontWeight="500" fill="#94a3b8">12:34</text>

        {/* Bottom section — Medicare billing info */}
        <rect x="52" y="288" width="216" height="88" fill="white" />
        <rect x="62" y="296" width="100" height="8" rx="2" fill="#EFF6FF" />
        <text x="68" y="302" fontSize="5" fontWeight="600" fill="#4B7CF6">Medicare Item 735</text>
        <rect x="62" y="312" width="190" height="5" rx="2.5" fill="#f1f5f9" />
        <rect x="62" y="322" width="160" height="5" rx="2.5" fill="#f1f5f9" />
        <rect x="62" y="332" width="140" height="5" rx="2.5" fill="#f1f5f9" />
        {/* Compliance badge */}
        <rect x="62" y="348" width="72" height="18" rx="9" fill="#F0FDF4" stroke="#86efac" strokeWidth="0.5" />
        <text x="98" y="360" textAnchor="middle" fontSize="6" fontWeight="600" fill="#16a34a">✓ Compliant</text>
      </g>

      {/* Camera dot */}
      <circle cx="160" cy="30" r="2.5" fill="#d1d5db" />
    </svg>
  )
}

export function IpadSection({ audienceLabel, className }: IpadSectionProps) {
  const label = audienceLabel || "GPs"

  return (
    <section className={cn("bg-white py-24 md:py-20", className)}>
      <div className="container mx-auto max-w-7xl">
        <div
          className="relative isolate grid grid-cols-1 overflow-hidden rounded-3xl md:rounded-[20px] sm:rounded-2xl lg:grid-cols-12"
          style={{
            background: "linear-gradient(180deg, #ffffff 0%, #f6f7f9 40%, #eef0f4 100%)",
            boxShadow:
              "0px 0px 0px 1px rgba(75,124,246,0.04), 0px 1px 3px rgba(75,124,246,0.06), 0px 6px 16px -2px rgba(75,124,246,0.08), 0px 16px 36px -4px rgba(75,124,246,0.1), 0px 40px 80px -8px rgba(75,124,246,0.1)",
          }}
        >
          {/* Text content — left */}
          <div className="relative z-10 flex flex-col justify-center py-14 pl-16 pr-8 lg:col-span-7 md:py-10 md:pl-10 md:pr-6 sm:px-6 sm:py-8 sm:text-center">
            <h2 className="text-[40px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[36px] md:text-[28px] sm:text-[24px]">
              All {label} receive a free iPad
            </h2>
            <p className="mt-5 max-w-[440px] text-[17px] leading-snug tracking-tighter text-[#5C6370] md:text-[15px] sm:mx-auto sm:max-w-[340px]">
              Every GP who joins our platform receives a free latest generation
              iPad to conduct their case conferences.
            </p>

            {/* Feature checklist */}
            <ul className="mt-6 flex flex-col gap-2.5 sm:items-center">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF]">
                    <Check className="size-3 text-[#4B7CF6]" strokeWidth={2.5} />
                  </span>
                  <span className="text-[15px] leading-snug tracking-tighter text-[#303236]">{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button size="lg" asChild>
                <Link href="/signup">Receive Your Free iPad</Link>
              </Button>
            </div>
          </div>

          {/* iPad asset — right side, absolute positioned */}
          <div className="relative hidden lg:col-span-5 lg:block">
            <div className="absolute inset-y-0 -right-4 flex items-center">
              <IpadAsset className="h-[380px] w-auto" />
            </div>
          </div>

          {/* Mobile: iPad below text */}
          <div className="flex justify-center pb-8 lg:hidden">
            <IpadAsset className="h-[320px] w-auto sm:h-[280px]" />
          </div>
        </div>
      </div>
    </section>
  )
}
