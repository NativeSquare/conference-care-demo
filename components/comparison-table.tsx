import { CheckCircle, XCircle } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ComparisonTableRow {
  feature: string
  standard: string
  conferencecare: string
}

export interface ComparisonTableProps {
  rows: ComparisonTableRow[]
  heading?: string
  subtext?: string
  tag?: string
  className?: string
}

export function ComparisonTable({
  rows,
  heading,
  subtext,
  tag,
  className,
}: ComparisonTableProps) {
  if (rows.length === 0) {
    return null
  }

  return (
    <section
      role="region"
      aria-label={heading ?? "Comparison table"}
      className={cn("py-16 md:py-24", className)}
    >
      <div className="mx-auto max-w-4xl px-4 md:px-6">
        {heading && (
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              {heading}
            </h2>
            {subtext && (
              <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
                {subtext}
              </p>
            )}
          </div>
        )}

        {/* Desktop table (md+) */}
        <div className="hidden overflow-hidden rounded-lg border border-border md:block">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="bg-muted/50 p-4 text-left text-sm font-semibold uppercase tracking-wider text-muted-foreground md:p-5">
                    <span className="flex items-center gap-2">
                      <XCircle
                        aria-hidden="true"
                        className="size-5 text-destructive"
                      />
                      Standard
                    </span>
                  </th>
                  <th className="bg-primary/5 p-4 text-left text-sm font-semibold uppercase tracking-wider text-foreground md:p-5">
                    <span className="flex items-center gap-2">
                      <CheckCircle
                        aria-hidden="true"
                        className="size-5 text-primary"
                      />
                      Conference.care
                      {tag && (
                        <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium normal-case tracking-normal text-primary">
                          {tag}
                        </span>
                      )}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr
                    key={row.feature}
                    className={cn(
                      index !== rows.length - 1 && "border-b border-border"
                    )}
                  >
                    <td className="bg-muted/50 p-4 text-muted-foreground md:p-5">
                      <span className="flex items-start gap-3">
                        <XCircle
                          aria-hidden="true"
                          className="mt-0.5 size-5 shrink-0 text-destructive"
                        />
                        {row.standard}
                      </span>
                    </td>
                    <td className="bg-primary/5 p-4 font-medium text-foreground md:p-5">
                      <span className="flex items-start gap-3">
                        <CheckCircle
                          aria-hidden="true"
                          className="mt-0.5 size-5 shrink-0 text-primary"
                        />
                        {row.conferencecare}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile stacked cards (< md) */}
        <div className="space-y-4 md:hidden">
          {rows.map((row) => (
            <div
              key={row.feature}
              className="overflow-hidden rounded-lg border border-border"
            >
              <div className="flex items-start gap-3 bg-muted/50 p-4">
                <XCircle
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-destructive"
                />
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Standard
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {row.standard}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-primary/5 p-4">
                <CheckCircle
                  aria-hidden="true"
                  className="mt-0.5 size-5 shrink-0 text-primary"
                />
                <div>
                  <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
                    Conference.care
                    {tag && (
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium normal-case tracking-normal text-primary">
                        {tag}
                      </span>
                    )}
                  </p>
                  <p className="text-sm font-medium text-foreground">
                    {row.conferencecare}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
