"use client";

export default function WaveBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-opacity duration-700"
    >
      {/* Base Surface: Cool Architectural Silver-Alabaster (Light) / Deep Obsidian (Dark) */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#eaedf2] via-[#f4f6f9] to-[#e6ebf0] dark:from-[#060e0a] dark:via-[#081510] dark:to-[#050b08] opacity-100" />

      {/* Studio Soft Atmospheric Glows */}
      <div className="absolute -top-32 -left-20 w-[620px] h-[620px] bg-white/70 dark:bg-[#10b981]/12 rounded-full blur-[140px]" />
      <div className="absolute top-1/4 -right-24 w-[650px] h-[650px] bg-[#dbe3ec]/60 dark:bg-[#2ecc71]/10 rounded-full blur-[160px]" />
      <div className="absolute -bottom-32 left-1/4 w-[700px] h-[500px] bg-[#cfd8df]/45 dark:bg-[#064e3b]/25 rounded-full blur-[150px]" />

      {/* Soft Radial Studio Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_75%_at_50%_-15%,rgba(255,255,255,0.8),rgba(238,241,245,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(16,185,129,0.14),rgba(0,0,0,0))]" />

      {/* Subtle Architectural Hairline Grid Texture */}
      <div className="absolute inset-0 opacity-[0.45] dark:opacity-[0.04] bg-[linear-gradient(to_right,rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.12)_1px,transparent_1px)] dark:bg-[radial-gradient(#2ecc71_1px,transparent_1px)] [background-size:64px_64px] dark:[background-size:24px_24px]" />
    </div>
  );
}

