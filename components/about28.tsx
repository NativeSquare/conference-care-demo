"use client"

import { ChevronDown } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

/* ── SVG: Disconnected network (Problem) ──────────────── */
function DisconnectedNetwork({ className }: { className?: string }) {
  const positions = [
    { x: 80, y: 30, label: "GP" },
    { x: 170, y: 60, label: "Spec" },
    { x: 160, y: 150, label: "Physio" },
    { x: 40, y: 150, label: "Diet" },
    { x: 20, y: 70, label: "Psych" },
  ]
  const center = { x: 100, y: 100 }

  return (
    <svg viewBox="0 0 200 200" fill="none" className={className}>
      {/* Broken connections — dashed gray lines */}
      {positions.map((p, i) => (
        <line
          key={`line-${i}`}
          x1={center.x}
          y1={center.y}
          x2={p.x}
          y2={p.y}
          stroke="#d1d5db"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          opacity="0.6"
        />
      ))}
      {/* Patient center — gray with question mark */}
      <circle cx={center.x} cy={center.y} r="18" fill="#f3f4f6" stroke="#d1d5db" strokeWidth="1.5" />
      <text x={center.x} y={center.y + 5} textAnchor="middle" fontSize="14" fontWeight="500" fill="#9ca3af">?</text>
      {/* Practitioner nodes — gray, isolated */}
      {positions.map((p, i) => (
        <g key={`node-${i}`}>
          <circle cx={p.x} cy={p.y} r="14" fill="#f9fafb" stroke="#d1d5db" strokeWidth="1.5" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="7" fontWeight="500" fill="#9ca3af">{p.label}</text>
        </g>
      ))}
      {/* X marks on some connections */}
      <text x="130" y="55" fontSize="12" fill="#ef4444" fontWeight="bold">✕</text>
      <text x="55" y="135" fontSize="12" fill="#ef4444" fontWeight="bold">✕</text>
    </svg>
  )
}

/* ── SVG: Connected network (Solution) — animated ─────── */
function ConnectedNetwork({ className }: { className?: string }) {
  const positions = [
    { x: 80, y: 30, label: "GP" },
    { x: 170, y: 60, label: "Spec" },
    { x: 160, y: 150, label: "Physio" },
    { x: 40, y: 150, label: "Diet" },
    { x: 20, y: 70, label: "Psych" },
  ]
  const center = { x: 100, y: 100 }

  return (
    <svg viewBox="0 0 200 200" fill="none" className={className}>
      {/* Peer-to-peer connections — light blue */}
      {positions.map((p, i) => {
        const next = positions[(i + 1) % positions.length]
        return (
          <line
            key={`peer-${i}`}
            x1={p.x}
            y1={p.y}
            x2={next.x}
            y2={next.y}
            stroke="#D0E8FA"
            strokeWidth="1"
            opacity="0.5"
          />
        )
      })}
      {/* Hub connections — solid blue lines to center */}
      {positions.map((p, i) => (
        <line
          key={`line-${i}`}
          x1={center.x}
          y1={center.y}
          x2={p.x}
          y2={p.y}
          stroke="#4B7CF6"
          strokeWidth="1.5"
          strokeDasharray="100"
          strokeDashoffset="100"
          style={{
            animation: `draw-line 0.8s ease-out ${0.2 + i * 0.15}s forwards`,
          }}
        />
      ))}
      {/* Glow behind center */}
      <circle cx={center.x} cy={center.y} r="28" fill="#4B7CF6" opacity="0.06" />
      {/* Patient center — blue with check */}
      <circle cx={center.x} cy={center.y} r="18" fill="#EFF6FF" stroke="#4B7CF6" strokeWidth="1.5" />
      <text x={center.x} y={center.y + 5} textAnchor="middle" fontSize="13" fill="#4B7CF6">✓</text>
      {/* Practitioner nodes — active blue */}
      {positions.map((p, i) => (
        <g key={`node-${i}`}>
          <circle cx={p.x} cy={p.y} r="14" fill="#EFF6FF" stroke="#4B7CF6" strokeWidth="1.5" />
          <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="7" fontWeight="500" fill="#4B7CF6">{p.label}</text>
        </g>
      ))}
    </svg>
  )
}

/* ── Main component ───────────────────────────────────── */
interface About28Props {
  className?: string
}

const About28 = ({ className }: About28Props) => {
  return (
    <section className={cn("bg-white py-28 md:py-20 sm:py-14", className)}>
      <div className="container mx-auto max-w-7xl">
        {/* Problem / Solution split */}
        <div className="grid gap-20 lg:grid-cols-2 lg:gap-16 md:gap-14">
          {/* ── The Problem ──────────────────────────── */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
                The challenge
              </span>
              <h2 className="text-[36px] font-medium leading-[1.1] tracking-tighter text-[#131722] md:text-[28px] sm:text-[24px]">
                Healthcare is fragmented
              </h2>
            </div>

            {/* Network diagram */}
            <div className="flex justify-center">
              <DisconnectedNetwork className="h-48 w-48 sm:h-40 sm:w-40" />
            </div>

            {/* Stat blocks */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-5 sm:p-4">
                <span className="text-[40px] font-medium leading-none tracking-tighter text-[#131722] sm:text-[32px]">
                  1 in 5
                </span>
                <p className="text-sm leading-snug tracking-tighter text-[#5C6370]">
                  Australians see 3+ providers for the same condition
                </p>
              </div>
              <div className="flex flex-col gap-2 rounded-xl border border-[#e5e7eb] bg-[#fafafa] p-5 sm:p-4">
                <span className="text-[40px] font-medium leading-none tracking-tighter text-[#131722] sm:text-[32px]">
                  1 in 6
                </span>
                <p className="text-sm leading-snug tracking-tighter text-[#5C6370]">
                  experience issues from poor provider communication
                </p>
              </div>
            </div>
          </div>

          {/* ── Our Solution ─────────────────────────── */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="text-base font-medium leading-none tracking-tighter text-[#4B7CF6] sm:text-sm">
                Our solution
              </span>
              <h2 className="text-[36px] font-medium leading-[1.1] tracking-tighter text-[#131722] md:text-[28px] sm:text-[24px]">
                Care works best when providers collaborate
              </h2>
            </div>

            {/* Network diagram */}
            <div className="flex justify-center">
              <ConnectedNetwork className="h-48 w-48 sm:h-40 sm:w-40" />
            </div>

            {/* Feature list */}
            <p className="max-w-lg text-base leading-relaxed tracking-tighter text-[#5C6370]">
              Conference.care connects GPs, specialists, and allied health
              clinicians through Medicare-funded case conferences — in real
              time, with the patient at the center.
            </p>

            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/why-case-conferencing/providers">
                  Why Case Conferencing?
                </Link>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="lg" variant="outline">
                    Explore our platform
                    <ChevronDown className="ml-2 size-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem asChild>
                    <Link href="/platform/gps">For GPs</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/platform/specialists">For Specialists</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/platform/allied-health">For Allied Health</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/platform/practice-owners">For Practice Owners</Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export { About28 }
