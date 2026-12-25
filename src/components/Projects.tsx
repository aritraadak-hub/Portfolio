import { useState, useRef, useEffect, useMemo, useCallback } from "react";
import { createPortal } from "react-dom";
import Section from "./Section";
import { projects, asset } from "@/lib/data";
import type { Project, ProjectArea, ProjectGalleryImage } from "@/lib/data";
import { useFadeUp } from "@/hooks/use-scroll";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Github,
  ExternalLink,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Image as ImageIcon,
  Lock,
  ArrowRight,
  Trophy,
  Award,
  Pause,
  Play,
} from "lucide-react";

const FILTERS: { id: "all" | ProjectArea; label: string }[] = [
  { id: "all", label: "All" },
  { id: "award", label: "Award winners" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "web", label: "Web" },
  { id: "android", label: "Android" },
];

const RENDER_WAKE_NOTE =
  "Live demo on Render free tier — first load may take ~30–60s to wake.";

function isRenderDemo(url?: string): boolean {
  return Boolean(url && url.includes("onrender.com"));
}

function getOrderedGallery(project: Project): ProjectGalleryImage[] {
  const sorted = [...project.galleryImages].sort((a, b) =>
    a.src.localeCompare(b.src, undefined, { numeric: true, sensitivity: "base" })
  );
  if (project.coverImage && !sorted.some((img) => img.src === project.coverImage)) {
    sorted.unshift({
      src: project.coverImage,
      alt: project.coverAlt || project.title,
    });
  }
  return sorted;
}

function isWinner(project: Project): boolean {
  return /winner/i.test(project.statusLabel);
}

function hasRecognition(project: Project): boolean {
  return /winner|special mention|semi-finalist|final 30|top 35/i.test(project.statusLabel);
}

function cleanBadgeText(label: string): string {
  return label.replace(/^(?:🏆|🏅)\s*/, "");
}

function statusClass(status: Project["status"]): string {
  switch (status) {
    case "deployed":
      return "border-sky-400/30 bg-sky-400/10 text-sky-300";
    case "in-progress":
      return "border-ember-500/35 bg-ember-500/10 text-ember-300";
    case "prototype":
      return "border-white/15 bg-white/[0.04] text-white/75";
    default:
      return "border-white/10 bg-white/[0.03] text-white/60";
  }
}

/* Concentric Glowing Elliptical Orbital Platform (SVG + ambient floor glow) */
function OrbitalPlatform({ visible }: { visible: boolean }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-[2px] sm:bottom-0 z-0 flex items-center justify-center transition-opacity duration-1000 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden
    >
      {/* Warm radial floor lighting under active card */}
      <div
        className="absolute left-1/2 top-1/2 h-[150px] w-[94%] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse 52% 48% at 50% 52%, rgba(255,106,0,0.22) 0%, rgba(196,74,0,0.08) 48%, transparent 76%)",
        }}
      />

      <svg
        viewBox="0 0 1200 220"
        className="relative w-full max-w-[1160px] h-[112px] sm:h-[135px] lg:h-[152px] xl:h-[170px] overflow-visible"
        fill="none"
      >
        <defs>
          <linearGradient id="orbitOuterGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(255,106,0,0.08)" />
            <stop offset="18%" stopColor="rgba(255,120,20,0.85)" />
            <stop offset="50%" stopColor="rgba(255,155,40,0.98)" />
            <stop offset="82%" stopColor="rgba(255,120,20,0.85)" />
            <stop offset="100%" stopColor="rgba(255,106,0,0.08)" />
          </linearGradient>
          <linearGradient id="orbitMidGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="rgba(255,106,0,0.03)" />
            <stop offset="50%" stopColor="rgba(255,106,0,0.48)" />
            <stop offset="100%" stopColor="rgba(255,106,0,0.03)" />
          </linearGradient>
          <filter id="orbitGlow" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="nodeGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer bright elliptical track */}
        <ellipse
          cx="600"
          cy="112"
          rx="570"
          ry="74"
          stroke="url(#orbitOuterGrad)"
          strokeWidth="1.6"
          filter="url(#orbitGlow)"
          opacity="0.88"
        />

        {/* Animated travelling highlight pulse along outer orbit */}
        {!shouldReduceMotion && (
          <ellipse
            cx="600"
            cy="112"
            rx="570"
            ry="74"
            stroke="#FFC27A"
            strokeWidth="2.2"
            strokeDasharray="190 2200"
            strokeLinecap="round"
            filter="url(#orbitGlow)"
            opacity="0.72"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="-2390"
              dur="14s"
              repeatCount="indefinite"
            />
          </ellipse>
        )}

        {/* Middle concentric track */}
        <ellipse
          cx="600"
          cy="114"
          rx="445"
          ry="56"
          stroke="url(#orbitMidGrad)"
          strokeWidth="1.15"
        />

        {/* Inner track under featured card */}
        <ellipse
          cx="600"
          cy="116"
          rx="300"
          ry="37"
          stroke="rgba(255,106,0,0.34)"
          strokeWidth="1"
          strokeDasharray="6 6"
        />

        {/* Innermost soft ring */}
        <ellipse
          cx="600"
          cy="118"
          rx="185"
          ry="22"
          stroke="rgba(255,138,0,0.28)"
          strokeWidth="1"
        />

        {/* Glowing orbital anchor nodes */}
        <g filter="url(#nodeGlow)">
          <circle cx="600" cy="186" r="4" fill="#FF9A3C" />
          <circle cx="290" cy="175" r="3.5" fill="#FF7B1A" opacity="0.9" />
          <circle cx="910" cy="175" r="3.5" fill="#FF7B1A" opacity="0.9" />
          <circle cx="72" cy="138" r="2.8" fill="#FF6A00" opacity="0.75" />
          <circle cx="1128" cy="138" r="2.8" fill="#FF6A00" opacity="0.75" />
        </g>

        {/* Subtle node rings */}
        <circle cx="600" cy="186" r="10" stroke="rgba(255,106,0,0.45)" strokeWidth="1" />
        <circle cx="290" cy="175" r="8" stroke="rgba(255,106,0,0.32)" strokeWidth="1" />
        <circle cx="910" cy="175" r="8" stroke="rgba(255,106,0,0.32)" strokeWidth="1" />
      </svg>
    </div>
  );
}

/* Single orbital card image bay */
function OrbitalCardImage({
  project,
  isCenter,
}: {
  project: Project;
  isCenter: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const src = project.coverImage ? asset(project.coverImage) : undefined;

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#050A12] ${
        isCenter ? "aspect-[2.32/1]" : "aspect-[2.1/1]"
      }`}
    >
      {src && !errored ? (
        <>
          {!loaded && (
            <div className="absolute inset-0 animate-pulse bg-white/[0.04]" aria-hidden />
          )}
          <img
            src={src}
            alt={project.coverAlt || project.title}
            loading={isCenter ? "eager" : "lazy"}
            decoding={isCenter ? "sync" : "async"}
            fetchPriority={isCenter ? "high" : "auto"}
            onLoad={() => setLoaded(true)}
            onError={() => setErrored(true)}
            className={`h-full w-full object-contain transition-opacity duration-300 ease-out ${
              loaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-tech-grid p-4 text-center">
          <ImageIcon className="h-5 w-5 text-ember-500/70" aria-hidden />
          <span className="font-display text-sm uppercase text-white/80">{project.title}</span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40">
            {errored ? "Preview unavailable" : "Screenshot pending"}
          </span>
        </div>
      )}

      {/* Subtle bottom edge blend keeping screenshot bright and crisp */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#0A1018]/85 to-transparent"
        aria-hidden
      />
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useFadeUp(ref);
  const shouldReduceMotion = useReducedMotion();

  const [selectedFilter, setSelectedFilter] = useState<"all" | ProjectArea>("all");
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [activeModal, setActiveModal] = useState<Project | null>(null);
  const [vw, setVw] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1440));
  const touchStartX = useRef<number | null>(null);

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) => selectedFilter === "all" || p.areas.includes(selectedFilter)
      ),
    [selectedFilter]
  );

  // Clamp active index safely whenever filter list changes
  useEffect(() => {
    setActiveIdx(0);
  }, [selectedFilter]);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Viewport observer: trigger entrance once & pause auto-rotation when offscreen
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setInViewport(entry.isIntersecting);
        if (entry.isIntersecting) setHasEntered(true);
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Tab visibility listener
  useEffect(() => {
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Deep link support for #case-study-<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const idx = projects.findIndex((p) => window.location.hash === `#case-study-${p.slug}`);
      if (idx >= 0) {
        setSelectedFilter("all");
        setActiveIdx(idx);
        setActiveModal(projects[idx]);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  // Body scroll lock while case study modal is open
  useEffect(() => {
    if (!activeModal) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.__lenis?.start();
    };
  }, [activeModal]);

  const count = filtered.length;
  const goPrev = useCallback(() => {
    if (count < 2) return;
    setActiveIdx((i) => (i - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count < 2) return;
    setActiveIdx((i) => (i + 1) % count);
  }, [count]);

  // Auto rotation every 5 seconds when active & safe
  useEffect(() => {
    if (
      !autoRotate ||
      shouldReduceMotion ||
      isHovering ||
      activeModal !== null ||
      !inViewport ||
      !tabVisible ||
      count < 2
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % count);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoRotate, shouldReduceMotion, isHovering, activeModal, inViewport, tabVisible, count, activeIdx]);

  const closeCaseStudy = useCallback(() => {
    if (window.location.hash.startsWith("#case-study-")) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}#projects`
      );
    }
    setActiveModal(null);
  }, []);

  // Keyboard arrows on carousel stage
  const onStageKeyDown = (e: React.KeyboardEvent) => {
    if (activeModal) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  // Touch swipe on carousel stage
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || count < 2) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(dx) > 42) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  // Responsive orbital spread distances (tighter & centered for single-viewport desktop framing)
  const isMobile = vw < 640;
  const isTablet = vw >= 640 && vw < 1024;
  const sideOffsetX = isMobile
    ? Math.min(vw * 0.7, 250)
    : isTablet
      ? Math.min(vw * 0.31, 255)
      : Math.min(vw * 0.245, 345);
  const backOffsetX = isMobile
    ? sideOffsetX * 1.35
    : isTablet
      ? Math.min(vw * 0.42, 370)
      : Math.min(vw * 0.365, 500);

  // Card 3D orbital transform helper
  const getOrbitalStyle = (index: number): React.CSSProperties => {
    let delta = (index - activeIdx + count) % count;
    if (delta > count / 2) delta -= count;

    // Handle small filtered sets gracefully (e.g. N=1 or N=2)
    if (count === 1) delta = 0;

    const abs = Math.abs(delta);
    const dir = delta < 0 ? -1 : 1;

    if (!hasEntered && !shouldReduceMotion) {
      return {
        transform: `translate3d(-50%, -44%, -260px) scale(0.72)`,
        opacity: 0,
        zIndex: 1,
        pointerEvents: "none",
      };
    }

    if (delta === 0) {
      return {
        transform: "translate(-50%, -50%) rotateY(0deg) scale(1)",
        opacity: 1,
        zIndex: 30,
        filter: "none",
        isolation: "isolate",
        willChange: "auto",
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
        pointerEvents: "auto",
      };
    }

    if (abs === 1) {
      return {
        transform: `translate(-50%, calc(-50% + ${isMobile ? 4 : 8}px)) translateX(${dir * sideOffsetX}px) rotateY(${-dir * (isMobile ? 20 : 28)}deg) scale(${isMobile ? 0.78 : isTablet ? 0.76 : 0.79})`,
        opacity: isMobile ? 0.48 : 0.88,
        zIndex: 20,
        filter: "brightness(0.84)",
        backfaceVisibility: "hidden",
        pointerEvents: isMobile ? "none" : "auto",
      };
    }

    if (abs === 2 && !isMobile) {
      return {
        transform: `translate(-50%, calc(-50% - 6px)) translateX(${dir * backOffsetX}px) rotateY(${-dir * 42}deg) scale(0.58)`,
        opacity: 0.44,
        zIndex: 10,
        filter: "brightness(0.68)",
        backfaceVisibility: "hidden",
        pointerEvents: "none",
      };
    }

    return {
      transform: `translate(-50%, calc(-50% - 24px)) translateX(${dir * backOffsetX * 0.6}px) rotateY(0deg) scale(0.4)`,
      opacity: 0,
      zIndex: 1,
      pointerEvents: "none",
    };
  };

  return (
    <Section id="projects" word="SELECTED WORK" inverted compact>
      <div ref={ref}>
        {/* Preserved Section Heading (compact vertical rhythm for 1366x768) */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              data-reveal
              className="font-display uppercase leading-[0.98] text-white"
              style={{ fontSize: "clamp(2.25rem, 4.4vw, 3.85rem)" }}
            >
              Selected <span className="text-ember-500 text-glow">Work</span>
            </h2>
            <p data-reveal className="mt-1.5 max-w-2xl text-xs sm:text-sm text-white/60">
              Working software, hackathon starters, and ideas taking shape. Each project tells you
              exactly where it stands.
            </p>
          </div>

          <a
            data-reveal
            href="https://github.com/ayankrmondal2003-rgb"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 self-start sm:self-auto items-center gap-1.5 font-condensed text-[11px] uppercase tracking-[0.2em] text-ember-400 transition-colors hover:text-white"
          >
            <span>Explore GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Preserved Animated Filter Pills */}
        <div
          data-reveal
          className="mt-4 inline-flex max-w-full flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-white/[0.08] bg-[#070C14]/85 p-1 backdrop-blur-md"
          role="group"
          aria-label="Filter projects"
        >
          {FILTERS.map((f) => {
            const fCount = projects.filter(
              (p) => f.id === "all" || p.areas.includes(f.id)
            ).length;
            const isActive = selectedFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedFilter(f.id)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                  isActive ? "font-semibold text-[#120800]" : "text-white/65 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="selectedWorkFilterIndicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-ember-500 to-ember-400 shadow-[0_0_20px_rgba(255,106,0,0.35)]"
                    aria-hidden
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1">
                  {f.id === "award" && (
                    <Trophy
                      className={`h-3 w-3 ${isActive ? "text-[#120800]" : "text-amber-400"}`}
                      aria-hidden
                    />
                  )}
                  <span>{f.label}</span>
                </span>
                <span
                  className={`relative z-10 font-mono text-[10px] ${
                    isActive ? "text-[#120800]/75 font-bold" : "text-white/40"
                  }`}
                >
                  {fCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* ============================================================
            CINEMATIC 3D ELLIPTICAL ORBITAL CAROUSEL STAGE
            ============================================================ */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected work orbital exhibition"
          onKeyDown={onStageKeyDown}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="relative mt-5 sm:mt-6 outline-none focus-visible:ring-1 focus-visible:ring-ember-500/40 rounded-3xl"
        >
          {/* Floating Left Circular Arrow */}
          {count > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="hidden sm:grid absolute left-1 lg:left-3 top-[48%] z-40 -translate-y-1/2 h-10 w-10 lg:h-11 lg:w-11 place-items-center rounded-full border border-white/25 bg-[#060C14]/88 text-white shadow-[0_12px_28px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800] hover:shadow-[0_0_24px_rgba(255,106,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
            >
              <ChevronLeft className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
          )}

          {/* Floating Right Circular Arrow */}
          {count > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="hidden sm:grid absolute right-1 lg:right-3 top-[48%] z-40 -translate-y-1/2 h-10 w-10 lg:h-11 lg:w-11 place-items-center rounded-full border border-white/25 bg-[#060C14]/88 text-white shadow-[0_12px_28px_rgba(0,0,0,0.65)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800] hover:shadow-[0_0_24px_rgba(255,106,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
            >
              <ChevronRight className="h-4 w-4 lg:h-5 lg:w-5" />
            </button>
          )}

          {/* 3D Perspective Orbit Arena (overflow-x-clip prevents horizontal scrollbar without ever clipping top glow/borders) */}
          <div
            className="relative mx-auto w-full overflow-x-clip overflow-y-visible pt-3 pb-2 h-[405px] sm:h-[clamp(405px,52vh,490px)] xl:h-[clamp(420px,54vh,515px)]"
            style={{ perspective: "1350px" }}
          >
            {/* Elliptical Glowing Orbital Platform Beneath Cards */}
            <OrbitalPlatform visible={hasEntered || Boolean(shouldReduceMotion)} />

            {/* Orbital Project Cards (strict z-index stacking prevents rotated side edges intersecting front card) */}
            <div className="relative h-full w-full">
              {filtered.map((project, idx) => {
                const isCenter = idx === activeIdx;
                const winner = isWinner(project);
                const recognized = hasRecognition(project);
                const visibleTech = project.technologies.slice(0, 3);
                const extraTech = Math.max(0, project.technologies.length - visibleTech.length);
                const galleryCount = getOrderedGallery(project).length;
                const orbitalStyle = getOrbitalStyle(idx);

                return (
                  <article
                    key={`${selectedFilter}-${project.slug}`}
                    aria-hidden={!isCenter && Math.abs(idx - activeIdx) > 1}
                    style={{
                      ...orbitalStyle,
                      transition: shouldReduceMotion
                        ? "none"
                        : "transform 920ms cubic-bezier(0.22, 1, 0.36, 1), opacity 760ms cubic-bezier(0.22, 1, 0.36, 1), border-color 420ms ease, box-shadow 500ms ease",
                      transitionDelay:
                        !hasEntered || shouldReduceMotion
                          ? "0ms"
                          : undefined,
                    }}
                    onClick={() => {
                      if (isCenter) setActiveModal(project);
                      else setActiveIdx(idx);
                    }}
                    role="button"
                    tabIndex={isCenter ? 0 : -1}
                    onKeyDown={(e) => {
                      if (isCenter && (e.key === "Enter" || e.key === " ")) {
                        e.preventDefault();
                        setActiveModal(project);
                      }
                    }}
                    aria-label={
                      isCenter
                        ? `Open case study for ${project.title}`
                        : `Rotate ${project.title} into center`
                    }
                    className={`group/card absolute left-1/2 top-[48%] flex w-[calc(100%-24px)] max-w-[350px] sm:w-[36%] sm:max-w-[375px] lg:w-[31%] lg:max-w-[408px] xl:max-w-[432px] cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[#0C121B] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                      isCenter
                        ? winner
                          ? "border-[#FF8A00]/90 shadow-[0_0_0_1px_rgba(255,138,0,0.34),0_0_38px_rgba(255,106,0,0.28),0_22px_58px_rgba(0,0,0,0.85)]"
                          : "border-ember-500/85 shadow-[0_0_0_1px_rgba(255,106,0,0.28),0_0_34px_rgba(255,106,0,0.22),0_22px_58px_rgba(0,0,0,0.85)]"
                        : "border-ember-500/45 shadow-[0_14px_38px_rgba(0,0,0,0.72)] hover:border-ember-500/80"
                    }`}
                  >
                    {/* Card Top Overlay Bar: Project Number + Compact Award Badge */}
                    <div className="pointer-events-none absolute inset-x-2.5 top-2 z-20 flex items-center justify-between gap-2">
                      <span
                        className={`rounded border px-1.5 py-0.5 font-display text-[11px] leading-none tracking-wider ${
                          isCenter
                            ? "border-ember-500/55 bg-[#050A12]/94 text-ember-400 shadow-[0_0_10px_rgba(255,106,0,0.22)]"
                            : "border-white/15 bg-[#050A12]/92 text-white/80"
                        }`}
                      >
                        {project.id}
                      </span>

                      {isCenter && recognized && (
                        <span
                          className={`inline-flex max-w-[76%] items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[8.5px] leading-tight ${
                            winner
                              ? "border-amber-400/45 bg-[#050A12]/94 text-amber-300"
                              : "border-ember-500/40 bg-[#050A12]/94 text-ember-300"
                          }`}
                        >
                          {winner ? (
                            <Trophy className="h-2.5 w-2.5 shrink-0" aria-hidden />
                          ) : (
                            <Award className="h-2.5 w-2.5 shrink-0" aria-hidden />
                          )}
                          <span className="truncate">{cleanBadgeText(project.statusLabel)}</span>
                        </span>
                      )}

                      {!isCenter && galleryCount > 1 && (
                        <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#050A12]/90 px-1.5 py-0.5 font-mono text-[9px] text-white/55">
                          <ImageIcon className="h-2.5 w-2.5" aria-hidden />
                          <span>{galleryCount}</span>
                        </span>
                      )}
                    </div>

                    {/* Primary Cover Image (#1 only) */}
                    <OrbitalCardImage project={project} isCenter={isCenter} />

                    {/* Compact Card Content Zone */}
                    <div className="relative z-10 flex flex-1 flex-col px-3.5 pb-3 pt-2.5 sm:px-4 sm:pb-3.5 sm:pt-2.5">
                      <p className="truncate font-condensed text-[9.5px] font-medium uppercase tracking-[0.2em] text-ember-500">
                        {project.category}
                      </p>

                      <h3
                        className={`mt-0.5 truncate font-display uppercase leading-[1.08] tracking-wide text-[#F5F5F5] ${
                          isCenter ? "text-lg sm:text-[1.2rem]" : "text-base sm:text-[1.05rem]"
                        }`}
                      >
                        {project.title}
                      </h3>

                      <p
                        className={`mt-1 text-[11.5px] leading-snug text-[#A5ADB8] ${
                          isCenter ? "line-clamp-2" : "line-clamp-1"
                        }`}
                      >
                        {project.description}
                      </p>

                      {/* Single-row tech badges + Compact Action bar shown on center card */}
                      {isCenter && (
                        <>
                          <div className="mt-2.5 flex flex-nowrap items-center gap-1 overflow-hidden">
                            {visibleTech.map((tech) => (
                              <span
                                key={tech}
                                className="shrink-0 truncate max-w-[100px] rounded border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 text-[9.5px] font-medium text-white/80"
                              >
                                {tech}
                              </span>
                            ))}
                            {extraTech > 0 && (
                              <span className="shrink-0 rounded border border-white/[0.07] bg-white/[0.025] px-1.5 py-0.5 font-mono text-[9.5px] text-white/50">
                                +{extraTech}
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5">
                            <span className="inline-flex items-center gap-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-ember-400 transition-colors group-hover/card:text-ember-300">
                              <span>View Project Details</span>
                              <ArrowRight className="h-3 w-3 transition-transform duration-300 group-hover/card:translate-x-1" />
                            </span>

                            <div className="flex items-center gap-1.5">
                              {project.repository && (
                                <a
                                  href={project.repository}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  aria-label={`${project.title} GitHub repository`}
                                  title="Source code on GitHub"
                                  className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-ember-500 hover:bg-ember-500/15 hover:text-ember-400"
                                >
                                  <Github className="h-3 w-3" />
                                </a>
                              )}
                              {project.demo && (
                                <a
                                  href={project.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  aria-label={`${project.title} live demo`}
                                  title="Open Live Demo"
                                  className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/75 transition-colors hover:border-ember-500 hover:bg-ember-500/15 hover:text-ember-400"
                                >
                                  <ExternalLink className="h-3 w-3" />
                                </a>
                              )}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* ============================================================
              BOTTOM CONTROLS: Auto Rotate | Numbered Pagination | Counter
              ============================================================ */}
          <div className="relative z-20 mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
            {/* Left: Play/Pause + Auto Rotate Toggle */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                aria-label={autoRotate ? "Pause auto rotation" : "Resume auto rotation"}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#0B1118]/90 text-white/85 transition-colors hover:border-ember-500/60 hover:text-ember-400"
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
              </button>

              <span className="font-condensed text-xs uppercase tracking-[0.14em] text-white/70">
                Auto Rotate
              </span>

              <button
                type="button"
                role="switch"
                aria-checked={autoRotate}
                aria-label="Toggle auto rotate"
                onClick={() => setAutoRotate((v) => !v)}
                className={`relative h-6 w-11 rounded-full border transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                  autoRotate
                    ? "border-ember-500 bg-ember-500/90 shadow-[0_0_16px_rgba(255,106,0,0.4)]"
                    : "border-white/15 bg-white/[0.06]"
                }`}
              >
                <span
                  className={`block h-4 w-4 rounded-full bg-white shadow transition-transform duration-300 ${
                    autoRotate ? "translate-x-[22px]" : "translate-x-[3px]"
                  }`}
                />
              </button>
            </div>

            {/* Center: Numbered Pagination Strip */}
            <div
              className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5"
              role="tablist"
              aria-label="Select project slide"
            >
              {filtered.map((project, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show project ${project.id}: ${project.title}`}
                    onClick={() => setActiveIdx(idx)}
                    className={`h-7 min-w-[28px] rounded-md px-1.5 font-mono text-[11px] transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                      isActive
                        ? "bg-ember-500 font-bold text-[#120800] shadow-[0_0_16px_rgba(255,106,0,0.5)]"
                        : "text-white/45 hover:bg-white/[0.06] hover:text-white"
                    }`}
                  >
                    {project.id}
                  </button>
                );
              })}
            </div>

            {/* Right: Mobile Arrows + Project Counter Pill */}
            <div className="flex items-center gap-2">
              {count > 1 && (
                <div className="flex sm:hidden items-center gap-1.5 mr-1">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous project"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#0B1118] text-white/80"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next project"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#0B1118] text-white/80"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              <div className="rounded-full border border-ember-500/35 bg-[#0B1118]/90 px-4 py-1.5 font-mono text-xs text-white/75 backdrop-blur-md">
                <strong className="text-ember-400">{count > 0 ? activeIdx + 1 : 0}</strong> / {count}{" "}
                <span className="text-white/55">Project{count === 1 ? "" : "s"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preserved Case Study Modal Dialog */}
      {activeModal &&
        typeof document !== "undefined" &&
        createPortal(
          <CaseStudyDialog
            project={activeModal}
            onClose={closeCaseStudy}
            onOpenNext={(next) => {
              const nIdx = filtered.findIndex((p) => p.slug === next.slug);
              if (nIdx >= 0) setActiveIdx(nIdx);
              setActiveModal(next);
            }}
          />,
          document.body
        )}
    </Section>
  );
}

function CaseStudyDialog({
  project,
  onClose,
  onOpenNext,
}: {
  project: Project;
  onClose: () => void;
  onOpenNext: (next: Project) => void;
}) {
  const gallery = useMemo(() => getOrderedGallery(project), [project]);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const nextProject = useMemo(() => {
    const idx = projects.findIndex((p) => p.slug === project.slug);
    return projects[(idx + 1) % projects.length];
  }, [project.slug]);

  useEffect(() => {
    setSelectedIdx(0);
    setLightboxOpen(false);
    if (scrollBodyRef.current) scrollBodyRef.current.scrollTop = 0;
  }, [project.slug]);

  const goPrev = useCallback(() => {
    if (gallery.length < 2) return;
    setSelectedIdx((i) => (i - 1 + gallery.length) % gallery.length);
  }, [gallery.length]);

  const goNext = useCallback(() => {
    if (gallery.length < 2) return;
    setSelectedIdx((i) => (i + 1) % gallery.length);
  }, [gallery.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else onClose();
      } else if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, onClose, goPrev, goNext]);

  const sectionNum = (n: number) =>
    String(project.confidential && n > 4 ? n - 3 : n).padStart(2, "0");

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || gallery.length < 2) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    if (Math.abs(dx) > 45) {
      if (dx < 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  const activePhoto = gallery[selectedIdx];

  return (
    <>
      <div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden p-3 sm:p-5"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <div
          className="absolute inset-0 bg-[#03060B]/92 backdrop-blur-xl touch-none"
          onClick={onClose}
        />

        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-10 flex w-full max-w-4xl lg:max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#060C14] shadow-[0_32px_90px_rgba(0,0,0,0.85)] max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-2.5rem)]"
        >
          {/* Sticky Toolbar */}
          <div className="shrink-0 flex items-center justify-between gap-4 border-b border-white/[0.08] bg-[#0B1118] px-5 py-3.5 sm:px-7">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ember-400">
              CASE STUDY / {project.id}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 transition-colors hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div
            ref={scrollBodyRef}
            className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8 sm:py-7 space-y-7"
          >
            {/* Opening Header */}
            <header>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex rounded-full border px-3 py-0.5 font-mono text-[10px] tracking-[0.04em] ${statusClass(
                    project.status
                  )}`}
                >
                  {project.statusLabel}
                </span>
                <span className="font-condensed text-[11px] uppercase tracking-[0.2em] text-ember-500">
                  {project.category}
                </span>
              </div>

              <h2
                id="case-study-title"
                className="mt-2.5 font-display text-2xl sm:text-4xl uppercase leading-[1.04] text-[#F5F5F5]"
              >
                {project.title}
              </h2>

              <p className="mt-3 max-w-3xl text-xs sm:text-sm leading-relaxed text-[#C2CAD4]">
                {project.description}
              </p>

              {(project.repository || project.demo) && (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {project.repository && (
                    <a
                      href={project.repository}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-ember inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub repository</span>
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/85 transition-colors hover:border-ember-500 hover:text-ember-400"
                    >
                      <span>Live demo</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {isRenderDemo(project.demo) && (
                    <span className="font-mono text-[10px] text-white/45">
                      {RENDER_WAKE_NOTE}
                    </span>
                  )}
                </div>
              )}
            </header>

            {/* Single Interactive Preview + Horizontal Thumbnail Gallery */}
            {activePhoto ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#080E16] p-3 sm:p-4">
                <div
                  onTouchStart={onTouchStart}
                  onTouchEnd={onTouchEnd}
                  className="relative aspect-[16/9] max-h-[380px] sm:max-h-[460px] w-full overflow-hidden rounded-xl bg-[#050A12]"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePhoto.src}
                      src={asset(activePhoto.src)}
                      alt={activePhoto.alt}
                      loading="eager"
                      decoding="sync"
                      fetchPriority="high"
                      initial={shouldReduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                      transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
                      onClick={() => setLightboxOpen(true)}
                      className="h-full w-full cursor-zoom-in object-contain"
                    />
                  </AnimatePresence>

                  {/* Counter badge */}
                  <span className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/15 bg-black/88 px-2 py-0.5 font-mono text-[11px] text-white/90">
                    {selectedIdx + 1} / {gallery.length}
                  </span>

                  {/* Fullscreen trigger */}
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open fullscreen preview"
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/88 px-2.5 py-1.5 text-[11px] text-white/85 transition-colors hover:border-ember-500 hover:text-ember-400"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Fullscreen</span>
                  </button>

                  {/* Prev / Next arrows */}
                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/88 text-white transition-colors hover:border-ember-500 hover:text-ember-400"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-black/75 text-white backdrop-blur-md transition-colors hover:border-ember-500 hover:text-ember-400"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption */}
                <p className="mt-2.5 truncate font-mono text-[11px] text-white/50">
                  {activePhoto.alt}
                </p>

                {/* Horizontal Thumbnail Strip */}
                {gallery.length > 1 && (
                  <div
                    className="mt-3 flex items-center gap-2 overflow-x-auto pb-1"
                    role="tablist"
                    aria-label="Project screenshot thumbnails"
                  >
                    {gallery.map((img, idx) => {
                      const isActive = idx === selectedIdx;
                      return (
                        <button
                          key={img.src}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View screenshot ${idx + 1} of ${gallery.length}`}
                          onClick={() => setSelectedIdx(idx)}
                          className={`relative h-14 w-24 sm:h-16 sm:w-28 shrink-0 overflow-hidden rounded-lg border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                            isActive
                              ? "border-ember-500 ring-1 ring-ember-500/70 opacity-100"
                              : "border-white/10 opacity-55 hover:opacity-95 hover:border-white/30"
                          }`}
                        >
                          <img
                            src={asset(img.src)}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/[0.08] bg-[#080E16] bg-tech-grid px-6 py-12 text-center">
                <ImageIcon className="h-6 w-6 text-ember-500/75" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/50">
                  Screenshot pending
                </p>
              </div>
            )}

            {/* Case Study Details Grid */}
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
              {project.confidential ? (
                <section className="md:col-span-2 rounded-xl border border-ember-500/25 bg-[#0B1118] p-5">
                  <div className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-ember-400" />
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                      01 / Details under wraps
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#C2CAD4]">
                    {project.confidential}
                  </p>
                </section>
              ) : (
                <>
                  <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                      01 / Problem
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B2BAC5]">
                      {project.caseStudy.problem}
                    </p>
                  </section>

                  <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                      02 / Solution
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B2BAC5]">
                      {project.caseStudy.solution}
                    </p>
                  </section>

                  <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                      03 / Key features
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm leading-relaxed text-[#C2CAD4]">
                      {project.caseStudy.features.map((f) => (
                        <li key={f} className="flex gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                      04 / Architecture
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm leading-relaxed text-[#C2CAD4]">
                      {project.caseStudy.architecture.map((a) => (
                        <li key={a} className="flex gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500/80" />
                          <span>{a}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </>
              )}

              <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                  {sectionNum(5)} / Technology stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.1] bg-[#060C14] px-2.5 py-1 text-xs text-white/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                  {sectionNum(6)} / Contribution
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B2BAC5]">
                  {project.caseStudy.contribution}
                </p>
              </section>

              <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                  {sectionNum(7)} / Challenges
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B2BAC5]">
                  {project.caseStudy.challenges}
                </p>
              </section>

              <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/90 p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                  {sectionNum(8)} / Lessons learned
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#B2BAC5]">
                  {project.caseStudy.lessons}
                </p>
              </section>
            </div>

            {/* Evidence & Sources */}
            {project.evidence && (
              <section className="rounded-xl border border-white/[0.08] bg-[#0B1118]/75 p-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ember-400">
                  Sources &amp; Verification
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#A5ADB8]">
                  {project.evidence.summary} (Checked: {project.evidence.checked})
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.evidence.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-xs text-white/80 hover:border-ember-500/55 hover:text-ember-400"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Next Project Footer Action */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <button
                type="button"
                onClick={onClose}
                className="text-xs font-condensed uppercase tracking-[0.2em] text-white/60 hover:text-white"
              >
                ← Back to Selected Work
              </button>

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onOpenNext(nextProject)}
                  className="inline-flex items-center gap-2 rounded-full border border-ember-500/40 bg-ember-500/10 px-4 py-2 font-condensed text-xs uppercase tracking-[0.18em] text-ember-400 transition-all hover:bg-ember-500 hover:text-[#120800]"
                >
                  <span>Next: {nextProject.title}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && activePhoto && (
        <div
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-black/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen project photo"
          onClick={() => setLightboxOpen(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
            className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/75 text-white hover:border-ember-500 hover:text-ember-400"
          >
            <X className="h-5 w-5" />
          </button>

          {gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/75 text-white hover:border-ember-500 hover:text-ember-400"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/75 text-white hover:border-ember-500 hover:text-ember-400"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <img
            src={asset(activePhoto.src)}
            alt={activePhoto.alt}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[86vh] max-w-[94vw] rounded-lg object-contain shadow-2xl"
          />

          <p
            onClick={(e) => e.stopPropagation()}
            className="mt-4 max-w-2xl text-center font-mono text-[11px] sm:text-xs text-white/70"
          >
            {selectedIdx + 1} / {gallery.length} — {activePhoto.alt}
          </p>
        </div>
      )}
    </>
  );
}
