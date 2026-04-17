"use client";

import React from "react";

import { CLIENT_LOGOS, type ClientLogo } from "@/lib/data/client-logos";
import { cn } from "@/lib/utils";

interface Logos11Props {
  className?: string;
  logos?: ClientLogo[];
}

const Logos11 = ({ className, logos = CLIENT_LOGOS }: Logos11Props) => {
  return (
    <section className={cn("overflow-hidden bg-white py-10", className)}>
      <p className="mb-8 text-center text-sm font-medium tracking-tighter text-[#5C6370]">
        Trusted by health practitioners at 100+ Australian practices
      </p>
      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />
        {/* Scrolling track */}
        <div
          className="flex w-max items-center gap-12"
          style={{ animation: "scroll 30s linear infinite" }}
        >
          {/* Double the logos for seamless loop */}
          {[...logos, ...logos].map((logo, i) => (
            <img
              key={`${logo.id}-${i}`}
              src={logo.image}
              alt={logo.description}
              className="h-7 w-auto shrink-0 opacity-40 grayscale"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Logos11 };
