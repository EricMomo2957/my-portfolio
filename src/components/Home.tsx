"use client";

import Image from "next/image";
import { ArrowRight, ChevronDown, Globe, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

export default function HomeView() {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative min-h-[calc(100vh-5rem)] flex flex-col justify-between overflow-hidden focus:outline-none"
    >
      {/* Subtle Geometric Background Accent Arcs (matches reference studio aesthetic) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55 dark:opacity-15"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="840" cy="340" r="280" stroke="currentColor" strokeWidth="1" className="text-slate-400/40 dark:text-emerald-400/30" />
        <circle cx="840" cy="340" r="350" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 8" className="text-slate-400/35 dark:text-emerald-400/20" />
        <line x1="60" y1="0" x2="60" y2="700" stroke="currentColor" strokeWidth="0.75" className="text-slate-400/25 dark:text-white/10" />
        <line x1="1140" y1="0" x2="1140" y2="700" stroke="currentColor" strokeWidth="0.75" className="text-slate-400/25 dark:text-white/10" />
      </svg>

      {/* Left Vertical Editorial Rail */}
      <div
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center gap-4 absolute left-6 top-1/2 -translate-y-1/2 z-10 select-none"
      >
        <span className="w-px h-14 bg-slate-400/50 dark:bg-white/15" />
        <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-slate-500 dark:text-slate-400 [writing-mode:vertical-rl] rotate-180">
          DEVELOPMENT · DESIGN · STRATEGY
        </span>
        <span className="w-px h-14 bg-slate-400/50 dark:bg-white/15" />
      </div>

      {/* Right Vertical Social Rail (Desktop) */}
      <div className="hidden xl:flex flex-col items-center gap-4 absolute right-6 bottom-24 z-20 text-slate-600 dark:text-slate-300">
        <span className="w-px h-10 bg-slate-400/50 dark:bg-white/15" />
        <a href="https://github.com/EricMomo2957" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="GitHub" aria-label="GitHub">
          <FaGithub size={16} />
        </a>
        <a href="https://www.linkedin.com/in/eric-dominic-momo-4629373a2/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="LinkedIn" aria-label="LinkedIn">
          <FaLinkedin size={16} />
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="Twitter" aria-label="Twitter">
          <FaTwitter size={16} />
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="Instagram" aria-label="Instagram">
          <FaInstagram size={16} />
        </a>
      </div>

      {/* Main Asymmetric Hero Content */}
      <div className="max-w-6xl w-full mx-auto px-6 md:px-10 my-auto py-12 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Display Headline & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-400 tracking-wide">
                Hi, I&apos;m
              </p>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.03] uppercase text-[#141923] dark:text-white">
                Eric Dominic{" "}
                <span className="text-[#2563eb] dark:text-[#2ecc71]">Momo</span>
                <span className="text-[#2563eb] dark:text-[#2ecc71]">.</span>
              </h1>

              <div className="flex items-center gap-3 pt-1">
                <span className="h-[2px] w-10 bg-[#2563eb] dark:bg-[#2ecc71]" />
                <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-slate-600 dark:text-slate-300">
                  DEVELOPMENT | DESIGN | STRATEGY
                </p>
              </div>
            </div>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 max-w-lg leading-relaxed">
              A dedicated IT graduate, full-stack developer, and Design Associate passionate about building fast, accessible, and beautiful digital web products. Welcome to my portfolio.
            </p>

            {/* Architectural Rectangular CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white dark:bg-[#2ecc71] dark:hover:bg-[#27ae60] dark:text-slate-950 font-bold uppercase tracking-[0.12em] px-6 py-3.5 rounded-md text-xs flex items-center gap-2.5 transition-all shadow-lg shadow-blue-600/20 dark:shadow-[#2ecc71]/20 hover:-translate-y-0.5 active:scale-95"
              >
                View Projects <ArrowRight size={15} />
              </a>

              <a
                href="#experience"
                className="bg-white/80 hover:bg-white dark:bg-white/5 dark:hover:bg-white/10 text-[#141923] dark:text-white font-bold uppercase tracking-[0.12em] px-6 py-3.5 rounded-md text-xs transition-all border border-slate-300/90 dark:border-white/15 hover:border-[#2563eb] dark:hover:border-[#2ecc71]"
              >
                View Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-700 dark:text-slate-200 hover:text-[#2563eb] dark:hover:text-[#2ecc71] px-2 py-2 transition-colors"
              >
                <Send size={13} /> Let&apos;s Talk
              </a>
            </div>

            {/* Availability Status Strip (echoes reference bottom-left badge) */}
            <div className="pt-6 border-t border-slate-300/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 max-w-lg">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563eb] dark:bg-[#2ecc71] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2563eb] dark:bg-[#2ecc71]" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-slate-700 dark:text-slate-200">
                  Available for Design Associate &amp; Developer Positions
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Sage-Halo Architectural Portrait + Floating Meta Rail */}
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row items-center justify-center lg:justify-end gap-6">
            <div className="relative">
              {/* Soft Sage Circular Architectural Backdrop matching reference photo */}
              <div className="absolute -inset-4 rounded-full bg-[#9aa797]/65 dark:bg-[#2ecc71]/12 blur-[1px]" />
              <div className="absolute -inset-8 rounded-full border border-slate-400/35 dark:border-emerald-400/20 pointer-events-none" />

              {/* Circular Portrait Frame */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full overflow-hidden border-[5px] border-white dark:border-[#11241a] shadow-2xl bg-[#9aa797]/40 dark:bg-slate-900">
                <Image
                  src="/images/daddy_manhwa.jpg"
                  alt="Eric Dominic Momo"
                  fill
                  sizes="(max-width: 768px) 288px, 320px"
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  priority
                />
              </div>

              {/* Floating Location Micro-Card (echoes "BASED IN" panel on right of portrait) */}
              <div className="hidden sm:flex flex-col gap-2.5 absolute -right-6 bottom-6 bg-white/90 dark:bg-[#091610]/95 backdrop-blur-md border border-slate-200/90 dark:border-white/10 rounded-lg px-4 py-3 shadow-lg text-left">
                <div className="flex items-start gap-2">
                  <MapPin size={13} className="text-[#2563eb] dark:text-[#2ecc71] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[9px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                      Based In
                    </p>
                    <p className="text-xs font-bold text-[#141923] dark:text-white leading-tight">
                      Cebu City, PH
                    </p>
                  </div>
                </div>
                <div className="pt-2 border-t border-slate-200/80 dark:border-white/10 flex items-center gap-2">
                  <Globe size={12} className="text-slate-500 dark:text-[#2ecc71] shrink-0" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    BSIT · June 2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Strip: Scroll Prompt + Mobile/Tablet Social Icons */}
      <div className="max-w-6xl w-full mx-auto px-6 md:px-10 pb-6 relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-slate-300/60 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors uppercase tracking-[0.14em] text-[11px] font-semibold"
          >
            <span>Scroll down to explore</span>
            <ChevronDown size={15} className="animate-bounce text-[#2563eb] dark:text-[#2ecc71]" />
          </a>

          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300 xl:hidden">
            <a href="https://github.com/EricMomo2957" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="GitHub" aria-label="GitHub">
              <FaGithub size={16} />
            </a>
            <a href="https://www.linkedin.com/in/eric-dominic-momo-4629373a2/" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="LinkedIn" aria-label="LinkedIn">
              <FaLinkedin size={16} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="Twitter" aria-label="Twitter">
              <FaTwitter size={16} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" title="Instagram" aria-label="Instagram">
              <FaInstagram size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
