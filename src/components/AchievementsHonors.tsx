import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Leaf,
  Maximize2,
  Snowflake,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import {
  TIMEMACHINE_MILESTONES,
  type TimeMachineMilestone,
} from "@/lib/achievementHonorsData";
import { CERTIFICATIONS, type Certification } from "@/lib/certificatesData";
import { asset } from "@/lib/data";

interface LinkedArtwork {
  certId: string;
  certTitle: string;
  issuer: string;
  issueDate: string;
  label: string;
  image: string;
  thumbnail: string;
}

function getLinkedArtworks(certIds?: string[]): LinkedArtwork[] {
  if (!certIds?.length) return [];
  const list: LinkedArtwork[] = [];
  for (const id of certIds) {
    const cert: Certification | undefined = CERTIFICATIONS.find((c) => c.id === id);
    if (!cert) continue;
    for (const aw of cert.artworks) {
      list.push({
        certId: cert.id,
        certTitle: cert.title,
        issuer: cert.issuer,
        issueDate: cert.issueDate,
        label: aw.label,
        image: aw.image,
        thumbnail: aw.thumbnail,
      });
    }
  }
  return list;
}

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"] as const;
const MONTH_NAMES = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
] as const;

type SeasonKey = "spring" | "summer" | "autumn" | "winter";

interface SeasonTheme {
  key: SeasonKey;
  label: string;
  accentHex: string;
  secondaryHex: string;
  glowRgba: string;
  borderColor: string;
  topBarBg: string;
  pinGradient: string;
  dayHighlightBg: string;
  dayHighlightBorder: string;
  dayHighlightText: string;
  daySelectedBg: string;
  daySelectedText: string;
  textAccent: string;
  cardTint: string;
  icon: typeof Sun;
}

const SEASON_THEMES: Record<SeasonKey, SeasonTheme> = {
  spring: {
    key: "spring",
    label: "Spring",
    accentHex: "#4ADE80",
    secondaryHex: "#FBBF24",
    glowRgba: "rgba(74, 222, 128, 0.22)",
    borderColor: "rgba(74, 222, 128, 0.32)",
    topBarBg: "linear-gradient(90deg, rgba(16,38,28,0.95), rgba(32,34,20,0.95), rgba(16,38,28,0.95))",
    pinGradient: "linear-gradient(135deg, #FBBF24, #4ADE80)",
    dayHighlightBg: "rgba(74, 222, 128, 0.16)",
    dayHighlightBorder: "rgba(74, 222, 128, 0.45)",
    dayHighlightText: "#86EFAC",
    daySelectedBg: "#4ADE80",
    daySelectedText: "#052E16",
    textAccent: "#86EFAC",
    cardTint: "linear-gradient(180deg, rgba(12,28,22,0.92), rgba(10,16,24,0.96))",
    icon: Flower2,
  },
  summer: {
    key: "summer",
    label: "Summer",
    accentHex: "#F59E0B",
    secondaryHex: "#FF8A00",
    glowRgba: "rgba(245, 158, 11, 0.24)",
    borderColor: "rgba(245, 158, 11, 0.36)",
    topBarBg: "linear-gradient(90deg, rgba(40,26,10,0.95), rgba(46,28,8,0.95), rgba(40,26,10,0.95))",
    pinGradient: "linear-gradient(135deg, #FDE047, #F59E0B)",
    dayHighlightBg: "rgba(245, 158, 11, 0.18)",
    dayHighlightBorder: "rgba(245, 158, 11, 0.48)",
    dayHighlightText: "#FCD34D",
    daySelectedBg: "#F59E0B",
    daySelectedText: "#1A0F00",
    textAccent: "#FCD34D",
    cardTint: "linear-gradient(180deg, rgba(28,20,10,0.92), rgba(10,16,24,0.96))",
    icon: Sun,
  },
  autumn: {
    key: "autumn",
    label: "Autumn",
    accentHex: "#FF6A00",
    secondaryHex: "#D97706",
    glowRgba: "rgba(255, 106, 0, 0.25)",
    borderColor: "rgba(255, 106, 0, 0.38)",
    topBarBg: "linear-gradient(90deg, rgba(38,20,10,0.95), rgba(44,22,12,0.95), rgba(38,20,10,0.95))",
    pinGradient: "linear-gradient(135deg, #FF8A00, #9A3412)",
    dayHighlightBg: "rgba(255, 106, 0, 0.18)",
    dayHighlightBorder: "rgba(255, 106, 0, 0.5)",
    dayHighlightText: "#FDBA74",
    daySelectedBg: "#FF6A00",
    daySelectedText: "#140800",
    textAccent: "#FF9248",
    cardTint: "linear-gradient(180deg, rgba(30,17,10,0.92), rgba(10,16,24,0.96))",
    icon: Leaf,
  },
  winter: {
    key: "winter",
    label: "Winter",
    accentHex: "#7DD3FC",
    secondaryHex: "#CBD5E1",
    glowRgba: "rgba(125, 211, 252, 0.2)",
    borderColor: "rgba(125, 211, 252, 0.34)",
    topBarBg: "linear-gradient(90deg, rgba(12,26,40,0.95), rgba(16,32,48,0.95), rgba(12,26,40,0.95))",
    pinGradient: "linear-gradient(135deg, #E2E8F0, #38BDF8)",
    dayHighlightBg: "rgba(125, 211, 252, 0.16)",
    dayHighlightBorder: "rgba(125, 211, 252, 0.45)",
    dayHighlightText: "#BAE6FD",
    daySelectedBg: "#7DD3FC",
    daySelectedText: "#082F49",
    textAccent: "#BAE6FD",
    cardTint: "linear-gradient(180deg, rgba(11,22,36,0.92), rgba(10,16,24,0.96))",
    icon: Snowflake,
  },
};

function getSeason(monthIndex: number): SeasonTheme {
  if (monthIndex >= 2 && monthIndex <= 4) return SEASON_THEMES.spring;
  if (monthIndex >= 5 && monthIndex <= 7) return SEASON_THEMES.summer;
  if (monthIndex >= 8 && monthIndex <= 10) return SEASON_THEMES.autumn;
  return SEASON_THEMES.winter;
}

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

function monthIndexFromName(name: string): number {
  const idx = MONTH_NAMES.indexOf(name.toUpperCase() as (typeof MONTH_NAMES)[number]);
  return idx === -1 ? 0 : idx;
}

/** Real calendar metadata (Monday-first offset + total days in month). */
function getCalendarGrid(year: number, monthIndex: number) {
  const totalDays = new Date(year, monthIndex + 1, 0).getDate();
  const sundayFirst = new Date(year, monthIndex, 1).getDay();
  const startDayOffset = (sundayFirst + 6) % 7;
  return { totalDays, startDayOffset };
}

function monthKey(year: number, monthIndex: number): number {
  return year * 12 + monthIndex;
}

/* ========================================================================
   Subtle Seasonal SVG Corner Flourish (lightweight, GPU-friendly)
   ======================================================================== */
function SeasonalAccentGraphic({ season }: { season: SeasonTheme }) {
  if (season.key === "spring") {
    return (
      <svg
        viewBox="0 0 80 80"
        className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 opacity-20"
        aria-hidden
      >
        <circle cx="58" cy="22" r="5" fill={season.accentHex} />
        <circle cx="67" cy="28" r="4" fill={season.secondaryHex} />
        <circle cx="53" cy="30" r="3.5" fill={season.accentHex} />
        <circle cx="61" cy="34" r="3" fill={season.secondaryHex} />
        <path
          d="M36 52 C48 44, 56 36, 62 24"
          fill="none"
          stroke={season.accentHex}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (season.key === "summer") {
    return (
      <svg
        viewBox="0 0 80 80"
        className="pointer-events-none absolute -right-3 -top-3 h-24 w-24 opacity-20"
        aria-hidden
      >
        <circle cx="62" cy="18" r="10" fill={season.accentHex} />
        <g stroke={season.secondaryHex} strokeWidth="1.5" strokeLinecap="round">
          <line x1="62" y1="36" x2="62" y2="45" />
          <line x1="44" y1="18" x2="34" y2="18" />
          <line x1="49" y1="31" x2="42" y2="38" />
          <line x1="56" y1="35" x2="52" y2="43" />
          <line x1="46" y1="24" x2="37" y2="29" />
        </g>
      </svg>
    );
  }
  if (season.key === "autumn") {
    return (
      <svg
        viewBox="0 0 80 80"
        className="pointer-events-none absolute -right-1 -top-1 h-20 w-20 opacity-20"
        aria-hidden
      >
        <path
          d="M52 14 C64 16, 68 28, 56 38 C46 34, 44 22, 52 14 Z"
          fill={season.accentHex}
        />
        <path
          d="M62 42 C70 43, 72 51, 64 57 C58 55, 56 47, 62 42 Z"
          fill={season.secondaryHex}
          opacity="0.85"
        />
        <path
          d="M36 28 C42 29, 44 35, 38 40 C33 38, 32 32, 36 28 Z"
          fill={season.secondaryHex}
          opacity="0.7"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 80 80"
      className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 opacity-20"
      aria-hidden
    >
      <g stroke={season.accentHex} strokeWidth="1.4" strokeLinecap="round">
        <line x1="58" y1="8" x2="58" y2="36" />
        <line x1="44" y1="22" x2="72" y2="22" />
        <line x1="48" y1="12" x2="68" y2="32" />
        <line x1="68" y1="12" x2="48" y2="32" />
      </g>
      <circle cx="38" cy="36" r="2.2" fill={season.secondaryHex} />
      <circle cx="64" cy="48" r="1.8" fill={season.accentHex} />
    </svg>
  );
}

/* ========================================================================
   My Story / Honors Section
   Preserves the exact two-column sticky Time Machine layout & all existing
   achievement content, elevated with portfolio-matching heading, subtle
   atmospheric grid background, dynamic 4-season calendar themes, and
   smooth directional month transitions.
   ======================================================================== */
export default function AchievementsHonors() {
  const prefersReduced = useReducedMotion() ?? false;
  const total = TIMEMACHINE_MILESTONES.length;

  // Map milestone index -> real (year, monthIndex)
  const milestoneMeta = useMemo(
    () =>
      TIMEMACHINE_MILESTONES.map((m, idx) => ({
        idx,
        milestone: m,
        year: Number(m.year),
        monthIndex: monthIndexFromName(m.month),
      })),
    []
  );

  const initial = milestoneMeta[0];
  const [activeIndex, setActiveIndex] = useState(0);
  const [calYear, setCalYear] = useState(initial.year);
  const [calMonth, setCalMonth] = useState(initial.monthIndex);
  const [selectedDay, setSelectedDay] = useState<number | null>(
    initial.milestone.calendarHighlightDays[0] ?? null
  );
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightboxState, setLightboxState] = useState<{
    items: LinkedArtwork[];
    index: number;
  } | null>(null);
  const nodeRefs = useRef<(HTMLElement | null)[]>([]);
  const isManualScrollRef = useRef(false);

  // Close lightbox on Escape & navigate with arrow keys
  useEffect(() => {
    if (!lightboxState) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxState(null);
      else if (e.key === "ArrowLeft" && lightboxState.items.length > 1) {
        setLightboxState((s) =>
          s ? { ...s, index: (s.index - 1 + s.items.length) % s.items.length } : s
        );
      } else if (e.key === "ArrowRight" && lightboxState.items.length > 1) {
        setLightboxState((s) =>
          s ? { ...s, index: (s.index + 1) % s.items.length } : s
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxState]);

  const navigateCalendar = useCallback(
    (nextYear: number, nextMonth: number, focusDay?: number | null) => {
      const prevKey = monthKey(calYear, calMonth);
      const nextKey = monthKey(nextYear, nextMonth);
      if (nextKey !== prevKey) {
        setDirection(nextKey > prevKey ? 1 : -1);
      }
      setCalYear(nextYear);
      setCalMonth(nextMonth);
      setSelectedDay(focusDay ?? null);
    },
    [calYear, calMonth]
  );

  const handlePrevMonth = () => {
    setDirection(-1);
    if (calMonth === 0) {
      setCalYear((y) => y - 1);
      setCalMonth(11);
    } else {
      setCalMonth((m) => m - 1);
    }
    setSelectedDay(null);
  };

  const handleNextMonth = () => {
    setDirection(1);
    if (calMonth === 11) {
      setCalYear((y) => y + 1);
      setCalMonth(0);
    } else {
      setCalMonth((m) => m + 1);
    }
    setSelectedDay(null);
  };

  // Milestone matching the currently displayed calendar month (if any)
  const monthMilestoneEntry = useMemo(
    () =>
      milestoneMeta.find((e) => e.year === calYear && e.monthIndex === calMonth) ??
      null,
    [milestoneMeta, calYear, calMonth]
  );

  const activeMilestone: TimeMachineMilestone =
    TIMEMACHINE_MILESTONES[activeIndex] ?? TIMEMACHINE_MILESTONES[0];

  const season = useMemo(() => getSeason(calMonth), [calMonth]);
  const SeasonIcon = season.icon;
  const { totalDays, startDayOffset } = useMemo(
    () => getCalendarGrid(calYear, calMonth),
    [calYear, calMonth]
  );
  const progressPct = ((activeIndex + 1) / total) * 100;

  // Scroll-spy syncing right-hand panels with sticky left calendar & 3D year
  useEffect(() => {
    const onScroll = () => {
      if (isManualScrollRef.current) return;
      const targetY = window.innerHeight * 0.42;
      let closestIdx = 0;
      let minDist = Infinity;

      nodeRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const anchorY = rect.top + rect.height * 0.3;
        const dist = Math.abs(anchorY - targetY);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex((prev) => {
        if (prev === closestIdx) return prev;
        const entry = milestoneMeta[closestIdx];
        if (entry) {
          const prevEntry = milestoneMeta[prev];
          if (prevEntry) {
            const pKey = monthKey(prevEntry.year, prevEntry.monthIndex);
            const nKey = monthKey(entry.year, entry.monthIndex);
            if (nKey !== pKey) setDirection(nKey > pKey ? 1 : -1);
          }
          setCalYear(entry.year);
          setCalMonth(entry.monthIndex);
          setSelectedDay(entry.milestone.calendarHighlightDays[0] ?? null);
        }
        return closestIdx;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [milestoneMeta]);

  const focusNode = useCallback(
    (idx: number, dayOverride?: number | null) => {
      const entry = milestoneMeta[idx];
      if (!entry) return;
      isManualScrollRef.current = true;
      setActiveIndex(idx);
      navigateCalendar(
        entry.year,
        entry.monthIndex,
        dayOverride ?? entry.milestone.calendarHighlightDays[0] ?? null
      );

      const el = nodeRefs.current[idx];
      if (el) {
        el.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "center",
        });
      }
      window.setTimeout(() => {
        isManualScrollRef.current = false;
      }, 650);
    },
    [milestoneMeta, navigateCalendar, prefersReduced]
  );

  // If browsing an empty month, clicking the day's milestone chip jumps smoothly to nearest milestone
  const jumpToNearestMilestone = () => {
    const currentKey = monthKey(calYear, calMonth);
    const nearest = milestoneMeta.reduce((best, cur) => {
      const bDist = Math.abs(monthKey(best.year, best.monthIndex) - currentKey);
      const cDist = Math.abs(monthKey(cur.year, cur.monthIndex) - currentKey);
      return cDist < bDist ? cur : best;
    }, milestoneMeta[0]);
    focusNode(nearest.idx);
  };

  const monthSlideVariants = {
    enter: (dir: 1 | -1) =>
      prefersReduced ? { opacity: 0 } : { opacity: 0, x: dir * 24 },
    center: { opacity: 1, x: 0 },
    exit: (dir: 1 | -1) =>
      prefersReduced ? { opacity: 0 } : { opacity: 0, x: dir * -24 },
  };

  return (
    <section
      id="timeline"
      aria-labelledby="timeline-title"
      className="relative scroll-mt-16 border-y border-white/[0.045] bg-gradient-to-b from-[#050A12] via-[#070E18] to-[#050A12] py-16 sm:py-20 lg:py-24"
    >
      {/* Subtle atmospheric section background (clipped locally so sticky column keeps working) */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        {/* Soft faint architectural grid texture */}
        <div
          className="absolute inset-0 opacity-[0.45]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "radial-gradient(ellipse 80% 75% at 50% 45%, #000 25%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 75% at 50% 45%, #000 25%, transparent 100%)",
          }}
        />

        {/* Soft orange ambient glow across section */}
        <div
          className="absolute -left-24 top-1/4 h-[460px] w-[460px] rounded-full blur-[120px] transition-colors duration-700"
          style={{ background: season.glowRgba }}
        />
        <div className="absolute -right-28 bottom-1/4 h-[420px] w-[420px] rounded-full bg-ember-500/[0.09] blur-[120px]" />

        {/* Oversized subtle decorative background word matching portfolio sections */}
        <div
          className="giant-bg absolute inset-x-0 top-4 select-none whitespace-nowrap text-center leading-none opacity-75"
          style={{ fontSize: "clamp(54px, 14vw, 175px)" }}
        >
          TIMELINE
        </div>

        {/* Top & bottom seamless ember hairlines */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-ember-500/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-[clamp(40px,6vw,96px)]">
          {/* LEFT COLUMN — Sticky Heading, 3D Year & Seasonal Calendar */}
          <div className="relative lg:h-full">
            <div className="flex flex-col items-start lg:sticky lg:top-[104px]">
              {/* Portfolio-Consistent Heading */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
                }
                className="mb-4 min-w-0"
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
                    Milestones
                  </span>
                </div>

                <h2
                  id="timeline-title"
                  className="font-display text-huge uppercase leading-[1.02] text-white"
                >
                  Timeline<span className="text-ember-500 text-glow">.</span>
                </h2>

                <p className="mt-1.5 font-condensed text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm">
                  Let&apos;s go back in time.
                </p>
              </motion.div>

              {/* Extruded 3D Year + Seasonal Calendar Stage */}
              <div className="relative flex w-full flex-col items-start gap-3.5 py-1.5">
                {/* Soft seasonal radial halo behind calendar */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -left-8 top-16 h-[320px] w-[420px] rounded-full blur-[90px] transition-colors duration-700"
                  style={{ background: season.glowRgba }}
                />

                {/* Large Animated 3D Year Display */}
                <div className="relative z-[4] overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={calYear}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * 20 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, y: direction * -20 }
                      }
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { duration: 0.36, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="inline-block select-none font-display font-extrabold leading-[0.9] tracking-[-0.03em] text-white"
                      style={{
                        fontSize: "clamp(78px, 9.5vw, 136px)",
                        textShadow:
                          "0 1px 0 #555555, 0 2px 0 #444444, 0 3px 0 #333333, 0 4px 0 #222222, 0 14px 28px rgba(0,0,0,0.7)",
                      }}
                    >
                      {calYear}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Seasonal Interactive Perforated Calendar Widget */}
                <div
                  className="relative z-[5] w-full max-w-[390px] overflow-hidden rounded-2xl border backdrop-blur-xl transition-[border-color,box-shadow,background] duration-500 ease-out"
                  style={{
                    borderColor: season.borderColor,
                    background: season.cardTint,
                    boxShadow: `0 20px 44px rgba(0,0,0,0.52), 0 0 34px ${season.glowRgba}`,
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={season.key}
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.9, rotate: -6 }}
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.92, rotate: 6 }}
                      transition={prefersReduced ? { duration: 0.01 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="pointer-events-none absolute inset-0"
                    >
                      <SeasonalAccentGraphic season={season} />
                    </motion.div>
                  </AnimatePresence>

                  {/* Perforated Top Strip with Seasonal Pin */}
                  <div
                    aria-hidden
                    className="relative flex h-[20px] items-center justify-center border-b border-dashed border-white/[0.12] transition-all duration-500"
                    style={{ background: season.topBarBg }}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full transition-all duration-500"
                      style={{
                        background: season.pinGradient,
                        boxShadow: `0 1px 3px rgba(0,0,0,0.6), 0 0 10px ${season.glowRgba}`,
                      }}
                    />
                  </div>

                  {/* Calendar Body */}
                  <div className="relative px-5 pb-4 pt-4">
                    {/* Header Bar with Prev / Next Month Controls */}
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <Calendar
                          className="h-3.5 w-3.5 shrink-0 transition-colors duration-500"
                          style={{ color: season.accentHex }}
                        />
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={`${calYear}-${calMonth}`}
                            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                            transition={
                              prefersReduced
                                ? { duration: 0.01 }
                                : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
                            }
                            className="truncate font-mono text-xs font-semibold tracking-wider text-white"
                          >
                            {MONTH_NAMES[calMonth]} {calYear}
                          </motion.span>
                        </AnimatePresence>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {/* Season pill */}
                        <span
                          className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider transition-all duration-500"
                          style={{
                            borderColor: season.borderColor,
                            backgroundColor: season.dayHighlightBg,
                            color: season.textAccent,
                          }}
                        >
                          <SeasonIcon className="h-2.5 w-2.5" />
                          {season.label}
                        </span>

                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          aria-label="Previous month"
                          className="grid h-6 w-6 place-items-center rounded-md border border-white/[0.12] bg-white/[0.04] text-white/75 transition hover:border-ember-500/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextMonth}
                          aria-label="Next month"
                          className="grid h-6 w-6 place-items-center rounded-md border border-white/[0.12] bg-white/[0.04] text-white/75 transition hover:border-ember-500/50 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Weekday Row */}
                    <div
                      aria-hidden
                      className="mb-2 grid grid-cols-7 border-b border-white/[0.08] pb-1.5 text-center font-mono text-[10px] text-white/45"
                    >
                      {WEEKDAYS.map((day, idx) => (
                        <span key={`${day}-${idx}`}>{day}</span>
                      ))}
                    </div>

                    {/* Fixed-height Days Grid (prevents layout shift on 5 vs 6 row months) */}
                    <div className="relative h-[168px] overflow-hidden">
                      <AnimatePresence
                        mode="wait"
                        initial={false}
                        custom={direction}
                      >
                        <motion.div
                          key={`${calYear}-${calMonth}`}
                          custom={direction}
                          variants={monthSlideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          transition={
                            prefersReduced
                              ? { duration: 0.01 }
                              : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="grid grid-cols-7 gap-1 text-center font-mono text-[11px]"
                        >
                          {Array.from({ length: startDayOffset }).map((_, i) => (
                            <span key={`empty-${i}`} className="h-6" aria-hidden />
                          ))}
                          {Array.from({ length: totalDays }).map((_, i) => {
                            const dayNum = i + 1;
                            const isHighlighted =
                              monthMilestoneEntry?.milestone.calendarHighlightDays.includes(
                                dayNum
                              ) ?? false;
                            const isSelected = isHighlighted && selectedDay === dayNum;

                            if (isHighlighted && monthMilestoneEntry) {
                              return (
                                <motion.button
                                  key={dayNum}
                                  type="button"
                                  initial={prefersReduced ? false : { opacity: 0.45 }}
                                  animate={{ opacity: 1 }}
                                  transition={{
                                    duration: prefersReduced ? 0.01 : 0.25,
                                    delay: prefersReduced ? 0 : Math.min(i * 0.008, 0.16),
                                  }}
                                  onClick={() =>
                                    focusNode(monthMilestoneEntry.idx, dayNum)
                                  }
                                  aria-label={`View milestone on ${MONTH_NAMES[calMonth]} ${dayNum}, ${calYear}: ${monthMilestoneEntry.milestone.calendarProjectBadge}`}
                                  aria-pressed={isSelected}
                                  title={`Milestone: ${monthMilestoneEntry.milestone.calendarProjectBadge}`}
                                  className="flex h-6 items-center justify-center rounded-[5px] border font-bold transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                                  style={
                                    isSelected
                                      ? {
                                          backgroundColor: season.daySelectedBg,
                                          borderColor: season.daySelectedBg,
                                          color: season.daySelectedText,
                                          boxShadow: `0 0 12px ${season.glowRgba}`,
                                        }
                                      : {
                                          backgroundColor: season.dayHighlightBg,
                                          borderColor: season.dayHighlightBorder,
                                          color: season.dayHighlightText,
                                        }
                                  }
                                >
                                  {dayNum}
                                </motion.button>
                              );
                            }

                            return (
                              <motion.span
                                key={dayNum}
                                initial={prefersReduced ? false : { opacity: 0.3 }}
                                animate={{ opacity: 1 }}
                                transition={{
                                  duration: prefersReduced ? 0.01 : 0.22,
                                  delay: prefersReduced ? 0 : Math.min(i * 0.006, 0.14),
                                }}
                                className="flex h-6 items-center justify-center rounded-[4px] text-white/40"
                              >
                                {dayNum}
                              </motion.span>
                            );
                          })}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Calendar Project Footer */}
                    <div className="mt-2.5 flex min-h-[28px] items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5">
                      {monthMilestoneEntry ? (
                        <button
                          type="button"
                          onClick={() => focusNode(monthMilestoneEntry.idx)}
                          className="flex min-w-0 items-center gap-2 text-left transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 rounded"
                        >
                          <Sparkles
                            className="h-[13px] w-[13px] shrink-0 transition-colors duration-500"
                            style={{ color: season.accentHex }}
                          />
                          <span
                            className="truncate font-mono text-[11px] font-semibold tracking-[0.03em] transition-colors duration-500"
                            style={{ color: season.textAccent }}
                          >
                            {monthMilestoneEntry.milestone.calendarProjectBadge}
                          </span>
                        </button>
                      ) : (
                        <div className="flex w-full items-center justify-between gap-2">
                          <span className="font-mono text-[10px] text-white/40">
                            No milestone in this month
                          </span>
                          <button
                            type="button"
                            onClick={jumpToNearestMilestone}
                            className="shrink-0 font-mono text-[10px] font-medium transition-colors hover:text-white"
                            style={{ color: season.textAccent }}
                          >
                            Nearest →
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Date Span Pill & Scrubber Bar */}
                <div className="relative z-10 flex flex-wrap items-center gap-4 pt-0.5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeMilestone.id}
                      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
                      className="rounded-full border border-white/[0.1] bg-[#0B1118]/90 px-3.5 py-1.5 font-mono text-[11px] text-white/65"
                    >
                      {activeMilestone.dateRange}
                    </motion.span>
                  </AnimatePresence>

                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] text-white/50">
                      {padTwo(activeIndex + 1)} / {padTwo(total)}
                    </span>
                    <div className="h-1 w-[90px] overflow-hidden rounded-[2px] bg-white/[0.1]">
                      <div
                        className="h-full rounded-[2px] bg-ember-500 shadow-[0_0_10px_rgba(255,106,0,0.5)] transition-[width] duration-300 ease-out"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Preserved Achievement Detail Panels */}
          <div
            className="relative flex flex-col gap-10 py-2 lg:gap-[clamp(40px,7vh,68px)] lg:py-8 lg:pb-20"
            role="list"
          >
            {TIMEMACHINE_MILESTONES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={item.id}
                  ref={(el) => {
                    nodeRefs.current[idx] = el;
                  }}
                  role="listitem"
                  tabIndex={0}
                  onClick={() => focusNode(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      focusNode(idx);
                    }
                  }}
                  aria-label={`${item.year}: ${item.role} at ${item.organization}`}
                  initial={prefersReduced ? false : { opacity: 0.4, y: 14 }}
                  whileInView={{ opacity: isActive ? 1 : 0.45, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.38,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`flex cursor-pointer gap-5 rounded-[20px] border p-5 backdrop-blur-md transition-all duration-300 ease-out sm:gap-6 sm:p-[clamp(24px,3.6vw,38px)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                    isActive
                      ? "border-ember-500/40 bg-[#0B1118]/95 opacity-100 shadow-[0_20px_48px_rgba(0,0,0,0.5),0_0_28px_rgba(255,106,0,0.1)]"
                      : "border-white/[0.06] bg-[#0B1118]/50 opacity-45 hover:border-ember-500/25 hover:opacity-85"
                  } ${
                    !prefersReduced && isActive
                      ? "scale-[1.015]"
                      : !prefersReduced
                      ? "scale-[0.985] hover:scale-100"
                      : ""
                  }`}
                >
                  {/* Glowing Ember Milestone Indicator & Connector Line */}
                  <div className="relative flex shrink-0 flex-col items-center">
                    <span
                      className={`mt-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#060C14] transition-all duration-300 ${
                        isActive
                          ? "scale-[1.3] bg-ember-500 shadow-[0_0_16px_#FF6A00]"
                          : "bg-white/25"
                      }`}
                    />
                    {idx < total - 1 && (
                      <span
                        className="mt-2 w-[2px] flex-1 bg-gradient-to-b from-ember-500/25 via-white/[0.1] to-white/[0.05]"
                        aria-hidden
                      />
                    )}
                  </div>

                  {/* Node Content (preserved verbatim) */}
                  <div className="min-w-0 flex-1">
                    <span className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.06em] text-ember-400">
                      {item.dateRange}
                    </span>
                    <h3 className="m-0 mb-1 text-xl font-bold leading-snug text-white">
                      {item.role}
                    </h3>
                    <p className="m-0 mb-3.5 font-mono text-xs text-white/50">
                      {item.organization} • {item.location}
                    </p>

                    <ul className="m-0 flex list-disc flex-col gap-2 pl-4 marker:text-ember-500/75">
                      {item.points.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="text-[13.5px] leading-[1.6] text-white/70"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>

                    {item.photos && item.photos.length > 0 && (
                      <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-2">
                        {item.photos.map((photo) => (
                          <img
                            key={photo.src}
                            src={asset(photo.src)}
                            alt={photo.alt}
                            loading="lazy"
                            decoding="async"
                            width={960}
                            height={540}
                            className="aspect-video h-auto w-full rounded-[10px] border border-white/[0.08] object-cover transition-transform duration-300 hover:scale-[1.02]"
                          />
                        ))}
                      </div>
                    )}

                    {/* Synchronized Related Certificate Gallery (shared source: certificatesData.ts) */}
                    {(() => {
                      const linked = getLinkedArtworks(item.relatedCertificateIds);
                      if (!linked.length) return null;
                      return (
                        <div className="mt-4 border-t border-white/[0.08] pt-3.5">
                          <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ember-400">
                              <Award className="h-3.5 w-3.5" />
                              Related Certificates ({linked.length})
                            </span>
                            <span className="font-mono text-[10px] text-white/40">
                              Click to inspect
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {linked.map((aw, awIdx) => (
                              <button
                                key={aw.image}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setLightboxState({ items: linked, index: awIdx });
                                }}
                                aria-label={`Preview ${aw.certTitle} — ${aw.label}`}
                                className="group/cert flex w-[132px] flex-col overflow-hidden rounded-lg border border-white/[0.1] bg-[#060C14] p-1 text-left transition-colors hover:border-ember-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 sm:w-[144px]"
                              >
                                <div className="relative flex h-[62px] w-full items-center justify-center overflow-hidden rounded bg-[#0B1118] p-0.5">
                                  <img
                                    src={asset(aw.thumbnail)}
                                    alt={`${aw.certTitle} — ${aw.label}`}
                                    loading="lazy"
                                    decoding="async"
                                    className="max-h-full max-w-full object-contain"
                                  />
                                  <span className="pointer-events-none absolute right-1 top-1 rounded bg-black/75 p-0.5 text-white/80 opacity-0 transition-opacity group-hover/cert:opacity-100">
                                    <Maximize2 className="h-2.5 w-2.5" />
                                  </span>
                                </div>
                                <span className="mt-1 truncate px-0.5 text-[10px] font-semibold text-white/90">
                                  {aw.certTitle}
                                </span>
                                <span className="truncate px-0.5 font-mono text-[9px] text-white/45">
                                  {aw.label}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Timeline Full-Resolution Certificate Lightbox */}
      {lightboxState && (() => {
        const cur = lightboxState.items[lightboxState.index];
        const multi = lightboxState.items.length > 1;
        return createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${cur.certTitle} — ${cur.label}`}
            onClick={() => setLightboxState(null)}
            className="fixed inset-0 z-[1000] flex flex-col bg-[#04070C]/95 p-4 backdrop-blur-xl sm:p-6"
          >
            <div
              className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] pb-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="min-w-0">
                <p className="truncate font-display text-base uppercase text-white sm:text-lg">
                  {cur.certTitle}
                </p>
                <p className="truncate font-mono text-[11px] text-ember-400">
                  {cur.label} · {cur.issuer} · {cur.issueDate}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {multi && (
                  <span className="rounded border border-ember-500/40 bg-ember-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ember-300">
                    {lightboxState.index + 1} / {lightboxState.items.length}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxState(null)}
                  aria-label="Close certificate preview"
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/15 bg-white/[0.06] text-white transition hover:border-ember-500 hover:bg-ember-500 hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              className="relative flex min-h-0 flex-1 items-center justify-center py-4"
              onClick={(e) => e.stopPropagation()}
            >
              {multi && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((s) =>
                      s ? { ...s, index: (s.index - 1 + s.items.length) % s.items.length } : s
                    )
                  }
                  aria-label="Previous certificate"
                  className="absolute left-0 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/75 text-white transition hover:border-ember-500 hover:bg-ember-500 hover:text-black sm:left-2"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <img
                src={asset(cur.image)}
                alt={`${cur.certTitle} — ${cur.label}`}
                className="max-h-[76vh] max-w-[88vw] rounded-lg border border-white/[0.12] bg-[#0B0F16] object-contain shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
              />

              {multi && (
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState((s) =>
                      s ? { ...s, index: (s.index + 1) % s.items.length } : s
                    )
                  }
                  aria-label="Next certificate"
                  className="absolute right-0 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/75 text-white transition hover:border-ember-500 hover:bg-ember-500 hover:text-black sm:right-2"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>,
          document.body
        );
      })()}
    </section>
  );
}
