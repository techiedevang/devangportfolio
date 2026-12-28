"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";

export default function HeroScrollStage() {
  const trackRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(true);
  const [stagePhase, setStagePhase] = useState<"intro" | "mid" | "outro">("intro");

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // ── SINGLE SHARED DEVANG VARSHNEY TEXT LAYER ──
  // 0.00-0.22: splits left/right & softens heavily (opacity -> 0.12)
  // 0.22-0.66: stays subtly faded in the background behind Card 2 & Card 3
  // 0.66-0.78: slides back in from left/right as portrait arrives
  // 0.78-0.86: zooms in cleanly toward the flash
  // 0.88-1.00: settles in final hero lockup with portrait
  const nameOpacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.66, 0.76, 1],
    [1, 0.7, 0.12, 0.12, 1, 1]
  );
  const devangX = useTransform(
    scrollYProgress,
    [0, 0.22, 0.66, 0.78],
    ["0%", "-32%", "-28%", "0%"]
  );
  const varshneyX = useTransform(
    scrollYProgress,
    [0, 0.22, 0.66, 0.78],
    ["0%", "32%", "28%", "0%"]
  );
  // Desktop: shift left for side-by-side. Mobile: stack cleanly (text TOP, photo BELOW, zero overlap!)
  const nameShiftX = useTransform(
    scrollYProgress,
    [0, 0.66, 0.82, 1],
    ["0%", "0%", isDesktop ? "-18%" : "0%", isDesktop ? "-18%" : "0%"]
  );
  const nameShiftY = useTransform(
    scrollYProgress,
    [0, 0.66, 0.82, 1],
    ["0%", "0%", isDesktop ? "0%" : "-21%", isDesktop ? "0%" : "-21%"]
  );
  const nameRotateZ = useTransform(
    scrollYProgress,
    [0, 0.66, 0.82, 1],
    [0, 0, 0, 0]
  );
  const nameScale = useTransform(
    scrollYProgress,
    [0, 0.22, 0.66, 0.82, 1],
    [1, 1.28, 1.08, isDesktop ? 0.84 : 0.92, isDesktop ? 0.84 : 0.92]
  );
  const nameRotateX = useTransform(
    scrollYProgress,
    [0, 0.22, 0.66, 0.78],
    [0, 18, -8, 0]
  );
  const barScaleX = useTransform(
    scrollYProgress,
    [0, 0.12, 0.22, 0.66, 0.78],
    [0.2, 1, 0.1, 0.1, 1]
  );

  // Plain React state — ZERO Framer Motion opacity-stuck bugs!
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.14) setStagePhase("intro");
    else if (latest >= 0.82) setStagePhase("outro");
    else setStagePhase("mid");
  });

  // ── Act 2 Card (0.22 -> 0.44): Fades cleanly IN & OUT as ONE complete card ──
  const act2Opacity = useTransform(
    scrollYProgress,
    [0.2, 0.27, 0.37, 0.44],
    [0, 1, 1, 0]
  );
  const act2Scale = useTransform(scrollYProgress, [0.2, 0.28, 0.38, 0.44], [0.88, 1, 1, 0.92]);
  const act2Y = useTransform(scrollYProgress, [0.2, 0.28, 0.38, 0.44], [48, 0, 0, -40]);
  // Ribbon glides subtly INSIDE the overflow-hidden card (never exits card bounds)
  const ribbonX = useTransform(scrollYProgress, [0.22, 0.42], ["14%", "-14%"]);

  // ── Act 3 Card (0.44 -> 0.66): Stratum Studio Est. 2026 fades cleanly IN & OUT ──
  const act3Opacity = useTransform(
    scrollYProgress,
    [0.43, 0.5, 0.59, 0.66],
    [0, 1, 1, 0]
  );
  const act3Scale = useTransform(scrollYProgress, [0.43, 0.51, 0.6, 0.66], [0.88, 1, 1, 0.92]);
  const act3RotateX = useTransform(scrollYProgress, [0.43, 0.52, 0.66], [18, 0, -10]);

  // ── Act 4 Portrait (cleanly on RIGHT side — zero overlap with text!) ──
  const portraitOpacity = useTransform(
    scrollYProgress,
    [0.68, 0.8, 1],
    [0, 0.96, 0.96]
  );
  const portraitScale = useTransform(
    scrollYProgress,
    [0.68, 0.84, 1],
    [1.08, 1, 1]
  );
  const portraitY = useTransform(scrollYProgress, [0.68, 0.82], [36, 0]);
  const portraitRotateZ = useTransform(
    scrollYProgress,
    [0.68, 0.84, 1],
    [0, 0, 0]
  );

  return (
    <section ref={trackRef} id="home" className="relative h-[620vh] w-full">
      <div
        className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {/* Subtle ember radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 m-auto h-[500px] w-[500px] rounded-full bg-[#ff4d00]/[0.07] blur-[150px]"
        />

        {/* Thin editorial vertical frame lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-6 hidden w-px bg-[#f2efe9]/[0.06] md:block lg:left-16"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-6 hidden w-px bg-[#f2efe9]/[0.06] md:block lg:right-16"
        />

        {/* ═══ SINGLE SHARED DEVANG VARSHNEY TEXT (ACT 1 + BG + ACT 4) ═══ */}
        <motion.div
          style={{
            opacity: nameOpacity,
            scale: nameScale,
            x: nameShiftX,
            y: nameShiftY,
            rotateZ: nameRotateZ,
            rotateX: nameRotateX,
            transformStyle: "preserve-3d",
          }}
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 text-center md:px-6"
        >
          {(stagePhase === "intro" || stagePhase === "outro") && (
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.34em] text-[#8a8a86] sm:mb-5 sm:text-[11px] sm:tracking-[0.42em]">
              Founder · Stratum Dev Studio — Bisauli, Badaun, IN
            </p>
          )}

          <div className="w-full max-w-6xl overflow-visible select-none">
            <motion.h1
              style={{ x: devangX }}
              className="font-display text-[14vw] font-bold leading-[0.86] tracking-[-0.055em] text-[#f2efe9] drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)] sm:text-[12vw] lg:text-[9.2rem]"
            >
              DEVANG
            </motion.h1>

            <motion.div
              style={{ scaleX: barScaleX }}
              className="mx-auto my-3 h-[2px] w-full max-w-3xl origin-center bg-gradient-to-r from-transparent via-[#ff4d00] to-transparent"
            />

            <motion.div
              style={{ x: varshneyX }}
              className="font-display text-[12vw] font-bold leading-[0.88] tracking-[-0.055em] text-stroke-ivory drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)] sm:text-[10.5vw] lg:text-[8.2rem]"
            >
              VARSHNEY
            </motion.div>
          </div>

          {stagePhase === "intro" && (
            <>
              <p className="mt-8 max-w-md text-xs uppercase tracking-[0.22em] text-[#8a8a86] sm:text-sm">
                AI · Full-Stack · Native Android Engineer
              </p>

              <div className="absolute bottom-10 flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.35em] text-[#8a8a86]">
                <span>Scroll to enter</span>
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#ff4d00]" />
              </div>
            </>
          )}
          {stagePhase === "outro" && (
            <div className="mt-8 hidden flex-col items-center gap-3 md:flex">
              <p className="max-w-md text-xs uppercase tracking-[0.22em] text-[#8a8a86] sm:text-sm">
                AI · Full-Stack · Native Android Engineer
              </p>
              <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.34em] text-[#f2efe9]/85">
                <span className="text-[#ff4d00]">Founder</span>
                <span>·</span>
                <span>Stratum Dev Studio</span>
                <span>·</span>
                <span>Est. 2026</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* ═══ ACT 4 BOTTOM BAR (Mobile ONLY — Desktop shows lines right under VARSHNEY!) ═══ */}
        {stagePhase === "outro" && (
          <div className="pointer-events-none absolute inset-x-0 bottom-3 z-40 flex flex-col items-center gap-1.5 px-4 text-center md:hidden">
            <span className="rounded-sm border border-[#f2efe9]/15 bg-[#070707]/95 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#f2efe9] backdrop-blur-sm sm:text-[10px] sm:tracking-[0.34em]">
              <span className="text-[#ff4d00]">Founder</span>
              <span className="mx-1.5 text-[#f2efe9]/50">·</span>
              <span>Stratum Dev Studio</span>
              <span className="mx-1.5 text-[#f2efe9]/50">·</span>
              <span>Est. 2026</span>
            </span>
            <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#f2efe9]/80 sm:text-[10px] sm:tracking-[0.26em]">
              AI · Full-Stack · Native Android Engineer
            </p>
          </div>
        )}

        {/* ═══ CUTOUT PORTRAIT (Mobile: tight directly under VARSHNEY; Desktop: RIGHT side!) ═══ */}
        <motion.div
          style={{
            opacity: portraitOpacity,
            scale: portraitScale,
            y: portraitY,
            rotateZ: portraitRotateZ,
            transformOrigin: "center bottom",
          }}
          className="pointer-events-none absolute right-1/2 bottom-[66px] z-[25] flex translate-x-1/2 items-end justify-center overflow-hidden md:inset-y-0 md:right-[4%] md:bottom-0 md:translate-x-0 md:justify-end lg:right-[8%]"
        >
          <img
            src="/devang-cutout.png?v=4"
            alt="Devang Varshney"
            className="h-[64vh] max-h-[560px] w-auto max-w-none object-contain object-bottom brightness-[0.88] contrast-[1.12] saturate-[0.92] [mask-image:linear-gradient(to_bottom,black_84%,transparent_100%)] md:h-[80vh] md:max-h-[720px] md:max-w-full"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#070707] to-transparent md:h-24"
          />
        </motion.div>

        {/* ═══ ACT 02: CLEAN CONTAINED CARD (overflow-hidden — NO text spilling out!) ═══ */}
        <motion.div
          style={{
            opacity: act2Opacity,
            scale: act2Scale,
            y: act2Y,
          }}
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6"
        >
          <div className="w-full max-w-4xl overflow-hidden border border-[#f2efe9]/15 bg-[#0c0c0c]/95 p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.8)] sm:p-14">
            <div className="flex items-center justify-between border-b border-[#f2efe9]/12 pb-4 font-mono text-[10px] uppercase tracking-[0.34em]">
              <span className="text-[#ff4d00]">What I Build</span>
              <span className="text-[#8a8a86]">Web · Android · AI</span>
            </div>

            <h2 className="mt-7 font-display text-4xl font-bold leading-[0.94] tracking-[-0.04em] text-[#f2efe9] sm:text-6xl lg:text-[4.6rem]">
              I turn bold ideas
              <br />
              into <span className="text-[#ff4d00]">production</span>
              <br />
              software.
            </h2>

            <div className="mt-9 overflow-hidden border-t border-[#f2efe9]/10 pt-5">
              <motion.div
                style={{ x: ribbonX }}
                className="flex items-center justify-center gap-6 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.26em] text-[#f2efe9]/65"
              >
                <span>Web Platforms</span>
                <span className="text-[#ff4d00]">✦</span>
                <span>Native Android</span>
                <span className="text-[#ff4d00]">✦</span>
                <span>AI &amp; LLM Systems</span>
                <span className="text-[#ff4d00]">✦</span>
                <span>Java &amp; Spring Boot</span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* ═══ ACT 03: STRATUM STUDIO CARD (Est. 2026) — FADES CLEANLY OUT ═══ */}
        <motion.div
          style={{
            opacity: act3Opacity,
            scale: act3Scale,
            rotateX: act3RotateX,
            transformStyle: "preserve-3d",
          }}
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6"
        >
          <div className="grid w-full max-w-4xl grid-cols-1 items-center gap-8 overflow-hidden border border-[#f2efe9]/15 bg-[#0c0c0c]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,0.8)] sm:p-10 md:grid-cols-12">
            <div className="mx-auto w-48 shrink-0 overflow-hidden border border-[#ff4d00]/35 sm:w-56 md:col-span-4 md:mx-0 md:w-full">
              <img
                src="/devang-portrait.jpg?v=4"
                alt="Devang Varshney — Founder, Stratum Dev Studio"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>

            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#f2efe9]/12 pb-5 font-mono text-[11px] uppercase tracking-[0.3em]">
                <span className="text-[#ff4d00]">Stratum Dev Studio</span>
                <span className="text-[#8a8a86]">Est. 2026 · Bisauli, Badaun</span>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-6">
                <div>
                  <div className="font-display text-4xl font-bold text-[#f2efe9] sm:text-5xl">
                    5+
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a86]">
                    Client Builds
                  </div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-[#ff4d00] sm:text-5xl">
                    300+
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a86]">
                    DSA Solved
                  </div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-[#f2efe9] sm:text-5xl">
                    35%
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a86]">
                    Faster Queries
                  </div>
                </div>
                <div>
                  <div className="font-display text-4xl font-bold text-[#f2efe9] sm:text-5xl">
                    365d
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a86]">
                    Bug-Fix SLA
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
