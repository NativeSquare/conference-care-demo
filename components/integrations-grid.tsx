"use client"

import { cn } from "@/lib/utils"

export interface IntegrationsGridProps {
  heading: string
  subtext: string
  logos: { src: string; alt: string }[]
  className?: string
}

const PMS_LABELS = [
  "BP Premier",
  "MedicalDirector",
  "Helix",
  "Zedmed",
  "Pracsoft",
]

/* ── Layout constants ── */
const SVG_W = 800
const SVG_H = 520

// PMS nodes: evenly distributed arc at top (circular)
const PMS_R = 45 // radius of PMS circles
const PMS_Y = 70

// Center node (circular)
const CENTER_X = SVG_W / 2
const CENTER_Y = 400
const CENTER_R = 55

function pmsX(i: number, total: number) {
  const spacing = (SVG_W - 100) / (total - 1)
  return 50 + i * spacing
}

export function IntegrationsGrid({
  heading,
  subtext,
  logos,
  className,
}: IntegrationsGridProps) {
  const nodes = PMS_LABELS.map((label, i) => ({
    label,
    cx: pmsX(i, PMS_LABELS.length),
    cy: PMS_Y,
  }))

  return (
    <section
      role="region"
      aria-label={heading}
      className={cn("bg-[#f7f7f7] py-16 md:py-24", className)}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* ── Header ── */}
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#4B7CF6]">
            Seamless Integrations
          </p>
          <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tighter text-[#131722] md:text-[44px] md:leading-[1.1]">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#5C6370] md:text-lg">
            {subtext}
          </p>
        </div>

        {/* ── SVG Network ── */}
        <div className="flex justify-center">
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full max-w-[800px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
          >
            <defs>
              {/* ── Glass node shadow (neutral) ── */}
              <filter
                id="glass-shadow"
                x="-30%"
                y="-30%"
                width="160%"
                height="160%"
              >
                <feDropShadow
                  dx="0"
                  dy="2"
                  stdDeviation="4"
                  floodColor="#94a3b8"
                  floodOpacity="0.15"
                />
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="16"
                  floodColor="#94a3b8"
                  floodOpacity="0.1"
                />
                <feDropShadow
                  dx="0"
                  dy="20"
                  stdDeviation="40"
                  floodColor="#94a3b8"
                  floodOpacity="0.08"
                />
              </filter>

              {/* ── Center node shadow (blue glow) ── */}
              <filter
                id="center-shadow"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feDropShadow
                  dx="0"
                  dy="2"
                  stdDeviation="6"
                  floodColor="#4B7CF6"
                  floodOpacity="0.2"
                />
                <feDropShadow
                  dx="0"
                  dy="8"
                  stdDeviation="20"
                  floodColor="#4B7CF6"
                  floodOpacity="0.15"
                />
                <feDropShadow
                  dx="0"
                  dy="16"
                  stdDeviation="48"
                  floodColor="#4B7CF6"
                  floodOpacity="0.12"
                />
              </filter>

              {/* ── Glass fill gradient ── */}
              <linearGradient
                id="glass-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>

              {/* ── Center fill gradient ── */}
              <linearGradient
                id="center-fill"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#EFF6FF" />
              </linearGradient>

              {/* ── Beam glow filter ── */}
              <filter id="beam-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* ── Dot glow filter ── */}
              <filter id="dot-glow" x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              {/* ── Beam gradients (one per line) ── */}
              {nodes.map((node, i) => (
                <linearGradient
                  key={`beam-grad-${i}`}
                  id={`beam-grad-${i}`}
                  x1={node.cx}
                  y1={node.cy + PMS_R}
                  x2={CENTER_X}
                  y2={CENTER_Y - CENTER_R}
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#4B7CF6" stopOpacity="0.08" />
                  <stop offset="40%" stopColor="#4B7CF6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#4B7CF6" stopOpacity="0.5" />
                </linearGradient>
              ))}

              {/* ── Center glow radial ── */}
              <radialGradient
                id="center-glow"
                cx="50%"
                cy="50%"
                r="50%"
              >
                <stop offset="0%" stopColor="#4B7CF6" stopOpacity="0.12" />
                <stop offset="60%" stopColor="#4B7CF6" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#4B7CF6" stopOpacity="0" />
              </radialGradient>

              {/* ── Badge radial gradient (PMS nodes) ── */}
              <radialGradient id="badge-fill" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f0f2f5" />
              </radialGradient>

              {/* ── Badge radial gradient (center node, blue-tinted) ── */}
              <radialGradient id="badge-fill-blue" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#EFF6FF" />
              </radialGradient>

              {/* ── Inner shadow filter (PMS nodes) ── */}
              <filter id="inner-shadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
                <feOffset dx="0" dy="1" result="offsetBlur" />
                <feComposite in="offsetBlur" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="innerShadow" />
                <feFlood floodColor="#94a3b8" floodOpacity="0.2" result="color" />
                <feComposite in="color" in2="innerShadow" operator="in" result="shadow" />
                <feMerge>
                  <feMergeNode in="SourceGraphic" />
                  <feMergeNode in="shadow" />
                </feMerge>
              </filter>

              {/* ── Inner shadow filter (center node, blue) ── */}
              <filter id="inner-shadow-blue" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
                <feOffset dx="0" dy="1" result="offsetBlur" />
                <feComposite in="offsetBlur" in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="innerShadow" />
                <feFlood floodColor="#4B7CF6" floodOpacity="0.15" result="color" />
                <feComposite in="color" in2="innerShadow" operator="in" result="shadow" />
                <feMerge>
                  <feMergeNode in="SourceGraphic" />
                  <feMergeNode in="shadow" />
                </feMerge>
              </filter>
            </defs>

            {/* ── Concentric glow rings around center ── */}
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="120"
              fill="url(#center-glow)"
            />
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="90"
              fill="none"
              stroke="#4B7CF6"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r="120"
              fill="none"
              stroke="#4B7CF6"
              strokeOpacity="0.04"
              strokeWidth="1"
            />

            {/* ── Beam lines ── */}
            {nodes.map((node, i) => {
              const x1 = node.cx
              const y1 = node.cy + PMS_R + 4
              const x2 = CENTER_X
              const y2 = CENTER_Y - CENTER_R - 4

              // Cubic bezier control points for a nice curve
              const cpY = (y1 + y2) / 2
              const pathD = `M ${x1} ${y1} C ${x1} ${cpY}, ${x2} ${cpY}, ${x2} ${y2}`

              const duration = 2.5 + i * 0.15
              const begin = i * 0.5

              return (
                <g key={`beam-${i}`}>
                  {/* The beam line */}
                  <path
                    d={pathD}
                    stroke={`url(#beam-grad-${i})`}
                    strokeWidth="1.5"
                    fill="none"
                    filter="url(#beam-glow)"
                    strokeDasharray="6 4"
                    opacity="0.7"
                  />

                  {/* Animated dot traveling along beam */}
                  <circle r="3.5" fill="#4B7CF6" filter="url(#dot-glow)">
                    <animateMotion
                      dur={`${duration}s`}
                      begin={`${begin}s`}
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyPoints="0;1"
                      keyTimes="0;1"
                      keySplines="0.33 1 0.68 1"
                      path={pathD}
                    />
                  </circle>

                  {/* Second dot, offset */}
                  <circle r="2" fill="#4B7CF6" opacity="0.6" filter="url(#dot-glow)">
                    <animateMotion
                      dur={`${duration + 0.8}s`}
                      begin={`${begin + 1.2}s`}
                      repeatCount="indefinite"
                      calcMode="spline"
                      keyPoints="0;1"
                      keyTimes="0;1"
                      keySplines="0.33 1 0.68 1"
                      path={pathD}
                    />
                  </circle>
                </g>
              )
            })}

            {/* ── PMS Logo Nodes (badge / medal style) ── */}
            {nodes.map((node, i) => {
              const topArcR = PMS_R - 4
              const arcStartX = node.cx - topArcR * Math.sin(Math.PI / 5)
              const arcStartY = node.cy - topArcR * Math.cos(Math.PI / 5)
              const arcEndX = node.cx + topArcR * Math.sin(Math.PI / 5)
              const arcEndY = arcStartY
              return (
                <g key={`node-${i}`} filter="url(#glass-shadow)">
                  {/* Outer thin ring */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={PMS_R + 6}
                    fill="none"
                    stroke="#e0e0e0"
                    strokeWidth="0.8"
                  />
                  {/* Main circle with inner shadow */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={PMS_R}
                    fill="url(#badge-fill)"
                    filter="url(#inner-shadow)"
                  />
                  {/* Border */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={PMS_R}
                    fill="none"
                    stroke="#d8dbe0"
                    strokeWidth="1"
                  />
                  {/* Inner highlight ring (glass edge) */}
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r={PMS_R - 1}
                    fill="none"
                    stroke="white"
                    strokeOpacity="0.4"
                    strokeWidth="0.5"
                  />
                  {/* Top highlight arc (3D reflection) */}
                  <path
                    d={`M ${arcStartX} ${arcStartY} A ${topArcR} ${topArcR} 0 0 1 ${arcEndX} ${arcEndY}`}
                    fill="none"
                    stroke="white"
                    strokeOpacity="0.6"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  {/* Label */}
                  <text
                    x={node.cx}
                    y={node.cy + 1}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#131722"
                    fontSize="10"
                    fontWeight="500"
                    fontFamily="var(--font-sans), system-ui, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}

            {/* ── Center Node (conference.care) — badge style, blue-tinted ── */}
            <g filter="url(#center-shadow)">
              {/* Outer thin ring (blue-tinted) */}
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r={CENTER_R + 6}
                fill="none"
                stroke="#A8CEFF"
                strokeWidth="0.8"
              />
              {/* Main circle with inner shadow */}
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r={CENTER_R}
                fill="url(#badge-fill-blue)"
                filter="url(#inner-shadow-blue)"
              />
              {/* Border (blue-tinted) */}
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r={CENTER_R}
                fill="none"
                stroke="#B8D4F0"
                strokeWidth="1"
              />
              {/* Inner highlight ring (glass edge) */}
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r={CENTER_R - 1}
                fill="none"
                stroke="white"
                strokeOpacity="0.4"
                strokeWidth="0.5"
              />
              {/* Top highlight arc (3D reflection) */}
              {(() => {
                const topArcR = CENTER_R - 4
                const arcStartX = CENTER_X - topArcR * Math.sin(Math.PI / 5)
                const arcStartY = CENTER_Y - topArcR * Math.cos(Math.PI / 5)
                const arcEndX = CENTER_X + topArcR * Math.sin(Math.PI / 5)
                const arcEndY = arcStartY
                return (
                  <path
                    d={`M ${arcStartX} ${arcStartY} A ${topArcR} ${topArcR} 0 0 1 ${arcEndX} ${arcEndY}`}
                    fill="none"
                    stroke="white"
                    strokeOpacity="0.6"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                )
              })()}
              {/* Logo icon */}
              <image
                href="/logo-icon.svg"
                x={CENTER_X - 14}
                y={CENTER_Y - 14}
                width="28"
                height="28"
                style={{ filter: "brightness(0)" }}
              />
              {/* Label below logo */}
              <text
                x={CENTER_X}
                y={CENTER_Y + CENTER_R + 20}
                textAnchor="middle"
                fill="#5C6370"
                fontSize="12"
                fontWeight="500"
                fontFamily="var(--font-sans), system-ui, sans-serif"
              >
                conference.care
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}
