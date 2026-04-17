import { cn } from "@/lib/utils"

interface FreeBannerProps {
  className?: string
}

function FreeBanner({ className }: FreeBannerProps) {
  return (
    <section
      className={cn("py-12 md:py-16", className)}
      style={{
        background: "radial-gradient(84.32% 100% at 49.77% 0%, #5B8AF7 46.14%, #3A62E0 100%)",
      }}
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-2xl font-bold tracking-tighter text-white md:text-4xl">
          COMPLETELY FREE FOR GPs AND SPECIALISTS
        </p>
      </div>
    </section>
  )
}

export { FreeBanner }
