"use client";

import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import HeroScrollStage from "@/components/HeroScrollStage";
import HorizontalWorks from "@/components/HorizontalWorks";
import StratumStudio3D from "@/components/StratumStudio3D";
import CurvedExperience from "@/components/CurvedExperience";
import TechStack3D from "@/components/TechStack3D";
import EducationShowcase from "@/components/EducationShowcase";
import ContactShowcase from "@/components/ContactShowcase";
import { PROFILE } from "@/data/portfolio";

const MARQUEE_1 = [
  "STRATUM DEV STUDIO",
  "AI & LLM SYSTEMS",
  "NATIVE ANDROID",
  "NEXT.JS & REACT",
  "JAVA 17 & SPRING BOOT",
];

const MARQUEE_2 = [
  "KOTLIN & COMPOSE",
  "RAG & GEMINI API",
  "DOCKER & AWS",
  "300+ DSA SOLVED",
  "PRODUCTION GRADE",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#070707] text-[#f2efe9]">
      {/* 35mm Cinema Grain Overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* Ultra-Minimal Editorial Navigation */}
      <header className="fixed top-0 left-0 right-0 z-[100] border-b border-[#f2efe9]/[0.06] bg-[#070707]/65 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-16">
          <a
            href="#home"
            className="font-display text-xl font-bold tracking-tighter text-[#ff4d00]"
          >
            D.V
          </a>

          <nav className="hidden items-center gap-10 font-mono text-[10px] font-medium uppercase tracking-[0.35em] text-[#b8b5ae] md:flex">
            {[
              { label: "Work", href: "#work" },
              { label: "Studio", href: "#studio" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 transition-colors hover:text-[#f2efe9]"
              >
                {item.label}
                <span className="absolute bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#ff4d00] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={PROFILE.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.28em] text-[#f2efe9] transition-colors hover:text-[#ff4d00]"
            >
              Stratum
              <ArrowUpRight className="h-3.5 w-3.5 text-[#ff4d00]" />
            </a>
            <button
              type="button"
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#f2efe9]/20 text-[#f2efe9] md:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav className="flex flex-col border-t border-[#f2efe9]/10 bg-[#070707]/95 px-6 py-4 font-mono text-xs uppercase tracking-[0.24em] text-[#f2efe9] md:hidden">
            {[
              { label: "Work", href: "#work" },
              { label: "Studio", href: "#studio" },
              { label: "Experience", href: "#about" },
              { label: "Stack", href: "#stack" },
              { label: "Education", href: "#education" },
              { label: "Contact", href: "#contact" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#f2efe9]/[0.08] py-3 transition-colors hover:text-[#ff4d00]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="relative z-10">
        {/* Chapter 1: 420vh Sticky 3D Scroll-Scrubbed Hero */}
        <HeroScrollStage />

        {/* Chapter 2: 340vh Horizontal Scroll-Pinned Works Filmstrip */}
        <HorizontalWorks />

        {/* Chapter 3: Dual-Direction Kinetic Marquee */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#f2efe9]/10 py-10 select-none"
        >
          <div className="animate-marquee-left flex w-max gap-12 whitespace-nowrap font-display text-5xl font-bold uppercase tracking-[-0.04em] text-[#f2efe9] sm:text-7xl">
            {[...MARQUEE_1, ...MARQUEE_1].map((w, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>{w}</span>
                <span className="text-[#ff4d00]">/</span>
              </span>
            ))}
          </div>
          <div className="animate-marquee-right mt-4 flex w-max gap-12 whitespace-nowrap font-display text-5xl font-bold uppercase tracking-[-0.04em] text-stroke-ivory sm:text-7xl">
            {[...MARQUEE_2, ...MARQUEE_2].map((w, i) => (
              <span key={i} className="flex items-center gap-12">
                <span>{w}</span>
                <span className="text-stroke-ember">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Chapter 4: 3D Animated Stratum Dev Studio Showcase */}
        <StratumStudio3D />

        {/* Chapter 5: Curved Experience Ladder + Scroll Detail Cards */}
        <CurvedExperience />

        {/* Chapter 6: Interactive Java Hacker Terminal IDE */}
        <TechStack3D />

        {/* Chapter 7: Luxury Champagne-Gold Education & Honors Showcase */}
        <EducationShowcase />

        {/* Chapter 8: Start a Project — Interactive Brief Composer & Contact Finale */}
        <ContactShowcase />
      </main>
    </div>
  );
}
