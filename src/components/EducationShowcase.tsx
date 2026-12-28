"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  ShieldCheck,
  Trophy,
} from "lucide-react";

const BTECH_ITEMS = [
  "Data Structures & Algorithms",
  "Operating Systems & Database Management (DBMS)",
  "Computer Networks & Object-Oriented Programming",
  "System Design & Full-Stack Software Engineering",
];

const DIPLOMA_ITEMS = [
  "Core Software Engineering & Web Technologies",
  "Relational Databases & SQL Fundamentals",
  "Programming in Java, C++ & Python",
  "Computer Architecture & Problem Solving",
];

const HONORS_LIST = [
  { title: "Solved 300+ DSA Problems", sub: "Core algorithms & data structures mastery" },
  { title: "2★ CodeChef · Division 3", sub: "Peak Rating: 1474" },
  { title: "Smart India Hackathon", sub: "National innovation hackathon participant" },
  { title: "India AI Impact Buildathon", sub: "Applied AI product building competition" },
  { title: "HackWithUttarPradesh", sub: "State-level engineering hackathon" },
  { title: "Google Solution Challenge & HACKFEST", sub: "Collaborative real-world tech builds" },
];

const CERTIFICATIONS_LIST = [
  { title: "Introduction to LLM", issuer: "NPTEL · IIT Madras" },
  { title: "Exploratory Data Analysis", issuer: "IT-ITeS SSC NASSCOM" },
  { title: "Python Essentials 1 & 2", issuer: "Cisco" },
  { title: "Java Foundation Badge", issuer: "Oracle" },
  { title: "AWS Academy Graduate — Cloud Architecting", issuer: "AWS" },
  { title: "Full Stack Development Using Java", issuer: "Certification" },
  { title: "AI/ML Using Python", issuer: "Certification" },
];

interface BookSpread {
  id: string;
  label: string;
  roman: string;
  leftTag: string;
  leftTitle: string;
  leftSub: string;
  leftMeta: string;
  rightHeading: string;
  pageNum: string;
}

const SPREADS: BookSpread[] = [
  {
    id: "index",
    label: "Contents",
    roman: "I",
    leftTag: "Academic Monograph",
    leftTitle: "Devang\nVarshney",
    leftSub: "Education · Honors · Certifications",
    leftMeta: "Edition 2021 — 2027",
    rightHeading: "Table of Contents",
    pageNum: "01",
  },
  {
    id: "btech",
    label: "B.Tech",
    roman: "II",
    leftTag: "Undergraduate Degree",
    leftTitle: "B.Tech\nCS",
    leftSub: "Computer Science & Engineering",
    leftMeta: "2024 — 2027 · Pursuing",
    rightHeading: "Degree Details",
    pageNum: "02",
  },
  {
    id: "diploma",
    label: "Diploma",
    roman: "III",
    leftTag: "Technical Diploma",
    leftTitle: "Diploma\nIT",
    leftSub: "Information Technology",
    leftMeta: "2021 — 2024 · Completed",
    rightHeading: "Program Details",
    pageNum: "03",
  },
  {
    id: "honors",
    label: "Honors",
    roman: "IV",
    leftTag: "Competitive & Hackathons",
    leftTitle: "Honors &\nAwards",
    leftSub: "DSA · CodeChef · National Events",
    leftMeta: "2024 — 2026",
    rightHeading: "Milestones Achieved",
    pageNum: "04",
  },
  {
    id: "certs",
    label: "Certs",
    roman: "V",
    leftTag: "Verified Credentials",
    leftTitle: "Certifi-\ncations",
    leftSub: "IIT Madras · Oracle · Cisco · NASSCOM",
    leftMeta: "7 Credentials",
    rightHeading: "Issued Certificates",
    pageNum: "05",
  },
];

export default function EducationShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [revealCount, setRevealCount] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Only geometry (x, scale, rotateX) uses useTransform — ZERO opacity bugs!
  const bookX = useTransform(
    scrollYProgress,
    [0, 0.16, 0.3],
    [isDesktop ? "22%" : "8%", "0%", "0%"]
  );
  const bookScale = useTransform(
    scrollYProgress,
    [0, 0.16, 0.3, 1],
    [isDesktop ? 0.7 : 0.86, isDesktop ? 0.78 : 0.92, 1, 1]
  );
  const bookRotateX = useTransform(scrollYProgress, [0, 0.18, 0.32], [14, 10, 7]);

  // Phase 1 (< 0.16): Closed single book | Phase 2 (>= 0.16): Open 2-page book!
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setIsOpen(latest >= 0.16);
    if (latest < 0.24) {
      setSpreadIdx(0);
      setRevealCount(99);
      return;
    }
    const p = (latest - 0.24) / 0.76;
    const raw = p * SPREADS.length;
    const idx = Math.min(SPREADS.length - 1, Math.max(0, Math.floor(raw)));
    const local = Math.min(0.999, Math.max(0, raw - idx));
    setSpreadIdx(idx);

    if (idx === 1) {
      setRevealCount(Math.max(1, Math.ceil(local * (BTECH_ITEMS.length + 1.5))));
    } else if (idx === 2) {
      setRevealCount(Math.max(1, Math.ceil(local * (DIPLOMA_ITEMS.length + 1.5))));
    } else if (idx === 3) {
      setRevealCount(Math.max(1, Math.ceil(local * (HONORS_LIST.length + 0.5))));
    } else if (idx === 4) {
      setRevealCount(Math.max(1, Math.ceil(local * (CERTIFICATIONS_LIST.length + 0.5))));
    } else {
      setRevealCount(99);
    }
  });

  const active = SPREADS[spreadIdx];
  const goTo = (idx: number) => {
    setIsOpen(true);
    setSpreadIdx(idx);
    setRevealCount(99);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    if (!isOpen) {
      goTo(0);
      return;
    }
    if (dx < 0) {
      goTo((spreadIdx + 1) % SPREADS.length);
    } else {
      goTo((spreadIdx - 1 + SPREADS.length) % SPREADS.length);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative h-[620vh] w-full border-t border-[#f2efe9]/10 bg-[#070707]"
    >
      <div className="sticky top-0 flex h-screen w-full items-start justify-center overflow-hidden pt-20 sm:pt-24">
        {/* Warm reading-lamp ambient pool */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(245,185,66,0.09),rgba(255,77,0,0.04)_45%,transparent_72%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 lg:px-10">
          {/* Header + Controls */}
          <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
                Academic Monograph
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
                Education<span className="text-[#ff4d00]">.</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous spread"
                onClick={() => goTo((spreadIdx - 1 + SPREADS.length) % SPREADS.length)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#f5b942]/35 bg-[#0d0d0d] text-white transition-colors hover:border-[#ff4d00] hover:text-[#ff4d00]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="hidden items-center gap-1 sm:flex">
                {SPREADS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(idx)}
                    className={`cursor-pointer border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      idx === spreadIdx
                        ? "border-[#ff4d00] bg-[#ff4d00] font-bold text-[#070707]"
                        : "border-[#f2efe9]/15 bg-[#0d0d0d] text-white hover:border-[#f5b942]"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                aria-label="Next spread"
                onClick={() => goTo((spreadIdx + 1) % SPREADS.length)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center border border-[#f5b942]/35 bg-[#0d0d0d] text-white transition-colors hover:border-[#ff4d00] hover:text-[#ff4d00]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* ═══ 3D BOOK: CLOSED SINGLE COVER -> OPENS INTO FULL 2-PAGE HARDCOVER ═══ */}
          <div
            className="relative mx-auto touch-pan-y"
            style={{ perspective: "1800px" }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              className="relative mx-auto"
              style={{
                x: bookX,
                scale: bookScale,
                rotateX: bookRotateX,
                transformOrigin: "center bottom",
                transformStyle: "preserve-3d",
              }}
            >
              {!isOpen ? (
                /* ── CLEAN SINGLE CLOSED HARDCOVER BOOK (ZERO GHOST LEFT HALF!) ── */
                <motion.div
                  key="closed-book"
                  initial={{ opacity: 0.9, rotateY: -12 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => goTo(0)}
                  className="relative mx-auto flex h-[430px] w-full max-w-[360px] cursor-pointer flex-col items-center justify-center rounded-r-md border-2 border-[#f5b942]/75 bg-gradient-to-br from-[#2b1f14] via-[#1a130c] to-[#0c0805] p-8 text-center shadow-[0_40px_90px_rgba(0,0,0,0.96),inset_0_1px_0_rgba(245,185,66,0.35)]"
                >
                  {/* Thick Left Book Spine */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-5 rounded-l-sm border-r border-[#f5b942]/35 bg-gradient-to-r from-[#090604] via-[#2b1e12] to-[#120c07]"
                  />
                  {/* Stacked paper block on right & bottom edge */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-2 -right-2.5 w-2.5 rounded-r-sm border-y border-r border-[#f5b942]/35"
                    style={{
                      background:
                        "repeating-linear-gradient(to left, #3e3428 0px, #3e3428 1px, #19140f 1px, #19140f 2.5px)",
                    }}
                  />
                  {/* Gold Corner Brackets */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-2 right-2 h-5 w-5 border-t-2 border-r-2 border-[#f5b942]" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-2 bottom-2 h-5 w-5 border-r-2 border-b-2 border-[#f5b942]" />

                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#f5b942] bg-[#f5b942]/12">
                    <GraduationCap className="h-8 w-8 text-[#f5b942]" />
                  </div>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.38em] text-[#f5b942]">
                    Academic Monograph
                  </p>
                  <h3 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-white">
                    DEVANG
                    <br />
                    VARSHNEY
                  </h3>
                  <div className="my-5 h-[2px] w-16 bg-[#ff4d00]" />
                  <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#f2efe9]">
                    Education · 2021 — 2027
                  </p>
                  <p className="mt-7 font-mono text-[10px] uppercase tracking-[0.26em] text-[#ff4d00]">
                    Scroll to Open Book →
                  </p>
                </motion.div>
              ) : (
                /* ── FULL 100% BRIGHT OPEN 2-PAGE HARDCOVER BOOK ── */
                <motion.div
                  key="open-book"
                  initial={{ scaleX: 0.56, rotateY: -18, opacity: 1 }}
                  animate={{ scaleX: 1, rotateY: 0, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ opacity: 1, transformStyle: "preserve-3d" }}
                  className="relative mx-auto p-3 sm:p-4"
                >
                  {/* Hardcover outer leather board */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-md border-2 border-[#f5b942]/55 bg-gradient-to-br from-[#231910] via-[#140e09] to-[#080604] shadow-[0_48px_90px_rgba(0,0,0,0.96),inset_0_1px_0_rgba(245,185,66,0.35)]"
                  />

                  {/* Visible 3D BOTTOM paper page block */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 -bottom-2.5 left-5 h-3.5 rounded-b-sm border-x border-b border-[#f5b942]/35"
                    style={{
                      background:
                        "repeating-linear-gradient(to bottom, #3a3126 0px, #3a3126 1.5px, #19140f 1.5px, #19140f 3px)",
                    }}
                  />

                  {/* Gold Corner Protectors */}
                  <span aria-hidden="true" className="pointer-events-none absolute top-1 left-1 h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-[#f5b942]/90" />
                  <span aria-hidden="true" className="pointer-events-none absolute top-1 right-1 h-5 w-5 rounded-tr-md border-t-2 border-r-2 border-[#f5b942]/90" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#f5b942]/90" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-1 right-1 h-5 w-5 rounded-br-md border-b-2 border-r-2 border-[#f5b942]/90" />

                  {/* Stacked side page edges */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-4 left-0.5 hidden w-3 rounded-l-sm md:block"
                    style={{
                      background:
                        "repeating-linear-gradient(to right, #3a3126 0px, #3a3126 1px, #14100b 1px, #14100b 2.5px)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-4 right-0.5 hidden w-3 rounded-r-sm md:block"
                    style={{
                      background:
                        "repeating-linear-gradient(to left, #3a3126 0px, #3a3126 1px, #14100b 1px, #14100b 2.5px)",
                    }}
                  />

                  {/* Silk Bookmark Ribbon */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-9 left-1/2 z-30 hidden h-12 w-4 -translate-x-1/2 bg-gradient-to-b from-[#ff4d00] to-[#992900] shadow-xl md:block"
                    style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)" }}
                  />

                  {/* ═══ INNER 2-PAGE OPEN SPREAD (HARD-LOCKED OPACITY: 1) ═══ */}
                  <div
                    style={{ opacity: 1 }}
                    className="relative z-10 grid max-h-[70vh] min-h-[340px] grid-cols-1 overflow-y-auto overflow-x-hidden rounded-sm border border-[#f5b942]/40 bg-[#0d0c0a] sm:max-h-none md:min-h-[410px] md:grid-cols-2"
                  >
                    {/* Physical 3D Page-Turn Sweep Sheet */}
                    <motion.div
                      key={`flip-sheet-${active.id}`}
                      aria-hidden="true"
                      initial={{ rotateY: 0, opacity: 0.9 }}
                      animate={{ rotateY: -176, opacity: 0 }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        transformOrigin: "left center",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-1/2 z-30 hidden w-1/2 border-l border-[#f5b942]/55 bg-gradient-to-r from-[#261d14] via-[#1a140e] to-[#0d0a07] shadow-[inset_12px_0_30px_rgba(0,0,0,0.75)] md:block"
                    />
                {/* Concave Spine Gutter Shadow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-16 -translate-x-1/2 bg-[linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.42)_38%,rgba(0,0,0,0.92)_50%,rgba(0,0,0,0.42)_62%,transparent_100%)] md:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-px -translate-x-1/2 bg-[#f5b942]/30 md:block"
                />

                {/* ── LEFT PAGE ── */}
                <motion.div
                  key={`left-${active.id}`}
                  initial={{ opacity: 1, rotateY: 14 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "right center" }}
                  className="relative flex flex-col justify-between border-b border-[#f5b942]/20 bg-[linear-gradient(to_right,#151310_0%,#110f0d_72%,#0a0907_100%)] p-7 md:border-b-0 sm:p-10"
                >
                  <div className="flex items-center justify-between border-b border-[#f5b942]/20 pb-3 font-mono text-[10px] uppercase tracking-[0.26em] text-[#f5b942]">
                    <span className="flex items-center gap-2">
                      <BookOpen className="h-3.5 w-3.5" />
                      {active.leftTag}
                    </span>
                    <span className="text-white/70">Ch. {active.roman}</span>
                  </div>

                  <div className="my-6">
                    <h3 className="whitespace-pre-line font-display text-5xl font-bold leading-[0.88] tracking-[-0.045em] text-white sm:text-6xl">
                      {active.leftTitle}
                    </h3>
                    <div className="my-4 h-[2px] w-16 bg-gradient-to-r from-[#ff4d00] to-[#f5b942]" />
                    <p className="text-sm font-medium text-[#f5b942]">
                      {active.leftSub}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#f5b942]/15 pt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-[#f2efe9]/75">
                    <span>{active.leftMeta}</span>
                    <span>{active.roman}</span>
                  </div>
                </motion.div>

                {/* ── RIGHT PAGE ── */}
                <motion.div
                  key={`right-${active.id}`}
                  initial={{ opacity: 1, rotateY: -22 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "left center" }}
                  className="relative flex flex-col justify-between bg-[linear-gradient(to_left,#151310_0%,#110f0d_72%,#0a0907_100%)] p-7 sm:p-10"
                >
                  <div className="flex items-center justify-between border-b border-[#f5b942]/20 pb-3 font-mono text-[10px] uppercase tracking-[0.26em]">
                    <span className="text-[#ff4d00]">{active.rightHeading}</span>
                    <span className="text-[#f5b942]">P.{active.pageNum}</span>
                  </div>

                  <div className="my-5 flex-1">
                    {active.id === "index" && (
                      <div className="space-y-3">
                        {[
                          { label: "Undergraduate — B.Tech in Computer Science", go: 1, icon: GraduationCap, pg: "II" },
                          { label: "Diploma — Information Technology", go: 2, icon: BookOpen, pg: "III" },
                          { label: "Honors & Achievements", go: 3, icon: Trophy, pg: "IV" },
                          { label: "Certifications", go: 4, icon: ShieldCheck, pg: "V" },
                        ].map((row) => {
                          const Icon = row.icon;
                          return (
                            <button
                              key={row.label}
                              type="button"
                              onClick={() => goTo(row.go)}
                              className="group flex w-full cursor-pointer items-center justify-between border-b border-dashed border-[#f5b942]/25 py-3 text-left transition-colors hover:border-[#ff4d00]"
                            >
                              <span className="flex items-center gap-3 text-sm font-semibold text-white group-hover:text-[#f5b942]">
                                <Icon className="h-4 w-4 text-[#f5b942]" />
                                {row.label}
                              </span>
                              <span className="font-mono text-xs text-[#ff4d00]">
                                {row.pg} →
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {active.id === "btech" && (
                      <div className="space-y-4">
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="font-display text-2xl font-bold text-white">
                            ABES Engineering College
                          </div>
                          <p className="font-mono text-xs text-[#f5b942]">
                            Ghaziabad, Uttar Pradesh · 2024 — 2027
                          </p>
                        </motion.div>
                        <ul className="space-y-2.5 text-sm text-white">
                          {BTECH_ITEMS.slice(0, revealCount).map((item) => (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, x: -14 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.24 }}
                              className="flex items-start gap-2.5 border-b border-[#f2efe9]/10 pb-2"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4d00]" />
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {active.id === "diploma" && (
                      <div className="space-y-4">
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="font-display text-2xl font-bold text-white">
                            Board of Technical Education, UP
                          </div>
                          <p className="font-mono text-xs text-[#f5b942]">
                            Uttar Pradesh, India · 2021 — 2024
                          </p>
                        </motion.div>
                        <ul className="space-y-2.5 text-sm text-white">
                          {DIPLOMA_ITEMS.slice(0, revealCount).map((item) => (
                            <motion.li
                              key={item}
                              initial={{ opacity: 0, x: -14 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.24 }}
                              className="flex items-start gap-2.5 border-b border-[#f2efe9]/10 pb-2"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f5b942]" />
                              <span>{item}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {active.id === "honors" && (
                      <ul className="space-y-2.5">
                        {HONORS_LIST.slice(0, revealCount).map((h) => (
                          <motion.li
                            key={h.title}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-start gap-3 border-b border-[#f5b942]/15 pb-2"
                          >
                            <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-[#f5b942]" />
                            <div>
                              <div className="text-sm font-semibold text-white">{h.title}</div>
                              <div className="text-xs text-[#f2efe9]/80">{h.sub}</div>
                            </div>
                          </motion.li>
                        ))}
                      </ul>
                    )}

                    {active.id === "certs" && (
                      <ul className="space-y-2.5">
                        {CERTIFICATIONS_LIST.slice(0, revealCount).map((c) => (
                          <motion.li
                            key={c.title}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex items-center justify-between gap-3 border-b border-[#f5b942]/15 pb-2"
                          >
                            <span className="flex items-center gap-2.5 text-sm font-medium text-white">
                              <Award className="h-4 w-4 shrink-0 text-[#ff4d00]" />
                              {c.title}
                            </span>
                            <span className="shrink-0 font-mono text-[10px] text-[#f5b942]">
                              {c.issuer}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#f5b942]/15 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#f2efe9]/70">
                    <span>Swipe or scroll to turn page →</span>
                    <span className="text-[#f5b942]">
                      {spreadIdx + 1} / {SPREADS.length}
                    </span>
                  </div>
                </motion.div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
