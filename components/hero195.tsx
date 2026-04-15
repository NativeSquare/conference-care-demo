"use client";

import { useState, useEffect, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  FileText,
  Zap,
  Brain,
  Shield,
} from "lucide-react";

/* ── Typewriter queries ─────────────────────────────────── */
const QUERIES = [
  "Schedule a case conference for Mrs. Thompson",
  "Which allied health providers are available Thursday?",
  "Generate the Medicare compliance summary",
  "Summarize the patient's multidisciplinary care plan...",
];

/* ── AI response (word-by-word reveal) ──────────────────── */
const AI_RESPONSE = [
  { text: "Mrs. Thompson's case conference is confirmed for ", highlight: false },
  { text: "Thursday at 2:30 PM", highlight: true },
  {
    text: " with Dr. Nguyen (GP), Dr. Patel (Cardiologist), and Sarah Kim (Physiotherapist). The ",
    highlight: false,
  },
  { text: "Medicare billing codes have been auto-applied", highlight: true },
  {
    text: ". All clinical notes are shared and compliance documentation is ready.",
    highlight: false,
  },
];

/* ── Floating cards config (Cluely-style around bar) ───── */
const FLOATING_CARDS = [
  {
    icon: FileText,
    label: "Notes",
    rotate: -20,
    delay: 0.2,
    accent: "#EF4444",
    glow: "rgba(239,68,68,0.12)",
    bg: "linear-gradient(145deg, #FEF2F2 0%, #FEE2E2 100%)",
    position: "lg:-top-28 lg:-left-56 xl:-top-20 xl:-left-80",
    // Translation to reach bar center when converging
    convergeX: 620,
    convergeY: 140,
  },
  {
    icon: Brain,
    label: "Care Plan",
    rotate: 15,
    delay: 0.3,
    accent: "#4B7CF6",
    glow: "rgba(75,124,246,0.15)",
    bg: "linear-gradient(145deg, #EFF6FF 0%, #DBEAFE 100%)",
    position: "lg:-top-36 lg:-right-48 xl:-top-28 xl:-right-72",
    convergeX: -560,
    convergeY: 160,
  },
  {
    icon: Shield,
    label: "Compliant",
    rotate: 15,
    delay: 0.5,
    accent: "#10B981",
    glow: "rgba(16,185,129,0.12)",
    bg: "linear-gradient(145deg, #ECFDF5 0%, #D1FAE5 100%)",
    position: "lg:top-20 lg:-left-44 xl:top-28 xl:-left-60",
    convergeX: 580,
    convergeY: -20,
  },
  {
    icon: Zap,
    label: "Instant",
    rotate: -15,
    delay: 0.4,
    accent: "#F59E0B",
    glow: "rgba(245,158,11,0.15)",
    bg: "linear-gradient(145deg, #FFFBEB 0%, #FEF3C7 100%)",
    position: "lg:-top-72 lg:-right-44 xl:-top-68 xl:-right-68",
    convergeX: -540,
    convergeY: 340,
  },
];

/* ── Sparkle SVG ────────────────────────────────────────── */
function Sparkle({ className, color = "#A3ADC2" }: { className?: string; color?: string }) {
  return (
    <svg
      className={className}
      width="7"
      height="7"
      viewBox="0 0 7 7"
      fill="none"
    >
      <path
        d="M4.55 2.45L3.5 0L2.45 2.45L0 3.5L2.45 4.55L3.5 7L4.55 4.55L7 3.5L4.55 2.45Z"
        fill={color}
        style={{ transition: "fill 0.5s ease" }}
      />
    </svg>
  );
}

/* ── Main Hero ──────────────────────────────────────────── */
export function Hero195() {
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  /* scroll progress: 0 → 1 over the full section height */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  /* Smooth spring wrapper for text reveal (stays scroll-driven) */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.0001,
  });

  /* ── Scroll phases — threshold-triggered, not interpolated ──
     0.00-0.03  : static hero (idle)
     0.03       : trigger cards converge (CSS transition)
     0.15       : trigger bar opens + video reverse
     0.20       : thinking state
     0.25-0.85  : text reveals word-by-word (scroll-driven)
  */

  const [phase, setPhase] = useState<
    "idle" | "converging" | "opening" | "thinking" | "responding"
  >("idle");

  const videoRef = useRef<HTMLVideoElement>(null);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (v < 0.03) setPhase("idle");
    else if (v < 0.06) setPhase("converging");
    else if (v < 0.09) setPhase("opening");
    else if (v < 0.12) setPhase("thinking");
    else setPhase("responding");
  });

  /* Video beam visibility: fade out on scroll, fade back in on return */
  const beamVisible = true; // was: phase === "idle" — keep beam light always on

  /* bar height: triggers at same threshold as cards, but with delay */
  const barExpanded = phase !== "idle";

  /* cards: hidden once converging phase triggers; animate-in on mount */
  const [cardsMounted, setCardsMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setCardsMounted(true), 600);
    return () => clearTimeout(t);
  }, []);
  const cardsVisible = cardsMounted && phase === "idle";

  /* text reveal progress: scroll-driven, finishes well before next section */
  const textProgress = useTransform(smoothProgress, [0.12, 0.45], [0, 1]);

  /* ── Typewriter for the compact bar state ─────────────── */
  const [queryIdx, setQueryIdx] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (phase !== "idle" && phase !== "converging") return;
    const q = QUERIES[queryIdx];
    let i = 0;
    setTyped("");
    const interval = setInterval(() => {
      i++;
      setTyped(q.slice(0, i));
      if (i >= q.length) {
        clearInterval(interval);
        setTimeout(() => {
          setQueryIdx((x) => (x + 1) % QUERIES.length);
        }, 2200);
      }
    }, 42);
    return () => clearInterval(interval);
  }, [queryIdx, phase]);

  /* ── Word-by-word text reveal ─────────────────────────── */
  const [revealedWords, setRevealedWords] = useState(0);

  // Flatten the response into words with their highlight status
  const allWords = AI_RESPONSE.flatMap((segment) =>
    segment.text.split(" ").filter(Boolean).map((word) => ({
      word,
      highlight: segment.highlight,
    }))
  );
  const totalWords = allWords.length;

  useMotionValueEvent(textProgress, "change", (v) => {
    setRevealedWords(Math.floor(v * totalWords));
  });

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative z-20 w-full bg-[#D0E8FA] pb-24"
    >
      {/* ── Background - exact Prismo replica ─────────── */}
      <div
        className="pointer-events-none absolute -left-[120px] -right-[120px] top-0 h-[1024px] overflow-visible"
        style={{
          backgroundColor: "#D0E8FA",
          WebkitMask:
            "linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 37%)",
          mask: "linear-gradient(0deg, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 37%)",
        }}
      >
        {/* No warm gradient blobs — clean blue-gray background */}

        {/* Grid of vertical lines */}
        <div className="absolute inset-x-0 top-0 flex h-[1024px] flex-row gap-0">
          {Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="relative h-full flex-1"
              style={{
                boxShadow:
                  "inset -12px 0 16px -8px rgba(255,255,255,0.18), inset 12px 0 16px -8px rgba(0,0,0,0.04)",
                borderRight: "1px solid rgba(0,0,0,0.03)",
                borderLeft: "1px solid rgba(255,255,255,0.08)",
              }}
            />
          ))}
        </div>

        {/* Gradient overlays */}
        <div
          className="absolute inset-x-0 top-0 h-[550px]"
          style={{
            background: "linear-gradient(180deg, #D0E8FA 30%, #D0E8FA00)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-[700px]"
          style={{
            background: "linear-gradient(0deg, #D0E8FA 40%, #D0E8FA00)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 50% 45%, #EEF6FF 0%, #EEF6FF00 100%)",
          }}
        />

        {/* Noise texture */}
        <div
          className="absolute inset-0 opacity-75"
          style={{
            mixBlendMode: "overlay",
            backgroundRepeat: "repeat",
            backgroundSize: "128px auto",
            backgroundImage:
              "url(https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png)",
          }}
        />
      </div>


      {/* ── Hero text content — scrolls normally ─────── */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-5 pt-[18vh] md:px-8">
        <div className="mx-auto max-w-[576px] lg:max-w-[640px] xl:max-w-[720px]">
          {/* SVG inset-shadow filter for title depth */}
          <svg className="sr-only" aria-hidden="true">
            <filter id="inset-shadow">
              <feOffset dx="2" dy="2" />
              <feGaussianBlur stdDeviation="2" result="offset-blur" />
              <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
              <feFlood floodColor="black" floodOpacity=".50" result="color" />
              <feComposite operator="in" in="color" in2="inverse" result="shadow" />
              <feComposite operator="over" in="shadow" in2="SourceGraphic" />
            </filter>
          </svg>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <h1
              className="relative z-10 flex flex-col bg-[linear-gradient(183deg,rgba(236,241,253,0)_13.9%,rgba(236,241,253,0.3)_121.71%),linear-gradient(0deg,#2E3038,#2E3038)] bg-clip-text text-[56px] leading-tight font-semibold text-transparent md:text-[80px] lg:text-[96px] xl:text-[112px]"
              style={{ filter: "url(#inset-shadow)" }}
            >
              <span>Connected</span>
              <span className="-mt-2 md:-mt-2.5 lg:-mt-3.5">Care.</span>
            </h1>

            {/* Horizontal separator lines — exact Cluely replica */}
            <div
              className="pointer-events-none absolute left-0 h-0.75 w-full -translate-y-15.5 opacity-50 mix-blend-soft-light max-md:!bg-[linear-gradient(180deg,#E5E9F2_0%,#D0D7E7_100%)] md:-translate-y-9 md:opacity-100 lg:-translate-y-4 xl:translate-y-0"
              style={{
                top: "128px",
                background: "linear-gradient(rgb(238, 242, 252) 7.69%, rgba(228, 235, 249, 0.8) 49.31%, rgba(207, 214, 231, 0.3) 98.56%)",
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-0 h-0.75 w-full opacity-50 mix-blend-soft-light max-md:!bg-[linear-gradient(180deg,#E5E9F2_0%,#D0D7E7_100%)] md:opacity-100 xl:translate-y-0 -translate-y-31.5 md:-translate-y-18.5 lg:-translate-y-9"
              style={{
                top: "256px",
                background: "linear-gradient(rgb(238, 242, 252) 7.69%, rgba(228, 235, 249, 0.8) 49.31%, rgba(207, 214, 231, 0.3) 98.56%)",
              }}
              aria-hidden="true"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 bg-[linear-gradient(183deg,rgba(236,241,253,0)_13.9%,rgba(236,241,253,0.3)_121.71%),linear-gradient(0deg,#2E3038,#2E3038)] bg-clip-text text-lg leading-snug font-medium tracking-tight text-pretty text-transparent md:text-xl/snug lg:text-2xl/snug xl:mt-2.5 xl:text-[28px]"
          >
            Conference.care connects GPs, specialists, and allied health professionals through Medicare-funded case conferences. Better outcomes, less friction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-col gap-4 sm:flex-row lg:mt-7 xl:mt-9 xl:gap-4"
          >
            <a
              href="#"
              className="relative inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[6px] text-[14px] font-semibold leading-none tracking-[-0.04em] text-white transition-all sm:w-auto sm:px-6 lg:h-11 lg:text-base lg:leading-none"
              style={{
                background: "radial-gradient(84.32% 100% at 49.77% 0%, #5B8AF7 46.14%, #3A62E0 100%)",
                boxShadow: "5px 8px 18px rgba(75,124,246,0.45), 2px 3px 5px rgba(0,0,0,0.15)",
              }}
            >
              Get Started
            </a>
            <a
              href="#"
              className="relative inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[6px] text-[14px] font-semibold leading-none tracking-[-0.04em] text-white transition-all sm:w-auto sm:px-6 lg:h-11 lg:text-base lg:leading-none"
              style={{
                background: "radial-gradient(84.32% 100% at 49.77% 0%, #2E3038 46.14%, #1C1D22 100%)",
                boxShadow: "5px 8px 18px rgba(19,23,34,0.35), 2px 3px 5px rgba(0,0,0,0.15)",
              }}
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ── Projector beam video — behind text (z-8), above bg ─ */}
      <div className="pointer-events-none sticky top-[35vh] z-[8] mt-10 h-0 flex justify-center px-6" aria-hidden="true">
        <div className="relative w-full max-w-[576px] lg:max-w-[640px] xl:max-w-[720px]">
          {/* SVG mask: blurred trapezoid — narrow at bottom (bar), wide at top */}
          <svg className="absolute" width="0" height="0" aria-hidden="true">
            <defs>
              <mask id="beam-trapezoid-mask" maskUnits="objectBoundingBox" maskContentUnits="objectBoundingBox">
                <rect width="1" height="1" fill="black" />
                <polygon
                  points="0.02,0 0.98,0 0.8,1 0.2,1"
                  fill="white"
                  filter="url(#beam-blur)"
                />
              </mask>
              <filter id="beam-blur">
                <feGaussianBlur stdDeviation="0.04" />
              </filter>
            </defs>
          </svg>
          <div
            className="absolute top-[90px] -left-1/2 aspect-[2468/1500] h-auto w-[201%] -translate-y-full transform-gpu will-change-transform"
            style={{
              mask: "url(#beam-trapezoid-mask)",
              WebkitMask: "url(#beam-trapezoid-mask)",
            }}
          >
            <video
              ref={videoRef}
              className="absolute bottom-0 left-0 h-full w-full"
              style={{
                opacity: beamVisible ? 0.8 : 0,
                transition: "opacity 0.8s cubic-bezier(0.23, 1, 0.32, 1)",
                filter: "sepia(0.1) hue-rotate(-8deg) saturate(0.95)",
              }}
              width={2468}
              height={1500}
              muted
              playsInline
              autoPlay
            >
              <source src="/videos/hero-beam.mp4" type="video/mp4" />
              <source src="/videos/hero-beam.webm" type="video/webm" />
            </video>
          </div>
        </div>
      </div>

      {/* ── Conference mockup — Huly-style video call window ─ */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="relative z-[5] mx-auto mt-14 w-full max-w-[864px] px-5 md:px-8 lg:mt-16 xl:mt-20"
      >
        {/* Wave video — Huly waves behind device */}
        <div
          className="pointer-events-none absolute left-[-69.792%] top-[-69.136%] z-0 aspect-[1.62025] w-[222.222%] max-w-none"
          style={{
            mask: "radial-gradient(ellipse 50% 50% at 50% 50%, black 30%, transparent 70%)",
            WebkitMask: "radial-gradient(ellipse 50% 50% at 50% 50%, black 30%, transparent 70%)",
          }}
        >
          <video
            className="absolute inset-0 h-full w-full"
            width={1920}
            height={1185}
            autoPlay
            loop
            muted
            playsInline
          >
            <source src="/videos/waves.mp4" type="video/mp4" />
            <source src="/videos/waves.webm" type="video/webm" />
          </video>
        </div>

        {/* Device frame — tablet/monitor bezel */}
        <div
          className="relative z-[1] rounded-2xl p-3"
          style={{
            background: "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(230,235,245,0.7) 100%)",
            boxShadow:
              "0 2px 4px rgba(0,0,0,0.02), 0 8px 24px rgba(0,0,0,0.06), 0 24px 48px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.04)",
          }}
        >
          {/* Inner screen */}
          <div className="relative aspect-video w-full overflow-hidden rounded-[10px] bg-[#1a1a1c]">
          {/* Main participant — GP leading the conference */}
          <div className="absolute inset-0" style={{ right: "22.5%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=960&h=540&fit=crop&crop=face"
              alt="GP leading case conference"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Sidebar participants */}
          {[
            {
              name: "Dr. Patel",
              role: "Cardiologist",
              img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=250&fit=crop&crop=face",
              micOn: true,
              top: "2.058%",
            },
            {
              name: "Sarah Kim",
              role: "Physiotherapist",
              img: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?w=300&h=250&fit=crop&crop=face",
              micOn: false,
              top: "25.309%",
            },
            {
              name: "Dr. Lee",
              role: "Dietitian",
              img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?w=300&h=250&fit=crop&crop=face",
              micOn: true,
              top: "48.559%",
            },
          ].map((p) => (
            <div
              key={p.name}
              className="absolute overflow-hidden rounded-md"
              style={{
                width: "20.833%",
                height: "20.782%",
                right: "1.157%",
                top: p.top,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.img}
                alt={p.name}
                className="h-full w-full object-cover"
              />
              {/* Mic status icon */}
              <div
                className="absolute right-[3.333%] top-[5.94%] flex items-center justify-center rounded-full shadow-[0px_4px_6px_0px_rgba(0,0,0,0.15)]"
                style={{
                  width: "11.111%",
                  height: "19.802%",
                  backgroundColor: p.micOn ? "#3d7eff" : "rgba(11,13,16,0.2)",
                }}
              >
                <svg className="h-1/2 w-1/2" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M8 1a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z"
                    fill="white"
                  />
                  <path
                    d="M3 7a1 1 0 0 0-2 0 7 7 0 0 0 6 6.93V15a1 1 0 1 0 2 0v-1.07A7 7 0 0 0 15 7a1 1 0 1 0-2 0 5 5 0 0 1-10 0Z"
                    fill="white"
                  />
                </svg>
              </div>
              {/* Name label */}
              <span className="absolute bottom-[5.94%] left-[3.333%] flex items-center gap-1 text-[10px] font-medium leading-snug tracking-tight text-white opacity-80 lg:text-[9px] xl:text-[10px]">
                <svg className="h-2 w-2" viewBox="0 0 8 8" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.839 1.833a1.833 1.833 0 1 1-3.667 0 1.833 1.833 0 0 1 3.667 0ZM.369 7.636a3.647 3.647 0 0 1 7.263 0 .33.33 0 0 1-.332.367H.7a.34.34 0 0 1-.247-.11.34.34 0 0 1-.084-.257Z"
                    fill="white"
                  />
                </svg>
                {p.name}
              </span>
            </div>
          ))}

          {/* ── Overlay UI ─────────────────────────────── */}
          <div className="pointer-events-none absolute inset-0 rounded-[10px] text-white">
            {/* Meeting title — top left */}
            <div className="absolute left-5 top-5 flex flex-col lg:left-4 lg:top-4">
              <span className="text-[18px] font-medium leading-snug tracking-tight opacity-90 lg:text-base md:text-xs">
                Case Conference — Mrs. Thompson
              </span>
              <span className="mt-0.5 flex items-center gap-x-1.5 text-xs font-medium leading-snug tracking-tight opacity-60 md:text-[8px]">
                <svg className="h-3.5 w-3.5 lg:h-3 lg:w-3" viewBox="0 0 8 8" fill="none">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.839 1.833a1.833 1.833 0 1 1-3.667 0 1.833 1.833 0 0 1 3.667 0ZM.369 7.636a3.647 3.647 0 0 1 7.263 0 .33.33 0 0 1-.332.367H.7a.34.34 0 0 1-.247-.11.34.34 0 0 1-.084-.257Z"
                    fill="white"
                  />
                </svg>
                4 participants
              </span>
            </div>

            {/* Main participant name — bottom left */}
            <span className="absolute bottom-14 left-5 flex items-center gap-1.5 text-sm font-medium leading-snug tracking-tight opacity-80 lg:bottom-12 lg:text-xs md:bottom-10 md:text-[10px]">
              <svg className="h-2.5 w-2.5" viewBox="0 0 8 8" fill="none">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M5.839 1.833a1.833 1.833 0 1 1-3.667 0 1.833 1.833 0 0 1 3.667 0ZM.369 7.636a3.647 3.647 0 0 1 7.263 0 .33.33 0 0 1-.332.367H.7a.34.34 0 0 1-.247-.11.34.34 0 0 1-.084-.257Z"
                  fill="white"
                />
              </svg>
              Dr. Nguyen — GP (Host)
            </span>

            {/* Call controls — bottom center */}
            <div className="absolute inset-x-0 bottom-5 flex justify-center gap-x-3.5 lg:bottom-4 lg:gap-x-3 md:bottom-3 md:gap-x-2">
              <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                <svg className="h-5 w-5 md:h-3 md:w-3" viewBox="0 0 22 22" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                <svg className="h-5 w-5 md:h-3 md:w-3" viewBox="0 0 16 16" fill="white">
                  <path d="M8 1a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z" />
                  <path d="M3 7a1 1 0 0 0-2 0 7 7 0 0 0 6 6.93V15a1 1 0 1 0 2 0v-1.07A7 7 0 0 0 15 7a1 1 0 1 0-2 0 5 5 0 0 1-10 0Z" />
                </svg>
              </div>
              <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#ff4d4d] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                <svg className="h-[18px] w-[18px] md:h-3 md:w-3" viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                  <line x1="2" y1="2" x2="14" y2="14" />
                  <line x1="14" y1="2" x2="2" y2="14" />
                </svg>
              </div>
              <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                <svg className="h-5 w-5 md:h-3.5 md:w-3.5" viewBox="0 0 22 22" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 8l5-3v12l-5-3V8z" />
                  <rect x="1" y="5" width="14" height="12" rx="2" />
                </svg>
              </div>
              <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                <svg className="h-5 w-5 md:h-3 md:w-3" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18.125 1.875l-6.25 6.25M8.125 11.875l-6.25 6.25M10.625 1.875h7.5v7.5M1.875 10.625v7.5h7.5" />
                </svg>
              </div>
            </div>
          </div>
        </div>
        </div>
      </motion.div>

      {/* ── Sub-hero text + feature grid — COMMENTED OUT (design not validated yet) ─ */}
      {false && (
      <div className="relative z-10 mx-auto mt-16 w-full max-w-[864px] px-5 md:px-8 lg:mt-20">
        <p className="max-w-2xl text-xl font-medium leading-snug tracking-tight text-[#2E3038] md:text-lg">
          Coordinating care across disciplines shouldn&apos;t mean hours of admin. Conference.care brings your entire care team into one room — virtually — so you can focus on what matters: the patient.
        </p>
        <ul className="mt-10 grid grid-cols-3 gap-12 md:gap-8 sm:grid-cols-1 sm:gap-y-7">
          <li>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF]">
              <svg className="h-5 w-5 text-[#4B7CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-semibold leading-none tracking-tight text-[#131722]">
              Multidisciplinary teams
            </h3>
            <p className="mt-2.5 max-w-[220px] text-[15px] font-normal leading-snug tracking-tight text-[#4A5168]">
              Connect GPs, specialists, and allied health in real-time video conferences.
            </p>
          </li>
          <li>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF]">
              <svg className="h-5 w-5 text-[#4B7CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12l2 2 4-4" />
                <path d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-semibold leading-none tracking-tight text-[#131722]">
              Medicare compliant
            </h3>
            <p className="mt-2.5 max-w-[220px] text-[15px] font-normal leading-snug tracking-tight text-[#4A5168]">
              Billing codes auto-applied. Documentation generated. Fully rebatable.
            </p>
          </li>
          <li>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF]">
              <svg className="h-5 w-5 text-[#4B7CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
            </div>
            <h3 className="mt-4 text-lg font-semibold leading-none tracking-tight text-[#131722]">
              Zero friction
            </h3>
            <p className="mt-2.5 max-w-[220px] text-[15px] font-normal leading-snug tracking-tight text-[#4A5168]">
              One click to join. No downloads, no accounts for participants. Just care.
            </p>
          </li>
        </ul>
      </div>
      )}

      {/* ── Verbrio AI bar — COMMENTED OUT (cards + bar) ─ */}
      {false && (<>
      <div className="sticky top-[35vh] z-30 mt-10 flex justify-center px-6">
        <motion.div
          ref={barRef}
          className="relative w-full max-w-[576px] lg:max-w-[640px] xl:max-w-[720px]"
        >
          {/* ── Cluely-style floating cards around bar ──── */}
          {FLOATING_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={i}
                className={`pointer-events-none absolute hidden lg:flex ${card.position}`}
                style={{
                  transform: cardsVisible
                    ? `translate(0px, 0px) rotate(${card.rotate}deg) scale(1)`
                    : `translate(${card.convergeX}px, ${card.convergeY}px) rotate(0deg) scale(0)`,
                  opacity: cardsVisible ? 1 : 0,
                  transition: "transform 1.6s cubic-bezier(0.23, 1, 0.32, 1), opacity 1s cubic-bezier(0.23, 1, 0.32, 1)",
                }}
              >
                <div
                  className="flex h-28 w-28 flex-col items-center justify-center gap-2 rounded-[22px] xl:h-36 xl:w-36 xl:rounded-[26px]"
                  style={{
                    background: card.bg,
                    boxShadow: `
                      14px 14px 36px rgba(200,190,178,0.5),
                      -10px -10px 28px rgba(255,255,255,0.75),
                      5px 5px 14px ${card.glow},
                      inset 2px 2px 2px rgba(255,255,255,0.6)
                    `,
                  }}
                >
                  <div className="absolute inset-0 overflow-hidden rounded-[22px] xl:rounded-[26px]">
                    <div
                      className="absolute inset-0 rounded-[22px] opacity-15 blur-[8px] xl:rounded-[26px]"
                      style={{ border: `10px solid ${card.accent}` }}
                    />
                    <div className="absolute inset-0 rounded-[22px] border-[5px] border-white/40 blur-[4px] xl:rounded-[26px]" />
                  </div>
                  <Icon
                    className="relative h-8 w-8 xl:h-10 xl:w-10"
                    style={{ color: card.accent }}
                    strokeWidth={1.6}
                  />
                  <span
                    className="relative text-xs font-semibold tracking-tight text-[#4A5168] xl:text-sm"
                  >
                    {card.label}
                  </span>
                </div>
              </div>
            );
          })}
          {/* Outer wrapper — border + shadow (never clipped, height-matched) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-[1] rounded-[20px] transform-gpu widget-border-shimmer"
            style={{
              height: barExpanded ? 280 : 56,
              padding: 2,
              transition: barExpanded
                ? "height 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.2s"
                : "height 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0s",
              boxShadow:
                "0 2px 10px rgba(168,152,132,0.22), 0 10px 32px rgba(172,156,136,0.25), 14px 14px 38px rgba(185,170,150,0.3), -14px -8px 30px rgba(255,252,248,0.45)",
            }}
          />
          {/* Inner content — clipPath animation (GPU compositing) */}
          <div
            className="relative w-full rounded-[20px] transform-gpu"
            style={{
              height: 280,
              clipPath: barExpanded
                ? "inset(0 0 0 0 round 20px)"
                : "inset(0 0 224px 0 round 20px)",
              transition: barExpanded
                ? "clip-path 0.7s cubic-bezier(0.23, 1, 0.32, 1) 0.2s"
                : "clip-path 0.5s cubic-bezier(0.23, 1, 0.32, 1) 0s",
              willChange: "clip-path",
              background: "#F6F4F2",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            {/* Inner glow layers */}
            <div className="absolute inset-0 overflow-hidden rounded-[20px]">
              <div className="absolute inset-0 rounded-[20px] border-[14px] border-[#D4C8BE] opacity-15 blur-[10px]" />
              <div className="absolute inset-0 rounded-[20px] border-8 border-white blur-[4px]" />
              <div className="absolute inset-0 rounded-[20px] border-[12px] border-[#D4A87C] opacity-10 blur-[14px]" />
            </div>

            {/* ── Bar header (always visible) ────────────── */}
            <div className="relative z-10 flex h-14 items-center gap-3 px-4">
              {/* Sparkle animation */}
              {(() => {
                const isActive = phase === "thinking" || phase === "responding";
                const starPath = "M4.55 2.45L3.5 0L2.45 2.45L0 3.5L2.45 4.55L3.5 7L4.55 4.55L7 3.5L4.55 2.45Z";
                return (
                  <div className="relative h-6 w-6">
                    {/* Small sparkle */}
                    <Sparkle className="absolute top-0 left-0" color={isActive ? "#4B7CF6" : "#A3ADC2"} />
                    {/* Large sparkle with shimmer + inner shadow */}
                    <svg
                      className="absolute top-0 left-0 overflow-visible"
                      width="7"
                      height="7"
                      viewBox="0 0 7 7"
                      fill="none"
                      style={{
                        transform: "translateX(8px) translateY(10px) scale(3)",
                      }}
                    >
                      <defs>
                        {/* Blue gradient fill */}
                        <linearGradient id="sparkle-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7AAEF8" />
                          <stop offset="50%" stopColor="#4B7CF6" />
                          <stop offset="100%" stopColor="#3A62E0" />
                        </linearGradient>
                        {/* Animated shimmer gradient — moves across the star */}
                        <linearGradient id="sparkle-shimmer-fill" x1="-1" y1="0" x2="0" y2="0" gradientUnits="objectBoundingBox">
                          <stop offset="0%" stopColor="#4B7CF6" />
                          <stop offset="30%" stopColor="#5B8AF7" />
                          <stop offset="45%" stopColor="#8BB4FF" />
                          <stop offset="50%" stopColor="#A8CEFF" />
                          <stop offset="55%" stopColor="#8BB4FF" />
                          <stop offset="70%" stopColor="#5B8AF7" />
                          <stop offset="100%" stopColor="#4B7CF6" />
                          <animateTransform
                            attributeName="gradientTransform"
                            type="translate"
                            values="-0.5 0; 1.5 0"
                            dur="0.9s"
                            repeatCount="indefinite"
                          />
                        </linearGradient>
                        {/* Inner shadow filter */}
                        <filter id="sparkle-inset-shadow">
                          <feOffset dx="0.3" dy="0.3" />
                          <feGaussianBlur stdDeviation="0.3" result="offset-blur" />
                          <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse" />
                          <feFlood floodColor="black" floodOpacity="0.35" result="color" />
                          <feComposite operator="in" in="color" in2="inverse" result="shadow" />
                          <feComposite operator="over" in="shadow" in2="SourceGraphic" />
                        </filter>
                      </defs>
                      <path
                        d={starPath}
                        fill={isActive ? "url(#sparkle-shimmer-fill)" : "#A3ADC2"}
                        filter={isActive ? "url(#sparkle-inset-shadow)" : "none"}
                        style={{ transition: "fill 0.5s ease" }}
                      />
                    </svg>
                  </div>
                );
              })()}

              {/* Status text */}
              <div className="relative flex-1">
                {/* Thinking state */}
                <span
                  className="absolute top-0 left-0 text-[15px] font-medium tracking-tight text-[#A3ADC2] transition-all duration-500"
                  style={{
                    opacity: phase === "thinking" ? 1 : 0,
                    filter:
                      phase === "thinking"
                        ? "blur(0px) brightness(1.2)"
                        : "blur(4px)",
                  }}
                >
                  Conference.care is analyzing...
                </span>

                {/* Response label */}
                <span
                  className="absolute top-0 left-0 text-[15px] font-medium tracking-tight text-[#A3ADC2] transition-all duration-500"
                  style={{
                    opacity: phase === "responding" ? 1 : 0,
                    filter:
                      phase === "responding" ? "blur(0px)" : "blur(4px)",
                  }}
                >
                  Conference.care Response
                </span>

                {/* Compact / typewriter state */}
                <span
                  className="text-[13.5px] font-medium tracking-tight text-[#4A5168] transition-all duration-500"
                  style={{
                    opacity:
                      phase === "idle" || phase === "converging" ? 1 : 0,
                  }}
                >
                  {typed}
                  <span className="animate-blink ml-0.5 inline-block h-[14px] w-[2px] rounded-full bg-[#4B7CF6] align-middle" />
                </span>
              </div>

              {/* Send button */}
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-[#7AAEF8] via-[#4B7CF6] to-[#3A62E0] shadow-[0_4px_14px_rgba(75,124,246,0.4)]">
                <svg
                  className="h-[15px] w-[15px] text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </div>
            </div>

            {/* ── Expanded response area ─────────────────── */}
            <div className="relative z-10 px-5 pb-5">
              <div className="h-px w-full bg-[#A3ADC2]/10" />
              <div className="mt-4 text-[15px] leading-[1.7] tracking-tight text-[#4A5168]">
                {allWords.map((w, idx) => {
                  const isVisible = idx < revealedWords;
                  return (
                    <span key={idx}>
                      {w.highlight ? (
                        <span
                          className="relative inline font-semibold text-[#2E3038] transition-all duration-300"
                          style={{
                            opacity: isVisible ? 1 : 0,
                            filter: isVisible ? "blur(0px)" : "blur(4px)",
                          }}
                        >
                          {/* Highlight plank behind text */}
                          <span
                            className="absolute -left-0.5 -z-10 h-[26px] w-[calc(100%+4px)] rounded bg-[#E8E3DD]"
                            style={{
                              backgroundImage:
                                "linear-gradient(97.76deg, rgba(255,255,255,0) 22.19%, rgba(255,255,255,0.5) 34.41%, rgba(255,255,255,0) 46.04%, rgba(255,255,255,0.13) 76.95%, rgba(255,255,255,0.5) 99.7%)",
                            }}
                          />
                          {w.word}
                        </span>
                      ) : (
                        <span
                          className="transition-all duration-300"
                          style={{
                            opacity: isVisible ? 1 : 0,
                            filter: isVisible ? "blur(0px)" : "blur(4px)",
                          }}
                        >
                          {w.word}
                        </span>
                      )}
                      {idx < allWords.length - 1 ? " " : ""}
                    </span>
                  );
                })}
              </div>

              {/* Source badges — appear after most text is revealed */}
              <div
                className="mt-4 flex flex-wrap gap-2 transition-all duration-500"
                style={{
                  opacity: revealedWords > totalWords * 0.8 ? 1 : 0,
                  transform:
                    revealedWords > totalWords * 0.8
                      ? "translateY(0)"
                      : "translateY(8px)",
                }}
              >
                {[
                  "patient-notes.pdf",
                  "care-plan-thompson.docx",
                ].map((src) => (
                  <span
                    key={src}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#ECE7E2] px-2.5 py-1 text-[11px] font-medium text-[#4A5168]"
                  >
                    <FileText className="h-3 w-3 text-[#4B7CF6]" />
                    {src}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      </>)}

      {/* Scroll room — COMMENTED OUT */}
      {false && (<div className="h-[120vh]" aria-hidden="true" />)}
    </section>
  );
}

// export { Hero195 }; // already exported above
