import Link from "next/link"

import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AUDIENCE_ROUTES } from "@/lib/data/audience-routes"

export function AudienceRouterSection() {
  return (
    <section aria-label="Audience router" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          heading="I am a..."
          subtext="Find the right page for you"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {AUDIENCE_ROUTES.map((route) => (
            <Link key={route.slug} href={route.href} className="group">
              <Card className="h-full transition-all duration-200 hover:shadow-lg hover:border-primary/40 group-focus-visible:ring-2 group-focus-visible:ring-ring">
                <CardHeader className="items-center text-center">
                  <route.icon className="h-10 w-10 text-primary mb-2" />
                  <CardTitle className="text-lg">{route.label}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-sm text-muted-foreground">
                    {route.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
