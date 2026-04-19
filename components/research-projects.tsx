import Link from "next/link"

import { cn } from "@/lib/utils"

interface ResearchProject {
  badge: string
  title: string
  description: string
  image: string
  href?: string
}

interface ResearchProjectsProps {
  className?: string
  eyebrow?: string
  heading?: string
  subheading?: string
  projects?: ResearchProject[]
}

const DEFAULT_PROJECTS: ResearchProject[] = [
  {
    badge: "RCT",
    title: "GP-Led Case Conferencing",
    description:
      "A Randomised Controlled Trial Evaluating the Impact of GP-Led Case Conferencing on Chronic Disease Management.",
    image: "/images/hero-bg.jpg",
    href: "/who-we-are",
  },
  {
    badge: "Analysis",
    title: "Cost-Effectiveness Analysis",
    description:
      "A Cost-Effectiveness Analysis of Medicare-Funded GP Case Conferencing for Chronic Conditions.",
    image: "/images/hero-bg.jpg",
    href: "/who-we-are",
  },
  {
    badge: "Pilot Study",
    title: "Rural & Neurodivergent Children",
    description:
      "Multidisciplinary Case Conferencing for Developmental and Neurodivergent Children in Rural Australia.",
    image: "/images/hero-bg.jpg",
    href: "/who-we-are",
  },
]

const ResearchProjects = ({
  className,
  eyebrow = "Research",
  heading = "Building the evidence base for team-based care",
  subheading = "In partnership with world-leading research institutions across Australia.",
  projects = DEFAULT_PROJECTS,
}: ResearchProjectsProps) => {
  return (
    <section
      className={cn(
        "resources relative mt-[139px] overflow-hidden px-[env(safe-area-inset-left)] lg:mt-[142px] md:mt-[116px]",
        className,
      )}
    >
      <div className="container mx-auto grid max-w-7xl grid-cols-12 gap-x-8">
        <div className="col-span-6 col-start-4 text-center lg:col-span-8 lg:col-start-3 md:col-span-10 md:col-start-2 sm:col-span-full">
          <span className="block text-[18px] font-medium leading-none tracking-tighter text-[#4B7CF6] md:text-[16px] sm:text-[14px]">
            {eyebrow}
          </span>
          <h2 className="mx-auto mt-2.5 max-w-[620px] text-[44px] font-medium leading-[1.08] tracking-tighter text-[#131722] lg:text-[40px] md:mt-3 md:text-[32px] sm:mt-1.5 sm:text-[28px]">
            {heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[738px] text-[18px] leading-snug tracking-tighter text-[#303236] sm:mt-3.5 sm:text-[16px] lg:max-w-[592px]">
            {subheading}
          </p>
        </div>
        <ul className="col-span-10 col-start-2 mt-14 grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3 md:gap-x-[18px] lg:col-span-full lg:mt-10 lg:gap-x-6">
          {projects.map((project) => (
            <li key={project.title} className="mx-auto w-full max-w-[460px] md:max-w-none">
              <article className="relative flex w-full flex-col items-start gap-3.5 text-start">
                {project.href ? (
                  <Link
                    href={project.href}
                    className="block self-stretch transition-colors duration-200"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      loading="lazy"
                      width={314}
                      height={177}
                      decoding="async"
                      src={project.image}
                      className="w-full rounded-lg border border-black/[0.08] object-cover"
                      style={{ aspectRatio: "314/177" }}
                    />
                  </Link>
                ) : (
                  <div className="self-stretch">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      alt=""
                      loading="lazy"
                      width={314}
                      height={177}
                      decoding="async"
                      src={project.image}
                      className="w-full rounded-lg border border-black/[0.08] object-cover"
                      style={{ aspectRatio: "314/177" }}
                    />
                  </div>
                )}
                <div>
                  <p className="mb-1.5 mt-3 inline-flex w-fit items-center justify-center rounded-full border border-[rgba(75,124,246,0.2)] bg-[#EFF6FF] px-2.5 py-[7px] text-[14px] font-medium leading-none tracking-tighter text-[#3A62E0]">
                    {project.badge}
                  </p>
                  {project.href ? (
                    <Link
                      href={project.href}
                      className="block text-black transition-colors duration-200 hover:text-[#4B7CF6]"
                    >
                      <h3 className="line-clamp-3 text-[18px] font-medium leading-normal tracking-tighter transition-colors duration-200 md:text-[16px]">
                        {project.title}
                      </h3>
                      <span className="mt-1.5 line-clamp-4 inline-block leading-snug tracking-tighter text-[#5C6370]">
                        {project.description}
                      </span>
                    </Link>
                  ) : (
                    <>
                      <h3 className="line-clamp-3 text-[18px] font-medium leading-normal tracking-tighter md:text-[16px]">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-3 leading-snug tracking-tighter text-[#5C6370]">
                        {project.description}
                      </p>
                    </>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export { ResearchProjects }
