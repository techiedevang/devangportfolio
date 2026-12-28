"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, MessageSquare, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const SERVICES = [
  "Web Platform",
  "Native Android",
  "AI / LLM",
  "Custom CMS",
  "Custom Software",
];

export default function ContactShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const scrollDir = useScrollDirection();
  const inView = useInView(sectionRef, { amount: 0.2 });
  const [playKey, setPlayKey] = useState(0);
  const [selectedService, setSelectedService] = useState("Web Platform");
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState("IST --:--");

  // Pure scroll-direction check: lock Contact elements visible when scrolling UP
  const [hasEntered, setHasEntered] = useState(false);
  useEffect(() => {
    if (inView && scrollDir === "down") {
      setHasEntered(true);
      setPlayKey((k) => k + 1);
    }
  }, [inView, scrollDir]);

  const animateDown = hasEntered && scrollDir === "down";

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const titleRotateX = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const titleY = useTransform(scrollYProgress, [0, 1], [50, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.65], [0.15, 1]);
  const ringRotateZ = useTransform(scrollYProgress, [0, 1], [-40, 90]);

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setIstTime(`IST ${formatted.toUpperCase()}`);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = sectionRef.current;
    if (!el || !glowRef.current) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    glowRef.current.style.background = `radial-gradient(600px circle at ${x.toFixed(1)}% ${y.toFixed(1)}%, rgba(255,77,0,0.22), transparent 60%)`;
  };

  const handleCopy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.personalEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const msg = encodeURIComponent(
    `Hi Devang, I want to start a ${selectedService} project. Let's connect!`
  );

  return (
    <footer
      ref={sectionRef}
      id="contact"
      onMouseMove={handleMove}
      className="relative overflow-hidden border-t border-[#f2efe9]/12 bg-[#070707] pt-24 pb-12"
      style={{ perspective: "1300px" }}
    >
      {/* Interactive cursor-following ember spotlight */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-150"
        style={{
          background:
            "radial-gradient(600px circle at 50% 42%, rgba(255,77,0,0.16), transparent 60%)",
        }}
      />

      {/* 3D Scroll-Driven Orbiting Halo Rings */}
      <motion.div
        aria-hidden="true"
        style={{ rotateZ: ringRotateZ, transformStyle: "preserve-3d" }}
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2"
      >
        <div
          className="absolute inset-0 rounded-full border border-[#ff4d00]/18 border-t-[#ff4d00]/65"
          style={{ transform: "rotateX(62deg)" }}
        />
        <div
          className="absolute inset-10 rounded-full border border-[#f5b942]/18 border-b-[#f5b942]/55"
          style={{ transform: "rotateY(58deg)" }}
        />
      </motion.div>

      <div key={animateDown ? playKey : "static"} className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
        {/* Status Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.38, delay: 0 }}
          className="inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#f2efe9]/90"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#00ff9c] shadow-[0_0_10px_#00ff9c]" />
          <span>Open for Freelance &amp; Studio Builds</span>
          <span className="hidden text-[#f2efe9]/30 sm:inline">·</span>
          <span className="hidden text-[#f5b942] sm:inline">{istTime}</span>
        </motion.div>

        {/* 3D Scroll-Driven Headline — static when scrolling UP, animates cleanly on DOWN */}
        <motion.div
          style={
            scrollDir === "down"
              ? {
                  rotateX: titleRotateX,
                  scale: titleScale,
                  y: titleY,
                  opacity: titleOpacity,
                  transformStyle: "preserve-3d",
                }
              : {
                  rotateX: 0,
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  transformStyle: "preserve-3d",
                }
          }
          className="mt-9 select-none"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.36, delay: 0.12 }}
            className="font-mono text-[11px] uppercase tracking-[0.42em] text-[#ff4d00]"
          >
            Have an idea?
          </motion.p>
          <h2 className="mt-3 font-display text-[13vw] font-bold leading-[0.86] tracking-[-0.055em] text-white sm:text-[10vw] lg:text-[7.8rem]">
            <motion.span
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: 0.24 }}
              className="block"
            >
              LET&apos;S BUILD
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.42, delay: 0.38 }}
              className="block text-stroke-ember transition-all duration-300 hover:text-[#ff4d00]"
            >
              IT REAL.
            </motion.span>
          </h2>
        </motion.div>

        {/* Service Selector Pills — one by one */}
        <div className="mx-auto mt-9 flex max-w-2xl flex-wrap justify-center gap-2">
          {SERVICES.map((svc, idx) => (
            <motion.button
              key={svc}
              type="button"
              onClick={() => setSelectedService(svc)}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: 0.46 + idx * 0.07 }}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] transition-colors ${
                selectedService === svc
                  ? "border-[#ff4d00] bg-[#ff4d00] font-bold text-[#070707]"
                  : "border-[#f2efe9]/20 bg-[#0d0d0d]/90 text-white hover:border-[#f5b942]"
              }`}
            >
              {svc}
            </motion.button>
          ))}
        </div>

        {/* ═══ 3 COMPACT, STAGGERED ONE-BY-ONE ACTION CARDS ═══ */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-1 gap-3.5 sm:grid-cols-3">
          {/* 1. WhatsApp */}
          <motion.a
            href={`https://wa.me/918929162504?text=${msg}`}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 28, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="group flex items-center justify-between border border-[#ff4d00] bg-[#ff4d00] px-4 py-3.5 text-left text-[#070707] shadow-[0_14px_34px_rgba(255,77,0,0.22)] transition-colors hover:bg-[#ff621f]"
          >
            <span className="flex items-center gap-3">
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span>
                <span className="block font-display text-sm font-bold leading-tight">
                  WhatsApp
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] opacity-80">
                  Start Chat
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          {/* 2. Personal Mail (Click redirects to mailto, small button copies!) */}
          <motion.a
            href={`mailto:${PROFILE.personalEmail}?subject=${encodeURIComponent(
              `Inquiry — ${selectedService}`
            )}&body=${msg}`}
            initial={{ opacity: 0, y: 28, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 0.88, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="group flex items-center justify-between border border-[#f2efe9]/25 bg-[#0e0e0e] px-4 py-3.5 text-left text-white transition-colors hover:border-[#ff4d00]"
          >
            <span className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-[#ff4d00]" />
              <span>
                <span className="block font-display text-sm font-bold leading-tight">
                  Personal Mail
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#f2efe9]/75">
                  Open Email ↗
                </span>
              </span>
            </span>
            <button
              type="button"
              aria-label="Copy personal email"
              title="Copy email"
              onClick={handleCopy}
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center border border-[#f2efe9]/20 bg-[#161616] text-[#f5b942] transition-colors hover:border-[#ff4d00] hover:text-white"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#00ff9c]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </motion.a>

          {/* 3. Direct Call */}
          <motion.a
            href="tel:+918929162504"
            initial={{ opacity: 0, y: 28, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, delay: 1.04, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="group flex items-center justify-between border border-[#00ff9c]/35 bg-[#0e0e0e] px-4 py-3.5 text-left text-white transition-colors hover:border-[#00ff9c]"
          >
            <span className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-[#00ff9c]" />
              <span>
                <span className="block font-display text-sm font-bold leading-tight">
                  Direct Call
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#00ff9c]">
                  Connect Now
                </span>
              </span>
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#00ff9c] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
        </div>

        {/* Minimal Footer Legal & Social Row */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#f2efe9]/12 pt-7 font-mono text-[10px] uppercase tracking-[0.26em] text-[#f2efe9]/75 sm:flex-row">
          <span>
            © 2026 Devang Varshney ·{" "}
            <a
              href={PROFILE.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f5b942] hover:text-[#ff4d00]"
            >
              Stratum Dev Studio
            </a>{" "}
            · Bisauli, Badaun, UP
          </span>
          <div className="flex gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#ff4d00]"
            >
              GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#ff4d00]"
            >
              LinkedIn <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.studioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white hover:text-[#ff4d00]"
            >
              Stratum <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
