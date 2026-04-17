import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  RESEARCH_LOGOS,
  type ResearchLogo,
} from "@/lib/data/research-logos";
import { cn } from "@/lib/utils";

interface Logos2Props {
  className?: string;
  logos?: ResearchLogo[];
}

const Logos2 = ({ className, logos = RESEARCH_LOGOS }: Logos2Props) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container">
        <div className="grid overflow-hidden rounded-xl border border-[#e5e7eb] md:grid-cols-2">
          <div className="my-auto px-6 py-10 sm:px-10 sm:py-12 lg:p-16">
            <div className="w-full md:max-w-md">
              <h2 className="mb-4 text-2xl font-semibold tracking-tighter text-[#131722] lg:text-3xl">
                Our Research
              </h2>
              <p className="mb-4 text-lg font-light tracking-tighter text-[#303236]">
                We&apos;re building the evidence base for team-based care in
                Australia, in partnership with world-leading research
                institutions.
              </p>
              <p className="mb-6 text-lg font-light tracking-tighter text-[#303236]">
                By generating real-world evidence, we aim to influence national
                healthcare policy to better support multidisciplinary models of
                care.
              </p>
              <Button className="w-full md:w-fit" asChild>
                <Link href="/who-we-are">
                  <ArrowRight className="mr-2 size-5" />
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 border-t border-[#e5e7eb] md:border-t-0 md:border-l">
            {logos.map((logo) => (
              <div
                key={logo.id}
                className="-mb-px flex items-center justify-center border-r border-b border-[#e5e7eb] p-5 nth-[3n]:border-r-0 sm:p-6"
              >
                <img
                  src={logo.image}
                  alt={logo.description}
                  className="size-12 object-cover object-center sm:size-16 lg:size-24"
                ></img>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { Logos2 };
