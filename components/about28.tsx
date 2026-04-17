import { ChevronDown } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

interface Image {
  src: string
  alt: string
}

interface TextContent {
  title?: string
  paragraphs: string[]
  ctaButton?: {
    href: string
    text: string
  }
  ctaDropdown?: {
    text: string
    items: { label: string; href: string }[]
  }
}

interface About28Props {
  leftImages?: Image[]
  leftText?: TextContent
  rightText?: TextContent
  rightImages?: Image[]
  className?: string
}

const About28 = ({
  leftImages = [
    {
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
      alt: "Healthcare collaboration",
    },
    {
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-2.svg",
      alt: "Patient care coordination",
    },
  ],
  leftText = {
    title: "The Problem",
    paragraphs: [
      "1 in 5 Australians see three or more health professionals for the same condition. 1 in 6 of these experience issues due to poor communication and collaboration between their care providers.",
      "Today, Australian GPs are managing increasingly complex patients, with a growing number of clinicians involved in their care. Despite this, communication across disciplines remains poor.",
      "As a result, GPs are left to manage complex patients without real input from specialists or allied health clinicians, resulting in poorer patient outcomes.",
    ],
  },
  rightText = {
    title: "Our Solution",
    paragraphs: [
      "Care works best when health providers collaborate. At Conference.care, we connect GPs, specialists, and allied health clinicians through case conferences.",
      "We allow care teams to easily share information, discuss treatment options, and make decisions together in real time, with the patient at the center.",
      "We make scheduling case conferences easy, streamline compliance, and remove the friction from care coordination.",
    ],
    ctaButton: {
      href: "/why-case-conferencing/providers",
      text: "Why Case Conferencing?",
    },
    ctaDropdown: {
      text: "Explore our platform",
      items: [
        { label: "For GPs", href: "/platform/gps" },
        { label: "For Specialists", href: "/platform/specialists" },
        { label: "For Allied Health", href: "/platform/allied-health" },
        { label: "For Practice Owners", href: "/platform/practice-owners" },
      ],
    },
  },
  rightImages = [
    {
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-3.svg",
      alt: "Connected care platform",
    },
    {
      src: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-4.svg",
      alt: "Team-based care",
    },
  ],
  className,
}: About28Props) => {
  return (
    <section className={cn("bg-white py-24", className)}>
      <div className="container flex max-w-5xl flex-col-reverse gap-8 md:gap-14 lg:flex-row lg:items-end">
        {/* Images Left - Text Right */}
        <div className="flex flex-col gap-8 lg:gap-16 xl:gap-20">
          <ImageSection images={leftImages} />
          <TextSection
            title={leftText.title}
            paragraphs={leftText.paragraphs}
          />
        </div>

        {/* Text Left - Images Right */}
        <div className="flex flex-col gap-8 lg:gap-16 xl:gap-20">
          <TextSection
            title={rightText.title}
            paragraphs={rightText.paragraphs}
            ctaButton={rightText.ctaButton}
            ctaDropdown={rightText.ctaDropdown}
          />
          <ImageSection
            images={rightImages}
            className="hidden lg:flex"
          />
        </div>
      </div>
    </section>
  )
}

interface ImageSectionProps {
  images: Image[]
  className?: string
}

const ImageSection = ({ images, className }: ImageSectionProps) => {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {images.map((image, index) => (
        <div
          key={index}
          className="relative aspect-[2/1.5] overflow-hidden rounded-2xl"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      ))}
    </div>
  )
}

interface TextSectionProps {
  title?: string
  paragraphs: string[]
  ctaButton?: {
    href: string
    text: string
  }
  ctaDropdown?: {
    text: string
    items: { label: string; href: string }[]
  }
}

const TextSection = ({
  title,
  paragraphs,
  ctaButton,
  ctaDropdown,
}: TextSectionProps) => {
  return (
    <div className="flex-1 space-y-4 text-lg md:space-y-6">
      {title && <h2 className="text-4xl font-medium tracking-tighter text-[#131722]">{title}</h2>}
      <div className="max-w-xl space-y-6 font-light tracking-tighter text-[#303236]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        {ctaButton && (
          <Button size="lg" asChild>
            <Link href={ctaButton.href}>{ctaButton.text}</Link>
          </Button>
        )}
        {ctaDropdown && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size="lg" variant="outline">
                {ctaDropdown.text}
                <ChevronDown className="ml-2 size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {ctaDropdown.items.map((item) => (
                <DropdownMenuItem key={item.href} asChild>
                  <Link href={item.href}>{item.label}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  )
}

export { About28 }
