import { cn } from "@/lib/utils"

export interface SectionHeadingProps {
  heading: string
  subtext?: string
  alignment?: "center" | "left"
}

export function SectionHeading({
  heading,
  subtext,
  alignment = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-8 md:mb-12",
        alignment === "center" ? "text-center" : "text-left"
      )}
    >
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
        {heading}
      </h2>
      {subtext && (
        <p className="mt-3 text-base text-muted-foreground md:text-lg">
          {subtext}
        </p>
      )}
    </div>
  )
}
