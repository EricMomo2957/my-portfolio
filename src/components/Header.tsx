"use client";

import { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Menu,
  X,
  User,
  Briefcase,
  FileText,
  Mail,
  Home as HomeIcon,
  Send
} from "lucide-react";

interface HeaderProps {
  isDark?: boolean;
  toggleDarkMode?: () => void;
}

const navItems = [
  { label: "Home", id: "home", icon: <HomeIcon size={16} /> },
  { label: "About", id: "about", icon: <User size={16} /> },
  { label: "Projects", id: "projects", icon: <Briefcase size={16} /> },
  { label: "Experience", id: "experience", icon: <FileText size={16} /> },
  { label: "Contact", id: "contact", icon: <Mail size={16} /> }
];

export default function Header({ isDark = true, toggleDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [fallbackActiveId, setFallbackActiveId] = useState<string | null>(null);

  useEffect(() => {
    const supportsNative =
      typeof CSS !== "undefined" &&
      typeof CSS.supports === "function" &&
      CSS.supports("scroll-target-group: auto");

    if (supportsNative) {
      const syncAriaCurrent = () => {
        const navs = document.querySelectorAll("nav.scrollspy-nav");
        navs.forEach((nav) => {
          const currentLink = nav.querySelector("a:target-current");
          nav.querySelectorAll("a.scrollspy-link").forEach((link) => {
            link.setAttribute("aria-current", link === currentLink ? "true" : "false");
          });
        });
      };

      const frame = requestAnimationFrame(syncAriaCurrent);
      document.addEventListener("scrollend", syncAriaCurrent);
      window.addEventListener("hashchange", syncAriaCurrent);

      return () => {
        cancelAnimationFrame(frame);
        document.removeEventListener("scrollend", syncAriaCurrent);
        window.removeEventListener("hashchange", syncAriaCurrent);
      };
    }

    // Fallback for browsers without scroll-target-group (Firefox, Safari, older browsers)
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const initFrame = requestAnimationFrame(() => {
      setFallbackActiveId((prev) => prev ?? "home");
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setFallbackActiveId(id);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      cancelAnimationFrame(initFrame);
      observer.disconnect();
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md dark:bg-[#060e0a]/90 bg-white/90 border-b dark:border-white/10 border-slate-200/80 transition-colors duration-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-[#2ecc71] flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-[#2ecc71]/20 group-hover:scale-105 transition-transform">
            EM
          </div>
          <div>
            <span className="block text-base font-extrabold dark:text-white text-slate-900 tracking-tight leading-none group-hover:text-[#2ecc71] transition-colors">
              Eric Dominic Momo
            </span>
            <p className="text-[10px] text-[#2ecc71] font-mono tracking-wider uppercase font-bold mt-1">
              Design Associate &amp; Developer
            </p>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="scrollspy-nav hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-white/5 p-1.5 rounded-full border dark:border-white/10 border-slate-200/80"
        >
          {navItems.map((item) => {
            const isFallbackActive = fallbackActiveId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={fallbackActiveId !== null ? (isFallbackActive ? "true" : "false") : undefined}
                className={`scrollspy-link flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all dark:text-slate-300 text-slate-600 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-white/10 ${
                  isFallbackActive ? "target-current" : ""
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Header Actions */}
        <div className="flex items-center gap-3">
          {/* Hire Me CTA Button */}
          <a
            href="#contact"
            className="hidden sm:flex items-center gap-2 bg-[#2ecc71] hover:bg-[#27ae60] text-slate-950 font-bold px-4 py-2 rounded-full text-xs transition-all shadow-md shadow-[#2ecc71]/20 hover:scale-105 active:scale-95"
          >
            <Send size={14} /> Hire Me
          </a>

          {/* Dark / Light Theme Toggle */}
          {toggleDarkMode && (
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 dark:text-amber-400 text-slate-700 hover:scale-105 transition-all cursor-pointer"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 rounded-xl dark:bg-white/5 bg-slate-100 border dark:border-white/10 border-slate-200 dark:text-white text-slate-800 cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="scrollspy-nav lg:hidden dark:bg-[#081510] bg-white border-b dark:border-white/10 border-slate-200 p-4 space-y-2"
        >
          {navItems.map((item) => {
            const isFallbackActive = fallbackActiveId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={fallbackActiveId !== null ? (isFallbackActive ? "true" : "false") : undefined}
                className={`scrollspy-link w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all text-left dark:text-slate-200 text-slate-700 hover:bg-slate-100 dark:hover:bg-white/5 ${
                  isFallbackActive ? "target-current" : ""
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
