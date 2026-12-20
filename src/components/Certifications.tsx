"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Award,
  ShieldCheck,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  X,
  Calendar,
  Building2,
  BadgeCheck,
  ExternalLink,
  Download,
  UserCheck,
  Sparkles
} from "lucide-react";

interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  instructor: string;
  skills: string;
  category: string;
  description: string;
  competencies: string[];
  program: string;
  certificateImage?: string;
  downloadFileName?: string;
}

const certifications: Certification[] = [
  {
    id: "ccna-srwe",
    title: "CCNAv7: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco Networking Academy",
    date: "Jan 02, 2025",
    instructor: "Michael Lapena",
    skills: "CCNA: Switching, Routing, and Wireless Essentials (v7)",
    category: "Enterprise Routing & Wireless",
    program: "Cisco Certified Network Associate (CCNAv7)",
    certificateImage: "/certificates/ccna-switching-routing-wireless.jpg",
    downloadFileName: "Eric_Dominic_Momo_CCNAv7_Switching_Routing_Wireless_Essentials.jpg",
    description:
      "VLAN architectures, inter-VLAN routing, Spanning Tree Protocol (STP), EtherChannel link aggregation, DHCPv4/SLAAC, and Wireless LAN Controllers (WLC).",
    competencies: [
      "VLAN segmentation & inter-VLAN routing configuration",
      "Spanning Tree Protocol (STP) & EtherChannel link aggregation",
      "Dynamic IP addressing with DHCPv4, SLAAC & DHCPv6",
      "Wireless LAN Controllers (WLC) & switch security hardening"
    ]
  },
  {
    id: "ccna-itn",
    title: "CCNAv7: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    date: "Jun 26, 2024",
    instructor: "Michael Lapena",
    skills: "CCNA: Introduction to Networks (v7)",
    category: "Network Infrastructure & OSI",
    program: "Cisco Certified Network Associate (CCNAv7)",
    certificateImage: "/certificates/ccna-introduction-to-networks.png",
    downloadFileName: "Eric_Dominic_Momo_CCNAv7_Introduction_to_Networks.png",
    description:
      "Ethernet technologies, IPv4 and IPv6 addressing and subnetting, transport layer protocols, Cisco IOS switch/router initial configurations, and media cabling topologies.",
    competencies: [
      "OSI & TCP/IP protocol stack and Ethernet switching fundamentals",
      "IPv4 & IPv6 addressing schemes, VLSM & subnetting design",
      "Transport layer reliability (TCP/UDP) & application protocols",
      "Cisco IOS switch/router CLI configuration & cabling topologies"
    ]
  }
];

export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedCert) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedCert]);

  // Mandatory Safari / non-closedBy fallback for light-dismiss on backdrop click
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => setSelectedCert(null);
    dialog.addEventListener("close", handleClose);

    const handleBackdropClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const isInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!isInside) {
        dialog.close();
      }
    };

    const supportsClosedBy =
      typeof HTMLDialogElement !== "undefined" &&
      "closedBy" in HTMLDialogElement.prototype;

    if (!supportsClosedBy) {
      dialog.addEventListener("click", handleBackdropClick);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("click", handleBackdropClick);
      }
    };
  }, []);

  return (
    <section
      id="certifications"
      tabIndex={-1}
      className="w-full bg-white/95 dark:bg-[#08130e]/90 border-b border-slate-200/90 dark:border-white/10 focus:outline-none relative overflow-hidden"
    >
      {/* Subtle Background Tech Watermarks (subtle nod to reference aesthetic) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden opacity-[0.04] dark:opacity-[0.06] font-mono text-xs text-slate-900 dark:text-[#2ecc71]"
      >
        <span className="absolute top-10 left-[22%]">&lt;/&gt;</span>
        <span className="absolute top-28 left-[45%]">ccna</span>
        <span className="absolute bottom-12 right-[18%]">tls/osi</span>
        <span className="absolute bottom-8 left-[46%]">git</span>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-10 py-16 md:py-20 space-y-12 relative z-10">
        {/* Centered Header Matching Uploaded UI */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eef3fc] dark:bg-[#2ecc71]/10 border border-[#2563eb]/25 dark:border-[#2ecc71]/30 text-[#2563eb] dark:text-[#2ecc71] text-[11px] font-mono font-bold uppercase tracking-[0.2em]">
            <Award size={13} />
            <span>Credentials</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#141923] dark:text-white tracking-tight">
            Certifications
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Click any certificate card to view the official credential certificate and details.
          </p>
        </div>

        {/* 2-Column Centered Credential Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {certifications.map((cert) => (
            <button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              className="group text-left rounded-xl p-6 bg-[#f8f9fb] dark:bg-[#07130e]/95 border border-slate-200/90 dark:border-white/10 hover:border-[#2563eb] dark:hover:border-[#2ecc71] hover:shadow-xl hover:shadow-blue-600/10 dark:hover:shadow-[#2ecc71]/15 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between gap-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] dark:focus-visible:outline-[#2ecc71]"
            >
              <div className="space-y-5">
                {/* Card Top Row: Shield Icon + Category Pill + Corner Arrow */}
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#2ecc71]/10 border border-slate-200/90 dark:border-[#2ecc71]/25 flex items-center justify-center text-[#2563eb] dark:text-[#2ecc71] shrink-0 group-hover:bg-[#2563eb] group-hover:text-white group-hover:border-[#2563eb] dark:group-hover:bg-[#2ecc71] dark:group-hover:text-slate-950 transition-colors">
                    <ShieldCheck size={19} />
                  </div>

                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-3 py-1 rounded-full bg-[#eef3fc] dark:bg-[#2ecc71]/10 border border-[#2563eb]/20 dark:border-[#2ecc71]/25 text-[#2563eb] dark:text-[#2ecc71] text-[10px] font-semibold tracking-wide truncate">
                      {cert.category}
                    </span>
                    <span className="w-7 h-7 rounded-full bg-white dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:border-[#2563eb] group-hover:text-[#2563eb] dark:group-hover:border-[#2ecc71] dark:group-hover:text-[#2ecc71] transition-colors shrink-0">
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </div>

                {/* Card Body: Title, Issuer • Date, Description */}
                <div className="space-y-2.5">
                  <h3 className="text-lg font-extrabold text-[#141923] dark:text-white group-hover:text-[#2563eb] dark:group-hover:text-[#2ecc71] transition-colors leading-snug">
                    {cert.title}
                  </h3>

                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-relaxed">
                    <span>{cert.issuer}</span>
                    <span className="mx-1.5 text-slate-400">•</span>
                    <span className="font-mono text-[#2563eb] dark:text-[#2ecc71] font-bold">
                      {cert.date}
                    </span>
                  </p>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {cert.description}
                  </p>

                  {/* Instructor & Skill Tag Row */}
                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <UserCheck size={13} className="text-[#2563eb] dark:text-[#2ecc71] shrink-0" />
                      <span>Instructor: <strong className="text-[#141923] dark:text-slate-200">{cert.instructor}</strong></span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2 py-0.5 rounded bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-300">
                      <Sparkles size={11} className="text-[#2563eb] dark:text-[#2ecc71] shrink-0" />
                      <span>{cert.skills}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Footer Row: Verified Credential + View Certificate */}
              <div className="pt-4 border-t border-slate-200/90 dark:border-white/10 flex items-center justify-between gap-2 text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1.5 text-[#4d6350] dark:text-[#2ecc71]">
                  <CheckCircle2 size={14} className="shrink-0" />
                  <span>Verified Credential</span>
                </span>

                <span className="inline-flex items-center gap-1.5 text-[#2563eb] dark:text-[#2ecc71] group-hover:underline">
                  <Eye size={13} className="shrink-0" />
                  <span>View Certificate</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native Light-Dismiss Certificate Detail Modal */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="cert-dialog-title"
        className="cert-dialog m-auto w-[min(94vw,48rem)] max-h-[92vh] p-0 rounded-xl bg-white dark:bg-[#08130e] text-[#141923] dark:text-slate-100 border border-slate-300/90 dark:border-[#2ecc71]/30 shadow-2xl overflow-hidden"
      >
        {selectedCert && (
          <div className="flex flex-col max-h-[92vh]">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#eef1f5] dark:bg-[#060e0a] border-b border-slate-200 dark:border-white/10 shrink-0">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-[#2563eb] dark:text-[#2ecc71]">
                <BadgeCheck size={15} />
                <span>Official Credential Certificate</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate details"
                className="p-1.5 rounded-md bg-white dark:bg-white/5 border border-slate-300/80 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-[#141923] dark:hover:text-white transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="p-6 sm:p-7 space-y-5 overflow-y-auto">
              {/* Official Certificate Image (or Plaque Fallback) */}
              {selectedCert.certificateImage ? (
                <div className="space-y-4">
                  <div className="relative w-full max-w-xl mx-auto aspect-[1.42/1] rounded-lg overflow-hidden bg-white border border-slate-300/90 dark:border-white/15 shadow-md">
                    <Image
                      src={selectedCert.certificateImage}
                      alt={`${selectedCert.title} — Official Certificate`}
                      fill
                      sizes="(max-width: 768px) 92vw, 576px"
                      className="object-contain bg-white"
                      priority
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
                    <div>
                      <h3
                        id="cert-dialog-title"
                        className="text-lg sm:text-xl font-extrabold text-[#141923] dark:text-white leading-snug"
                      >
                        {selectedCert.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {selectedCert.program}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-600 dark:text-slate-400 shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Building2 size={13} className="text-[#2563eb] dark:text-[#2ecc71]" />
                        {selectedCert.issuer}
                      </span>
                    </div>
                  </div>

                  {/* Structured Credential Metadata (Issue Date, Instructor, Skills) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-1">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Calendar size={12} className="text-[#2563eb] dark:text-[#2ecc71]" />
                        Issue Date
                      </p>
                      <p className="text-xs font-bold text-[#141923] dark:text-white">
                        {selectedCert.date}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-1">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <UserCheck size={12} className="text-[#2563eb] dark:text-[#2ecc71]" />
                        Instructor
                      </p>
                      <p className="text-xs font-bold text-[#141923] dark:text-white">
                        {selectedCert.instructor}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10 space-y-1">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Sparkles size={12} className="text-[#2563eb] dark:text-[#2ecc71]" />
                        Skills
                      </p>
                      <p className="text-xs font-bold text-[#141923] dark:text-white leading-snug">
                        {selectedCert.skills}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-xl bg-[#f8f9fb] dark:bg-[#060e0a] border-2 border-dashed border-[#9aa797]/70 dark:border-[#2ecc71]/30 text-center space-y-3 relative">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#9aa797]/20 dark:bg-[#2ecc71]/10 text-[#141923] dark:text-[#2ecc71] text-[10px] font-mono font-bold uppercase tracking-[0.2em]">
                    <Award size={12} /> Certificate of Completion
                  </div>

                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                    Awarded To
                  </p>
                  <p className="text-lg sm:text-xl font-black uppercase tracking-[0.12em] text-[#141923] dark:text-white">
                    Eric Dominic Momo
                  </p>

                  <div className="w-16 h-px bg-[#2563eb] dark:bg-[#2ecc71] mx-auto my-2" />

                  <h3
                    id="cert-dialog-title"
                    className="text-xl sm:text-2xl font-extrabold text-[#2563eb] dark:text-[#2ecc71] leading-snug"
                  >
                    {selectedCert.title}
                  </h3>

                  <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {selectedCert.program}
                  </p>

                  <div className="pt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-mono text-slate-600 dark:text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 size={13} className="text-[#2563eb] dark:text-[#2ecc71]" />
                      {selectedCert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} className="text-[#2563eb] dark:text-[#2ecc71]" />
                      Issued {selectedCert.date}
                    </span>
                  </div>
                </div>
              )}

              {/* Competencies Covered */}
              <div className="space-y-3">
                <p className="text-[11px] font-mono font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                  Key Competencies &amp; Topics Covered
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedCert.competencies.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 p-2.5 rounded-lg bg-[#f8f9fb] dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/10"
                    >
                      <CheckCircle2 size={14} className="text-[#2563eb] dark:text-[#2ecc71] shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pinned Modal Footer with Download Button */}
            <div className="px-6 py-4 bg-[#eef1f5] dark:bg-[#060e0a] border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4d6350] dark:text-[#2ecc71]">
                <CheckCircle2 size={15} /> Verified Credential • {selectedCert.category}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {selectedCert.certificateImage && (
                  <>
                    <a
                      href={selectedCert.certificateImage}
                      download={selectedCert.downloadFileName || `${selectedCert.id}.png`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#2563eb] hover:bg-[#1d4ed8] text-white dark:bg-[#2ecc71] dark:hover:bg-[#27ae60] dark:text-slate-950 text-xs font-bold uppercase tracking-[0.1em] transition-colors shadow-xs"
                    >
                      <Download size={13} /> Download Certificate
                    </a>
                    <a
                      href={selectedCert.certificateImage}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-white hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-[#141923] dark:text-slate-200 border border-slate-300/80 dark:border-white/10 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                    >
                      Full Size <ExternalLink size={12} />
                    </a>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="px-4 py-2 rounded-md bg-white hover:bg-slate-100 dark:bg-white/5 dark:hover:bg-white/10 text-[#141923] dark:text-slate-200 border border-slate-300/80 dark:border-white/10 text-xs font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
