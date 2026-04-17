import Link from "next/link"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const faqs = [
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

const Faq7 = ({ className }: Faq7Props) => {
  return (
    <section className={cn("bg-white py-24", className)}>
      <div className="container">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-medium tracking-tighter text-[#131722]">
              Frequently Asked
              <br />
              <span className="text-[#303236]/70">
                Questions
              </span>
            </h2>
            <p className="text-lg font-light tracking-tighter text-[#303236] md:text-xl">
              Still have questions? Feel free to contact our friendly{" "}
              <Link href="/contact" className="whitespace-nowrap underline">
                support team
              </Link>
              .
            </p>
            <Button size="lg" variant="outline" className="w-fit" asChild>
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
          <Accordion type="multiple">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}

export { Faq7 }
