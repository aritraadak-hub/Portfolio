import { useMemo, useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Section from "./Section";
import {
  ARCADE_PROFILE,
  ARCADE_GAMES,
  CLOUD_SKILL_BADGES,
} from "@/lib/googleArcadeData";
import type { ArcadeGameBadge, ArcadeGameType } from "@/lib/googleArcadeData";
import { useFadeUp, useCounter } from "@/hooks/use-scroll";
import {
  Trophy,
  Gamepad2,
  ExternalLink,
  Search,
  X,
  Calendar,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Award,
  Layers,
  Info,
} from "lucide-react";

const TYPE_STYLES: Record<
  ArcadeGameType,
  { accent: string; softBg: string; border: string; label: string }
> = {
  "Base Camp": {
    accent: "#34A853",
    softBg: "rgba(52, 168, 83, 0.12)",
    border: "rgba(52, 168, 83, 0.35)",
    label: "Base Camp",
  },
  Trail: {
    accent: "#4285F4",
    softBg: "rgba(66, 133, 244, 0.12)",
    border: "rgba(66, 133, 244, 0.35)",
    label: "Trail",
  },
  Voyage: {
    accent: "#38BDF8",
    softBg: "rgba(56, 189, 248, 0.12)",
    border: "rgba(56, 189, 248, 0.35)",
    label: "Voyage",
  },
  Adventure: {
    accent: "#FBBC05",
    softBg: "rgba(251, 188, 5, 0.12)",
    border: "rgba(251, 188, 5, 0.35)",
    label: "Adventure",
  },
  Simulator: {
    accent: "#EA4335",
    softBg: "rgba(234, 67, 53, 0.12)",
    border: "rgba(234, 67, 53, 0.35)",
    label: "Simulator",
  },
  "Re-Trail": {
    accent: "#FF6A00",
    softBg: "rgba(255, 106, 0, 0.14)",
    border: "rgba(255, 106, 0, 0.42)",
    label: "Re-Trail",
  },
  "Special Game": {
    accent: "#F59E0B",
    softBg: "rgba(245, 158, 11, 0.12)",
    border: "rgba(245, 158, 11, 0.38)",
    label: "Special Game",
  },
};

const GAME_FILTERS: ("All" | ArcadeGameType)[] = [
  "All",
  "Base Camp",
  "Trail",
  "Voyage",
  "Adventure",
  "Simulator",
  "Re-Trail",
  "Special Game",
];

const INITIAL_GAMES_COUNT = 6;
const SKILL_PAGE_SIZE = 18;

function AnimatedNumber({ value }: { value: number }) {
  const ref = useCounter(value);
  return <span ref={ref}>0</span>;
}

function GoogleAccentStrip() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden>
      <span className="h-2 w-2 rounded-full bg-[#4285F4]" />
      <span className="h-2 w-2 rounded-full bg-[#EA4335]" />
      <span className="h-2 w-2 rounded-full bg-[#FBBC05]" />
      <span className="h-2 w-2 rounded-full bg-[#34A853]" />
    </div>
  );
}

function GoldLeagueEmblem() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={shouldReduceMotion ? false : { scale: 0.85, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid h-12 w-12 shrink-0 place-items-center"
      aria-hidden
    >
      <div
        className="absolute inset-0 rounded-2xl blur-md opacity-45"
        style={{
          background: "linear-gradient(135deg, #FDE047, #F59E0B 55%, #B45309)",
        }}
      />
      <div
        className="relative grid h-12 w-12 place-items-center rounded-2xl border border-amber-200/60 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_8px_20px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "linear-gradient(145deg, #FFF3B0 0%, #FBBF24 38%, #D97706 78%, #92400E 100%)",
        }}
      >
        <Trophy className="h-6 w-6 text-[#3B1D00] drop-shadow-[0_1px_0_rgba(255,255,255,0.4)]" />
      </div>
    </motion.div>
  );
}

function BadgeArt({
  src,
  alt,
  className = "h-16 w-16",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <div
        className={`${className} grid place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ember-400`}
      >
        <Award className="h-7 w-7" aria-hidden />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setErrored(true)}
      className={`${className} object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.5)]`}
    />
  );
}

export default function GoogleDeveloperJourney() {
  const ref = useRef<HTMLDivElement>(null);
  useFadeUp(ref);
  const shouldReduceMotion = useReducedMotion();

  const [gameFilter, setGameFilter] = useState<"All" | ArcadeGameType>("All");
  const [showAllGames, setShowAllGames] = useState(false);
  const [selectedGame, setSelectedGame] = useState<ArcadeGameBadge | null>(null);

  // Separate collapsible non-Arcade Cloud Skill Badges collection
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [skillSearch, setSkillSearch] = useState("");
  const [skillCategory, setSkillCategory] = useState("All");
  const [visibleSkills, setVisibleSkills] = useState(SKILL_PAGE_SIZE);

  // Support #google-arcade hash scrolling directly
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#google-arcade") {
        document.getElementById("google-journey")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  // Scroll lock & Escape for game detail modal
  useEffect(() => {
    if (!selectedGame) return;
    const prevBody = document.body.style.overflow;
    const prevHtml = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    window.__lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedGame(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevBody;
      document.documentElement.style.overflow = prevHtml;
      window.__lenis?.start();
    };
  }, [selectedGame]);

  const filteredGames = useMemo(
    () =>
      ARCADE_GAMES.filter(
        (g) => gameFilter === "All" || g.gameType === gameFilter
      ),
    [gameFilter]
  );

  const displayedGames =
    showAllGames || gameFilter !== "All"
      ? filteredGames
      : filteredGames.slice(0, INITIAL_GAMES_COUNT);

  const hasHiddenGames =
    gameFilter === "All" && filteredGames.length > INITIAL_GAMES_COUNT;

  const skillCategories = useMemo(() => {
    const set = new Set(CLOUD_SKILL_BADGES.map((b) => b.category));
    return ["All", ...Array.from(set).sort()];
  }, []);

  const filteredSkills = useMemo(() => {
    const q = skillSearch.trim().toLowerCase();
    return CLOUD_SKILL_BADGES.filter((b) => {
      const catOk = skillCategory === "All" || b.category === skillCategory;
      const qOk =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [skillSearch, skillCategory]);

  const shownSkills = filteredSkills.slice(0, visibleSkills);

  return (
    <Section id="google-journey" word="ARCADE">
      {/* Anchor compatibility for #google-arcade links */}
      <div id="google-arcade" className="sr-only" aria-hidden="true" />

      <div ref={ref} className="relative z-10 space-y-6">
        {/* ============================================================
            1. TOP AREA — Compact Google Arcade Dashboard
            ============================================================ */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div data-reveal className="flex items-center gap-2.5">
              <GoogleAccentStrip />
              <span className="font-condensed text-[11px] font-semibold uppercase tracking-[0.26em] text-ember-400">
                Google Cloud Arcade
              </span>
            </div>
            <h2
              data-reveal
              className="mt-2 font-display text-huge uppercase leading-[1.02] text-white"
            >
              Google Arcade{" "}
              <span className="text-ember-500 text-glow">Journey</span>
            </h2>
            <p
              data-reveal
              className="mt-2 max-w-2xl text-xs sm:text-sm text-white/60"
            >
              Verified Arcade game badges separated cleanly from regular Google
              Cloud skill badges on Google Skills.
            </p>
          </div>

          <a
            data-reveal
            href={ARCADE_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ember inline-flex shrink-0 self-start sm:self-auto items-center gap-2 px-4 py-2 text-xs font-semibold"
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>View Google Skills Profile</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Summary Dashboard Strip */}
        <div
          data-reveal
          className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Current League with Metallic Gold Emblem */}
          <div className="relative flex items-center gap-3.5 overflow-hidden rounded-2xl border border-amber-400/30 bg-[#0B1118]/92 p-4 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/75 to-transparent"
              aria-hidden
            />
            <GoldLeagueEmblem />
            <div className="min-w-0">
              <p className="font-condensed text-[10px] uppercase tracking-[0.22em] text-amber-300/85">
                Current League
              </p>
              <p className="mt-0.5 truncate font-display text-xl uppercase leading-none text-amber-300">
                {ARCADE_PROFILE.league}
              </p>
              <p className="mt-1 font-mono text-[10px] text-white/45">
                Google Skills Standing
              </p>
            </div>
          </div>

          {/* Total Profile Points */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1118]/92 p-4">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4285F4]/60 to-transparent"
              aria-hidden
            />
            <p className="font-condensed text-[10px] uppercase tracking-[0.22em] text-white/55">
              Total Profile Points
            </p>
            <p className="mt-1 font-display text-2xl sm:text-3xl leading-none text-white">
              <AnimatedNumber value={ARCADE_PROFILE.totalPoints} />
            </p>
            <p className="mt-1 font-mono text-[10px] text-white/45">
              All profile activity (not Arcade-only)
            </p>
          </div>

          {/* Verified Arcade Games */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-ember-500/25 bg-[#0B1118]/92 p-4">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/75 to-transparent"
              aria-hidden
            />
            <p className="font-condensed text-[10px] uppercase tracking-[0.22em] text-ember-400">
              Verified Arcade Games
            </p>
            <p className="mt-1 font-display text-2xl sm:text-3xl leading-none text-ember-500">
              <AnimatedNumber value={ARCADE_PROFILE.arcadeGameCount} />
            </p>
            <p className="mt-1 font-mono text-[10px] text-white/45">
              11 titled + Spans &amp; Plans + Safe Spaces
            </p>
          </div>

          {/* Non-Arcade Cloud Skill Badges */}
          <div className="relative flex flex-col justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1118]/92 p-4">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#34A853]/65 to-transparent"
              aria-hidden
            />
            <p className="font-condensed text-[10px] uppercase tracking-[0.22em] text-white/55">
              Cloud Skill Badges
            </p>
            <p className="mt-1 font-display text-2xl sm:text-3xl leading-none text-white">
              <AnimatedNumber value={ARCADE_PROFILE.skillBadgeCount} />
            </p>
            <p className="mt-1 font-mono text-[10px] text-white/45">
              Tracked separately below ({ARCADE_PROFILE.totalProfileBadges} total)
            </p>
          </div>
        </div>

        {/* Profile Source & Ownership Transparency Note */}
        <div
          data-reveal
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#070C14]/80 px-4 py-2 text-[11px] text-white/55"
        >
          <span className="flex items-center gap-2">
            <Info className="h-3.5 w-3.5 shrink-0 text-amber-400" />
            <span>
              Public profile source:{" "}
              <strong className="text-white/80">
                {ARCADE_PROFILE.profileOwner}
              </strong>{" "}
              · Verified {ARCADE_PROFILE.verifiedDate}
            </span>
          </span>
          <span className="font-mono text-[10px] text-white/40">
            Arcade badges &amp; skill badges strictly separated
          </span>
        </div>

        {/* ============================================================
            2. MAIN AREA — Interactive Collectible Arcade Game Gallery
            ============================================================ */}
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-ember-500" aria-hidden />
              <h3 className="font-condensed text-sm font-semibold uppercase tracking-[0.22em] text-white">
                Arcade Game Collection
              </h3>
            </div>

            {/* Smooth Type Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-white/[0.08] bg-[#070C14]/85 p-1"
              role="group"
              aria-label="Filter Arcade games by type"
            >
              {GAME_FILTERS.map((type) => {
                const count =
                  type === "All"
                    ? ARCADE_GAMES.length
                    : ARCADE_GAMES.filter((g) => g.gameType === type).length;
                if (type !== "All" && count === 0) return null;
                const isActive = gameFilter === type;
                const style =
                  type === "All" ? null : TYPE_STYLES[type];
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setGameFilter(type)}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 ${
                      isActive
                        ? "font-semibold text-[#120800]"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="arcadeGameFilterPill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full"
                        style={{
                          background: style
                            ? style.accent
                            : "linear-gradient(135deg, #FF6A00, #FF8A00)",
                        }}
                        aria-hidden
                      />
                    )}
                    <span className="relative z-10">{type}</span>
                    <span
                      className={`relative z-10 font-mono text-[9.5px] ${
                        isActive ? "text-[#120800]/80 font-bold" : "text-white/40"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collectible Badge Cards Grid */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {displayedGames.map((game, idx) => {
                const st = TYPE_STYLES[game.gameType];
                return (
                  <motion.article
                    layout
                    key={game.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{
                      duration: 0.34,
                      delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.24),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setSelectedGame(game)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedGame(game);
                      }
                    }}
                    aria-label={`View achievement details for ${game.title}`}
                    className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1118]/94 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#10161E] hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
                    style={{
                      boxShadow: "0 10px 28px rgba(0,0,0,0.4)",
                    }}
                  >
                    {/* Type-specific top illuminated hairline */}
                    <span
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${st.accent}, transparent)`,
                      }}
                      aria-hidden
                    />

                    {/* Subtle radial ambient highlight */}
                    <span
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-35"
                      style={{ background: st.accent }}
                      aria-hidden
                    />

                    <div className="relative flex items-start gap-3.5">
                      {/* Collectible Badge Pedestal */}
                      <div
                        className="relative grid h-16 w-16 shrink-0 place-items-center rounded-xl border bg-[#060C14]/90 p-1.5 transition-transform duration-300 group-hover:scale-105"
                        style={{
                          borderColor: st.border,
                          boxShadow: `inset 0 0 18px ${st.softBg}`,
                        }}
                      >
                        <BadgeArt
                          src={game.imageUrl}
                          alt={game.title}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span
                          className="inline-flex items-center rounded-full border px-2 py-0.5 font-condensed text-[9.5px] font-semibold uppercase tracking-[0.16em]"
                          style={{
                            color: st.accent,
                            backgroundColor: st.softBg,
                            borderColor: st.border,
                          }}
                        >
                          {st.label}
                        </span>

                        <h4 className="mt-1.5 font-display text-base uppercase leading-tight tracking-wide text-[#F5F5F5] line-clamp-2 group-hover:text-white">
                          {game.title}
                        </h4>

                        <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-white/45">
                          <Calendar className="h-2.5 w-2.5 shrink-0" aria-hidden />
                          <span className="truncate">{game.earnedDate}</span>
                        </p>
                      </div>
                    </div>

                    {/* Footer Action Row */}
                    <div className="relative mt-4 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                      <span
                        className="inline-flex items-center gap-1 font-condensed text-[11px] font-semibold uppercase tracking-[0.14em] transition-transform duration-300 group-hover:translate-x-0.5"
                        style={{ color: st.accent }}
                      >
                        <span>View achievement</span>
                        <ArrowRight className="h-3 w-3" />
                      </span>
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-white/30 transition-colors group-hover:text-emerald-400"
                        aria-hidden
                      />
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Expand / Collapse All Games */}
          {hasHiddenGames && (
            <div className="flex justify-center pt-1">
              <button
                type="button"
                onClick={() => setShowAllGames((v) => !v)}
                className="inline-flex items-center gap-2 rounded-full border border-ember-500/40 bg-ember-500/10 px-5 py-2 font-condensed text-xs font-semibold uppercase tracking-[0.18em] text-ember-400 transition-all hover:bg-ember-500 hover:text-[#120800]"
              >
                <span>
                  {showAllGames
                    ? "Show fewer games"
                    : `View all ${filteredGames.length} games`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    showAllGames ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}
        </div>

        {/* ============================================================
            3. SEPARATE COLLAPSIBLE SECTION — Non-Arcade Cloud Skill Badges
            ============================================================ */}
        <div className="rounded-2xl border border-white/[0.08] bg-[#0B1118]/80 overflow-hidden">
          <button
            type="button"
            onClick={() => setSkillsOpen((v) => !v)}
            aria-expanded={skillsOpen}
            className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/[0.02]"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-[#060C14] text-[#34A853]">
                <Layers className="h-4 w-4" aria-hidden />
              </span>
              <div className="min-w-0">
                <p className="font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-white">
                  Cloud Skill Badges ({CLOUD_SKILL_BADGES.length})
                </p>
                <p className="truncate text-[11px] text-white/50">
                  Separate non-Arcade Google Cloud skill badges · Click to{" "}
                  {skillsOpen ? "collapse" : "browse & filter"}
                </p>
              </div>
            </div>

            <ChevronDown
              className={`h-5 w-5 shrink-0 text-white/55 transition-transform duration-300 ${
                skillsOpen ? "rotate-180 text-ember-400" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {skillsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-white/[0.07]"
              >
                <div className="space-y-4 p-4 sm:p-5">
                  {/* Search & Category Controls */}
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative w-full sm:w-72">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/40" />
                      <input
                        type="text"
                        value={skillSearch}
                        onChange={(e) => {
                          setSkillSearch(e.target.value);
                          setVisibleSkills(SKILL_PAGE_SIZE);
                        }}
                        placeholder={`Search ${CLOUD_SKILL_BADGES.length} skill badges...`}
                        aria-label="Search Cloud skill badges"
                        className="w-full rounded-full border border-white/12 bg-[#060C14] py-1.5 pl-9 pr-8 text-xs text-white placeholder-white/40 outline-none focus:border-ember-500/60"
                      />
                      {skillSearch && (
                        <button
                          type="button"
                          onClick={() => setSkillSearch("")}
                          aria-label="Clear skill badge search"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {skillCategories.map((cat) => {
                        const active = skillCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setSkillCategory(cat);
                              setVisibleSkills(SKILL_PAGE_SIZE);
                            }}
                            className={`rounded-full border px-2.5 py-1 text-[10.5px] transition-colors ${
                              active
                                ? "border-ember-500 bg-ember-500 font-semibold text-[#120800]"
                                : "border-white/10 bg-[#060C14] text-white/60 hover:border-white/25 hover:text-white"
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Compact Skill Badge Tiles */}
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {shownSkills.map((badge) => (
                      <a
                        key={badge.id}
                        href={badge.badgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#060C14]/85 p-3 transition-colors hover:border-ember-500/45 hover:bg-[#0D141D]"
                      >
                        <BadgeArt
                          src={badge.imageUrl}
                          alt={badge.title}
                          className="h-10 w-10 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-xs font-medium text-white/90 group-hover:text-white">
                            {badge.title}
                          </p>
                          <p className="mt-0.5 truncate font-mono text-[10px] text-white/45">
                            {badge.category} · {badge.earnedDate.replace(/\s+EDT$/, "")}
                          </p>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-white/25 group-hover:text-ember-400" />
                      </a>
                    ))}
                  </div>

                  {filteredSkills.length === 0 && (
                    <p className="py-6 text-center text-xs text-white/50">
                      No Cloud skill badges match &ldquo;{skillSearch}&rdquo;.
                    </p>
                  )}

                  {visibleSkills < filteredSkills.length && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setVisibleSkills((v) => v + SKILL_PAGE_SIZE)}
                        className="rounded-full border border-white/15 bg-white/[0.03] px-5 py-1.5 font-condensed text-xs uppercase tracking-[0.16em] text-white/80 hover:border-ember-500 hover:text-ember-400"
                      >
                        Load more (+
                        {Math.min(
                          SKILL_PAGE_SIZE,
                          filteredSkills.length - visibleSkills
                        )}
                        )
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ============================================================
          Compact Arcade Achievement Detail Modal
          ============================================================ */}
      {selectedGame &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[110] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="arcade-detail-title"
          >
            <div
              className="absolute inset-0 bg-[#03060B]/90 backdrop-blur-lg"
              onClick={() => setSelectedGame(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#090F17] p-6 shadow-[0_28px_72px_rgba(0,0,0,0.85)]"
            >
              <span
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background: `linear-gradient(90deg, transparent, ${
                    TYPE_STYLES[selectedGame.gameType].accent
                  }, transparent)`,
                }}
                aria-hidden
              />

              <button
                type="button"
                onClick={() => setSelectedGame(null)}
                aria-label="Close achievement details"
                className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white/75 hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div
                  className="grid h-24 w-24 place-items-center rounded-2xl border bg-[#050A12] p-2.5"
                  style={{
                    borderColor: TYPE_STYLES[selectedGame.gameType].border,
                    boxShadow: `0 0 32px ${TYPE_STYLES[selectedGame.gameType].softBg}`,
                  }}
                >
                  <BadgeArt
                    src={selectedGame.imageUrl}
                    alt={selectedGame.title}
                    className="h-full w-full"
                  />
                </div>

                <span
                  className="mt-4 inline-flex rounded-full border px-3 py-0.5 font-condensed text-[10px] font-semibold uppercase tracking-[0.18em]"
                  style={{
                    color: TYPE_STYLES[selectedGame.gameType].accent,
                    backgroundColor: TYPE_STYLES[selectedGame.gameType].softBg,
                    borderColor: TYPE_STYLES[selectedGame.gameType].border,
                  }}
                >
                  {selectedGame.gameType}
                </span>

                <h3
                  id="arcade-detail-title"
                  className="mt-2.5 font-display text-xl sm:text-2xl uppercase leading-tight text-white"
                >
                  {selectedGame.title}
                </h3>

                <p className="mt-1.5 flex items-center gap-1.5 font-mono text-xs text-white/55">
                  <Calendar className="h-3.5 w-3.5 text-ember-400" aria-hidden />
                  <span>Earned {selectedGame.earnedDate}</span>
                </p>

                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#B2BAC5]">
                  {selectedGame.description}
                </p>

                <p className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[11px] text-white/55">
                  {selectedGame.verificationNote}
                </p>

                <a
                  href={selectedGame.badgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ember mt-5 inline-flex w-full items-center justify-center gap-2 px-5 py-2.5 text-xs font-semibold"
                >
                  <span>Open Official Badge</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>,
          document.body
        )}
    </Section>
  );
}
