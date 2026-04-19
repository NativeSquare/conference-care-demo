import { ConferenceMadeEasy } from "@/components/conference-made-easy"
import { GetPaidMedicare } from "@/components/get-paid-medicare"
import { HowItWorksSteps } from "@/components/how-it-works-steps"

/* Preview-only route to review the 3 new section wireframes in
   isolation before wiring them into the home page. */
export default function WireframesPage() {
  return (
    <main>
      <section className="border-b border-dashed border-neutral-300 bg-neutral-50 px-6 py-6">
        <p className="text-xs uppercase tracking-widest text-neutral-500">
          Wireframe review · 3 new sections
        </p>
      </section>

      <ConferenceMadeEasy />

      <section className="border-y border-dashed border-neutral-300 bg-neutral-50 px-6 py-4">
        <p className="text-xs uppercase tracking-widest text-neutral-500">
          ↓ Section 2 — Get paid (Medicare)
        </p>
      </section>

      <GetPaidMedicare />

      <section className="border-y border-dashed border-neutral-300 bg-neutral-50 px-6 py-4">
        <p className="text-xs uppercase tracking-widest text-neutral-500">
          ↓ Section 3 — How it works
        </p>
      </section>

      <HowItWorksSteps />
    </main>
  )
}
