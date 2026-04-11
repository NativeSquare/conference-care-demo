export interface FreeBadgeProps {
  heading: string
  subtext: string
}

export function FreeBadge({ heading, subtext }: FreeBadgeProps) {
  return (
    <section
      role="region"
      aria-label={heading}
      className="bg-primary py-12 text-primary-foreground md:py-16"
    >
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <h2 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
          {heading}
        </h2>
        <p className="mt-3 text-base text-primary-foreground/80 md:text-lg">
          {subtext}
        </p>
      </div>
    </section>
  )
}
