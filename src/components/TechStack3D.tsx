"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { RotateCcw, Terminal } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

interface LogEntry {
  kind: "cmd" | "info" | "module" | "ok";
  label?: string;
  text: string;
}

const FULL_LOGS: LogEntry[] = [
  { kind: "cmd", text: "javac StackConfig.java && java StackConfig --verify" },
  { kind: "info", text: "Compiling StackConfig.java... verifying core engineering modules" },
  ...SKILL_GROUPS.map((g) => ({
    kind: "module" as const,
    label: g.title.toLowerCase().replace(/[^a-z]+/g, "_"),
    text: g.items.join("  ·  "),
  })),
  { kind: "ok", text: "STATUS: BUILD SUCCESS · 35+ SKILLS VERIFIED · READY_TO_SHIP" },
];

function toJavaClassName(title: string) {
  return title.split(" ")[0].replace(/[^a-zA-Z0-9]/g, "") + "Module";
}

function buildJavaLines(group: (typeof SKILL_GROUPS)[number]) {
  const cls = toJavaClassName(group.title);
  const itemsFormatted = group.items.map((s) => `"${s}"`).join(", ");
  return [
    { kind: "cmd", text: `javac ${cls}.java && java ${cls}` },
    { kind: "kw", text: `public class ${cls} {` },
    { kind: "code", text: `    String module = "${group.title}";` },
    { kind: "code", text: `    String status = "PRODUCTION_READY";` },
    { kind: "code", text: `    String[] skills = {` },
    { kind: "skills", text: `        ${itemsFormatted}` },
    { kind: "code", text: `    };` },
    { kind: "code", text: `    public static void main(String[] args) {` },
    { kind: "ok", text: `        System.out.println("✓ ${cls} verified & ready!");` },
    { kind: "code", text: `    }` },
    { kind: "kw", text: `}` },
  ];
}

export default function TechStack3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [visibleLines, setVisibleLines] = useState(1);
  const [javaLineCount, setJavaLineCount] = useState(0);
  const [scanPct, setScanPct] = useState(12);
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const [cmdInput, setCmdInput] = useState("");
  const [cmdOutput, setCmdOutput] = useState<string[]>([]);

  const activeGroup =
    activeTab === "ALL"
      ? null
      : SKILL_GROUPS.find((g) => g.title === activeTab) ?? null;

  // Type Java file lines ONE BY ONE whenever a module tab or command is selected!
  useEffect(() => {
    if (!activeGroup) return;
    const total = buildJavaLines(activeGroup).length;
    setJavaLineCount(1);
    let current = 1;
    const timer = setInterval(() => {
      current += 1;
      setJavaLineCount(current);
      if (current >= total) clearInterval(timer);
    }, 150);
    return () => clearInterval(timer);
  }, [activeGroup?.title]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Smooth 3D entrance tilt on the terminal window as you enter the section
  const winRotateX = useTransform(scrollYProgress, [0, 0.14, 1], [14, 0, 0]);
  const winScale = useTransform(scrollYProgress, [0, 0.14, 1], [0.94, 1, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const count = Math.min(
      FULL_LOGS.length,
      Math.max(1, Math.ceil(latest * (FULL_LOGS.length + 0.5)))
    );
    setVisibleLines(count);
    setScanPct(Math.min(100, Math.round((count / FULL_LOGS.length) * 100)));
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = windowRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 4.5;
    const ry = (px - 0.5) * 4.5;
    el.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(520px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(0,255,156,0.12), transparent 60%)`;
    }
  };

  const handleLeave = () => {
    if (windowRef.current) {
      windowRef.current.style.transform = "perspective(1400px) rotateX(0deg) rotateY(0deg)";
    }
    if (glowRef.current) glowRef.current.style.opacity = "0";
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const q = cmdInput.trim().toLowerCase();
    if (!q) return;
    if (q === "clear") {
      setCmdOutput([]);
    } else if (q === "help") {
      setCmdOutput((prev) => [
        ...prev,
        `$ ${cmdInput} → commands: help | all | languages | backend | frontend | ai | data | cloud | clear`,
      ]);
    } else if (q === "all") {
      setActiveTab("ALL");
      setVisibleLines(FULL_LOGS.length);
      setScanPct(100);
      setCmdOutput((prev) => [...prev, `$ ${cmdInput} → showing full stack config.`]);
    } else {
      const found = SKILL_GROUPS.find((g) => g.title.toLowerCase().includes(q));
      if (found) {
        setActiveTab(found.title);
        setCmdOutput((prev) => [...prev, `$ ${cmdInput} → opened ${found.title}`]);
      } else {
        setCmdOutput((prev) => [...prev, `$ ${cmdInput} → unknown cmd (try "help")`]);
      }
    }
    setCmdInput("");
  };

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative h-[270vh] w-full border-t border-[#f2efe9]/10"
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        {/* Ambient glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-1/3 h-80 w-80 rounded-full bg-[#00ff9c]/[0.06] blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-16 h-80 w-80 rounded-full bg-[#ff4d00]/[0.07] blur-[140px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-16">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#00ff9c]">
                $ sudo inspect --stack
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.04em] text-white sm:text-5xl">
                Tech Stack<span className="text-[#ff4d00]">.</span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveTab("ALL");
                setVisibleLines(FULL_LOGS.length);
                setScanPct(100);
              }}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#00ff9c]/45 bg-[#00ff9c]/[0.08] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#00ff9c] transition-colors hover:bg-[#00ff9c] hover:text-[#070707]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Show All
            </button>
          </div>

          {/* ═══ 3D ANIMATED HACKER TERMINAL IDE ═══ */}
          <motion.div
            style={{
              rotateX: winRotateX,
              scale: winScale,
              transformPerspective: 1400,
            }}
            className="mt-6"
          >
            <div
              ref={windowRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{
                transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative overflow-hidden border border-[#f2efe9]/22 bg-[#080a09] shadow-[0_32px_95px_rgba(0,0,0,0.88)]"
            >
              {/* Mouse-tracking neon emerald spotlight sheen */}
              <div
                ref={glowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300"
              />

              {/* Sweeping live CRT scanner line */}
              <motion.div
                aria-hidden="true"
                animate={{ y: ["-15%", "680%"] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute top-0 left-0 z-20 h-14 w-full bg-gradient-to-b from-transparent via-[#00ff9c]/[0.07] to-transparent"
              />

              {/* Terminal Top Chrome Bar + Live Scroll Progress Meter */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#f2efe9]/12 bg-[#101211] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#ff4d4d]/85" />
                  <span className="h-3 w-3 rounded-full bg-[#f5b942]/85" />
                  <span className="h-3 w-3 rounded-full bg-[#00ff9c]/85" />
                  <span className="ml-3 flex items-center gap-2 font-mono text-[11px] text-[#f2efe9]">
                    <Terminal className="h-3.5 w-3.5 text-[#00ff9c]" />
                    devang@stratum:~/stack
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <div className="hidden h-1.5 w-28 overflow-hidden bg-[#f2efe9]/12 sm:block">
                    <div
                      className="h-full bg-gradient-to-r from-[#ff4d00] via-[#f5b942] to-[#00ff9c] transition-all duration-200"
                      style={{ width: `${scanPct}%` }}
                    />
                  </div>
                  <span className="text-[#00ff9c]">
                    <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#00ff9c]" />
                    {scanPct < 100 ? `SCAN ${scanPct}%` : "ONLINE"}
                  </span>
                </div>
              </div>

              {/* Module Tabs Bar */}
              <div className="relative z-10 flex overflow-x-auto border-b border-[#f2efe9]/10 bg-[#0c0e0d] font-mono text-[11px]">
                <button
                  type="button"
                  onClick={() => setActiveTab("ALL")}
                  className={`shrink-0 cursor-pointer border-r border-[#f2efe9]/10 px-4 py-2 transition-colors ${
                    activeTab === "ALL"
                      ? "border-b-2 border-b-[#ff4d00] bg-[#141716] text-white"
                      : "text-[#8a8a86] hover:text-white"
                  }`}
                >
                  StackConfig.java
                </button>
                {SKILL_GROUPS.map((g) => (
                  <button
                    key={g.code}
                    type="button"
                    onClick={() => setActiveTab(g.title)}
                    className={`shrink-0 cursor-pointer border-r border-[#f2efe9]/10 px-4 py-2 transition-colors ${
                      activeTab === g.title
                        ? "border-b-2 border-b-[#00ff9c] bg-[#141716] text-[#00ff9c]"
                        : "text-[#8a8a86] hover:text-white"
                    }`}
                  >
                    {toJavaClassName(g.title)}.java
                  </button>
                ))}
              </div>

              {/* Terminal Body */}
              <div className="relative z-10 min-h-[240px] max-h-[62vh] overflow-x-auto overflow-y-auto p-4 font-mono text-[11px] leading-relaxed sm:p-6 sm:text-sm">
                {activeTab === "ALL" ? (
                  <div className="space-y-2.5">
                    {FULL_LOGS.slice(0, visibleLines).map((entry, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="flex items-start justify-between gap-3"
                      >
                        {entry.kind === "cmd" && (
                          <div className="text-white">
                            <span className="mr-2 text-[#00ff9c]">$</span>
                            {entry.text}
                          </div>
                        )}

                        {entry.kind === "info" && (
                          <div className="text-[#f5b942]">
                            <span className="mr-2">&gt;</span>
                            {entry.text}
                          </div>
                        )}

                        {entry.kind === "module" && (
                          <>
                            <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
                              <span className="shrink-0 font-semibold text-[#ff4d00] sm:w-44">
                                [{entry.label}]
                              </span>
                              <span className="text-[#f2efe9]">{entry.text}</span>
                            </div>
                            <span className="hidden shrink-0 border border-[#00ff9c]/40 bg-[#00ff9c]/10 px-1.5 py-0.5 text-[9px] text-[#00ff9c] md:inline">
                              OK
                            </span>
                          </>
                        )}

                        {entry.kind === "ok" && (
                          <div className="w-full border-t border-[#00ff9c]/25 pt-2.5 font-semibold text-[#00ff9c]">
                            ✓ {entry.text}
                          </div>
                        )}
                      </motion.div>
                    ))}
                  </div>
                ) : activeGroup ? (
                  <div key={activeGroup.title} className="space-y-1.5">
                    {buildJavaLines(activeGroup)
                      .slice(0, javaLineCount)
                      .map((line, i) => (
                        <motion.div
                          key={`${activeGroup.title}-${i}`}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.16 }}
                        >
                          {line.kind === "cmd" && (
                            <div className="mb-2 text-white">
                              <span className="mr-2 text-[#00ff9c]">$</span>
                              {line.text}
                            </div>
                          )}
                          {line.kind === "kw" && (
                            <div className="font-semibold text-[#f5b942]">{line.text}</div>
                          )}
                          {line.kind === "code" && (
                            <pre className="whitespace-pre-wrap font-mono text-[#f2efe9]">
                              {line.text}
                            </pre>
                          )}
                          {line.kind === "skills" && (
                            <div className="my-1 flex flex-wrap gap-2 pl-6">
                              {activeGroup.items.map((skill) => (
                                <span
                                  key={skill}
                                  className="border border-[#00ff9c]/45 bg-[#00ff9c]/[0.08] px-2.5 py-0.5 text-xs text-white transition-colors hover:bg-[#00ff9c] hover:text-[#070707]"
                                >
                                  &quot;{skill}&quot;
                                </span>
                              ))}
                            </div>
                          )}
                          {line.kind === "ok" && (
                            <pre className="whitespace-pre-wrap font-mono text-[#00ff9c]">
                              {line.text}
                            </pre>
                          )}
                        </motion.div>
                      ))}
                  </div>
                ) : null}

                {/* Interactive Command History */}
                {cmdOutput.length > 0 && (
                  <div className="mt-3 space-y-1 border-t border-[#f2efe9]/10 pt-2.5 text-[11px] text-[#00ff9c]">
                    {cmdOutput.slice(-2).map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                )}

                {/* Live Interactive Shell Prompt */}
                <form
                  onSubmit={handleCommand}
                  className="mt-4 flex items-center gap-2 border-t border-[#f2efe9]/10 pt-3 text-xs"
                >
                  <span className="shrink-0 text-[#00ff9c]">devang@stratum:~$</span>
                  <input
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder='type "help", "ai", "backend", "all"...'
                    className="w-full bg-transparent text-white outline-none placeholder:text-[#5b6661]"
                  />
                  <span className="inline-block h-3.5 w-2 shrink-0 animate-pulse bg-[#00ff9c]" />
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
