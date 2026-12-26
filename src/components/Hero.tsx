import { useCallback, useEffect, useRef, useState, lazy, Suspense } from "react";
import { Github, Linkedin, Mail, Download, ArrowRight, Eye, ShieldCheck } from "lucide-react";
import { SiGooglecloud } from "react-icons/si";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate, useReducedMotion } from "framer-motion";
import { profile, stats, achievements, asset } from "@/lib/data";
import { useMagnetic } from "@/hooks/use-interactions";
import { scrollToId } from "@/hooks/use-lenis";

const AiSphere3D = lazy(() => import("./3d/AiSphere3D"));

const HOME_BG = `${import.meta.env.BASE_URL}uploads/homepage.webp`;
const CARD_IMG = `${import.meta.env.BASE_URL}uploads/cardhomepage.webp`;
const CARD_VIDEO = `${import.meta.env.BASE_URL}uploads/cardhomepagevideo.mp4`;
const INTRO_SESSION_KEY = "aritra_hero_intro_played_v1";
const ROLES = profile.roles;

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useMagnetic<HTMLSpanElement>();
  return (
    <span ref={ref} className="inline-block">
      {children}
    </span>
  );
}

const headContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};
const headWord = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const } },
};

/* Custom Crisp Metallic Icons for Achievement HUD Badges */
function HoloTrophyIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="relative z-10 h-3.5 w-3.5"
      fill="none"
      aria-hidden
    >
      <path
        d="M7.5 4.5H16.5V9.5C16.5 12 14.5 14 12 14C9.5 14 7.5 12 7.5 9.5V4.5Z"
        stroke="#F5C563"
        strokeWidth="1.6"
        fill="rgba(245,197,99,0.12)"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 6.2H5.6C5 6.2 4.6 6.7 4.7 7.3C4.9 9.2 6 10.6 7.6 11"
        stroke="#F5C563"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M16.5 6.2H18.4C19 6.2 19.4 6.7 19.3 7.3C19.1 9.2 18 10.6 16.4 11"
        stroke="#F5C563"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M12 14V17.2" stroke="#F5C563" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M8.5 19.5H15.5L14.6 17.2H9.4L8.5 19.5Z" fill="#F5C563" />
    </svg>
  );
}

function HoloMedalIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="relative z-10 h-3.5 w-3.5"
      fill="none"
      aria-hidden
    >
      <path
        d="M8.2 3.5L10.8 8.8M15.8 3.5L13.2 8.8"
        stroke="#CBD5E1"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <polygon
        points="12,8.4 16.8,11.1 16.8,16.5 12,19.2 7.2,16.5 7.2,11.1"
        stroke="#22D3EE"
        strokeWidth="1.5"
        fill="rgba(34,211,238,0.12)"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13.8" r="1.8" fill="#E0F2FE" />
    </svg>
  );
}

interface HudAchievementBadgeProps {
  variant: "winner" | "finalist";
  count: string;
  label: string;
  title: string;
  onClick: () => void;
  reduced: boolean;
  className?: string;
  delay?: number;
  stopPropagation?: boolean;
  fromVideo?: boolean;
}

function HudAchievementBadge({
  variant,
  count,
  label,
  title,
  onClick,
  reduced,
  className = "",
  delay = 0.45,
  stopPropagation = false,
  fromVideo = false,
}: HudAchievementBadgeProps) {
  const isWinner = variant === "winner";
  const outerClip =
    "polygon(8px 0%, 100% 0%, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0% 100%, 0% 8px)";
  const innerClip =
    "polygon(7px 0%, 100% 0%, 100% calc(100% - 7px), calc(100% - 7px) 100%, 0% 100%, 0% 7px)";

  return (
    <motion.div
      initial={
        reduced
          ? false
          : fromVideo
          ? { opacity: 0, scale: 0.88, x: isWinner ? -6 : 10, y: isWinner ? 8 : 0 }
          : { opacity: 0, y: 8 }
      }
      animate={
        reduced
          ? { opacity: 1, scale: 1, x: 0, y: 0 }
          : {
              opacity: 1,
              scale: 1,
              x: 0,
              y: isWinner ? [0, -2.5, 0] : [0, 2.5, 0],
            }
      }
      transition={
        reduced
          ? { duration: 0.01 }
          : {
              opacity: { duration: fromVideo ? 0.5 : 0.45, delay, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] },
              x: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
              y: {
                duration: isWinner ? 5.6 : 6.4,
                delay: delay + (isWinner ? 0.35 : 0.55),
                repeat: Infinity,
                ease: "easeInOut",
              },
            }
      }
      className={className}
    >
      <motion.button
        type="button"
        onClick={(e) => {
          if (stopPropagation) e.stopPropagation();
          onClick();
        }}
        title={title}
        whileHover={reduced ? undefined : { y: -1.5, scale: 1.02 }}
        whileTap={reduced ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className={`group relative block w-full text-left focus:outline-none focus-visible:ring-1 ${
          isWinner ? "focus-visible:ring-amber-400" : "focus-visible:ring-cyan-400"
        }`}
        style={{
          filter: fromVideo
            ? isWinner
              ? "drop-shadow(0 8px 18px rgba(0,0,0,0.62)) drop-shadow(0 0 12px rgba(255,106,0,0.28))"
              : "drop-shadow(0 8px 18px rgba(0,0,0,0.62)) drop-shadow(0 0 12px rgba(34,211,238,0.26))"
            : "drop-shadow(0 8px 18px rgba(0,0,0,0.62))",
        }}
      >
        {/* Subtle Crisp 1px Metallic Chamfered Border Shell */}
        <div
          className="relative p-px transition-all duration-300"
          style={{
            clipPath: outerClip,
            background: isWinner
              ? "linear-gradient(135deg, rgba(245,197,99,0.78) 0%, rgba(217,155,46,0.34) 48%, rgba(245,197,99,0.62) 100%)"
              : "linear-gradient(135deg, rgba(165,243,252,0.72) 0%, rgba(34,211,238,0.34) 48%, rgba(148,163,184,0.6) 100%)",
          }}
        >
          {/* Dark Translucent Glass Core */}
          <div
            className={`relative flex items-center gap-2 overflow-hidden bg-[#05090F]/86 px-2.5 py-1.5 backdrop-blur-md transition-shadow duration-300 ${
              isWinner
                ? "group-hover:shadow-[inset_0_0_14px_rgba(245,197,99,0.16)]"
                : "group-hover:shadow-[inset_0_0_14px_rgba(34,211,238,0.16)]"
            }`}
            style={{
              clipPath: innerClip,
              boxShadow: isWinner
                ? "inset 0 1px 0 rgba(245,197,99,0.2)"
                : "inset 0 1px 0 rgba(165,243,252,0.18)",
            }}
          >
            {/* Subtle top hairline glint */}
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 top-0 h-px"
              style={{
                background: isWinner
                  ? "linear-gradient(90deg, rgba(245,197,99,0.65), transparent 65%)"
                  : "linear-gradient(90deg, transparent 35%, rgba(103,232,249,0.6))",
              }}
            />

            {/* Restrained metallic light sweep */}
            {!reduced && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 -left-10 w-8 skew-x-[-22deg]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)",
                  animation: `hudSheenSweep ${isWinner ? 6.5 : 8}s ease-in-out ${
                    isWinner ? "1.2s" : "3.4s"
                  } infinite`,
                }}
              />
            )}

            {/* Compact Medallion Icon Ring */}
            <div className="relative grid h-7 w-7 shrink-0 place-items-center">
              <span
                aria-hidden
                className="absolute inset-0 rounded-full border border-dashed"
                style={{
                  borderColor: isWinner
                    ? "rgba(245,197,99,0.52)"
                    : "rgba(34,211,238,0.5)",
                  animation: reduced
                    ? "none"
                    : `hudRingSpin ${isWinner ? 14 : 16}s linear infinite`,
                }}
              />
              {isWinner ? <HoloTrophyIcon /> : <HoloMedalIcon />}
            </div>

            {/* Crisp White Number + Colored Accent + Readable Label */}
            <div className="relative z-10 min-w-0 leading-none">
              <div className="flex items-baseline gap-0.5">
                <span className="font-display text-[17px] leading-none tracking-wide text-white">
                  {count}
                </span>
                <span
                  className="font-display text-[13px] leading-none"
                  style={{ color: isWinner ? "#F5C563" : "#22D3EE" }}
                >
                  ×
                </span>
              </div>
              <p className="mt-0.5 whitespace-nowrap font-condensed text-[8.5px] font-medium uppercase tracking-[0.13em] text-white/80">
                {label}
              </p>
            </div>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}

type HeroProps = {
  onOpenResume?: () => void;
};

export default function Hero({ onOpenResume }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(
    () => typeof window !== "undefined" && window.innerWidth >= 768 && !("ontouchstart" in window)
  );

  const [badgeMetrics, setBadgeMetrics] = useState({
    cloudBadges: stats.find((s) => s.label === "Cloud Badges")?.value ?? 208,
    leagueRank: achievements.find((a) => a.label === "Diamond League Rank")?.value ?? 18,
  });

  useEffect(() => {
    let mounted = true;
    const cacheWindow = Math.floor(Date.now() / (1000 * 60 * 15));
    fetch(`${asset("data/sync-status.json")}?v=${cacheWindow}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((manifest) => {
        if (!mounted || !manifest?.derivedStats) return;
        const ds = manifest.derivedStats;
        setBadgeMetrics((prev) => ({
          cloudBadges: typeof ds.cloudBadges === "number" && ds.cloudBadges > 0 ? ds.cloudBadges : prev.cloudBadges,
          leagueRank: typeof ds.leaguePosition === "number" && ds.leaguePosition > 0 ? ds.leaguePosition : prev.leagueRank,
        }));
      })
      .catch(() => {
        // Keep verified fallback metrics
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const check = () => {
      setIsDesktop(window.innerWidth >= 768 && !("ontouchstart" in window));
    };
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  const [roleIdx, setRoleIdx] = useState(0);
  useEffect(() => {
    if (shouldReduceMotion) return;
    const t = setInterval(() => setRoleIdx((i) => (i + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, [shouldReduceMotion]);

  /* 3D pointer tilt spring physics */
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const rX = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 150, damping: 20 });
  const rY = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 150, damping: 20 });
  const rZ = useSpring(useTransform(mx, [0, 0.5, 1], [1.2, 0, -1.2]), { stiffness: 140, damping: 22 });
  const imgScale = useSpring(useTransform(my, [0, 0.5, 1], [1.03, 1.06, 1.1]), { stiffness: 140, damping: 22 });

  const glowX = useTransform(mx, [0, 1], ["12%", "88%"]);
  const glowY = useTransform(my, [0, 1], ["12%", "88%"]);

  const [pulse, setPulse] = useState(0);
  const onCardClick = () => setPulse((p) => p + 1);

  /* Session-gated Hero Card Video Intro state machine */
  const videoRef = useRef<HTMLVideoElement>(null);
  const introHandledRef = useRef(false);
  const videoStartedRef = useRef(false);
  const transitionTimerRef = useRef<number | null>(null);
  const stallTimerRef = useRef<number | null>(null);
  const safetyCapTimerRef = useRef<number | null>(null);

  const [introPhase, setIntroPhase] = useState<"video" | "transitioning" | "complete">(() => {
    if (typeof window === "undefined") return "complete";
    try {
      const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
      const played = window.sessionStorage.getItem(INTRO_SESSION_KEY) === "1";
      return reduced || played ? "complete" : "video";
    } catch {
      return "complete";
    }
  });
  const [revealedFromVideo, setRevealedFromVideo] = useState(false);

  const markIntroPlayed = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore restricted sessionStorage errors
    }
  }, []);

  const clearIntroTimers = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
    if (safetyCapTimerRef.current !== null) {
      window.clearTimeout(safetyCapTimerRef.current);
      safetyCapTimerRef.current = null;
    }
  }, []);

  const fallbackToStatic = useCallback(() => {
    if (introHandledRef.current) return;
    introHandledRef.current = true;
    clearIntroTimers();
    markIntroPlayed();
    setIntroPhase("complete");
  }, [clearIntroTimers, markIntroPlayed]);

  const startCrossfade = useCallback(() => {
    if (introHandledRef.current) return;
    introHandledRef.current = true;
    clearIntroTimers();
    markIntroPlayed();
    setRevealedFromVideo(true);
    setIntroPhase("transitioning");
    transitionTimerRef.current = window.setTimeout(() => {
      setIntroPhase("complete");
      transitionTimerRef.current = null;
    }, 850);
  }, [clearIntroTimers, markIntroPlayed]);

  useEffect(() => {
    if (introPhase !== "video") return;
    if (shouldReduceMotion) {
      fallbackToStatic();
      return;
    }

    const vid = videoRef.current;
    if (!vid) {
      fallbackToStatic();
      return;
    }

    // Attempt muted inline autoplay; fall back gracefully if blocked
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        fallbackToStatic();
      });
    }

    // If playback never starts within 2.5s (e.g., network stall / blocked autoplay), show static card
    stallTimerRef.current = window.setTimeout(() => {
      if (!videoStartedRef.current) {
        fallbackToStatic();
      }
    }, 2500);

    return () => {
      clearIntroTimers();
    };
    // Only run on initial video mount phase
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleVideoPlaying = useCallback(() => {
    videoStartedRef.current = true;
    if (stallTimerRef.current !== null) {
      window.clearTimeout(stallTimerRef.current);
      stallTimerRef.current = null;
    }
    if (safetyCapTimerRef.current === null) {
      safetyCapTimerRef.current = window.setTimeout(() => {
        startCrossfade();
      }, 8500);
    }
  }, [startCrossfade]);

  const badgesVisible = introPhase === "complete";

  const bgY = useMotionValue(0);
  useEffect(() => {
    if (shouldReduceMotion) return;
    const onScroll = () => bgY.set(window.scrollY * 0.22);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [bgY, shouldReduceMotion]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) {
      mx.set((e.clientX - r.left) / r.width);
      my.set((e.clientY - r.top) / r.height);
    }
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-[#050A12]"
    >
      {/* Cinematic Centered Silhouette Background */}
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: bgY }} aria-hidden>
        <img
          src={HOME_BG}
          alt=""
          loading="eager"
          decoding="async"
          // @ts-expect-error React 18 HTML attribute
          fetchpriority="high"
          className="h-[112%] w-full object-cover object-[52%_32%] opacity-[0.34] sm:opacity-[0.38] saturate-[0.95] contrast-[1.08]"
        />
        {/* Deep cinematic edge vignettes so text stays razor sharp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,10,18,0.92) 0%, rgba(5,10,18,0.62) 34%, rgba(5,10,18,0.34) 55%, rgba(5,10,18,0.72) 82%, rgba(5,10,18,0.95) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,10,18,0.72) 0%, rgba(5,10,18,0.12) 28%, rgba(5,10,18,0.22) 70%, rgba(6,12,20,1) 100%)",
          }}
        />
        {/* Warm ember atmospheric rim behind silhouette & right portrait */}
        <div
          className="absolute inset-0 mix-blend-screen"
          style={{
            background:
              "radial-gradient(46% 52% at 48% 48%, rgba(255,106,0,0.16), transparent 68%), radial-gradient(36% 42% at 75% 48%, rgba(255,106,0,0.18), transparent 68%)",
          }}
        />
      </motion.div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 sm:gap-12 lg:gap-14 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pb-16 pt-24 sm:pb-20 sm:pt-28 lg:pb-16 lg:pt-24 lg:grid-cols-[1.15fr,0.85fr]">
        {/* ===== Left Column: Editorial Identity ===== */}
        <div className="order-2 lg:order-1">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember-500 shadow-[0_0_10px_rgba(255,106,0,0.9)] animate-pulse" />
            <span className="font-condensed text-[11px] sm:text-xs font-medium uppercase tracking-[0.24em] text-ember-400">
              {profile.currentRole}
            </span>
          </div>

          <motion.h1
            className="font-display leading-[0.88] tracking-[-0.015em]"
            variants={headContainer}
            initial={shouldReduceMotion ? "show" : "hidden"}
            animate="show"
          >
            <span className="block overflow-hidden pb-0.5">
              <motion.span className="block text-h1 text-[#F5F5F5]" variants={headWord}>
                Aritra
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span className="block text-h1 text-ember-500 text-glow" variants={headWord}>
                Adak
              </motion.span>
            </span>
          </motion.h1>

          {/* Animated Role Rotator */}
          <div className="mt-4 flex h-8 items-center overflow-hidden font-condensed text-lg sm:text-2xl tracking-[0.04em] text-white/90">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIdx}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="flex items-center gap-2"
              >
                <span className="text-ember-500">▸</span>
                <span>{ROLES[roleIdx]}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mt-4 max-w-[52ch] text-sm sm:text-base leading-[1.7] text-[#A5ADB8]">
            {profile.tagline}
          </p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Magnetic>
              <button
                onClick={() => scrollToId("#projects")}
                className="btn-ember group flex items-center gap-2 px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </Magnetic>

            {onOpenResume && (
              <Magnetic>
                <button
                  onClick={onOpenResume}
                  className="group flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1118]/75 px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm text-white/85 backdrop-blur-md transition-all hover:border-ember-500/55 hover:text-ember-400"
                >
                  <Eye className="h-4 w-4 text-ember-500 transition-transform group-hover:scale-110" />
                  <span>View Resume</span>
                </button>
              </Magnetic>
            )}

            <Magnetic>
              <a
                href={profile.resume}
                download="Aritra-Adak-Resume.pdf"
                className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-white/70 transition-colors hover:border-white/25 hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download PDF</span>
              </a>
            </Magnetic>
          </div>

          {/* Social Links */}
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            {[
              { icon: <Github className="h-4 w-4" />, href: "https://github.com/aritraadak-hub", label: "GitHub" },
              { icon: <Linkedin className="h-4 w-4" />, href: "https://www.linkedin.com/in/aritra-adak-941408395/", label: "LinkedIn" },
              { icon: <SiGooglecloud className="h-4 w-4" />, href: profile.googleSkills, label: `Google Skills (${badgeMetrics.cloudBadges} Badges · Diamond League)` },
              { icon: <Mail className="h-4 w-4" />, href: `mailto:${profile.email}`, label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid h-9 w-9 sm:h-10 sm:w-10 place-items-center rounded-lg border border-white/10 bg-[#0B1118]/75 text-white/65 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-ember-500/55 hover:text-ember-500 hover:shadow-[0_0_20px_rgba(255,106,0,0.28)]"
                aria-label={s.label}
                title={s.label}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ===== Right Column: Illuminated 3D Portrait Frame ===== */}
        <div className="order-1 lg:order-2 flex justify-center lg:justify-end items-center">
          <div className="relative w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[368px]">
            {/* Ambient Backlight Halo & Orbital Ring Field */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <div
                className="absolute h-[360px] w-[360px] sm:h-[420px] sm:w-[420px] rounded-full opacity-55"
                style={{
                  background: "radial-gradient(circle, rgba(255,106,0,0.22) 0%, rgba(196,74,0,0.06) 46%, transparent 72%)",
                }}
              />
              {isDesktop ? (
                <Suspense fallback={<div className="h-[460px] w-[460px] sm:h-[520px] sm:w-[520px]" />}>
                  <AiSphere3D className="h-[460px] w-[460px] sm:h-[520px] sm:w-[520px] opacity-75" />
                </Suspense>
              ) : (
                <div className="relative h-64 w-64 rounded-full border border-ember-500/25">
                  <div className="absolute inset-4 rounded-full border border-ember-500/15 animate-spin [animation-duration:18s]" />
                  <div className="absolute inset-10 rounded-full border border-white/10 animate-spin [animation-duration:12s] [animation-direction:reverse]" />
                </div>
              )}
            </div>

            {/* Scoped keyframes for Holographic Achievement HUD Badges */}
            {!shouldReduceMotion && (
              <style>{`
                @keyframes hudRingSpin {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
                @keyframes hudSheenSweep {
                  0%, 66% { transform: translateX(0) skewX(-22deg); opacity: 0; }
                  76% { opacity: 1; }
                  90%, 100% { transform: translateX(220px) skewX(-22deg); opacity: 0; }
                }
              `}</style>
            )}

            {/* Right Edge Compact Achievement Badge (6× Hackathon Finalist) */}
            {badgesVisible && (
              <HudAchievementBadge
                variant="finalist"
                count="6"
                label="Hackathon Finalist"
                title="View Hackathon Finalist Milestones"
                onClick={() => scrollToId("#timeline")}
                reduced={Boolean(shouldReduceMotion)}
                delay={revealedFromVideo ? 0.2 : 0.52}
                fromVideo={revealedFromVideo}
                className="hidden sm:block absolute -right-3 md:-right-5 lg:-right-6 top-[56%] z-20"
              />
            )}

            {/* Interactive 3D Portrait Card */}
            <motion.div
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              onClick={onCardClick}
              style={{
                rotateX: isDesktop ? rX : 0,
                rotateY: isDesktop ? rY : 0,
                rotateZ: isDesktop ? rZ : 0,
                transformStyle: isDesktop ? "preserve-3d" : undefined,
              }}
              className="perspective-1000 relative z-10 cursor-pointer"
              whileTap={{ scale: 0.98 }}
            >
              {/* Click Pulse Wave Ring */}
              <motion.span
                key={`ring-${pulse}`}
                className="pointer-events-none absolute inset-0 z-30 rounded-[1.5rem] border border-ember-500/75"
                initial={{ opacity: 0.75, scale: 0.96 }}
                animate={{ opacity: 0, scale: 1.1 }}
                transition={{ duration: 0.55, ease: "easeOut" }}
              />

              {/* Illuminated Obsidian Frame */}
              <motion.div
                animate={
                  shouldReduceMotion || !isDesktop
                    ? { y: 0 }
                    : { y: [0, -5, 0] }
                }
                transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative overflow-hidden rounded-[1.5rem] border border-ember-500/35 bg-[#0A1018]/90 p-2.5 sm:p-3 shadow-[0_28px_72px_rgba(0,0,0,0.7),0_0_40px_rgba(255,106,0,0.12)] transition-all duration-500 hover:border-ember-500/65 hover:shadow-[0_30px_80px_rgba(0,0,0,0.75),0_0_52px_rgba(255,106,0,0.25)]"
                style={{
                  backdropFilter: isDesktop ? "blur(20px)" : undefined,
                  WebkitBackdropFilter: isDesktop ? "blur(20px)" : undefined,
                  transformStyle: isDesktop ? "preserve-3d" : undefined,
                }}
              >
                {/* Cursor Spotlight */}
                <motion.div
                  className="pointer-events-none hidden md:block absolute inset-0 rounded-[1.5rem] opacity-55"
                  style={{
                    background: useMotionTemplate`radial-gradient(280px circle at ${glowX} ${glowY}, rgba(255,106,0,0.28), transparent 70%)`,
                  }}
                />

                {/* Top Meta Bar */}
                <div className="mb-2 flex items-center justify-between px-1.5 pt-0.5">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember-500 shadow-[0_0_8px_rgba(255,106,0,0.9)]" />
                    <span className="font-condensed text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-white/85">
                      {profile.name}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] tracking-wider text-white/45">
                    HIT · 2025–2029
                  </span>
                </div>

                {/* Portrait Media Stage (Cinematic Intro Video → Seamless Static Image Crossfade) */}
                <div className="relative aspect-[4/4.35] overflow-hidden rounded-[1.05rem] border border-white/10 bg-[#050A12]">
                  {/* Permanent Final Static Portrait Image (zero black frames / layout shift) */}
                  {isDesktop ? (
                    <motion.img
                      src={CARD_IMG}
                      alt="Aritra Adak — AI & ML Developer"
                      loading="eager"
                      decoding="async"
                      // @ts-expect-error React 18 HTML attribute
                      fetchpriority="high"
                      className="h-full w-full object-cover object-[50%_18%] saturate-[1.08] contrast-[1.05]"
                      style={{ scale: imgScale }}
                    />
                  ) : (
                    <img
                      src={CARD_IMG}
                      alt="Aritra Adak — AI & ML Developer"
                      loading="eager"
                      decoding="async"
                      // @ts-expect-error React 18 HTML attribute
                      fetchpriority="high"
                      className="h-full w-full object-cover object-[50%_18%] saturate-[1.08]"
                    />
                  )}

                  {/* Session-Once Introductory Video Layer (perfectly matched framing & crossfade) */}
                  {introPhase !== "complete" && (
                    <motion.div
                      initial={false}
                      animate={{ opacity: introPhase === "transitioning" ? 0 : 1 }}
                      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
                      aria-hidden="true"
                    >
                      <motion.video
                        ref={videoRef}
                        src={CARD_VIDEO}
                        poster={CARD_IMG}
                        autoPlay
                        muted
                        playsInline
                        preload="auto"
                        onPlaying={handleVideoPlaying}
                        onEnded={startCrossfade}
                        onError={fallbackToStatic}
                        onAbort={fallbackToStatic}
                        className="h-full w-full object-cover object-[50%_18%] saturate-[1.08] contrast-[1.05]"
                        style={isDesktop ? { scale: imgScale } : undefined}
                      />
                    </motion.div>
                  )}

                  {/* Subtle Orange Light Sweep during Video → Photo Crossfade */}
                  {introPhase === "transitioning" && !shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-[12] overflow-hidden"
                    >
                      <motion.div
                        className="h-full w-28 skew-x-[-20deg] bg-gradient-to-r from-transparent via-ember-400/30 to-transparent"
                        initial={{ x: "-140%", opacity: 0 }}
                        animate={{ x: "380%", opacity: [0, 0.9, 0.7, 0] }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </motion.div>
                  )}

                  <div className="pointer-events-none absolute inset-0 z-[10] bg-gradient-to-t from-[#050A12] via-[#050A12]/15 to-transparent" />

                  {/* Top-Left Integrated Stack: VERIFIED + 5× Hackathon Winner */}
                  <div className="absolute left-2.5 top-2.5 z-20 flex flex-col items-start gap-2">
                    <a
                      href="https://www.linkedin.com/in/aritra-adak-941408395/"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border border-ember-500/40 bg-[#050A12]/80 px-2 py-0.5 text-[9px] font-condensed uppercase tracking-wider text-ember-400 backdrop-blur-md transition-colors hover:border-ember-500 hover:text-white"
                      title="Verified on LinkedIn"
                    >
                      <ShieldCheck className="h-2.5 w-2.5 text-ember-500" />
                      <span>Verified</span>
                    </a>

                    {badgesVisible && (
                      <HudAchievementBadge
                        variant="winner"
                        count="5"
                        label="Hackathon Winner"
                        title="View Hackathon Wins"
                        onClick={() => scrollToId("#honours")}
                        reduced={Boolean(shouldReduceMotion)}
                        delay={revealedFromVideo ? 0 : 0.42}
                        fromVideo={revealedFromVideo}
                        stopPropagation
                        className="hidden sm:block"
                      />
                    )}
                  </div>

                  {/* Bottom Card Identity */}
                  <div className="absolute inset-x-2.5 bottom-2.5 z-20 flex items-end justify-between">
                    <div>
                      <p className="font-display text-sm sm:text-base uppercase leading-none tracking-wide text-white drop-shadow">
                        {profile.name}
                      </p>
                      <p className="mt-1 font-condensed text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-ember-400">
                        AI &amp; ML · HIT
                      </p>
                    </div>
                    <img
                      src={`${import.meta.env.BASE_URL}uploads/logo.png`}
                      alt="Portfolio logo"
                      className="h-7 sm:h-8 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,106,0,0.55)]"
                    />
                  </div>
                </div>

                {/* Click Sheen Sweep */}
                <motion.div
                  key={`shine-${pulse}`}
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[1.5rem]"
                >
                  <motion.div
                    className="h-full w-24 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    initial={{ x: "-160%", opacity: 0 }}
                    animate={{ x: "380%", opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 0.9, ease: "easeInOut" }}
                  />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Mobile Responsive Holographic HUD Achievement Strip (reserves space to prevent CLS) */}
            <div className="mt-4 grid min-h-[46px] grid-cols-2 gap-2 sm:hidden">
              {badgesVisible && (
                <>
                  <HudAchievementBadge
                    variant="winner"
                    count="5"
                    label="Hackathon Winner"
                    title="View Hackathon Wins"
                    onClick={() => scrollToId("#honours")}
                    reduced={Boolean(shouldReduceMotion)}
                    delay={revealedFromVideo ? 0 : 0.35}
                    fromVideo={revealedFromVideo}
                    className="w-full"
                  />
                  <HudAchievementBadge
                    variant="finalist"
                    count="6"
                    label="Hackathon Finalist"
                    title="View Hackathon Finalist Milestones"
                    onClick={() => scrollToId("#timeline")}
                    reduced={Boolean(shouldReduceMotion)}
                    delay={revealedFromVideo ? 0.2 : 0.45}
                    fromVideo={revealedFromVideo}
                    className="w-full"
                  />
                </>
              )}
            </div>

            <p className="pointer-events-none mt-4 text-center font-condensed text-[9.5px] sm:text-[10px] uppercase tracking-[0.26em] text-white/35">
              3D Holographic ID Card · Move cursor to tilt
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToId("#about")}
        className="absolute bottom-5 sm:bottom-7 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-1.5 text-white/40 transition-colors hover:text-ember-500"
        aria-label="Scroll to about section"
      >
        <span className="font-condensed text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="grid h-8 w-[18px] place-items-start justify-center rounded-full border border-white/25 px-1 pt-1.5">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-ember-500"
            animate={shouldReduceMotion ? { y: 0 } : { y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </button>
    </section>
  );
}
