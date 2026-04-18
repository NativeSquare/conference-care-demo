"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, X } from "lucide-react"

import { cn } from "@/lib/utils"

interface TopBarProps {
  className?: string
  href?: string
}

function TopBar({ className, href = "/contact" }: TopBarProps) {
  const [open, setOpen] = useState(true)

  if (!open) return null

  return (
    <div
      className={cn(
        "relative z-[60] h-10 overflow-hidden text-white",
        className,
      )}
    >
      <Link
        href={href}
        className="group relative z-0 mx-auto block h-full w-full bg-[#3A62E0]"
      >
        {/* Mobile "lights" — default (visible on mobile, hidden at sm+) */}
        <img
          alt=""
          aria-hidden
          width={360}
          height={40}
          src="/images/banner-lights-sm.jpg"
          className="absolute inset-y-0 left-1/2 z-10 h-full w-[360px] max-w-none -translate-x-1/2 sm:hidden"
          style={{
            maskImage:
              "linear-gradient(90deg,transparent,black 40px,black calc(100% - 40px),transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg,transparent,black 40px,black calc(100% - 40px),transparent)",
          }}
        />
        {/* Desktop "lights" — hidden by default, visible at sm+ */}
        <img
          alt=""
          aria-hidden
          width={1920}
          height={40}
          src="/images/banner-lights.jpg"
          className="absolute inset-y-0 left-1/2 z-10 hidden h-full w-[1920px] max-w-none -translate-x-1/2 sm:block"
          style={{
            maskImage:
              "linear-gradient(90deg,transparent,black 80px,black calc(100% - 80px),transparent)",
            WebkitMaskImage:
              "linear-gradient(90deg,transparent,black 80px,black calc(100% - 80px),transparent)",
          }}
        />

        {/* Message — mobile: left-aligned with room for close btn; sm+: centered */}
        <span className="absolute left-4 top-1/2 z-20 line-clamp-2 w-full -translate-y-1/2 pr-14 text-left text-xs leading-tight tracking-tight sm:left-1/2 sm:line-clamp-1 sm:-translate-x-1/2 sm:pr-0 sm:text-center sm:text-sm">
          Completely free for GPs and specialists.
          <span className="relative z-20 ml-2 whitespace-nowrap font-semibold tracking-tight">
            Get started
            <ArrowRight
              className="-mt-px ml-[7px] inline-block size-3.5 shrink-0 sm:ml-1.5"
              strokeWidth={2}
            />
          </span>
        </span>

        {/* Hover overlay */}
        <span
          aria-hidden
          className="absolute inset-0 z-10 bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </Link>

      {/* Close button */}
      <button
        type="button"
        aria-label="Close banner"
        onClick={(e) => {
          e.stopPropagation()
          setOpen(false)
        }}
        className="group/close absolute inset-y-0 right-0 z-30 flex h-full w-11 items-center justify-center px-4 opacity-100 hover:opacity-90 sm:w-[58px] sm:px-5"
      >
        <X
          className="size-[18px] shrink-0 text-white transition-colors duration-300 group-hover/close:text-gray-300"
          strokeWidth={2}
        />
      </button>
    </div>
  )
}

export { TopBar }
