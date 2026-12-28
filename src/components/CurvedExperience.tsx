"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCE, PROFILE } from "@/data/portfolio";
import { useScrollDirection } from "@/hooks/useScrollDirection";

// Generous vertical spacing (82px gap per step!) with tight ~0.5cm rail width
const LADDER_STEPS = [
  { y: 48, cx: 82, gap: 18, label: "Stratum Dev Studio" },
  { y: 130, cx: 98, gap: 20, label: "GirlScript SoC" },
  { y: 212, cx: 78, gap: 18, label: "QSkill · AI/ML" },
  { y: 294, cx: 98, gap: 20, label: "QSkill · SWE" },
  { y: 376, cx: 80, gap: 18, label: "The Developers Arena" },
  { y: 458, cx: 96, gap: 20, label: "Apple Tree Infotech" },
];

// Clean spiral-twisted double-rail SVG paths (stops neatly below last rung)
const RAIL_A_PATH =
  "M 73 16 C 64 56, 114 102, 88 130 C 60 162, 112 186, 69 212 C 42 232, 124 268, 88 294 C 54 320, 110 348, 71 376 C 46 398, 114 430, 86 458 C 74 472, 78 480, 82 486";

const RAIL_B_PATH =
  "M 91 16 C 82 56, 132 102, 108 130 C 80 162, 132 186, 87 212 C 60 232, 142 268, 108 294 C 74 320, 130 348, 89 376 C 64 398, 132 430, 106 458 C 94 472, 98 480, 102 486";

export default function CurvedExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLElement>(null);
  const cardGlowRef = useRef<HTMLDivElement>(null);
  const scrollDir = useScrollDirection();
  const shouldAnimate = scrollDir === "down";
  const [activeIdx, setActiveIdx] = useState(0);
  const [showCard, setShowCard] = useState(false);

  const handleCardMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 11;
    const ry = (px - 0.5) * 11;

    el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(18px)`;
    if (cardGlowRef.current) {
      cardGlowRef.current.style.opacity = "1";
      cardGlowRef.current.style.background = `radial-gradient(460px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,77,0,0.22), transparent 60%)`;
    }
  };

  const handleCardLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    }
    if (cardGlowRef.current) {
      cardGlowRef.current.style.opacity = "0";
    }
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // ── Phase 1 (0 -> 0.16): Staircase sits DEAD CENTER ──
  // ── Phase 2 (0.16 -> 0.28): Smoothly slides from CENTER to LEFT ──
  // ── Phase 3 (0.28 -> 1.00): Ember S-curve lights up & each step pops its card RIGHT ──
  const stairShiftX = useTransform(scrollYProgress, [0, 0.14, 0.28, 1], ["30%", "30%", "0%", "0%"]);
  const stairScale = useTransform(scrollYProgress, [0, 0.14, 0.28, 1], [1.06, 1.06, 1, 1]);
  const pathLength = useTransform(scrollYProgress, [0.18, 0.92], [0.08, 1]);
  // Continuous pixel-smooth steam engine travel along the taller spiral track
  const engineTop = useTransform(
    scrollYProgress,
    [0.18, 0.33, 0.48, 0.63, 0.78, 0.92],
    [48, 130, 212, 294, 376, 458]
  );
  const engineLeft = useTransform(
    scrollYProgress,
    [0.18, 0.33, 0.48, 0.63, 0.78, 0.92],
    [82, 98, 78, 98, 80, 96]
  );
  // Continuous horizontal engine travel across ALL 6 points on mobile (exact % of full-width track!)
  const mobileEngineLeft = useTransform(
    scrollYProgress,
    [0.18, 0.92],
    ["8.33%", "91.67%"]
  );
  const mobileTrackProgress = useTransform(
    scrollYProgress,
    [0.18, 0.92],
    [0.05, 1]
  );

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setShowCard(latest >= 0.16);
    if (latest >= 0.18) {
      // Map 0.18..0.92 evenly across all 6 cards; hold last card solidly from 0.92..1.00!
      const normalized = Math.min(0.999, Math.max(0, (latest - 0.18) / 0.74));
      const idx = Math.floor(normalized * EXPERIENCE.length);
      setActiveIdx(idx);
    } else {
      setActiveIdx(0);
    }
  });

  const active = EXPERIENCE[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative h-[680vh] w-full border-t border-[#f2efe9]/10"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Ambient ember glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/3 h-96 w-96 -translate-y-1/2 rounded-full bg-[#ff4d00]/[0.06] blur-[130px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-16">
          {/* Header Row */}
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
                Experience &amp; Journey
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.04em] text-[#f2efe9] sm:text-5xl">
                Track Record.
              </h2>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#8a8a86] transition-colors hover:text-[#ff4d00]"
            >
              LinkedIn Profile
              <ArrowUpRight className="h-3.5 w-3.5 text-[#ff4d00]" />
            </a>
          </div>

          <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* ═══ S-CURVE STAIRCASE + STEAM ENGINE (Mobile: Vertical w/ labels -> Horizontal on scroll!) ═══ */}
            <div className="relative lg:col-span-5">
              {/* Mobile Experience Stair: Vertical with full labels -> transitions Horizontal on scroll */}
              <div className="lg:hidden">
                {!showCard ? (
                  /* Phase 1: Full Vertical Spiral Stair with Year + Company labels beside each step */
                  <motion.div
                    initial={{ opacity: 0.9, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="relative mx-auto h-[410px] w-full max-w-[330px]"
                  >
                    <svg
                      viewBox="0 0 160 508"
                      fill="none"
                      className="pointer-events-none absolute top-0 left-0 h-full w-[112px]"
                    >
                      <path d={RAIL_A_PATH} stroke="rgba(245,185,66,0.42)" strokeWidth="4" strokeLinecap="round" />
                      <path d={RAIL_B_PATH} stroke="rgba(245,185,66,0.42)" strokeWidth="4" strokeLinecap="round" />
                      <motion.path d={RAIL_A_PATH} stroke="#ff4d00" strokeWidth="4.5" strokeLinecap="round" style={{ pathLength }} />
                      <motion.path d={RAIL_B_PATH} stroke="#f5b942" strokeWidth="4.5" strokeLinecap="round" style={{ pathLength }} />
                      {LADDER_STEPS.map((step, idx) => {
                        const x1 = step.cx - step.gap / 2;
                        const x2 = step.cx + step.gap / 2;
                        return (
                          <g key={`mv-${step.label}`}>
                            <line
                              x1={x1}
                              y1={step.y}
                              x2={x2}
                              y2={step.y}
                              stroke={idx === 0 ? "#ff4d00" : "#f5b942"}
                              strokeWidth={idx === 0 ? 6 : 4}
                              strokeLinecap="round"
                            />
                            <circle cx={x1} cy={step.y} r="3" fill={idx === 0 ? "#fff4ec" : "#070707"} stroke="#f5b942" strokeWidth="1.6" />
                            <circle cx={x2} cy={step.y} r="3" fill={idx === 0 ? "#fff4ec" : "#070707"} stroke="#f5b942" strokeWidth="1.6" />
                          </g>
                        );
                      })}
                    </svg>

                    {/* Labels right beside every stair step */}
                    {EXPERIENCE.map((item, idx) => {
                      const step = LADDER_STEPS[idx];
                      const topPct = (step.y / 508) * 100;
                      return (
                        <button
                          key={`mvl-${item.company}-${item.role}`}
                          type="button"
                          onClick={() => {
                            setShowCard(true);
                            setActiveIdx(idx);
                          }}
                          style={{ top: `${topPct}%`, transform: "translateY(-50%)" }}
                          className="absolute left-[106px] flex cursor-pointer items-center gap-2 text-left"
                        >
                          <span className={`h-px ${idx === 0 ? "w-5 bg-[#ff4d00]" : "w-3 bg-[#f5b942]/60"}`} />
                          <div className="leading-tight">
                            <span className={`block font-mono text-[10px] tracking-[0.16em] ${idx === 0 ? "text-[#ff4d00]" : "text-[#f5b942]"}`}>
                              {item.year}
                            </span>
                            <span className="font-display text-sm font-bold text-white">
                              {step.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                    <p className="absolute inset-x-0 bottom-0 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-[#ff4d00]">
                      Scroll to unfold horizontally →
                    </p>
                  </motion.div>
                ) : (
                  /* Phase 2: Full-Width Horizontal Spiral Track (ALL 6 points visible!) + Puffing Steam Engine */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full pb-1"
                  >
                    <div className="relative w-full pt-12 pb-1">
                      {/* Full-width horizontal double-rail base track */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-[40px] right-[8.33%] left-[8.33%] h-[10px]"
                      >
                        <div className="h-[2.5px] w-full rounded-full bg-[#f5b942]/30" />
                        <div className="mt-[4px] h-[2.5px] w-full rounded-full bg-[#f5b942]/30" />
                      </div>

                      {/* Progressive glowing ember/gold track fill */}
                      <motion.div
                        aria-hidden="true"
                        style={{ scaleX: mobileTrackProgress, transformOrigin: "left center" }}
                        className="pointer-events-none absolute top-[40px] right-[8.33%] left-[8.33%] h-[10px]"
                      >
                        <div className="h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#ff4d00] to-[#f5b942]" />
                        <div className="mt-[4px] h-[2.5px] w-full rounded-full bg-gradient-to-r from-[#f5b942] to-[#ff4d00]" />
                      </motion.div>

                      {/* Continuous point-to-point moving Steam Locomotive WITH RISING STEAM PUFFS */}
                      <motion.div
                        aria-hidden="true"
                        style={{ left: mobileEngineLeft }}
                        className="pointer-events-none absolute top-[18px] z-20 -translate-x-1/2"
                      >
                        <div className="relative h-8 w-10">
                          {/* Rising white/gold steam puffs from chimney */}
                          {[0, 1, 2].map((puff) => (
                            <motion.span
                              key={`ms-${puff}`}
                              initial={{ opacity: 0.85, scale: 0.35, y: 0, x: 0 }}
                              animate={{
                                opacity: [0.9, 0.5, 0],
                                scale: [0.4, 1.25, 1.9],
                                y: [-2, -16, -28],
                                x: [0, -6 - puff * 2, -12 - puff * 3],
                              }}
                              transition={{
                                duration: 1.7,
                                repeat: Infinity,
                                delay: puff * 0.52,
                                ease: "easeOut",
                              }}
                              className="absolute top-[2px] left-[22px] h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#f5b942]/60 via-[#f2efe9]/85 to-white blur-[1.5px]"
                            />
                          ))}

                          <svg viewBox="0 0 40 30" className="relative h-8 w-10 drop-shadow-[0_0_12px_rgba(255,77,0,0.9)]" fill="none">
                            {/* Headlight beam shining right */}
                            <path d="M35 16 L40 12 L40 24 L35 20 Z" fill="rgba(255,230,176,0.45)" />
                            {/* Cab */}
                            <rect x="4" y="6" width="12" height="16" rx="2" fill="#1d130c" stroke="#f5b942" strokeWidth="1.4" />
                            <rect x="7" y="9" width="6" height="5" rx="0.8" fill="#ffe6b0" opacity="0.9" />
                            {/* Boiler */}
                            <rect x="14" y="9" width="18" height="13" rx="3" fill="#ff4d00" stroke="#f5b942" strokeWidth="1.4" />
                            {/* Chimney */}
                            <rect x="22" y="3" width="5" height="7" rx="1" fill="#120c08" stroke="#f5b942" strokeWidth="1.3" />
                            {/* Cowcatcher nose */}
                            <path d="M32 10 L38 22 L32 22 Z" fill="#f5b942" />
                            {/* Wheels */}
                            <circle cx="11" cy="24" r="3.2" fill="#120c08" stroke="#f5b942" strokeWidth="1.3" />
                            <circle cx="20" cy="24" r="3.2" fill="#120c08" stroke="#f5b942" strokeWidth="1.3" />
                            <circle cx="29" cy="24" r="3.2" fill="#120c08" stroke="#f5b942" strokeWidth="1.3" />
                          </svg>
                        </div>
                      </motion.div>

                      {/* All 6 points evenly across 100% of screen width */}
                      <div className="relative z-10 grid grid-cols-6 gap-0.5">
                        {EXPERIENCE.map((item, idx) => {
                          const isActive = idx === activeIdx;
                          const isReached = idx <= activeIdx;
                          const shortLabel =
                            idx === 0
                              ? "Stratum"
                              : idx === 1
                              ? "GSSoC"
                              : idx === 2
                              ? "QSkill AI"
                              : idx === 3
                              ? "QSkill SWE"
                              : idx === 4
                              ? "Dev Arena"
                              : "Apple Tree";
                          return (
                            <button
                              key={`mh-${item.company}-${item.role}`}
                              type="button"
                              onClick={() => {
                                setShowCard(true);
                                setActiveIdx(idx);
                              }}
                              className="flex cursor-pointer flex-col items-center text-center"
                            >
                              <span
                                className={`mb-2 h-3.5 w-3.5 rounded-full border-2 transition-all ${
                                  isActive
                                    ? "scale-125 border-[#fff4ec] bg-[#ff4d00] shadow-[0_0_12px_#ff4d00]"
                                    : isReached
                                    ? "border-[#f5b942] bg-[#f5b942]"
                                    : "border-[#f5b942]/55 bg-[#070707]"
                                }`}
                              />
                              <span className={`font-mono text-[8px] tracking-[0.04em] ${isActive ? "text-[#ff4d00]" : "text-[#f5b942]"}`}>
                                {item.year}
                              </span>
                              <span className={`mt-0.5 font-display text-[9px] font-bold leading-tight ${isActive ? "text-white" : "text-[#f2efe9]/75"}`}>
                                {shortLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Desktop Spiral Double-Helix Ladder (slides CENTER->LEFT on scroll) */}
              <motion.div
                style={{ x: stairShiftX, scale: stairScale }}
                className="relative hidden h-[508px] w-[420px] lg:block"
              >
                <svg
                  viewBox="0 0 160 508"
                  fill="none"
                  className="pointer-events-none absolute top-0 left-0 h-full w-[160px]"
                >
                  {/* Rich warm brass/gold base spiral rails (no dull grey!) */}
                  <path
                    d={RAIL_A_PATH}
                    stroke="rgba(245,185,66,0.38)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d={RAIL_B_PATH}
                    stroke="rgba(245,185,66,0.38)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Progressive glowing ember + gold overlay along BOTH spiral rails */}
                  <motion.path
                    d={RAIL_A_PATH}
                    stroke="#ff4d00"
                    strokeWidth="4"
                    strokeLinecap="round"
                    style={{ pathLength }}
                  />
                  <motion.path
                    d={RAIL_B_PATH}
                    stroke="#f5b942"
                    strokeWidth="4"
                    strokeLinecap="round"
                    style={{ pathLength }}
                  />

                  {/* Tight (~0.5cm) rungs connecting both spiral pillars */}
                  {LADDER_STEPS.map((step, idx) => {
                    const activeStep = showCard && idx === activeIdx;
                    const reached = showCard && idx <= activeIdx;
                    const x1 = step.cx - step.gap / 2;
                    const x2 = step.cx + step.gap / 2;
                    return (
                      <g key={step.label}>
                        <line
                          x1={x1}
                          y1={step.y}
                          x2={x2}
                          y2={step.y}
                          stroke={
                            activeStep
                              ? "#ff4d00"
                              : reached
                              ? "#f5b942"
                              : "rgba(245,185,66,0.55)"
                          }
                          strokeWidth={activeStep ? 5.5 : 3.5}
                          strokeLinecap="round"
                        />
                        <circle
                          cx={x1}
                          cy={step.y}
                          r={activeStep ? 3.8 : 2.5}
                          fill={activeStep ? "#fff4ec" : "#070707"}
                          stroke={reached ? "#ff4d00" : "#f5b942"}
                          strokeWidth="1.6"
                        />
                        <circle
                          cx={x2}
                          cy={step.y}
                          r={activeStep ? 3.8 : 2.5}
                          fill={activeStep ? "#fff4ec" : "#070707"}
                          stroke={reached ? "#ff4d00" : "#f5b942"}
                          strokeWidth="1.6"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* ═══ CONTINUOUS SCROLL-DRIVEN STEAM ENGINE (HEADLIGHT FACING DOWN) ═══ */}
                <motion.div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: engineTop,
                    left: engineLeft,
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                    zIndex: 25,
                  }}
                >
                  <div className="relative h-14 w-14">
                    {/* Rising smoke puffs drifting upward behind the downward-moving engine */}
                    {[0, 1, 2].map((puff) => (
                      <motion.span
                        key={puff}
                        initial={{ opacity: 0.7, scale: 0.35, y: 0, x: 0 }}
                        animate={{
                          opacity: [0.78, 0.45, 0],
                          scale: [0.4, 1.3, 2.0],
                          y: [-6, -28, -50],
                          x: [0, puff % 2 === 0 ? -7 : 7, puff % 2 === 0 ? -12 : 12],
                        }}
                        transition={{
                          duration: 2.0,
                          repeat: Infinity,
                          delay: puff * 0.62,
                          ease: "easeOut",
                        }}
                        className="absolute top-1 left-5 h-3.5 w-3.5 rounded-full bg-gradient-to-tr from-[#f5b942]/55 via-[#f2efe9]/75 to-white/90 blur-[2px]"
                      />
                    ))}

                    {/* Front-3/4 Top-Down Steam Locomotive (symmetrical, straddling BOTH rails, heading DOWN!) */}
                    <svg
                      viewBox="0 0 40 52"
                      className="absolute top-1 left-1/2 h-12 w-10 -translate-x-1/2 drop-shadow-[0_0_16px_rgba(255,77,0,0.75)]"
                      fill="none"
                    >
                      {/* Glowing headlight cone shining straight DOWN the track */}
                      <path
                        d="M15 39 L5 52 L35 52 L25 39 Z"
                        fill="rgba(255,230,176,0.34)"
                      />
                      {/* Steel axle bumpers & rail wheels sticking cleanly onto both tracks */}
                      <rect x="3" y="10" width="4" height="9" rx="1.5" fill="#1b140d" stroke="#f5b942" strokeWidth="1.2" />
                      <rect x="33" y="10" width="4" height="9" rx="1.5" fill="#1b140d" stroke="#f5b942" strokeWidth="1.2" />
                      <rect x="3" y="24" width="4" height="9" rx="1.5" fill="#1b140d" stroke="#f5b942" strokeWidth="1.2" />
                      <rect x="33" y="24" width="4" height="9" rx="1.5" fill="#1b140d" stroke="#f5b942" strokeWidth="1.2" />
                      {/* Rear cab roof */}
                      <rect x="7" y="4" width="26" height="14" rx="3" fill="#1d130c" stroke="#f5b942" strokeWidth="1.6" />
                      <rect x="11" y="7" width="18" height="5" rx="1" fill="#ffe6b0" opacity="0.85" />
                      {/* Central rounded boiler body */}
                      <rect x="9" y="16" width="22" height="20" rx="5" fill="#ff4d00" stroke="#f5b942" strokeWidth="1.5" />
                      {/* Brass boiler bands */}
                      <line x1="9" y1="22" x2="31" y2="22" stroke="#f5b942" strokeWidth="1.5" />
                      <line x1="9" y1="29" x2="31" y2="29" stroke="#f5b942" strokeWidth="1.5" />
                      {/* Top smokestack / chimney ring (where smoke puffs rise!) */}
                      <circle cx="20" cy="25" r="4.6" fill="#120c08" stroke="#f5b942" strokeWidth="2" />
                      <circle cx="20" cy="25" r="2.1" fill="#ff8c42" />
                      {/* Front pointed cowcatcher nose */}
                      <path
                        d="M10 35 L20 42 L30 35 Z"
                        fill="#f5b942"
                      />
                      {/* Bright front headlight */}
                      <circle cx="20" cy="36" r="2.8" fill="#fff7e0" />
                    </svg>
                  </div>
                </motion.div>

                {/* Year + Company labels anchored neatly beside each spiral rung */}
                {EXPERIENCE.map((item, idx) => {
                  const step = LADDER_STEPS[idx];
                  const isActive = showCard && idx === activeIdx;
                  const isReached = showCard && idx <= activeIdx;

                  return (
                    <button
                      key={`${item.company}-${item.role}-${idx}`}
                      type="button"
                      onClick={() => {
                        setShowCard(true);
                        setActiveIdx(idx);
                      }}
                      style={{
                        position: "absolute",
                        left: `${step.cx + step.gap / 2 + 16}px`,
                        top: `${step.y}px`,
                        transform: "translateY(-50%)",
                      }}
                      className="group flex cursor-pointer items-center gap-2.5 text-left"
                    >
                      <span
                        className={`h-px transition-all duration-300 ${
                          isActive
                            ? "w-7 bg-[#ff4d00]"
                            : isReached
                            ? "w-4 bg-[#ff4d00]/60"
                            : "w-3 bg-[#f2efe9]/25 group-hover:w-5 group-hover:bg-[#ff4d00]"
                        }`}
                      />
                      <div className="whitespace-nowrap">
                        <span
                          className={`font-mono text-[10px] tracking-[0.18em] ${
                            isActive ? "text-[#ff4d00]" : "text-[#f2efe9]"
                          }`}
                        >
                          {item.year}
                        </span>
                        <span className="mx-2 text-[#f2efe9]/50">·</span>
                        <span
                          className={`font-display text-sm font-bold transition-colors ${
                            isActive ? "text-[#ff4d00]" : "text-[#f2efe9]"
                          }`}
                        >
                          {step.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            {/* ═══ RIGHT: DETAIL CARD POPS OUT PER STAIR STEP (HARD-LOCKED OPACITY: 1) ═══ */}
            <div
              style={{
                opacity: showCard ? 1 : 0,
                transform: showCard ? "translateY(0px)" : "translateY(24px)",
                transition: "opacity 240ms ease, transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                perspective: "1100px",
              }}
              className={showCard ? "min-w-0 lg:col-span-7" : "hidden min-w-0 lg:col-span-7 lg:block"}
            >
              <motion.article
                ref={cardRef}
                key={`${active.company}-${active.role}`}
                initial={shouldAnimate ? { opacity: 1, y: 14 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: shouldAnimate ? 0.2 : 0, ease: "easeOut" }}
                onMouseMove={handleCardMove}
                onMouseLeave={handleCardLeave}
                style={{
                  opacity: 1,
                  transformStyle: "preserve-3d",
                  transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1), border-color 260ms ease, box-shadow 260ms ease",
                }}
                className="group relative max-h-[54vh] overflow-y-auto overflow-x-hidden border border-[#f2efe9]/30 bg-[#0d0d0d] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.8)] hover:border-[#ff4d00]/75 hover:shadow-[0_30px_90px_rgba(255,77,0,0.18)] sm:max-h-none sm:p-7 lg:p-10"
              >
                  {/* Dynamic mouse-following radial ember spotlight sheen */}
                  <div
                    ref={cardGlowRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
                  />

                  {/* Animated top ember accent bar */}
                  <div className="absolute top-0 left-0 z-10 h-[2px] w-full bg-gradient-to-r from-[#ff4d00] via-[#f5b942] to-transparent" />

                  <div className="relative z-10" style={{ transform: "translateZ(18px)" }}>
                    <motion.div
                      initial={shouldAnimate ? { opacity: 0, y: 10 } : false}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: shouldAnimate ? 0.26 : 0, delay: shouldAnimate ? 0.04 : 0 }}
                      className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f2efe9]/15 pb-4 font-mono text-[10px] uppercase tracking-[0.22em]"
                    >
                      <span className="flex items-center gap-2 text-[#ff4d00]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4d00]" />
                        {active.period}
                      </span>
                      <span className="text-white">
                        {active.type} · {activeIdx + 1}/{EXPERIENCE.length}
                      </span>
                    </motion.div>

                    <motion.h3
                      initial={shouldAnimate ? { opacity: 0, x: -16 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: shouldAnimate ? 0.3 : 0, delay: shouldAnimate ? 0.12 : 0 }}
                      className="mt-5 font-display text-3xl font-bold tracking-tight text-white transition-colors duration-200 group-hover:text-[#fff4ec] sm:text-4xl"
                    >
                      {active.role}
                    </motion.h3>
                    <motion.p
                      initial={shouldAnimate ? { opacity: 0, x: -14 } : false}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: shouldAnimate ? 0.28 : 0, delay: shouldAnimate ? 0.2 : 0 }}
                      className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[#ff4d00]"
                    >
                      {active.company} · <span className="text-white">{active.location}</span>
                    </motion.p>

                    <ul className="mt-6 space-y-3 text-sm leading-relaxed text-white">
                      {active.points.map((pt, i) => (
                        <motion.li
                          key={pt}
                          initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: shouldAnimate ? 0.28 : 0, delay: shouldAnimate ? 0.28 + i * 0.12 : 0 }}
                          className="flex items-start gap-3 transition-transform duration-200 hover:translate-x-1"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4d00]" />
                          <span>{pt}</span>
                        </motion.li>
                      ))}
                    </ul>

                    {active.skills && (
                      <div className="mt-6 flex flex-wrap gap-2 border-t border-[#f2efe9]/15 pt-5">
                        {active.skills.map((s, i) => (
                          <motion.span
                            key={s}
                            initial={shouldAnimate ? { opacity: 0, y: 10, scale: 0.88 } : false}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: shouldAnimate ? 0.24 : 0, delay: shouldAnimate ? 0.6 + i * 0.08 : 0 }}
                            className="cursor-default border border-[#ff4d00]/55 bg-[#ff4d00]/[0.12] px-2.5 py-1 font-mono text-[10px] text-white transition-colors duration-200 hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-[#070707]"
                          >
                            {s}
                          </motion.span>
                        ))}
                      </div>
                    )}
                  </div>
              </motion.article>

              <p className="mt-4 hidden font-mono text-[10px] uppercase tracking-[0.26em] text-[#f2efe9]/75 lg:block">
                Scroll to step through all {EXPERIENCE.length} milestones →
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
