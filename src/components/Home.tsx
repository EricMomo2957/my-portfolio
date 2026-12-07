"use client";

import Image from "next/image";
import { ArrowRight, ChevronDown, Send } from "lucide-react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";

export default function HomeView() {
  return (
    <section
      id="home"
      tabIndex={-1}
      className="min-h-[calc(100vh-5rem)] dark:text-white text-slate-900 flex flex-col justify-between py-6 px-4 lg:px-6 max-w-6xl mx-auto relative focus:outline-none"
    >
      {/* Ambient Deep Emerald Glow Accent */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-[#2ecc71]/10 dark:bg-[#10b981]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#10b981]/10 dark:bg-[#059669]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main Hero Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto py-4 relative z-10">
        {/* Left Column: Text & Call to Action */}
        <div className="lg:col-span-7 space-y-4 lg:space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#2ecc71]/40 bg-[#2ecc71]/10 text-[#2ecc71] text-[11px] font-extrabold uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#2ecc71] animate-pulse" />
            <span>DEVELOPMENT | DESIGN | STRATEGY</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] dark:text-white text-slate-900">
            Hi, I&apos;m Eric Dominic <br className="hidden sm:inline" />Momo<span className="text-[#2ecc71]">.</span>
          </h1>

          <p className="text-sm md:text-base dark:text-slate-300 text-slate-600 max-w-xl leading-relaxed font-normal">
            A dedicated IT graduate, full-stack developer, and Design Associate passionate about building fast, accessible, and beautiful digital web products. Welcome to my portfolio.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="bg-[#2ecc71] hover:bg-[#27ae60] text-slate-950 font-bold px-7 py-3 rounded-full text-xs md:text-sm flex items-center gap-2 transition-all shadow-xl shadow-[#2ecc71]/20 hover:scale-105 active:scale-95"
            >
              View Projects <ArrowRight size={16} />
            </a>

            <a
              href="#experience"
              className="dark:bg-white/10 bg-white hover:bg-slate-100 dark:hover:bg-white/20 font-bold px-7 py-3 rounded-full text-xs md:text-sm transition-all active:scale-95 border dark:border-white/10 border-slate-200 shadow-xs"
            >
              View Resume
            </a>

            <a
              href="#contact"
              className="border border-[#2ecc71]/50 text-[#2ecc71] hover:bg-[#2ecc71]/10 font-bold px-7 py-3 rounded-full text-xs md:text-sm transition-all active:scale-95 flex items-center gap-2"
            >
              <Send size={14} /> Let&apos;s Talk
            </a>
          </div>
        </div>

        {/* Right Column: Circular Portrait */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80">
            {/* Circular Image Container */}
            <div className="w-full h-full rounded-full overflow-hidden border-4 border-[#2ecc71]/40 shadow-2xl relative dark:bg-slate-900 bg-slate-100 hover:border-[#2ecc71] transition-colors duration-500">
              <Image
                src="/images/daddy_manhwa.jpg"
                alt="Eric Dominic Momo"
                fill
                sizes="(max-width: 768px) 280px, 320px"
                className="object-cover object-top hover:scale-105 transition-transform duration-700"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hero Strip: Scroll Prompt + Social Icons */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t dark:border-white/10 border-slate-200/80 text-xs dark:text-slate-400 text-slate-500 font-medium relative z-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 hover:text-[#2ecc71] transition-colors"
        >
          <span>Scroll down to explore</span>
          <ChevronDown size={15} className="animate-bounce text-[#2ecc71]" />
        </a>

        {/* Social Icons */}
        <div className="flex items-center gap-4 dark:text-slate-300 text-slate-600">
          <a href="https://github.com/EricMomo2957" target="_blank" rel="noopener noreferrer" className="hover:text-[#2ecc71] transition-colors" title="GitHub" aria-label="GitHub">
            <FaGithub size={17} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2ecc71] transition-colors" title="LinkedIn" aria-label="LinkedIn">
            <FaLinkedin size={17} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2ecc71] transition-colors" title="Twitter" aria-label="Twitter">
            <FaTwitter size={17} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#2ecc71] transition-colors" title="Instagram" aria-label="Instagram">
            <FaInstagram size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
