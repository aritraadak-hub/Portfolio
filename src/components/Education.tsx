import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Section from "./Section";
import { education } from "@/lib/data";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  GraduationCap,
  MapPin,
  School,
  Sparkles,
} from "lucide-react";

function milestoneIcon(level: string, className = "h-4 w-4") {
  if (level === "Undergraduate") return <GraduationCap className={className} />;
  if (level === "Senior Secondary") return <BookOpen className={className} />;
  return <School className={className} />;
}

export default function Education() {
  const prefersReduced = useReducedMotion() ?? false;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 65%"],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Section id="education" word="EDUCATION">
      {/* Subtle section-specific atmospheric grid + orange ambient lighting */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-12 -inset-y-10 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.38]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse 80% 72% at 50% 48%, #000 20%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 72% at 50% 48%, #000 20%, transparent 100%)",
          }}
        />
        <div className="absolute -left-24 top-1/3 h-[380px] w-[380px] rounded-full bg-ember-500/[0.08] blur-[120px]" />
        <div className="absolute -right-24 bottom-8 h-[420px] w-[420px] rounded-full bg-amber-500/[0.07] blur-[130px]" />
      </div>

      {/* Consistent Portfolio Section Heading */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={
          prefersReduced
            ? { duration: 0.01 }
            : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
        }
        className="min-w-0"
      >
        <div className="mb-1.5 flex items-center gap-2.5">
          <span
            className="h-1.5 w-1.5 rotate-45 bg-ember-500 shadow-[0_0_10px_rgba(255,106,0,0.65)]"
            aria-hidden
          />
          <span
            className="h-px w-8 bg-gradient-to-r from-ember-500 via-ember-500/60 to-transparent"
            aria-hidden
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ember-400">
            Academic Journey
          </span>
        </div>

        <h2 className="font-display text-huge uppercase leading-[1.02] text-white">
          Education<span className="text-ember-500 text-glow">.</span>
        </h2>

        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/60 sm:text-sm">
          Foundations in science and engineering leading into Computer Science with a focus on
          Artificial Intelligence and Machine Learning.
        </p>
      </motion.div>

      {/* Interactive Vertical Glowing Academic Timeline */}
      <div
        ref={timelineRef}
        className="relative mt-9 pl-11 sm:pl-16 lg:pl-20"
      >
        {/* Base vertical rail */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-6 left-[17px] top-3 w-px bg-white/[0.1] sm:left-[23px] lg:left-[27px]"
        />

        {/* Scroll-drawn glowing ember timeline spine */}
        <motion.div
          aria-hidden
          style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
          className="pointer-events-none absolute bottom-6 left-[16px] top-3 w-[3px] origin-top rounded-full bg-gradient-to-b from-ember-500/50 via-ember-500 to-amber-400 shadow-[0_0_16px_rgba(255,106,0,0.65)] sm:left-[22px] lg:left-[26px]"
        />

        <div className="space-y-6 sm:space-y-7">
          {education.map((item, idx) => {
            const isCurrent = item.status === "Pursuing";

            return (
              <motion.div
                key={item.id ?? item.degree}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : {
                        duration: 0.48,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }
                }
                className="relative"
              >
                {/* Timeline Milestone Node */}
                <span
                  aria-hidden
                  className={`absolute -left-[41px] top-6 z-10 grid place-items-center rounded-full border transition-transform duration-300 sm:-left-[59px] lg:-left-[67px] ${
                    isCurrent
                      ? "h-10 w-10 -translate-x-0.5 border-ember-400 bg-gradient-to-br from-ember-500 to-amber-500 text-[#140800] shadow-[0_0_24px_rgba(255,106,0,0.65)] sm:h-11 sm:w-11"
                      : "h-8 w-8 border-ember-500/45 bg-[#060C14] text-ember-400 shadow-[0_0_14px_rgba(255,106,0,0.22)] sm:h-9 sm:w-9"
                  }`}
                >
                  {isCurrent && !prefersReduced && (
                    <span className="absolute -inset-1.5 rounded-full border border-ember-400/50 animate-ping" />
                  )}
                  {milestoneIcon(item.level, isCurrent ? "h-5 w-5" : "h-4 w-4")}
                </span>

                {/* Featured Current B.Tech Card vs Completed Cards */}
                {isCurrent ? (
                  <div
                    onMouseMove={onMove}
                    className="group relative rounded-2xl bg-gradient-to-br from-ember-500/65 via-amber-400/40 to-white/10 p-[1px] shadow-[0_24px_64px_rgba(0,0,0,0.62),0_0_40px_rgba(255,106,0,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_28px_72px_rgba(0,0,0,0.7),0_0_52px_rgba(255,106,0,0.22)]"
                  >
                    <article className="relative overflow-hidden rounded-[15px] bg-[#0A111A]/95 p-5 backdrop-blur-xl sm:p-7">
                      {/* Ambient corner glow */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-ember-500/[0.14] blur-3xl"
                      />
                      {/* Cursor spotlight */}
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        style={{
                          background:
                            "radial-gradient(360px circle at var(--mx,50%) var(--my,50%), rgba(255,106,0,0.12), transparent 72%)",
                        }}
                      />

                      <div className="relative flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded border border-ember-500/40 bg-ember-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ember-300">
                              {item.id}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.22em] text-ember-400 sm:text-xs">
                              <Calendar className="h-3.5 w-3.5" />
                              {item.duration}
                            </span>
                          </div>

                          <h3 className="mt-2.5 font-display text-2xl uppercase leading-[1.04] tracking-wide text-white sm:text-3xl">
                            {item.degree}
                          </h3>
                          <p className="mt-1 font-condensed text-sm font-medium text-white/85 sm:text-base">
                            {item.major}
                          </p>
                          {item.specialization && (
                            <p className="mt-0.5 font-mono text-xs text-ember-300/90">
                              {item.specialization}
                            </p>
                          )}
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-ember-500/50 bg-ember-500/15 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ember-300 shadow-[0_0_16px_rgba(255,106,0,0.2)]">
                          <span className="relative flex h-2 w-2">
                            {!prefersReduced && (
                              <span className="absolute inline-flex h-full w-full rounded-full bg-ember-400 opacity-75 animate-ping" />
                            )}
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-ember-400" />
                          </span>
                          <span>{item.status}</span>
                        </span>
                      </div>

                      <div className="relative mt-4 flex items-start gap-2 border-t border-white/[0.08] pt-3.5 text-xs text-white/75 sm:text-[13px]">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-500" />
                        <span>
                          {item.institution}, {item.location}
                        </span>
                      </div>

                      <div className="relative mt-4">
                        <span className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                          <Sparkles className="h-3 w-3 text-ember-400" />
                          {item.label}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {item.courses.map((course) => (
                            <span
                              key={course}
                              className="rounded-lg border border-ember-500/30 bg-ember-500/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-ember-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-ember-400 hover:bg-ember-500/20 hover:text-white hover:shadow-[0_0_12px_rgba(255,106,0,0.22)]"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </div>
                ) : (
                  <article
                    onMouseMove={onMove}
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0B1118]/90 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-ember-500/40 hover:shadow-[0_18px_44px_rgba(0,0,0,0.52),0_0_24px_rgba(255,106,0,0.08)] sm:p-6"
                  >
                    {/* Cursor spotlight */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(300px circle at var(--mx,50%) var(--my,50%), rgba(255,106,0,0.09), transparent 72%)",
                      }}
                    />

                    <div className="relative flex flex-wrap items-start justify-between gap-2.5">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded border border-white/[0.12] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white/60">
                            {item.id}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-condensed text-[11px] font-medium uppercase tracking-[0.22em] text-ember-500">
                            <Calendar className="h-3 w-3" />
                            {item.duration}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-xl uppercase leading-tight tracking-wide text-[#F5F5F5] transition-colors group-hover:text-white sm:text-2xl">
                          {item.degree}
                        </h3>
                        <p className="mt-0.5 font-condensed text-xs text-[#A5ADB8] sm:text-sm">
                          {item.major}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-emerald-300">
                        <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                        <span>{item.status}</span>
                      </span>
                    </div>

                    <div className="relative mt-3.5 flex items-start gap-2 border-t border-white/[0.06] pt-3 text-xs leading-relaxed text-[#96A1B0]">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-500/85" />
                      <span>
                        {item.institution}, {item.location}
                      </span>
                    </div>

                    <div className="relative mt-3.5">
                      <span className="mb-1.5 block font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40">
                        {item.label}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.courses.map((course) => (
                          <span
                            key={course}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium text-white/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-ember-500/35 hover:text-white"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
