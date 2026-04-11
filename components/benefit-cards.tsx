import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

const colsMap = {
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
} as const

export interface BenefitCard {
  icon: LucideIcon
  title: string
  description: string
}

export interface BenefitCardsProps {
  cards: BenefitCard[]
  columns?: 2 | 3 | 4
}

export function BenefitCards({ cards, columns = 3 }: BenefitCardsProps) {
  if (cards.length === 0) return null

  return (
    <section role="region" aria-label="Benefits" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div
          className={cn(
            "grid grid-cols-1 sm:grid-cols-2",
            colsMap[columns],
            "gap-4 md:gap-6"
          )}
        >
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <Card key={card.title}>
                <CardHeader>
                  <Icon
                    size={24}
                    className="text-primary"
                    aria-hidden="true"
                  />
                  <CardTitle>{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
