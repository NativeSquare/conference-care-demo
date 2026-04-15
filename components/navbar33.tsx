"use client";

import { useState, useEffect } from "react";

export function Navbar33() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 flex items-center py-3 lg:py-[9px]">
      <div className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 md:px-8 lg:justify-start">
        {/* Logo */}
        <a
          className="mr-5 inline-flex shrink-0 items-center gap-2 rounded lg:mr-7"
          href="/"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0"
            style={{ filter: "url(#star-inset-shadow)" }}
          >
            <defs>
              <filter id="star-inset-shadow">
                <feOffset dx="1.5" dy="1.5" />
                <feGaussianBlur stdDeviation="1.5" result="offset-blur" />
                <feComposite
                  operator="out"
                  in="SourceGraphic"
                  in2="offset-blur"
                  result="inverse"
                />
                <feFlood floodColor="black" floodOpacity=".4" result="color" />
                <feComposite
                  operator="in"
                  in="color"
                  in2="inverse"
                  result="shadow"
                />
                <feComposite
                  operator="over"
                  in="shadow"
                  in2="SourceGraphic"
                />
              </filter>
            </defs>
            <path
              d="M50 0 C56 28, 72 44, 100 50 C72 56, 56 72, 50 100 C44 72, 28 56, 0 50 C28 44, 44 28, 50 0Z"
              fill="#131722"
            />
          </svg>
          <span className="text-[17px] leading-none font-bold tracking-[-0.3px] text-[#131722]">
            conference.care
          </span>
        </a>

        {/* Nav links */}
        <nav className="relative hidden lg:flex">
          {[
            { label: "Who We Are", href: "/who-we-are" },
            { label: "Our Platform", href: "#platform" },
            { label: "Our Clinicians", href: "/clinicians" },
            { label: "Contact", href: "/contact" },
          ].map((link) => (
            <a
              key={link.label}
              className="relative z-10 inline-flex items-center gap-x-1.5 rounded-md px-3.5 py-4 text-sm leading-none font-medium tracking-tight text-[#131722] transition-colors duration-300 hover:text-[#4B7CF6]"
              href={link.href}
            >
              <span className="relative z-10">{link.label}</span>
            </a>
          ))}
        </nav>

        {/* Right side buttons */}
        <div className="hidden grow items-center justify-end gap-x-3.5 lg:flex">
          <a
            className="relative inline-flex h-8 w-fit items-center justify-center whitespace-nowrap rounded-[6px] px-4.5 text-[0.8125rem] font-medium tracking-tight text-white transition-colors"
            style={{
              background:
                "radial-gradient(84.32% 100% at 49.77% 0%, #2E3038 46.14%, #1C1D22 100%)",
            }}
            href="/login"
          >
            <span className="relative z-10">Log in</span>
          </a>
          <a
            className="relative inline-flex h-8 w-fit items-center justify-center whitespace-nowrap rounded-[6px] px-4.5 text-[0.8125rem] font-medium tracking-tight text-white transition-colors"
            style={{
              background:
                "radial-gradient(84.32% 100% at 49.77% 0%, #5B8AF7 46.14%, #3A62E0 100%)",
            }}
            href="/signup"
          >
            <span className="relative z-10">Get started</span>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="relative ml-4 flex size-6 text-[#131722] outline-hidden lg:hidden"
        >
          <span className="absolute -inset-3 lg:hidden" />
          <svg
            className="-mr-1.5 shrink-0"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M4 7.71436H20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 16.2856H20"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="sr-only">Open menu</span>
        </button>
      </div>

      {/* Blur overlay — appears on scroll */}
      <div
        className="pointer-events-none absolute top-0 z-10 h-20 w-full backdrop-blur-2xl transition-opacity duration-300"
        style={{
          opacity: scrolled ? 1 : 0,
          background:
            "linear-gradient(180deg, rgba(208,232,250,0.40) 0%, rgba(208,232,250,0.00) 100%)",
          mask: "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.88) 75%, transparent 100%)",
          WebkitMask:
            "linear-gradient(to bottom, black 65%, rgba(0,0,0,0.88) 75%, transparent 100%)",
        }}
        aria-hidden="true"
      />
    </header>
  );
}
