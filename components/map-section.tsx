import { cn } from "@/lib/utils"

interface MapSectionProps {
  className?: string
}

const cities = [
  { name: "Sydney", x: 83, y: 62 },
  { name: "Melbourne", x: 78, y: 74 },
  { name: "Brisbane", x: 87, y: 46 },
  { name: "Perth", x: 22, y: 60 },
  { name: "Adelaide", x: 63, y: 66 },
]

function MapSection({ className }: MapSectionProps) {
  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Where we&apos;re active
        </h2>

        <div className="relative mx-auto max-w-lg">
          <svg
            viewBox="0 0 100 100"
            className="w-full"
            aria-label="Map of Australia showing active cities"
            role="img"
          >
            {/* Simplified Australia outline */}
            <path
              d="M20,45 Q18,40 22,35 Q28,28 35,26 Q40,25 45,27 Q50,25 55,24 Q62,23 68,25 Q75,27 80,30 Q85,33 88,38 Q90,42 89,47 Q88,52 86,55 Q84,58 82,60 Q80,63 78,65 Q76,68 73,72 Q70,76 66,78 Q62,80 58,79 Q54,78 50,76 Q46,74 42,73 Q38,72 34,73 Q30,75 26,74 Q22,73 20,70 Q18,66 17,62 Q16,58 17,54 Q18,50 20,45 Z"
              className="fill-primary/10 stroke-primary/30"
              strokeWidth="0.5"
            />
            {/* Tasmania */}
            <path
              d="M76,82 Q78,80 80,81 Q82,83 80,85 Q78,86 76,85 Q75,84 76,82 Z"
              className="fill-primary/10 stroke-primary/30"
              strokeWidth="0.5"
            />

            {/* City dots */}
            {cities.map((city) => (
              <g key={city.name}>
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="2"
                  className="fill-primary"
                />
                <circle
                  cx={city.x}
                  cy={city.y}
                  r="3.5"
                  className="fill-primary/20"
                />
                <text
                  x={city.x}
                  y={city.y - 4}
                  textAnchor="middle"
                  className="fill-foreground text-[3px] font-medium"
                >
                  {city.name}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  )
}

export { MapSection }
