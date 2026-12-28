"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, CheckCircle2, Code2, ExternalLink, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

export default function HorizontalWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [maxShift, setMaxShift] = useState(3200);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current) return;
      const totalWidth = trackRef.current.scrollWidth;
      const viewWidth = window.innerWidth;
      setMaxShift(Math.max(0, totalWidth - viewWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    const id = setTimeout(measure, 300);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(id);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Exact pixel shift across the FULL scrollWidth so ALL 12 cards glide completely into view
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);

  const swipeByCard = (dir: 1 | -1) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const step = scrollable / Math.max(1, PROJECTS.length - 1);
    const currentInSection = Math.min(scrollable, Math.max(0, -rect.top));
    const targetInSection = Math.min(scrollable, Math.max(0, currentInSection + dir * step));
    const targetY = window.scrollY + rect.top + targetInSection;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;
    swipeByCard(dx < 0 ? 1 : -1);
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative h-[520vh] w-full border-t border-[#f2efe9]/10"
    >
      <div
        className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Top Editorial Caption */}
        <div className="mx-auto mb-10 flex w-full max-w-7xl items-end justify-between px-6 lg:px-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#ff4d00]">
              Selected Works
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-[-0.04em] text-[#f2efe9] sm:text-6xl">
              Production Archive.
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8a8a86] md:tracking-[0.28em]">
            <span className="md:hidden">Swipe ← →</span>
            <span className="hidden md:inline">Scroll down to glide → ({PROJECTS.length} Builds)</span>
          </p>
        </div>

        {/* Horizontal Filmstrip */}
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex w-max gap-6 pl-6 pr-24 lg:gap-8 lg:pl-16"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-cursor
              onClick={() => setSelected(project)}
              className="group relative flex h-[430px] w-[82vw] shrink-0 cursor-pointer flex-col justify-between border border-[#f2efe9]/12 bg-[#0d0d0d] p-7 transition-colors duration-300 hover:border-[#ff4d00] sm:w-[440px] sm:p-9"
            >
              {/* Huge background index numeral */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-6 font-display text-[6.5rem] font-bold leading-none text-[#f2efe9]/[0.04] transition-colors group-hover:text-[#ff4d00]/[0.1]"
              >
                {project.index}
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.26em]">
                  <span className="text-[#8a8a86]">{project.year}</span>
                  <span className="border border-[#ff4d00]/45 px-2.5 py-0.5 text-[#ff4d00]">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-[#f2efe9] transition-colors group-hover:text-[#ff4d00] sm:text-4xl">
                  {project.title}
                </h3>
                <p className="mt-2 font-mono text-[11px] text-[#8a8a86]">
                  {project.subtitle}
                </p>
                <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-[#b8b5ae]">
                  {project.summary}
                </p>
              </div>

              <div className="relative z-10">
                <div className="flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#f2efe9]/10 px-2.5 py-1 font-mono text-[10px] text-[#d4d1c9]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#f2efe9]/10 pt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8a8a86] group-hover:text-[#f2efe9]">
                  <span>Open case study</span>
                  <ArrowUpRight className="h-4 w-4 text-[#ff4d00] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#f2efe9]/20 bg-[#0d0d0d] p-7 sm:p-10"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 cursor-pointer border border-[#f2efe9]/15 p-2 text-[#8a8a86] hover:border-[#ff4d00] hover:text-[#ff4d00]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#ff4d00]">
                Case Study {selected.index} · {selected.status} · {selected.year}
              </div>
              <h3 className="mt-3 font-display text-3xl font-bold text-[#f2efe9] sm:text-4xl">
                {selected.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#8a8a86]">
                {selected.subtitle}
              </p>
              {selected.client && (
                <div className="mt-4 inline-block border border-[#f2efe9]/15 px-3 py-1 font-mono text-[11px] text-[#f2efe9]">
                  Client: {selected.client}
                </div>
              )}
              <p className="mt-5 text-sm leading-relaxed text-[#b8b5ae]">
                {selected.summary}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-[#f2efe9]">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff4d00]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {selected.stack.map((t) => (
                  <span
                    key={t}
                    className="border border-[#ff4d00]/35 px-2.5 py-1 font-mono text-[11px] text-[#ff4d00]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {(selected.github || selected.live) && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-[#f2efe9]/10 pt-5">
                  {selected.github && (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#f2efe9]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#f2efe9] hover:border-[#ff4d00] hover:text-[#ff4d00]"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Source Code
                    </a>
                  )}
                  {selected.live && (
                    <a
                      href={selected.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#ff4d00] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#070707] hover:bg-[#ff6a2b]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Site
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
