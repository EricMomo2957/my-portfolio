"use client";

import { useEffect, useState } from "react";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";

interface HeaderProps {
  isDark?: boolean;
  toggleDarkMode?: () => void;
}

const navItems = [
  { label: "Home", id: "home" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Contact", id: "contact" }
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
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#eef1f5]/90 dark:bg-[#060e0a]/90 border-b border-slate-300/60 dark:border-white/10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 md:px-10 h-20 flex items-center justify-between gap-4">
        {/* Minimalist Architectural Brand Mark */}
        <a
          href="#home"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-3 group text-left shrink-0"
        >
          <div className="w-9 h-9 rounded-md border-2 border-[#2563eb] dark:border-[#2ecc71] flex items-center justify-center text-[#2563eb] dark:text-[#2ecc71] font-black text-sm tracking-tighter group-hover:bg-[#2563eb] group-hover:text-white dark:group-hover:bg-[#2ecc71] dark:group-hover:text-slate-950 transition-colors">
            EM
          </div>
          <div className="leading-none">
            <span className="block text-sm sm:text-[15px] font-bold tracking-[0.14em] uppercase text-[#141923] dark:text-white group-hover:text-[#2563eb] dark:group-hover:text-[#2ecc71] transition-colors">
              Eric Dominic <span className="font-normal text-slate-500 dark:text-slate-400">Momo</span>
            </span>
            <p className="text-[9px] text-slate-500 dark:text-[#2ecc71] font-mono tracking-[0.18em] uppercase font-semibold mt-1">
              Design Associate &amp; Developer
            </p>
          </div>
        </a>

        {/* Clean Uppercase Underline Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="scrollspy-nav hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {navItems.map((item) => {
            const isFallbackActive = fallbackActiveId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={fallbackActiveId !== null ? (isFallbackActive ? "true" : "false") : undefined}
                className={`scrollspy-link py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600 dark:text-slate-300 hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors ${
                  isFallbackActive ? "target-current" : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Header Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Architectural Outlined CTA */}
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 border border-slate-400/70 dark:border-[#2ecc71]/50 bg-white/70 dark:bg-white/[0.03] hover:border-[#2563eb] hover:bg-[#2563eb] hover:text-white dark:hover:border-[#2ecc71] dark:hover:bg-[#2ecc71] dark:hover:text-slate-950 text-[#141923] dark:text-white font-bold uppercase tracking-[0.14em] px-4 py-2 rounded-md text-[11px] transition-all"
          >
            Hire Me <ArrowRight size={13} />
          </a>

          {/* Dark / Light Theme Toggle */}
          {toggleDarkMode && (
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-md bg-white/70 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 text-slate-700 dark:text-amber-400 hover:border-[#2563eb] dark:hover:border-[#2ecc71] transition-colors cursor-pointer"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2.5 rounded-md bg-white/70 dark:bg-white/5 border border-slate-300/80 dark:border-white/10 text-slate-800 dark:text-white cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="scrollspy-nav lg:hidden bg-[#f4f6f9] dark:bg-[#081510] border-b border-slate-300/70 dark:border-white/10 p-4 space-y-1.5"
        >
          {navItems.map((item) => {
            const isFallbackActive = fallbackActiveId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={fallbackActiveId !== null ? (isFallbackActive ? "true" : "false") : undefined}
                className={`scrollspy-link block w-full px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-white/5 transition-all ${
                  isFallbackActive ? "target-current" : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-[#2563eb] dark:bg-[#2ecc71] text-white dark:text-slate-950 font-bold uppercase tracking-[0.14em] px-4 py-2.5 rounded-md text-xs"
          >
            Hire Me <ArrowRight size={13} />
          </a>
        </nav>
      )}
    </header>
  );
}
