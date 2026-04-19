"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { CLIENT_LOGOS } from "@/lib/data/client-logos";

export function Hero195() {
  return (
    <section
      className="hero relative z-10 flex flex-col items-center overflow-hidden bg-[linear-gradient(183deg,#DBDBDB_-2.15%,#E5E5E5_29.37%,rgba(253,253,253,0.40)_86.85%)] bg-[length:100%_915px] bg-no-repeat pt-20 sm:pt-28 md:pt-32 lg:pt-[136px]"
    >
      {/* Background image — direct child of section */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        width={3000}
        height={1338}
        decoding="async"
        className="absolute left-1/2 top-0 h-full w-auto max-w-none flex-shrink-0 -translate-x-1/2"
        style={{ color: "transparent" }}
        src="/images/hero-bg.jpg"
      />

      {/* White blurred blobs — matching Bindplane reference */}
      <div className="absolute -top-[316px] left-1/2 h-[944px] w-[1046px] -translate-x-[calc(50%-230px)] rounded-full bg-white opacity-70 blur-3xl md:h-[700px] md:w-[800px] sm:h-[500px] sm:w-[600px]" />
      <div className="absolute -top-[357px] left-1/2 h-[712px] w-[867px] -translate-x-[calc(50%-410px)] rounded-full bg-white opacity-70 blur-3xl md:h-[500px] md:w-[650px] sm:h-[400px] sm:w-[450px]" />

      {/* White ellipse behind navbar logo */}
      <div className="absolute left-1/2 top-[20px] z-[5] h-[200px] w-[500px] -translate-x-1/2 rounded-full bg-white opacity-60 blur-[80px] md:h-[150px] md:w-[400px] sm:h-[120px] sm:w-[300px]" />

      {/* ── Content — centered via max-w container + grid ───── */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-center px-6 md:px-10 lg:px-16">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="col-span-12 col-start-1 mt-6 text-center text-[32px] font-medium leading-[1.1] tracking-tighter text-gray-900 sm:text-[40px] md:text-[48px] lg:col-span-8 lg:col-start-3 lg:text-[56px] lg:leading-[1.05] xl:text-[64px]"
        >
          <span>Case Conferencing That</span>
          <br />
          <span>
            Connects{" "}
            <span className="bg-[radial-gradient(84.32%_100%_at_49.77%_0%,#5B8AF7_46.14%,#3A62E0_100%)] bg-clip-text text-transparent">
              Every Clinician
            </span>
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="col-span-12 col-start-1 mx-auto mt-4 max-w-[478px] text-center text-[15px] leading-snug tracking-tight text-[#5C6370] sm:mt-5 sm:text-base md:text-[17px] lg:col-span-8 lg:col-start-3 lg:text-[18px]"
        >
          Connect GPs, specialists, and allied health professionals through Medicare-funded case conferences — in real time.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="col-span-12 col-start-1 mt-8 flex flex-row items-center justify-center gap-x-4 lg:col-span-8 lg:col-start-3"
        >
          {/* Get Started — primary */}
          <button
            className="h-12 cursor-pointer rounded-[6px] px-8 text-[15px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background:
                "radial-gradient(84.32% 100% at 49.77% 0%, #5B8AF7 46.14%, #3A62E0 100%)",
              boxShadow:
                "5px 8px 18px rgba(75,124,246,0.45), 2px 3px 5px rgba(0,0,0,0.15)",
            }}
          >
            Get Started
          </button>

          {/* Request a Demo — secondary */}
          <button
            className="flex h-12 cursor-pointer items-center gap-2 rounded-[6px] px-8 text-[15px] font-medium text-white transition-transform hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background:
                "radial-gradient(84.32% 100% at 49.77% 0%, #2E3038 46.14%, #1C1D22 100%)",
              boxShadow:
                "5px 8px 18px rgba(19,23,34,0.35), 2px 3px 5px rgba(0,0,0,0.15)",
            }}
          >
            Request a Demo
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>

      {/* ── Device frame — Bindplane reference structure ────── */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45 }}
        className="relative mx-auto mt-16 w-full max-w-[864px] px-5 sm:mt-10 md:px-8"
      >
        {/* Waves video — Huly-style background behind device.
            Temporarily disabled; keep the markup so we can restore it. */}
        {/*
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 aspect-[1.62025] w-[180%] max-w-none -translate-x-1/2 -translate-y-1/2"
          style={{
            mask: "radial-gradient(ellipse 55% 60% at 50% 50%, black 40%, transparent 85%)",
            WebkitMask: "radial-gradient(ellipse 55% 60% at 50% 50%, black 40%, transparent 85%)",
          }}
        >
          <video
            className="absolute inset-0 h-full w-full"
            width={1920}
            height={1185}
            autoPlay
            muted
            playsInline
            loop
          >
            <source src="/videos/waves.mp4" type="video/mp4" />
            <source src="/videos/waves.webm" type="video/webm" />
          </video>
        </div>
        */}

        <div className="relative z-[1] rounded-xl bg-white p-4 pt-9 shadow-[0_20px_40px_0_rgba(48,106,162,0.10),0_30px_80px_0_rgba(101,156,219,0.30)] sm:p-1.5 sm:pt-6">
          {/* 3 dots — window controls */}
          <div className="absolute left-4 top-3 flex gap-x-1.5 sm:left-2 sm:top-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E0E0E0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E0E0E0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E0E0E0]" />
          </div>

          {/* Inner screen */}
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#1a1a1c]">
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
                    backgroundColor: p.micOn
                      ? "#3d7eff"
                      : "rgba(11,13,16,0.2)",
                  }}
                >
                  <svg
                    className="h-1/2 w-1/2"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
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
            <div className="pointer-events-none absolute inset-0 rounded-lg text-white">
              {/* Meeting title — top left */}
              <div className="absolute left-5 top-5 flex flex-col lg:left-4 lg:top-4">
                <span className="text-[18px] font-medium leading-snug tracking-tight opacity-90 lg:text-base md:text-xs">
                  Case Conference — Mrs. Thompson
                </span>
                <span className="mt-0.5 flex items-center gap-x-1.5 text-xs font-medium leading-snug tracking-tight opacity-60 md:text-[8px]">
                  <svg
                    className="h-3.5 w-3.5 lg:h-3 lg:w-3"
                    viewBox="0 0 8 8"
                    fill="none"
                  >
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
                  <svg
                    className="h-5 w-5 md:h-3 md:w-3"
                    viewBox="0 0 22 22"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <path d="M8 21h8M12 17v4" />
                  </svg>
                </div>
                <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                  <svg
                    className="h-5 w-5 md:h-3 md:w-3"
                    viewBox="0 0 16 16"
                    fill="white"
                  >
                    <path d="M8 1a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3Z" />
                    <path d="M3 7a1 1 0 0 0-2 0 7 7 0 0 0 6 6.93V15a1 1 0 1 0 2 0v-1.07A7 7 0 0 0 15 7a1 1 0 1 0-2 0 5 5 0 0 1-10 0Z" />
                  </svg>
                </div>
                <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#ff4d4d] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                  <svg
                    className="h-[18px] w-[18px] md:h-3 md:w-3"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <line x1="2" y1="2" x2="14" y2="14" />
                    <line x1="14" y1="2" x2="2" y2="14" />
                  </svg>
                </div>
                <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                  <svg
                    className="h-5 w-5 md:h-3.5 md:w-3.5"
                    viewBox="0 0 22 22"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 8l5-3v12l-5-3V8z" />
                    <rect x="1" y="5" width="14" height="12" rx="2" />
                  </svg>
                </div>
                <div className="flex aspect-square h-11 items-center justify-center rounded-full bg-[#68686a] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.35)] md:h-7">
                  <svg
                    className="h-5 w-5 md:h-3 md:w-3"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18.125 1.875l-6.25 6.25M8.125 11.875l-6.25 6.25M10.625 1.875h7.5v7.5M1.875 10.625v7.5h7.5" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Logos marquee — inside hero, matching Bindplane layout ─ */}
      <div className="mx-auto mt-[92px] w-full max-w-7xl px-6 pb-10 md:px-10 lg:mt-[77px] lg:px-16 md:mt-16 sm:mt-[39px]">
        <p className="mb-8 text-center text-sm font-medium tracking-tighter text-[#5C6370]">
          Trusted by health practitioners at 100+ Australian practices
        </p>
        <div className="grid w-full overflow-x-hidden">
          <div className="flex w-full" style={{ animation: "scroll 30s linear infinite" }}>
            <ul className="flex w-full shrink-0 items-center justify-between">
              {CLIENT_LOGOS.map((logo) => (
                <li key={logo.id} className="px-[28px] lg:px-[20px] md:px-[16px] sm:px-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.image}
                    alt={logo.description}
                    className="h-8 w-auto max-w-none opacity-40 grayscale md:h-7 sm:h-6"
                  />
                </li>
              ))}
            </ul>
            <ul className="flex w-full shrink-0 items-center justify-between" aria-hidden="true">
              {CLIENT_LOGOS.map((logo) => (
                <li key={`${logo.id}-dup`} className="px-[28px] lg:px-[20px] md:px-[16px] sm:px-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={logo.image}
                    alt=""
                    className="h-8 w-auto max-w-none opacity-40 grayscale md:h-7 sm:h-6"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
