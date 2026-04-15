import Link from "next/link"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface JoinUsSectionProps {
  className?: string
}

function JoinUsSection({ className }: JoinUsSectionProps) {
  return (
    <section className={cn("py-16 md:py-24", className)}>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Join us in transforming healthcare in Australia.
        </h2>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          We&apos;re always looking for passionate people who believe in better
          healthcare through collaboration. Our team works across disciplines to
          design solutions that connect practitioners, streamline communication,
          and improve patient care. If you&apos;re driven by making healthcare
          smarter and more connected, we&apos;d love to hear from you.
        </p>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

export { JoinUsSection }
