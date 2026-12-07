"use client";
import { useState, useEffect } from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from "react-icons/fa";
import Header from "@/components/Header";
import HomeView from "@/components/Home";
import AboutMe from "@/components/AboutMe";
import Portfolio from "@/components/Portfolio";
import Contact from "@/components/Contact";
import WaveBackground from "@/components/WaveBackground";
import CursorSpotlight from "@/components/CursorSpotlight";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true);
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "light") {
        setIsDark(false);
        document.documentElement.classList.remove("dark");
      } else {
        setIsDark(true);
        document.documentElement.classList.add("dark");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleDarkMode = () => {
    setIsDark((prev) => {
      const next = !prev;
      localStorage.setItem("theme", next ? "dark" : "light");
      if (next) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
      return next;
    });
  };

  const themeClass = !mounted
    ? "dark bg-[#060e0a] text-emerald-50/90"
    : "dark:bg-[#060e0a] dark:text-emerald-50/90 bg-slate-50 text-slate-800";

  return (
    <div className={`flex flex-col min-h-screen transition-colors duration-300 relative overflow-x-clip ${themeClass}`}>
      <CursorSpotlight />
      <WaveBackground />
      {mounted && <ScrollToTop />}

      <Header
        isDark={mounted ? isDark : true}
        toggleDarkMode={mounted ? toggleDarkMode : undefined}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 relative z-10 divide-y dark:divide-white/10 divide-slate-200/80">
        <HomeView />
        <AboutMe />
        <Portfolio />
        <Contact />
      </main>

      <footer className="relative z-10 border-t dark:border-white/10 border-slate-200/80 dark:bg-[#060e0a]/60 bg-white/60 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs dark:text-slate-400 text-slate-500 font-medium">
          <p>© 2026 Eric Dominic Momo. All rights reserved.</p>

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
      </footer>
    </div>
  );
}