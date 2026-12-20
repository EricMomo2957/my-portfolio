"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Briefcase,
  Download,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Globe,
  Calendar,
  Building2,
  FileText
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

const categories = ["All", "Full-Stack & Backend", "OJT & Systems", "Capstone & AI"];

const projects = [
  {
    id: "uccoop",
    title: "Cooperative Loan Management System",
    role: "Full-Stack & Backend Engineer",
    company: "KATD Solutions · UC METC Cooperative",
    date: "June 2026 – August 2026",
    isLatest: true,
    category: "Full-Stack & Backend",
    tags: ["Next.js", "Node.js", "Express.js", "PostgreSQL", "Postman", "Figma"],
    desc: "A custom cooperative loan management system built by a 4-member development team to digitize loan applications, approvals, member records, and financial amortization processes.",
    highlightLabel: "My Role",
    highlight: "Backend API · PostgreSQL · Loan Calculations · System Integration",
    team: "KATD Solutions — 4-Member Development Team",
    client: "UC METC Cooperative",
    projectType: "Custom Cooperative Loan Management System",
    overview: "Designed and developed a custom cooperative loan management system to digitize loan applications, approval workflows, member records, and financial amortization processes. The system uses PostgreSQL to centralize cooperative data and backend financial logic to calculate loan payments and maintain accurate loan records and transaction information.",
    details: [
      "Collaborated with another developer to design and develop the backend API",
      "Built backend services using Node.js and Express.js",
      "Implemented loan-related calculations and monthly amortization formulas",
      "Developed API endpoints for loan processing, tracking, and financial data",
      "Co-designed and implemented the PostgreSQL database structure",
      "Helped centralize member, loan, and transaction records",
      "Improved manual workflows by moving loan processes into a centralized online system",
      "Implemented automation to reduce repetitive tasks and improve data accuracy",
      "Tested, debugged, and refined backend functionality",
      "Collaborated with the KATD Solutions team throughout development and deployment"
    ],
    technologies: "Frontend: Next.js · Backend: Node.js, Express.js · Database: PostgreSQL · Tools: Git, GitHub, VS Code, Postman, Figma, AI-assisted development tools",
    outcome: "Delivered a centralized loan management solution that helps the cooperative manage member information, loan applications, approvals, amortization calculations, and transaction records more efficiently. This project demonstrates my experience working as part of a 4-member freelance software development team on a real-world business system.",
    image: "/images/uccoop.png",
    githubUrl: "https://github.com/Vinzz290034/UC_Coop_Loan-Monitoring-System",
    liveUrl: "https://uc-coop-loan-monitoring.up.railway.app/"
  },
  {
    id: "mentor",
    title: "IT Administration & Web Development Internship",
    role: "IT Admin Assistant & Web Developer Trainee",
    company: "CoreLogic Consulting & System, Inc.",
    date: "February 2026 – May 2026",
    isLatest: false,
    category: "OJT & Systems",
    tags: ["WordPress", "Elementor", "Mentor Log", "PHP/MySQL", "Canva", "Photoshop"],
    desc: "Completed an IT internship involving WordPress development, client web-page updates, digital content creation, IT administration, and data management. Independently developed Mentor Log, a locally hosted OJT attendance and mentorship tracking system used to replace manual trainee records.",
    highlightLabel: "Key Project",
    highlight: "Mentor Log · Web Development · Automation · Data Management",
    team: "CoreLogic Consulting & System, Inc.",
    project: "Mentor Log — OJT Attendance & Mentorship Tracking System",
    projectType: "Internship / OJT",
    overview: "Completed an IT internship combining technical support, web development, digital documentation, and administrative responsibilities. During the internship, I worked with WordPress and Elementor to design, edit, and maintain web pages for real clients while also developing Mentor Log, a local-based system designed to replace manual attendance sheets and automate trainee attendance, task assignments, and mentorship tracking.",
    details: [
      "Assisted with daily IT administration, office paperwork, and digital documentation",
      "Used WordPress and Elementor to create, edit, and update web pages for real clients",
      "Designed digital assets using Canva and Photoshop, including graphics, logos, images, and video content",
      "Independently designed and developed Mentor Log, a local-based OJT management system",
      "Implemented digital attendance logging, task assignment, and mentorship tracking features",
      "Helped automate trainee record management and reduce reliance on manual sign-in sheets",
      "Regularly backed up client files and maintained organized digital records",
      "Supported local data management and file organization to help prevent data loss"
    ],
    technologies: "Web: WordPress, Elementor · Development: HTML, CSS, JavaScript, PHP/MySQL · Design: Canva, Photoshop · Tools: WinSCP, XAMPP, VS Code",
    outcome: "Developed Mentor Log, a locally hosted OJT management system that was actively used within the company to organize trainee attendance and mentorship records. This internship provided hands-on experience in web development, IT administration, client-oriented work, digital content creation, data management, and building a real-world internal system.",
    image: "/images/mentorlog.jpg",
    githubUrl: "https://github.com/EricMomo2957/MentorLog",
    liveUrl: "https://mentor-log-two.vercel.app/"
  },
  {
    id: "chrono",
    title: "ChronoNav",
    role: "Capstone Lead Developer",
    company: "University of Cebu – Main Campus",
    date: "August 2025 – December 2025",
    isLatest: false,
    category: "Capstone & AI",
    tags: ["PHP", "OCR Schedule Extraction", "Figma", "Git/GitHub"],
    desc: "Campus navigation platform featuring automated OCR schedule extraction to convert printed student study loads into interactive route maps.",
    highlightLabel: "Lead Role",
    highlight: "Lead Developer · OCR Integration · System Architecture · Presentation",
    team: "Capstone Project Team",
    client: "University of Cebu",
    projectType: "Academic Capstone Project",
    overview: "Campus navigation platform featuring automated OCR schedule extraction to convert printed student study loads into interactive route maps.",
    details: [
      "Served as the Lead Developer, managing the code using Git/GitHub and ensuring a stable backend to connect campus and navigation data.",
      "Integrated OCR technology to turn scanned student study loads into digital schedules, while helping write the project documentation and presenting during the defense."
    ],
    technologies: "Frontend: HTML, CSS, JavaScript · Backend: PHP · Database: MySQL · Tools: Figma, Git, GitHub",
    outcome: "Successfully developed and defended ChronoNav as an innovative OCR-powered campus navigation system for University of Cebu students.",
    image: "/images/chrononav.png",
    githubUrl: "https://github.com/Vinzz290034/CHRONONAV_WEB_DOSS"
  }
];

export function FeaturedProjects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory || (activeCategory === "Full-Stack & Backend" && p.id === "mentor"));

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="w-full bg-white/95 dark:bg-[#08130e]/90 border-y border-slate-200/90 dark:border-white/10 focus:outline-none"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 space-y-10">
        {/* Editorial Band Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200 dark:border-white/10">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb] dark:text-[#2ecc71]">
              <Briefcase size={13} />
              <span>Featured Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#141923] dark:text-white tracking-tight">
              Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
              Production systems, freelance client platforms, and software milestones built with modern full-stack architectures and clean engineering practices.
            </p>
          </div>

          {/* Architectural Download Action Row */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <a
              href="/Eric_Dominic_Momo_Resume.pdf"
              download="Eric_Dominic_Momo_Resume.pdf"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#2563eb] hover:bg-[#1d4ed8] text-white dark:bg-[#2ecc71] dark:hover:bg-[#27ae60] dark:text-slate-950 px-5 py-2.5 rounded-md font-bold uppercase tracking-[0.1em] text-[11px] transition-all shadow-sm cursor-pointer"
            >
              <Download size={14} /> Download Resume (.pdf)
            </a>
            <a
              href="/Eric_Dominic_Momo_Cover_Letter.pdf"
              download="Eric_Dominic_Momo_Cover_Letter.pdf"
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#f5f7fa] hover:bg-slate-200/80 dark:bg-white/5 dark:hover:bg-white/10 text-[#141923] dark:text-slate-200 px-4 py-2.5 rounded-md font-semibold uppercase tracking-[0.1em] text-[11px] border border-slate-300/80 dark:border-white/10 transition-all cursor-pointer"
            >
              <FileText size={14} /> Cover Letter
            </a>
          </div>
        </div>

        {/* Clean Editorial Category Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-md text-xs font-semibold transition-all cursor-pointer shrink-0 border ${
                activeCategory === cat
                  ? "border-[#2563eb] bg-[#2563eb] text-white dark:border-[#2ecc71] dark:bg-[#2ecc71]/15 dark:text-[#2ecc71] font-bold"
                  : "bg-[#f6f8fa] dark:bg-white/[0.02] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/10 hover:border-[#2563eb]/50 dark:hover:border-[#2ecc71]/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Framed Editorial Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((p) => (
            <article
              key={p.id}
              className="group rounded-xl overflow-hidden bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/90 dark:border-white/10 hover:border-[#2563eb]/50 dark:hover:border-[#2ecc71]/40 transition-all duration-300 shadow-xs hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Clean Framed Thumbnail */}
                <div className="relative h-52 w-full overflow-hidden bg-slate-200 dark:bg-slate-900 border-b border-slate-200/90 dark:border-white/10">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                  {p.liveUrl && (
                    <div className="absolute top-3 right-3 z-10">
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/95 dark:bg-[#2ecc71] text-[#141923] dark:text-slate-950 text-[10px] font-extrabold uppercase tracking-wider rounded-md shadow-md hover:bg-[#2563eb] hover:text-white dark:hover:bg-[#27ae60] transition-colors"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] dark:bg-slate-950 animate-pulse" />
                        Live Demo
                      </a>
                    </div>
                  )}

                  {p.isLatest && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#141923]/80 backdrop-blur-md text-white dark:text-[#2ecc71] text-[10px] font-bold uppercase tracking-wider">
                        <Sparkles size={10} /> Latest Project
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-3.5">
                  <div className="space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-extrabold text-[#141923] dark:text-white group-hover:text-[#2563eb] dark:group-hover:text-[#2ecc71] transition-colors leading-snug">
                        {p.title}
                      </h3>
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 shrink-0 pt-0.5">
                        {p.githubUrl && (
                          <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub Repository" aria-label={`${p.title} GitHub Repository`}>
                            <FaGithub size={15} className="hover:text-[#2563eb] dark:hover:text-[#2ecc71] transition-colors" />
                          </a>
                        )}
                        {p.liveUrl && (
                          <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" title="Live Deployment" aria-label={`${p.title} Live Deployment`}>
                            <ExternalLink size={15} className="text-[#2563eb] dark:text-[#2ecc71] hover:scale-110 transition-transform" />
                          </a>
                        )}
                      </div>
                    </div>

                    <p className="text-xs font-semibold text-[#2563eb] dark:text-[#2ecc71] font-mono">
                      {p.role}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      {p.company} • {p.date}
                    </p>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {p.desc}
                  </p>

                  {p.highlight && (
                    <div className="p-2.5 rounded-md bg-white dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/5">
                      <p className="text-[11px] font-mono text-slate-700 dark:text-slate-300 leading-snug">
                        <strong className="text-[#2563eb] dark:text-[#2ecc71]">{p.highlightLabel}:</strong> {p.highlight}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Strip */}
              <div className="px-5 py-3.5 bg-white dark:bg-black/20 border-t border-slate-200/80 dark:border-white/5 flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2 py-0.5 rounded bg-[#f1f4f8] dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 font-mono border border-slate-200/80 dark:border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#2563eb] dark:text-[#2ecc71] hover:underline shrink-0"
                  >
                    Live Demo <ExternalLink size={12} />
                  </a>
                ) : p.githubUrl ? (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#2563eb] dark:text-[#2ecc71] hover:underline shrink-0"
                  >
                    Source Code <ExternalLink size={12} />
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      tabIndex={-1}
      className="w-full bg-[#eef1f5]/90 dark:bg-[#060e0a]/90 border-b border-slate-200/90 dark:border-white/10 focus:outline-none"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 space-y-12">
        {/* Editorial Band Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-300/70 dark:border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#2563eb] dark:text-[#2ecc71]">
              <FileText size={13} />
              <span>Career &amp; Resume</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#141923] dark:text-white tracking-tight">
              Experience Timeline
            </h2>
          </div>
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
            August 2025 – August 2026 Career History
          </span>
        </div>

        {/* Structured 2-Column Editorial Roadmap Rows */}
        <div className="space-y-8">
          {projects.map((exp, idx) => (
            <article
              key={exp.id}
              className={`rounded-xl bg-white dark:bg-[#091510]/90 border transition-all duration-300 overflow-hidden shadow-xs ${
                exp.isLatest
                  ? "border-[#2563eb]/40 dark:border-[#2ecc71]/40 shadow-md"
                  : "border-slate-200/90 dark:border-white/10 hover:border-[#2563eb]/35 dark:hover:border-[#2ecc71]/30"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Preview & Meta Column (4 cols) */}
                <div className="lg:col-span-4 p-6 bg-[#f7f9fb] dark:bg-white/[0.02] border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/10 flex flex-col gap-5">
                  {/* Top Framed Preview Photo */}
                  <div className="relative">
                    {exp.liveUrl || exp.githubUrl ? (
                      <a
                        href={exp.liveUrl || exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-slate-200/90 dark:border-white/10 group/thumb shadow-sm block bg-slate-200 dark:bg-slate-900"
                      >
                        <Image
                          src={exp.image}
                          alt={exp.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 340px"
                          className="object-cover object-top group-hover/thumb:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-[#141923]/55 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="px-3 py-1.5 rounded-md bg-white text-[#141923] dark:bg-[#2ecc71] dark:text-slate-950 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                            {exp.liveUrl ? "Open Live App" : "View Code"} <ExternalLink size={11} />
                          </span>
                        </div>
                      </a>
                    ) : (
                      <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden border border-slate-200/90 dark:border-white/10 shadow-sm bg-slate-200 dark:bg-slate-900">
                        <Image
                          src={exp.image}
                          alt={exp.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 340px"
                          className="object-cover object-top"
                        />
                      </div>
                    )}

                    {/* Index & Latest Badge Overlay */}
                    <div className="absolute top-2.5 left-2.5 pointer-events-none flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#141923]/85 text-white text-[10px] font-mono font-bold tracking-wider">
                        0{idx + 1}
                      </span>
                      {exp.isLatest && (
                        <span className="px-2 py-0.5 rounded bg-[#2563eb] dark:bg-[#2ecc71] text-white dark:text-slate-950 text-[10px] font-bold uppercase tracking-wider shadow-xs">
                          Latest Project
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Role, Company, Date & Project Type */}
                  <div className="space-y-2.5">
                    {exp.projectType && (
                      <span className="inline-block px-2.5 py-0.5 rounded text-[10px] bg-white dark:bg-white/[0.04] text-slate-600 dark:text-slate-400 font-mono border border-slate-200 dark:border-white/10">
                        {exp.projectType}
                      </span>
                    )}

                    <div className="space-y-1.5">
                      <p className="text-xs font-bold font-mono text-[#2563eb] dark:text-[#2ecc71]">
                        {exp.role}
                      </p>
                      <p className="text-xs font-semibold flex items-center gap-1.5 text-[#141923] dark:text-slate-200">
                        <Building2 size={13} className="text-slate-400 shrink-0" />
                        <span>{exp.company}</span>
                      </p>
                      <p className="text-xs font-mono flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                        <Calendar size={13} className="shrink-0" />
                        <span>{exp.date}</span>
                      </p>
                    </div>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 space-y-2">
                    <p className="text-[10px] font-mono font-bold uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
                      Tech Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-300 font-mono border border-slate-200/90 dark:border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap items-center gap-2 pt-1 mt-auto">
                    {exp.liveUrl && (
                      <a
                        href={exp.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-[#2563eb] hover:bg-[#1d4ed8] text-white dark:bg-[#2ecc71] dark:hover:bg-[#27ae60] dark:text-slate-950 text-[11px] font-bold uppercase tracking-wider transition-colors"
                      >
                        <Globe size={13} /> Live Demo <ExternalLink size={11} />
                      </a>
                    )}
                    {exp.githubUrl && (
                      <a
                        href={exp.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md bg-white hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-[#141923] dark:text-slate-200 text-[11px] font-semibold uppercase tracking-wider border border-slate-300/80 dark:border-white/10 transition-colors"
                      >
                        <FaGithub size={13} /> Source Code
                      </a>
                    )}
                  </div>
                </div>

                {/* Right Editorial Details Column (8 cols) */}
                <div className="lg:col-span-8 p-6 sm:p-8 space-y-5">
                  <div className="space-y-3">
                    <h3 className="text-xl sm:text-2xl font-extrabold text-[#141923] dark:text-white tracking-tight">
                      {exp.title}
                    </h3>

                    {exp.highlight && (
                      <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-md bg-[#eef3fc] dark:bg-[#2ecc71]/10 border border-[#2563eb]/20 dark:border-[#2ecc71]/30 text-xs font-mono">
                        <span className="font-bold text-[#2563eb] dark:text-[#2ecc71]">{exp.highlightLabel}:</span>
                        <span className="text-[#141923] dark:text-slate-200 font-semibold">{exp.highlight}</span>
                      </div>
                    )}

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify [text-align-last:left]">
                      {exp.overview || exp.desc}
                    </p>
                  </div>

                  {/* Detailed Achievement Bullets */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-200/80 dark:border-white/10">
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] font-bold text-slate-700 dark:text-slate-300">
                      Key Responsibilities &amp; Implementation:
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2">
                      {exp.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400">
                          <CheckCircle2 size={14} className="text-[#2563eb] dark:text-[#2ecc71] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Project Outcome Callout (Sage editorial tint in light mode, emerald in dark mode) */}
                  {exp.outcome && (
                    <div className="p-4 rounded-lg bg-[#9aa797]/20 dark:bg-emerald-950/25 border border-[#9aa797]/45 dark:border-emerald-500/25 text-xs sm:text-[13px] text-[#1f2923] dark:text-emerald-200/90 leading-relaxed">
                      <strong className="text-[#141923] dark:text-[#2ecc71] font-bold uppercase tracking-wider text-[11px] block mb-1">
                        Project Outcome
                      </strong>
                      <span>{exp.outcome}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <>
      <FeaturedProjects />
      <ExperienceTimeline />
    </>
  );
}
