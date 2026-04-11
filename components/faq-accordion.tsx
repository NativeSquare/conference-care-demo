"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export interface FaqAccordionProps {
  items: { question: string; answer: string }[]
  heading?: string
  allowMultiple?: boolean
}

function stripHtml(str: string): string {
  return str.replace(/<[^>]*>/g, "")
}

export function FaqAccordion({
  items,
  heading,
  allowMultiple = false,
}: FaqAccordionProps) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: stripHtml(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripHtml(item.answer),
      },
    })),
  }

  const accordionProps = allowMultiple
    ? { type: "multiple" as const }
    : { type: "single" as const, collapsible: true }

  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      {heading ? (
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">
          {heading}
        </h2>
      ) : null}

      <Accordion {...accordionProps}>
        {items.map((item, index) => (
          <AccordionItem key={`faq-${index}`} value={`faq-${index}`}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>
              {item.answer.includes("\n") ? (
                item.answer
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph, i) => (
                    <p key={i} className="text-muted-foreground">
                      {paragraph}
                    </p>
                  ))
              ) : (
                <p className="text-muted-foreground">{item.answer}</p>
              )}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  )
}
