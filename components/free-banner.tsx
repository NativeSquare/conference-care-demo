import { cn } from "@/lib/utils"

interface FreeBannerProps {
  className?: string
}

function FreeBanner({ className }: FreeBannerProps) {
  return (
    <section className={cn("bg-primary py-12 md:py-16", className)}>
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-2xl font-bold tracking-tight text-primary-foreground md:text-4xl">
          COMPLETELY FREE FOR GPs AND SPECIALISTS
        </p>
      </div>
    </section>
  )
}

export { FreeBanner }
