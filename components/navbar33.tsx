"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Heart,
  Stethoscope,
  Activity,
  UserCheck,
  Building2,
  ChevronDown,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ── Dropdown item type ─────────────────────────────────── */
interface DropdownItem {
  icon: LucideIcon;
  label: string;
  description: string;
  href: string;
}

/* ── Nav config ─────────────────────────────────────────── */
const WHY_CASE_CONFERENCING: DropdownItem[] = [
  {
    icon: Stethoscope,
    label: "For Providers",
    description: "How case conferencing improves outcomes and collaboration",
    href: "/why-case-conferencing/providers",
  },
  {
    icon: Heart,
    label: "For Patients",
    description: "How your care team works together for better treatment",
    href: "/why-case-conferencing/patients",
  },
];

const OUR_PLATFORM: DropdownItem[] = [
  {
    icon: UserCheck,
    label: "For GPs",
    description: "Get specialist input easily. 100% free",
    href: "/platform/gps",
  },
  {
    icon: Activity,
    label: "For Specialists",
    description: "Coordinate or participate in case conferences",
    href: "/platform/specialists",
  },
  {
    icon: Users,
    label: "For Allied Health",
    description: "Get invited, grow referrals, and get paid",
    href: "/platform/allied-health",
  },
  {
    icon: Building2,
    label: "For Practice Owners",
    description: "Increase revenue, reduce admin time",
    href: "/platform/practice-owners",
  },
];

/* ── Dropdown component (Bindplane-style hover) ─────────── */
function NavDropdown({
  label,
  items,
}: {
  label: string;
  items: DropdownItem[];
}) {
  return (
    <li className="group relative">
      <button className="relative flex items-center gap-1 px-3.5 py-4 text-sm leading-none font-medium tracking-tight text-[#131722] transition-colors duration-200 hover:text-[#4B7CF6]">
        {label}
        <ChevronDown className="relative top-px h-3 w-3 shrink-0 text-[#8A919E] transition-transform duration-200 group-hover:rotate-180" />
      </button>
      <div className="invisible absolute bottom-0 left-0 z-20 translate-y-full pt-1.5 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
        <ul
          className="flex min-w-[320px] flex-col gap-0.5 rounded-2xl border border-[#D0E8FA]/60 p-2.5 shadow-lg backdrop-blur-[18px]"
          style={{
            background: "rgba(249, 250, 252, 0.85)",
          }}
        >
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.label}>
                <a
                  className="group/item flex items-center gap-2.5 rounded-xl p-2 transition-colors duration-100 hover:bg-[#D0E8FA]/30"
                  href={item.href}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D0E8FA]/60 bg-white transition-shadow duration-100 group-hover/item:shadow-sm">
                    <Icon className="h-[18px] w-[18px] text-[#4B7CF6]" strokeWidth={1.8} />
                  </span>
                  <span className="flex flex-col gap-y-1 leading-none">
                    <span className="text-[13px] font-medium tracking-tight text-[#131722]">
                      {item.label}
                    </span>
                    <span className="text-[11.5px] font-normal tracking-tight text-[#8A919E]">
                      {item.description}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}

/* ── Main Navbar ────────────────────────────────────────── */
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
          <ul className="flex items-center">
            <li>
              <a
                className="relative inline-flex items-center px-3.5 py-4 text-sm leading-none font-medium tracking-tight text-[#131722] transition-colors duration-200 hover:text-[#4B7CF6]"
                href="/who-we-are"
              >
                Who We Are
              </a>
            </li>
            <NavDropdown label="Why Case Conferencing" items={WHY_CASE_CONFERENCING} />
            <NavDropdown label="Our Platform" items={OUR_PLATFORM} />
            <li>
              <a
                className="relative inline-flex items-center px-3.5 py-4 text-sm leading-none font-medium tracking-tight text-[#131722] transition-colors duration-200 hover:text-[#4B7CF6]"
                href="/clinicians"
              >
                Our Clinicians
              </a>
            </li>
            <li>
              <a
                className="relative inline-flex items-center px-3.5 py-4 text-sm leading-none font-medium tracking-tight text-[#131722] transition-colors duration-200 hover:text-[#4B7CF6]"
                href="/contact"
              >
                Contact
              </a>
            </li>
          </ul>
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
