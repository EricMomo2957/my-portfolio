"use client";

import {
  Code2,
  GraduationCap,
  Sparkles,
  Cpu,
  Award,
  Bot,
  Wrench,
  Layers,
  Palette,
  FileText,
  MapPin,
  Mail,
  Phone,
  Download,
  ArrowUpRight,
  ShieldCheck,
  Terminal,
  Database,
  Briefcase,
  Network
} from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaPhp,
  FaJava,
  FaGitAlt,
  FaFigma,
  FaCss3Alt
} from "react-icons/fa";
import {
  SiTypescript,
  SiPostgresql,
  SiMysql,
  SiCanva,
  SiBootstrap,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiFlutter,
  SiSqlite
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

export default function AboutMe() {
  const servicesData = [
    {
      title: "Full-Stack Web Development",
      category: "Web Development",
      desc: "Custom, high-performance web applications, client portal systems, RESTful APIs, and secure database solutions built with React, Next.js, Node.js, and PHP.",
      icon: <Code2 size={18} className="text-[#2563eb] dark:text-cyan-400" />
    },
    {
      title: "Canva & Digital Graphic Design",
      category: "Design & Branding",
      desc: "Eye-catching marketing collaterals, social media assets, pitch decks, flyers, and business brand visuals crafted using Canva Pro, Figma, and Photoshop.",
      icon: <Palette size={18} className="text-[#2563eb] dark:text-purple-400" />
    },
    {
      title: "AI Automation & Smart Chatbots",
      category: "AI Solutions",
      desc: "Streamline business operations with custom logic-based chatbots, Flowise AI workflows, OCR document extraction, and smart AI integrations.",
      icon: <Bot size={18} className="text-[#2563eb] dark:text-amber-400" />
    },
    {
      title: "Cloud Deployment & Web Hosting",
      category: "Cloud & Hosting",
      desc: "Production-ready deployments on Vercel and Railway with custom domain binding, SSL encryption, and secure network infrastructure setup.",
      icon: <Network size={18} className="text-[#2563eb] dark:text-rose-400" />
    }
  ];

  const arsenalCategories = [
    {
      title: "UI/UX Design",
      subtitle: "Interface Architecture & Wireframing",
      count: "2 Tools",
      tools: [
        { name: "Figma", desc: "Wireframing & Prototyping", icon: <FaFigma size={17} className="text-rose-500 dark:text-rose-400" /> },
        { name: "Canva UI", desc: "Layouts & Mockups", icon: <SiCanva size={17} className="text-cyan-600 dark:text-cyan-300" /> }
      ]
    },
    {
      title: "Graphic Design",
      subtitle: "Vector Assets & Brand Visuals",
      count: "4 Tools",
      tools: [
        { name: "Canva Pro", desc: "Layouts & Social Assets", icon: <SiCanva size={17} className="text-cyan-600 dark:text-cyan-400" /> },
        { name: "MS PowerPoint", desc: "Pitch Decks & Vectors", icon: <FileText size={17} className="text-amber-600 dark:text-amber-400" /> },
        { name: "Photoshop", desc: "Photo Retouch & Graphics", icon: <Palette size={17} className="text-blue-600 dark:text-blue-400" /> },
        { name: "Photopea", desc: "In-Browser Graphics", icon: <Palette size={17} className="text-emerald-600 dark:text-emerald-400" /> }
      ]
    },
    {
      title: "Video & Motion",
      subtitle: "Motion Graphics & Dynamic Cuts",
      count: "3 Tools",
      tools: [
        { name: "CapCut", desc: "Short-Form & Keyframes", icon: <Sparkles size={17} className="text-emerald-600 dark:text-emerald-400" /> },
        { name: "Canva Video", desc: "Animated Typography", icon: <SiCanva size={17} className="text-cyan-600 dark:text-cyan-400" /> },
        { name: "Adobe Express", desc: "Social Media & Reels", icon: <Palette size={17} className="text-rose-500 dark:text-rose-400" />, spanFull: true }
      ]
    },
    {
      title: "Web-App Development",
      subtitle: "IDEs, Version Control & Editors",
      count: "4 Tools",
      tools: [
        { name: "VS Code", desc: "Primary Dev Studio", icon: <Code2 size={17} className="text-sky-600 dark:text-sky-400" /> },
        { name: "Git & GitHub", desc: "Branches & CI/CD", icon: <FaGitAlt size={17} className="text-amber-600 dark:text-amber-500" /> },
        { name: "XAMPP Stack", desc: "Apache & MySQL Local", icon: <Wrench size={17} className="text-emerald-600 dark:text-emerald-400" /> },
        { name: "Postman", desc: "API Testing & Auth", icon: <Terminal size={17} className="text-rose-500 dark:text-rose-400" /> }
      ]
    },
    {
      title: "AI & Automation",
      subtitle: "Chatbot Logic, OCR & Architecture",
      count: "4 Tools",
      tools: [
        { name: "Flowise AI", desc: "Logic-Based Chatbots", icon: <Bot size={17} className="text-purple-600 dark:text-purple-400" /> },
        { name: "Tesseract OCR", desc: "Study Load Extraction", icon: <Cpu size={17} className="text-cyan-600 dark:text-cyan-400" /> },
        { name: "OOP & MVC", desc: "Structured Architecture", icon: <ShieldCheck size={17} className="text-amber-600 dark:text-amber-400" /> },
        { name: "SOLID Principles", desc: "Scalable Clean Code", icon: <Layers size={17} className="text-emerald-600 dark:text-emerald-400" /> }
      ]
    },
    {
      title: "Tech Stack & Cloud",
      subtitle: "Full-Stack Frameworks, Languages & Databases",
      count: "16 Tools",
      wide: true,
      tools: [
        { name: "C#", desc: "OOP & Desktop/API", icon: <TbBrandCSharp size={17} className="text-emerald-700 dark:text-[#2ecc71]" /> },
        { name: "CSS3", desc: "Modern Stylesheets", icon: <FaCss3Alt size={17} className="text-blue-600 dark:text-blue-400" /> },
        { name: "JavaScript", desc: "Web Logic & DOM", icon: <SiJavascript size={17} className="text-amber-500 dark:text-[#F7DF1E]" /> },
        { name: "Java", desc: "OOP Architecture", icon: <FaJava size={17} className="text-amber-600 dark:text-orange-400" /> },
        { name: "HTML5", desc: "Semantic Markup", icon: <SiHtml5 size={17} className="text-orange-600 dark:text-orange-400" /> },
        { name: "PHP", desc: "Backend & PSR-4", icon: <FaPhp size={17} className="text-indigo-600 dark:text-indigo-300" /> },
        { name: "Python", desc: "Data & Automation", icon: <FaPython size={17} className="text-sky-600 dark:text-sky-400" /> },
        { name: "Node.js", desc: "Backend Runtime", icon: <FaNodeJs size={17} className="text-emerald-600 dark:text-emerald-400" /> },
        { name: "Bootstrap", desc: "Responsive UI Kit", icon: <SiBootstrap size={17} className="text-purple-600 dark:text-purple-400" /> },
        { name: "Flutter", desc: "Cross-Platform Apps", icon: <SiFlutter size={17} className="text-sky-600 dark:text-sky-400" /> },
        { name: "MySQL", desc: "Relational Database", icon: <SiMysql size={17} className="text-sky-700 dark:text-sky-400" /> },
        { name: "SQLite", desc: "Embedded Database", icon: <SiSqlite size={17} className="text-sky-800 dark:text-sky-300" /> },
        { name: "React 19", desc: "Modern UI Library", icon: <FaReact size={17} className="text-cyan-600 dark:text-cyan-400" /> },
        { name: "TypeScript", desc: "Strict Typing", icon: <SiTypescript size={17} className="text-blue-600 dark:text-blue-400" /> },
        { name: "PostgreSQL", desc: "Relational DB & PgPool", icon: <SiPostgresql size={17} className="text-cyan-700 dark:text-cyan-400" /> },
        { name: "Tailwind CSS", desc: "Utility-First Styling", icon: <SiTailwindcss size={17} className="text-sky-600 dark:text-sky-400" /> }
      ]
    }
  ];

  return (
    <section id="about" tabIndex={-1} className="w-full focus:outline-none">
      {/* BAND 1: Horizontal Editorial Services Strip (echoes "WHAT I DO" band in reference photo) */}
      <div className="w-full bg-[#eef1f5]/90 dark:bg-[#060e0a]/90 border-b border-slate-200/90 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-14 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Intro Column (3 cols) */}
            <div className="lg:col-span-3 space-y-2.5 lg:pr-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb] dark:text-[#2ecc71]">
                Services &amp; Offerings
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#141923] dark:text-white tracking-tight leading-tight">
                Services &amp; Expertise
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Tailored digital solutions spanning full-stack web applications, Canva &amp; digital brand design, smart AI automation, and cloud deployment.
              </p>
            </div>

            {/* Right 4-Column Horizontal Service Grid with Hairline Dividers (9 cols) */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-slate-300/70 dark:divide-white/10">
              {servicesData.map((service) => (
                <div
                  key={service.title}
                  className="py-5 sm:p-4 lg:py-1 lg:px-5 first:pt-0 lg:first:pl-4 last:pb-0 space-y-2.5 group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-md bg-white dark:bg-white/[0.04] border border-slate-300/80 dark:border-white/10 flex items-center justify-center shrink-0 shadow-xs">
                      {service.icon}
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-[#141923] dark:text-white group-hover:text-[#2563eb] dark:group-hover:text-[#2ecc71] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BAND 2: Editorial About Me, Education, Accolades & Technical Arsenal */}
      <div className="w-full bg-white/95 dark:bg-[#08130e]/90 border-b border-slate-200/90 dark:border-white/10">
        <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 space-y-14">
          {/* Editorial Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/10">
            <div className="space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb] dark:text-[#2ecc71]">
                Profile &amp; Background
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-[#141923] dark:text-white tracking-tight">
                About Me
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
                Full-Stack Developer &amp; Design Associate dedicated to creating intuitive, responsive web applications with clean, modern code.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="/Eric_Dominic_Momo_Resume.pdf"
                download="Eric_Dominic_Momo_Resume.pdf"
                className="inline-flex items-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white dark:bg-[#2ecc71] dark:hover:bg-[#27ae60] dark:text-slate-950 font-bold uppercase tracking-[0.1em] px-5 py-2.5 rounded-md text-[11px] transition-all shadow-sm cursor-pointer"
              >
                <Download size={14} /> Download Resume (.pdf)
              </a>
              <a
                href="/Eric_Dominic_Momo_Cover_Letter.pdf"
                download="Eric_Dominic_Momo_Cover_Letter.pdf"
                className="inline-flex items-center gap-2 bg-[#f5f7fa] hover:bg-slate-200/80 dark:bg-white/[0.04] dark:hover:bg-white/10 text-[#141923] dark:text-slate-200 px-4 py-2.5 rounded-md text-[11px] font-semibold uppercase tracking-[0.1em] border border-slate-300/80 dark:border-white/10 transition-all cursor-pointer"
              >
                <FileText size={14} /> Cover Letter
              </a>
            </div>
          </div>

          {/* Asymmetric 12-Column Editorial Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column (7 cols): Craft Narrative, Milestones, Capability Bar & Experience Highlights */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#2563eb] dark:text-cyan-400">
                  <span className="text-[#2563eb] dark:text-[#2ecc71]">&gt;_</span>
                  <span className="tracking-[0.16em] uppercase">DESIGN &amp; FULL-STACK CRAFT</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#141923] dark:text-white tracking-tight leading-snug">
                  Design-First Aesthetics Coupled with Robust Backend Architecture
                </h3>

                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 text-justify [text-align-last:left]">
                  I am <strong className="text-[#141923] dark:text-white font-bold">Eric Dominic Momo</strong>, an Information Technology graduate specializing in full-stack development, responsive UI design, and automated database workflows. Ever since writing my first line of code at the <strong className="text-[#141923] dark:text-white font-bold">University of Cebu – Main Campus</strong>, I have merged technical backend logic with clean visual design.
                </p>
              </div>

              {/* Core Engineering Milestones (Architectural Stacked Rows) */}
              <div className="space-y-3">
                <h4 className="text-[11px] font-mono font-bold uppercase tracking-[0.18em] text-[#2563eb] dark:text-[#2ecc71]">
                  Core Engineering Milestones:
                </h4>

                <div className="rounded-xl border border-slate-200/90 dark:border-white/10 divide-y divide-slate-200/80 dark:divide-white/10 bg-[#f8f9fb] dark:bg-white/[0.02] overflow-hidden">
                  <div className="p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-xs text-[#141923] dark:text-white">
                      <span className="flex items-center gap-2 text-[#2563eb] dark:text-emerald-400 font-mono">
                        <Terminal size={14} /> KATD Solutions &amp; Loan System Backend
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">June – August 2026</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Co-founded KATD Solutions; architected the backend API in <strong className="text-[#141923] dark:text-emerald-400">Node.js, Express &amp; PostgreSQL</strong> for the UC METC Campus loan monitoring system, automating Flat-Rate and Diminishing Balance interest schedules.
                    </p>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-xs text-[#141923] dark:text-white">
                      <span className="flex items-center gap-2 text-[#2563eb] dark:text-blue-400 font-mono">
                        <Wrench size={14} /> CoreLogic Internship &amp; MentorLog
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">February – May 2026</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Maintained client websites in <strong className="text-[#141923] dark:text-blue-400">WordPress &amp; Elementor</strong> and designed graphic assets in Canva/Photoshop, while independently developing <strong className="text-[#141923] dark:text-blue-400">MentorLog</strong> (React 19/MySQL) to automate OJT attendance tracking.
                    </p>
                  </div>

                  <div className="p-4 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-xs text-[#141923] dark:text-white">
                      <span className="flex items-center gap-2 text-[#2563eb] dark:text-purple-400 font-mono">
                        <Layers size={14} /> Capstone Leadership (ChronoNav)
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">Aug – Dec 2025</span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      Served as Lead Developer orchestrating the team&apos;s Git/GitHub repository and integrated <strong className="text-[#141923] dark:text-purple-400">Tesseract OCR</strong> to convert printed student study load schedules into interactive campus navigation routes.
                    </p>
                  </div>
                </div>
              </div>

              {/* 3 Capability Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#141923] dark:text-white">
                    <Code2 size={15} className="text-[#2563eb] dark:text-[#2ecc71]" /> Full-Stack Dev
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-1 block">
                    Node.js, Express &amp; React
                  </span>
                </div>

                <div className="p-3.5 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#141923] dark:text-white">
                    <Palette size={15} className="text-[#2563eb] dark:text-rose-400" /> UI/UX &amp; Design
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-1 block">
                    Figma, Canva &amp; Photoshop
                  </span>
                </div>

                <div className="p-3.5 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#141923] dark:text-white">
                    <Database size={15} className="text-[#2563eb] dark:text-cyan-400" /> APIs &amp; DBs
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-1 block">
                    PostgreSQL, MySQL &amp; REST
                  </span>
                </div>
              </div>

              {/* Experience Highlights Card */}
              <div className="p-6 rounded-xl bg-[#f8f9fb] dark:bg-white/[0.02] border border-slate-200/90 dark:border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#2563eb] dark:text-blue-400">
                    <Briefcase size={15} />
                    <span className="tracking-[0.16em] uppercase">EXPERIENCE</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded bg-[#2563eb]/10 text-[#2563eb] dark:bg-blue-500/10 dark:text-blue-400 text-[11px] font-mono font-bold border border-[#2563eb]/20 dark:border-blue-500/20">
                    2026
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                  <div className="space-y-1.5">
                    <h4 className="text-sm font-bold text-[#141923] dark:text-white">
                      Full-Stack &amp; Backend Engineer
                    </h4>
                    <p className="text-[11px] font-mono text-[#2563eb] dark:text-[#2ecc71] font-semibold">
                      KATD Solutions • UC Coop Loan System
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#2563eb] dark:text-[#2ecc71] font-bold">▸</span>
                        Built loan amortization and cooperative financial calculation engines in Node.js/PostgreSQL.
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#2563eb] dark:text-[#2ecc71] font-bold">▸</span>
                        Streamlined approval routing and compiled OpenXML Excel transaction audits.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-1.5 md:border-l md:border-slate-200/90 dark:md:border-white/10 md:pl-5">
                    <h4 className="text-sm font-bold text-[#141923] dark:text-white">
                      IT Admin Assistant &amp; Web Development Intern
                    </h4>
                    <p className="text-[11px] font-mono text-[#2563eb] dark:text-blue-400 font-semibold">
                      CoreLogic Consulting &amp; System, Inc.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-1">
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#2563eb] dark:text-blue-400 font-bold">▸</span>
                        Maintained client websites using WordPress/Elementor and produced graphic assets in Canva &amp; Photoshop.
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-[#2563eb] dark:text-blue-400 font-bold">▸</span>
                        Independently engineered and deployed MentorLog for student intern tracking.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column (5 cols): Sage Editorial Education Card + Accolades Grid */}
            <div className="lg:col-span-5 space-y-6">
              {/* Sage-Slate Architectural Feature Card (echoes sage green panel in reference photo) */}
              <div className="p-6 sm:p-7 rounded-xl bg-[#9aa797] text-white dark:bg-[#0b1b13] border border-[#8b9888] dark:border-emerald-500/20 shadow-sm space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs font-bold text-white/85 dark:text-[#2ecc71]">
                    <GraduationCap size={15} />
                    <span className="tracking-[0.18em] uppercase">EDUCATION</span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                      BS in Information Technology
                    </h3>
                    <p className="text-sm font-bold text-white/95 dark:text-cyan-400">
                      University of Cebu – Main Campus
                    </p>
                    <p className="text-xs text-white/80 dark:text-slate-400 font-mono">
                      Graduation: June 2026 • Cebu City, PH
                    </p>
                  </div>
                </div>

                {/* Quick Contact & Location Chips */}
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-md bg-white/15 dark:bg-white/[0.04] border border-white/20 dark:border-white/10 text-white">
                    <MapPin size={13} className="text-white dark:text-[#2ecc71] shrink-0" />
                    <span className="truncate">Cebu City, 6000 Philippines</span>
                  </div>
                  <a
                    href="mailto:momoe2957@gmail.com"
                    className="flex items-center justify-between p-2.5 rounded-md bg-white/15 hover:bg-white/25 dark:bg-white/[0.04] dark:hover:bg-white/10 border border-white/20 dark:border-white/10 text-white transition-all group"
                  >
                    <div className="flex items-center gap-2.5 truncate">
                      <Mail size={13} className="text-white dark:text-[#2ecc71] shrink-0" />
                      <span className="truncate">momoe2957@gmail.com</span>
                    </div>
                    <ArrowUpRight size={12} className="text-white/80 group-hover:text-white shrink-0" />
                  </a>
                  <div className="flex items-center gap-2.5 p-2.5 rounded-md bg-white/15 dark:bg-white/[0.04] border border-white/20 dark:border-white/10 text-white">
                    <Phone size={13} className="text-white dark:text-[#2ecc71] shrink-0" />
                    <span>+63 935 273 7624</span>
                  </div>
                </div>

                {/* Current Status Box */}
                <div className="p-4 rounded-lg bg-black/15 dark:bg-white/[0.03] border border-white/15 dark:border-white/10 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-white dark:text-cyan-400 font-mono">
                    <span className="w-2 h-2 rounded-full bg-white dark:bg-[#2ecc71] animate-pulse" />
                    <span>Current Status</span>
                  </div>
                  <p className="text-xs text-white/90 dark:text-slate-300 leading-relaxed">
                    Open for full-time IT roles, Associate Web Developer, Design Associate, and freelance full-stack projects.
                  </p>
                </div>
              </div>

              {/* Key Accolades & Accreditations 2x2 Architectural Grid */}
              <div className="p-6 rounded-xl bg-[#f8f9fb] dark:bg-white/[0.02] border border-slate-200/90 dark:border-white/10 space-y-4">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-[#2563eb] dark:text-[#2ecc71]">
                  <Award size={15} />
                  <span className="tracking-[0.16em] uppercase">KEY ACCOLADES &amp; ACCREDITATIONS</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-lg bg-white dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 space-y-1">
                    <div className="text-base font-black text-[#141923] dark:text-amber-400">CCNAv7</div>
                    <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold">Cisco Certified (SRWE &amp; ITN)</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Routing &amp; Switching</div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-white dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 space-y-1">
                    <div className="text-base font-black text-[#2563eb] dark:text-cyan-400">ChronoNav</div>
                    <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold">Capstone Lead Developer</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">OCR Schedule Extraction</div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-white dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 space-y-1">
                    <div className="text-base font-black text-[#2563eb] dark:text-[#2ecc71]">3+ Systems</div>
                    <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold">Production &amp; In-House</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Full-Stack Deployments</div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-white dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 space-y-1">
                    <div className="text-base font-black text-[#141923] dark:text-purple-400">KATD Solutions</div>
                    <div className="text-xs text-slate-700 dark:text-slate-300 font-semibold">Co-Founder &amp; Systems Lead</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Cooperative FinTech</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TECHNICAL ARSENAL SECTION */}
          <div className="space-y-8 pt-10 border-t border-slate-200 dark:border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-[#2563eb] dark:text-[#2ecc71] font-bold">
                  <Code2 size={14} /> Skills &amp; Tooling
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-[#141923] dark:text-white tracking-tight">
                  Technical Arsenal
                </h3>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm">
                Curated engineering toolkits, design suites, and backend datastores verified in production.
              </p>
            </div>

            {/* Structured Architectural Grid (5 standard cards + 1 wide full-stack card) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {arsenalCategories.map((cat) => (
                <div
                  key={cat.title}
                  className={`p-5 rounded-xl bg-[#f8f9fb] dark:bg-white/[0.02] border border-slate-200/90 dark:border-white/10 hover:border-[#2563eb]/40 dark:hover:border-[#2ecc71]/40 transition-colors space-y-4 ${
                    cat.wide ? "md:col-span-2 lg:col-span-3" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-200/80 dark:border-white/10">
                    <div>
                      <h4 className="text-sm font-extrabold text-[#141923] dark:text-white uppercase tracking-wide">
                        {cat.title}
                      </h4>
                      <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                        {cat.subtitle}
                      </p>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 shrink-0">
                      {cat.count}
                    </span>
                  </div>

                  <div
                    className={`grid gap-2.5 ${
                      cat.wide
                        ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
                        : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    {cat.tools.map((tool) => (
                      <div
                        key={tool.name}
                        className={`p-2.5 rounded-lg bg-white dark:bg-[#040a07] border border-slate-200/90 dark:border-white/10 flex items-center gap-3 hover:border-[#2563eb]/40 dark:hover:border-[#2ecc71]/40 transition-all group/tool ${
                          "spanFull" in tool && tool.spanFull ? "sm:col-span-2" : ""
                        }`}
                      >
                        <div className="w-8 h-8 rounded-md bg-[#f4f6f9] dark:bg-black/40 border border-slate-200/80 dark:border-white/10 flex items-center justify-center shrink-0 group-hover/tool:scale-105 transition-transform">
                          {tool.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#141923] dark:text-white truncate">
                            {tool.name}
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono truncate">
                            {tool.desc}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
