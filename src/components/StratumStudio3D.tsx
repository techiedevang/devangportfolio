"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Globe,
  LayoutDashboard,
  Mail,
  ShieldCheck,
  Smartphone,
  TerminalSquare,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const CAPABILITIES = [
  { icon: Globe, title: "Web Platforms", desc: "Next.js · Spring Boot" },
  { icon: Smartphone, title: "Native Android", desc: "Kotlin · Compose" },
  { icon: Cpu, title: "AI & Automation", desc: "LLM · RAG · Agents" },
  { icon: LayoutDashboard, title: "Custom CMS", desc: "Admin Panels · Headless" },
  { icon: TerminalSquare, title: "Custom Software", desc: "ERP · Billing · Tools" },
  { icon: ShieldCheck, title: "365-Day SLA", desc: "Full Ownership" },
];

function Tilt3DCard({
  children,
  className = "",
  intensity = 15,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * intensity;
    const ry = (px - 0.5) * intensity;

    el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(26px)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(420px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,77,0,0.24), transparent 58%)`;
    }
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 200ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
      />
      <div className="relative z-10" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>
    </div>
  );
}

function ScrollCapabilityCard({
  cap,
  index,
  total,
  progress,
}: {
  cap: (typeof CAPABILITIES)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const Icon = cap.icon;
  // Staggered scroll windows so each card arrives distinctly ONE BY ONE as you scroll
  const start = 0.08 + (index / total) * 0.62;
  const end = Math.min(0.98, start + 0.2);

  const opacity = useTransform(progress, [start, end], [0, 1]);
  const y = useTransform(progress, [start, end], [56, 0]);
  const rotateX = useTransform(progress, [start, end], [42, 0]);
  const scale = useTransform(progress, [start, end], [0.84, 1]);

  return (
    <motion.div
      style={{
        opacity,
        y,
        rotateX,
        scale,
        transformPerspective: 900,
        transformOrigin: "center bottom",
      }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="group border border-[#f2efe9]/12 bg-[#0d0d0d] p-4 transition-colors duration-300 hover:border-[#ff4d00]/70 hover:shadow-[0_16px_34px_rgba(255,77,0,0.16)]"
    >
      <Icon className="h-4 w-4 text-[#ff4d00] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" />
      <div className="mt-2.5 font-display text-xs font-bold text-[#f2efe9]">
        {cap.title}
      </div>
      <div className="mt-0.5 font-mono text-[9px] text-[#8a8a86]">
        {cap.desc}
      </div>
    </motion.div>
  );
}

export default function StratumStudio3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [studioCopied, setStudioCopied] = useState(false);

  const handleCopyStudioMail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.studioEmail);
      setStudioCopied(true);
      setTimeout(() => setStudioCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const { scrollYProgress: cardsProgress } = useScroll({
    target: cardsRef,
    offset: ["start 92%", "center 45%"],
  });

  // Dramatic scroll-driven 3D entrance choreography
  const leftRotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const leftX = useTransform(scrollYProgress, [0, 1], [-65, 0]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.55], [0.15, 1]);

  const rightRotateY = useTransform(scrollYProgress, [0, 1], [-26, 0]);
  const rightRotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const rightScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

  return (
    <section
      ref={sectionRef}
      id="studio"
      className="relative mx-auto max-w-7xl overflow-hidden px-6 py-28 lg:px-16"
      style={{ perspective: "1200px" }}
    >
      {/* Slowly rotating ambient ember halo ring */}
      <motion.div
        aria-hidden="true"
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-1/2 right-[-120px] h-[520px] w-[520px] -translate-y-1/2 rounded-full border border-[#ff4d00]/15 border-t-[#ff4d00]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff4d00]/[0.07] blur-[140px]"
      />

      <div className="relative z-10 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left: 3D Animated Studio Identity + Floating Founder Plate */}
        <motion.div
          style={{
            rotateX: leftRotateX,
            x: leftX,
            opacity: leftOpacity,
            transformStyle: "preserve-3d",
          }}
          className="lg:col-span-6"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
            Custom Development Studio
          </p>
          <h2 className="mt-4 font-display text-5xl font-bold leading-[0.94] tracking-[-0.04em] text-[#f2efe9] sm:text-6xl">
            STRATUM DEV
            <br />
            STUDIO<span className="text-[#ff4d00]">.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#b8b5ae]">
            Founded by <span className="text-[#f2efe9]">Devang Varshney</span> in
            Bisauli, Badaun, Uttar Pradesh (243720). We engineer custom web platforms,
            native Android applications, CMS panels, custom business software, and AI
            automation with 365-day post-delivery support.
          </p>

          {/* Continuously floating 3D Founder Portrait Plate */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="mt-8 max-w-md"
          >
            <Tilt3DCard
              intensity={16}
              className="border border-[#ff4d00]/30 bg-[#0d0d0d]/95 p-5 shadow-[0_30px_70px_rgba(0,0,0,0.68)]"
            >
              <div
                className="flex items-center gap-5"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div
                  style={{ transform: "translateZ(36px)" }}
                  className="shrink-0 overflow-hidden border border-[#ff4d00]/60 shadow-[0_12px_30px_rgba(255,77,0,0.28)]"
                >
                  <img
                    src="/devang-portrait.jpg?v=4"
                    alt="Devang Varshney — Founder"
                    className="h-28 w-22 object-cover object-top"
                  />
                </div>
                <div style={{ transform: "translateZ(24px)" }}>
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-[#ff4d00]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4d00]" />
                    Founder &amp; Lead Engineer
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold text-[#f2efe9]">
                    Devang Varshney
                  </div>
                  <div className="mt-0.5 text-xs text-[#8a8a86]">
                    Bisauli, Badaun, UP · 243720
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#ff4d00] bg-[#ff4d00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#070707] transition-all hover:bg-transparent hover:text-[#ff4d00]"
            >
              Visit stratumdevstudio.in
              <ArrowUpRight className="h-4 w-4" />
            </a>

            {/* Stratum Studio Mail button: redirects to mailto, small button copies! */}
            <a
              href={`mailto:${PROFILE.studioEmail}?subject=Project%20Inquiry%20%E2%80%94%20Stratum%20Dev%20Studio`}
              className="inline-flex items-center gap-3 border border-[#f5b942]/50 bg-[#0d0d0d] px-4 py-2.5 font-mono text-xs text-white transition-all hover:border-[#f5b942]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#f5b942]" />
              <span>Stratum Mail</span>
              <button
                type="button"
                aria-label="Copy Stratum email"
                title="Copy Stratum email"
                onClick={handleCopyStudioMail}
                className="flex h-6 w-6 cursor-pointer items-center justify-center border border-[#f2efe9]/20 bg-[#181818] text-[#f5b942] transition-colors hover:border-[#ff4d00] hover:text-white"
              >
                {studioCopied ? (
                  <Check className="h-3 w-3 text-[#00ff9c]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </button>
            </a>
          </div>
        </motion.div>

        {/* Right: Continuously Floating 3D Handover Card + 6 Capabilities */}
        <motion.div
          style={{
            rotateY: rightRotateY,
            rotateX: rightRotateX,
            x: rightX,
            scale: rightScale,
            transformStyle: "preserve-3d",
          }}
          className="lg:col-span-6"
        >
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotateY: [-2.5, 2.5, -2.5],
              rotateX: [1.5, -1.5, 1.5],
            }}
            transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <Tilt3DCard
              intensity={14}
              className="border border-[#f2efe9]/20 bg-[#0d0d0d]/95 p-8 shadow-[0_35px_90px_rgba(0,0,0,0.75)] sm:p-10"
            >
              {/* Animated vertical ember scanner line */}
              <motion.div
                aria-hidden="true"
                animate={{ y: ["-10%", "420%"] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute top-0 left-0 h-16 w-full bg-gradient-to-b from-transparent via-[#ff4d00]/[0.08] to-transparent"
              />
              <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[#ff4d00] via-[#ff8c42] to-transparent" />

              <div
                style={{ transform: "translateZ(26px)" }}
                className="flex items-center justify-between border-b border-[#f2efe9]/12 pb-4 font-mono text-[10px] uppercase tracking-[0.28em]"
              >
                <span className="flex items-center gap-2 text-[#ff4d00]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#ff4d00]" />
                  Verified Handover
                </span>
                <span className="border border-[#ff4d00]/40 bg-[#ff4d00]/10 px-2.5 py-0.5 text-[#ff4d00]">
                  09 Sep 2026
                </span>
              </div>

              <div style={{ transform: "translateZ(36px)" }}>
                <h3 className="mt-6 font-display text-3xl font-bold text-[#f2efe9]">
                  Krishna Roadlines — SMS Sender
                </h3>
                <p className="mt-1 font-mono text-xs text-[#8a8a86]">
                  Client: Sunder Singh · Native Android · 25 Aug – 09 Sep 2026
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#b8b5ae]">
                  Automated customer and business SMS reminders dispatched through the
                  device cellular network with recurring background scheduling, delivery
                  history, and failure alerts.
                </p>
              </div>

              <div
                style={{ transform: "translateZ(22px)" }}
                className="mt-8 grid grid-cols-2 gap-6 border-t border-[#f2efe9]/10 pt-6 font-mono text-xs"
              >
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a86]">
                    Frontend
                  </div>
                  <div className="mt-1 text-[#f2efe9]">Kotlin · Jetpack Compose</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a86]">
                    Persistence
                  </div>
                  <div className="mt-1 text-[#f2efe9]">Firestore + Room</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a86]">
                    Scheduler
                  </div>
                  <div className="mt-1 text-[#f2efe9]">Alarm + WorkManager</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a86]">
                    Warranty
                  </div>
                  <div className="mt-1 text-[#ff4d00]">365-Day Bug-Fix SLA</div>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* 6 Scroll-Revealed Capabilities Cards (One-by-One in 3D!) */}
          <div ref={cardsRef} className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {CAPABILITIES.map((cap, idx) => (
              <ScrollCapabilityCard
                key={cap.title}
                cap={cap}
                index={idx}
                total={CAPABILITIES.length}
                progress={cardsProgress}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
