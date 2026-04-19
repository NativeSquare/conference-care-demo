"use client"

import Link from "next/link"
import { Accordion as AccordionPrimitive } from "radix-ui"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "What is a case conference?",
    answer:
      "A case conference is a Medicare-rebated consultation where a GP and at least two other health professionals (specialists or allied health) coordinate care for a patient with complex needs — agreeing on a shared plan and next steps.",
  },
  {
    question: "Is Conference.care free to use?",
    answer:
      "Yes! Conference.care is completely free for GPs and specialists — there are no fees at all.",
  },
  {
    question: "How do I bill a case conference?",
    answer:
      "Billing is straightforward. After your conference, Conference.care tells you the correct item number to use, and submit your claim as usual through your own practice management system.",
  },
  {
    question: "Does Conference.care store patient data?",
    answer:
      "No. Clinical information is shared verbally or via screen share. Calls are never recorded or transcribed, so this information is not saved.",
  },
  {
    question: "Can I conduct conferences from home?",
    answer:
      "Yes. You can securely host conferences from anywhere in Australia.",
  },
  {
    question: "Do I need to install software?",
    answer:
      "No. Conference.care runs in any web browser.",
  },
  {
    question: "Are there specialists in my area?",
    answer:
      "We have clinicians across all Australian states and territories. If your area has fewer specialists, our team will proactively contact local clinicians upon your signup.",
  },
]

interface Faq7Props {
  className?: string
}

function FaqCard({ question, answer, value }: { question: string; answer: string; value: string }) {
  return (
    <AccordionPrimitive.Item
      value={value}
      className="h-fit w-full overflow-hidden rounded-lg border border-[#e4eaf5] bg-white shadow-[0_1px_2px_rgba(58,98,224,0.04),0_4px_12px_rgba(58,98,224,0.06)]"
    >
      <AccordionPrimitive.Header className="flex">
        <AccordionPrimitive.Trigger
          className={cn(
            "group relative flex w-full items-center justify-between px-6 py-5 text-left outline-none transition-colors sm:px-4 sm:py-4",
          )}
        >
          <span className="mr-6 text-left text-[17px] font-medium leading-snug tracking-tight text-foreground sm:text-base">
            {question}
          </span>
          {/* +/× toggle: horizontal stays; vertical rotates 90° on open */}
          <span className="relative size-3 shrink-0 text-[#3A62E0]">
            <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-current" />
            <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-current transition-transform duration-300 group-data-[state=open]:rotate-90" />
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
        <div className="px-6 pb-5 text-[15px] leading-relaxed text-muted-foreground sm:px-4 sm:pb-4">
          {answer}
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}

const Faq7 = ({ className }: Faq7Props) => {
  return (
    <section
      className={cn(
        "pb-24 pt-40 md:pb-20 md:pt-32 sm:pb-16 sm:pt-24",
        className,
      )}
    >
      <div className="container mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 md:gap-10 lg:gap-16">
          {/* Left column — eyebrow, title, supporting copy, CTA */}
          <div className="flex flex-col gap-6 md:sticky md:top-24 md:self-start">
            <span className="text-lg font-medium leading-none tracking-tight text-[#3A62E0] md:text-base sm:text-sm">
              FAQ
            </span>
            <h2 className="text-[44px] font-medium leading-[1.05] tracking-tighter text-foreground lg:text-[40px] md:text-[32px] sm:text-[28px]">
              Frequently Asked Questions
            </h2>
            <p className="max-w-md text-[17px] leading-relaxed tracking-tight text-muted-foreground sm:text-base">
              Still have questions? Our team is happy to help with anything
              Medicare, scheduling, or onboarding.
            </p>
            <Button size="lg" asChild className="w-fit">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>

          {/* Right column — accordion */}
          <AccordionPrimitive.Root
            type="multiple"
            className="flex flex-col gap-4 sm:gap-2.5"
          >
            {faqs.map((faq, i) => (
              <FaqCard
                key={i}
                value={String(i)}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </AccordionPrimitive.Root>
        </div>
      </div>
    </section>
  )
}

export { Faq7 }
