import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Globe, Home, Info, Pin, X } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { asset } from "@/lib/data";

interface DressSparkle {
  x: number;
  y: number;
  size: number;
  delay: string;
  duration: string;
  driftX: number;
  driftY: number;
  star?: boolean;
}

interface TeamMember {
  id: string;
  index: string;
  name: string;
  role: string;
  description: string;
  linkedin: string;
  github: string;
  portfolio?: string;
  /** Inspected exact polygon points (0–100 coordinate space of 4-loops-cutout.png). */
  svgPoints: string;
  /** Dress-only region polygon (y >= 42%) so sparkles strictly scatter off suit/shoulders, never faces. */
  dressPoints: string;
  /** Horizontal focus center (%) for glow, connector & HUD anchoring. */
  centerX: number;
  /** Horizontal hotspot bounds (%). */
  hotspotX: [number, number];
  /** Hand-placed subtle sparkle points along each member's shoulders/lapels/jacket edges. */
  sparkles: DressSparkle[];
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "aritra-pal",
    index: "01",
    name: "Aritra Pal",
    role: "Presentation & Showcase Lead",
    description:
      "Handles presentation design, project storytelling, and visual demonstrations to communicate ideas effectively.",
    linkedin: "https://www.linkedin.com/in/aritra-pal-a30b9b369/",
    github: "https://github.com/aritrapal888",
    portfolio: "https://aritra-portfolio.vercel.app/",
    svgPoints:
      "0,0 27.8,0 27.8,22 26.2,30 24.5,35 21.5,39 19.3,46 24.5,51 28.5,62 31.0,76 32.8,100 0,100",
    dressPoints: "0,42 19.3,46 24.5,51 28.5,62 31.0,76 32.8,100 0,100",
    centerX: 15,
    hotspotX: [0, 27.5],
    sparkles: [
      { x: 5, y: 45, size: 4, delay: "0s", duration: "2.6s", driftX: -12, driftY: -18, star: true },
      { x: 9, y: 43, size: 2.5, delay: "0.4s", duration: "2.1s", driftX: -8, driftY: -22 },
      { x: 18, y: 47, size: 3.5, delay: "0.2s", duration: "2.4s", driftX: 12, driftY: -16, star: true },
      { x: 22, y: 52, size: 2.5, delay: "0.7s", duration: "2.8s", driftX: 16, driftY: -14 },
      { x: 3, y: 56, size: 3, delay: "0.5s", duration: "2.5s", driftX: -14, driftY: -12 },
      { x: 13, y: 54, size: 2, delay: "0.9s", duration: "2.2s", driftX: 6, driftY: -20 },
      { x: 25, y: 60, size: 3.5, delay: "1.1s", duration: "2.7s", driftX: 14, driftY: -16, star: true },
      { x: 8, y: 66, size: 2.5, delay: "0.3s", duration: "2.3s", driftX: -10, driftY: -14 },
      { x: 20, y: 68, size: 2, delay: "1.3s", duration: "2.6s", driftX: 10, driftY: -18 },
      { x: 28, y: 72, size: 3, delay: "0.6s", duration: "2.4s", driftX: 12, driftY: -12 },
    ],
  },
  {
    id: "ayan-kumar-mondal",
    index: "02",
    name: "Ayan Kumar Mondal",
    role: "Lead Developer",
    description:
      "Leads the technical development, coding, and implementation of project functionalities.",
    linkedin: "https://www.linkedin.com/in/ayankumarmondal/",
    github: "https://github.com/ayankrmondal2003-rgb",
    portfolio: "https://www.ayanmondal.in/",
    svgPoints:
      "27.8,0 45.8,0 45.8,46.5 42.0,48.0 38.0,50.0 36.8,60 35.5,76 34.4,100 32.8,100 31.0,76 28.5,62 24.5,51 19.3,46 21.5,39 24.5,35 26.2,30 27.8,22",
    dressPoints:
      "19.3,46 24.5,51 28.5,62 31.0,76 32.8,100 34.4,100 35.5,76 36.8,60 38.0,50 42.0,48 45.8,46.5 45.8,42 26,42",
    centerX: 36,
    hotspotX: [27.5, 45.5],
    sparkles: [
      { x: 25, y: 45, size: 3.5, delay: "0s", duration: "2.5s", driftX: -12, driftY: -16, star: true },
      { x: 29, y: 44, size: 2.5, delay: "0.3s", duration: "2.2s", driftX: -8, driftY: -20 },
      { x: 41, y: 45, size: 3.5, delay: "0.2s", duration: "2.4s", driftX: 12, driftY: -18, star: true },
      { x: 44, y: 47, size: 2.5, delay: "0.6s", duration: "2.6s", driftX: 14, driftY: -14 },
      { x: 27, y: 53, size: 2.5, delay: "0.8s", duration: "2.3s", driftX: -10, driftY: -16 },
      { x: 33, y: 56, size: 3, delay: "0.5s", duration: "2.7s", driftX: -6, driftY: -20, star: true },
      { x: 37, y: 52, size: 2, delay: "1.0s", duration: "2.2s", driftX: 8, driftY: -18 },
      { x: 31, y: 66, size: 3, delay: "0.4s", duration: "2.5s", driftX: -10, driftY: -14 },
      { x: 35, y: 68, size: 2, delay: "1.2s", duration: "2.4s", driftX: 8, driftY: -15 },
    ],
  },
  {
    id: "arpan-biswas",
    index: "03",
    name: "Arpan Biswas",
    role: "Team Lead & Developer",
    description:
      "Leads ideation, product strategy, UI/UX design, and development. Also oversees project pitching and stage presentations.",
    linkedin: "https://www.linkedin.com/in/arpan-biswas-1576a7387/",
    github: "https://github.com/arpbiswas04-coder",
    portfolio: "https://arpan.runs-on.dev/",
    svgPoints:
      "45.8,0 71.0,0 71.0,42.5 74.5,43.2 79.5,45.8 84.5,50.5 86.8,62 88.8,80 90.2,100 34.4,100 35.5,76 36.8,60 38.0,50.0 42.0,48.0 45.8,46.5",
    dressPoints:
      "45.8,42 71.0,42.5 74.5,43.2 79.5,45.8 84.5,50.5 86.8,62 88.8,80 90.2,100 34.4,100 35.5,76 36.8,60 38.0,50 42.0,48 45.8,46.5",
    centerX: 58,
    hotspotX: [45.5, 72.5],
    sparkles: [
      { x: 42, y: 49, size: 4, delay: "0s", duration: "2.5s", driftX: -14, driftY: -18, star: true },
      { x: 48, y: 46, size: 2.5, delay: "0.3s", duration: "2.2s", driftX: -8, driftY: -22 },
      { x: 70, y: 44, size: 4, delay: "0.2s", duration: "2.6s", driftX: 12, driftY: -18, star: true },
      { x: 76, y: 47, size: 3, delay: "0.6s", duration: "2.4s", driftX: 14, driftY: -14 },
      { x: 82, y: 51, size: 3.5, delay: "0.9s", duration: "2.7s", driftX: 16, driftY: -14, star: true },
      { x: 38, y: 58, size: 3, delay: "0.5s", duration: "2.5s", driftX: -12, driftY: -16 },
      { x: 52, y: 55, size: 2.5, delay: "1.1s", duration: "2.3s", driftX: -6, driftY: -20 },
      { x: 66, y: 56, size: 2.5, delay: "0.4s", duration: "2.4s", driftX: 8, driftY: -20 },
      { x: 84, y: 61, size: 3, delay: "0.7s", duration: "2.6s", driftX: 14, driftY: -14 },
      { x: 37, y: 70, size: 2.5, delay: "1.3s", duration: "2.4s", driftX: -12, driftY: -14 },
      { x: 86, y: 72, size: 3, delay: "0.8s", duration: "2.5s", driftX: 12, driftY: -14, star: true },
      { x: 62, y: 68, size: 2, delay: "1.0s", duration: "2.2s", driftX: 6, driftY: -16 },
    ],
  },
  {
    id: "aritra-adak",
    index: "04",
    name: "Aritra Adak",
    role: "Innovation & Solution Lead",
    description:
      "Focuses on idea generation, technical decisions, solution design and hands-on development.",
    linkedin: "https://www.linkedin.com/in/aritra-adak-941408395/",
    github: "https://github.com/aritraadak-hub",
    svgPoints:
      "71.0,0 100,0 100,100 90.2,100 88.8,80 86.8,62 84.5,50.5 79.5,45.8 74.5,43.2 71.0,42.5",
    dressPoints:
      "71.0,42.5 74.5,43.2 79.5,45.8 84.5,50.5 86.8,62 88.8,80 90.2,100 100,100 100,42",
    centerX: 84,
    hotspotX: [72.5, 100],
    sparkles: [
      { x: 75, y: 44, size: 3.5, delay: "0s", duration: "2.5s", driftX: -10, driftY: -18, star: true },
      { x: 82, y: 45, size: 2.5, delay: "0.4s", duration: "2.2s", driftX: -4, driftY: -22 },
      { x: 92, y: 45, size: 4, delay: "0.2s", duration: "2.6s", driftX: 14, driftY: -16, star: true },
      { x: 96, y: 50, size: 2.5, delay: "0.7s", duration: "2.3s", driftX: 12, driftY: -14 },
      { x: 88, y: 54, size: 3, delay: "0.5s", duration: "2.7s", driftX: 8, driftY: -20 },
      { x: 95, y: 60, size: 3.5, delay: "0.9s", duration: "2.5s", driftX: 14, driftY: -16, star: true },
      { x: 89, y: 66, size: 2.5, delay: "0.3s", duration: "2.4s", driftX: 6, driftY: -18 },
      { x: 93, y: 73, size: 2.5, delay: "1.1s", duration: "2.6s", driftX: 10, driftY: -14 },
    ],
  },
];

const DATA_STREAMS = [
  { left: "5%", delay: "0s", duration: "16s", text: "01·4LOOPS·AI·01" },
  { left: "16%", delay: "-5s", duration: "20s", text: "BUILD·SHIP·10" },
  { left: "30%", delay: "-9s", duration: "18s", text: "1011·CORE·DEV" },
  { left: "48%", delay: "-2s", duration: "22s", text: "LOOP·04·SYNC" },
  { left: "66%", delay: "-11s", duration: "17s", text: "0101·NEXT·GEN" },
  { left: "81%", delay: "-6s", duration: "19s", text: "TEAM·4·LOOPS" },
  { left: "94%", delay: "-13s", duration: "21s", text: "CODE·ML·WEB" },
];

type FourLoopsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

function HudProfilePanel({
  member,
  pinned,
  prefersReduced,
  onClose,
}: {
  member: TeamMember;
  pinned: boolean;
  prefersReduced: boolean;
  onClose: () => void;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-ember-500/60 bg-[#060C14]/92 p-4 sm:p-5 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.88),0_0_36px_rgba(255,106,0,0.2)]">
      {/* Angular glowing HUD corner brackets */}
      <span className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-ember-400" aria-hidden />
      <span className="pointer-events-none absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-ember-400" aria-hidden />
      <span className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-ember-400" aria-hidden />
      <span className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-ember-400" aria-hidden />

      {/* Subtle circuit-board line decoration */}
      <svg
        viewBox="0 0 240 60"
        className="pointer-events-none absolute right-0 top-0 h-14 w-44 opacity-[0.14]"
        aria-hidden
      >
        <path
          d="M240 12 H188 L172 28 H132"
          fill="none"
          stroke="#FF6A00"
          strokeWidth="1.2"
        />
        <circle cx="132" cy="28" r="2.5" fill="#FF8A00" />
        <path
          d="M240 24 H204 L192 36 H162"
          fill="none"
          stroke="#FBBF24"
          strokeWidth="0.9"
        />
        <circle cx="162" cy="36" r="2" fill="#FBBF24" />
      </svg>

      {/* Animated scanning line */}
      {!prefersReduced && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-ember-400/75 to-transparent"
          style={{ animation: "hudScanLine 3.2s linear infinite" }}
        />
      )}

      {/* Top HUD Metadata Row */}
      <div className="relative flex items-center justify-between gap-2 border-b border-ember-500/20 pb-2">
        <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-ember-400">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-ember-500 shadow-[0_0_8px_#FF6A00]" />
          <span>NODE // {member.index}</span>
          {pinned && (
            <span className="inline-flex items-center gap-1 rounded border border-ember-500/40 bg-ember-500/15 px-1.5 py-0.2 text-[8.5px] text-amber-300">
              <Pin className="h-2.5 w-2.5" /> PINNED
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={`Close ${member.name} profile`}
          className="grid h-6 w-6 place-items-center rounded border border-white/15 bg-white/[0.04] text-white/70 transition hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Name, Role, Description */}
      <div className="relative mt-3 text-left">
        <h3 className="font-display text-2xl uppercase leading-none tracking-wide text-white sm:text-[1.75rem]">
          {member.name}
        </h3>
        <p className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ember-400">
          {member.role}
        </p>
        <p className="mt-2.5 text-xs leading-relaxed text-white/75 sm:text-[13px]">
          {member.description}
        </p>
      </div>

      {/* External Links */}
      <div className="relative mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3">
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:border-ember-500/70 hover:bg-ember-500/15 hover:text-ember-300"
        >
          <FaLinkedinIn className="h-3 w-3 text-ember-400" aria-hidden />
          <span>LinkedIn</span>
        </a>

        <a
          href={member.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition hover:border-ember-500/70 hover:bg-ember-500/15 hover:text-ember-300"
        >
          <FaGithub className="h-3 w-3 text-ember-400" aria-hidden />
          <span>GitHub</span>
        </a>

        {member.portfolio && (
          <a
            href={member.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-ember-500/50 bg-ember-500/15 px-3 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.14em] text-ember-300 transition hover:bg-ember-500 hover:text-[#120800]"
          >
            <Globe className="h-3 w-3" aria-hidden />
            <span>Portfolio</span>
          </a>
        )}
      </div>
    </div>
  );
}

export default function FourLoopsModal({ isOpen, onClose }: FourLoopsModalProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [infoOpen, setInfoOpen] = useState(false);

  const homeBtnRef = useRef<HTMLButtonElement>(null);
  const hoverExitTimerRef = useRef<number | null>(null);
  const pinnedIdRef = useRef<string | null>(null);
  const infoOpenRef = useRef(false);

  useEffect(() => {
    pinnedIdRef.current = pinnedId;
  }, [pinnedId]);

  useEffect(() => {
    infoOpenRef.current = infoOpen;
  }, [infoOpen]);

  const clearHoverTimer = () => {
    if (hoverExitTimerRef.current !== null) {
      window.clearTimeout(hoverExitTimerRef.current);
      hoverExitTimerRef.current = null;
    }
  };

  const enterMember = (id: string) => {
    clearHoverTimer();
    setHoveredId(id);
  };

  const scheduleLeave = () => {
    clearHoverTimer();
    hoverExitTimerRef.current = window.setTimeout(() => {
      setHoveredId(null);
    }, 140);
  };

  // Active member: pinned takes precedence while hovering another switches smoothly when not pinned
  const activeId = hoveredId ?? pinnedId;
  const activeMember = useMemo(
    () => TEAM_MEMBERS.find((m) => m.id === activeId) ?? null,
    [activeId]
  );

  // Lock body scroll & reset only when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setHoveredId(null);
    setPinnedId(null);
    setInfoOpen(false);
    const focusTimer = window.setTimeout(() => homeBtnRef.current?.focus(), 60);
    return () => {
      clearHoverTimer();
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (infoOpenRef.current) setInfoOpen(false);
        else if (pinnedIdRef.current) {
          setPinnedId(null);
          setHoveredId(null);
        } else onClose();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        setPinnedId((cur) => {
          const idx = TEAM_MEMBERS.findIndex((m) => m.id === cur);
          return TEAM_MEMBERS[(idx + 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length].id;
        });
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setPinnedId((cur) => {
          const idx = TEAM_MEMBERS.findIndex((m) => m.id === cur);
          return idx === -1
            ? TEAM_MEMBERS[TEAM_MEMBERS.length - 1].id
            : TEAM_MEMBERS[(idx - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length].id;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const panelLeftPct = activeMember
    ? Math.min(78, Math.max(22, activeMember.centerX))
    : 50;

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="4 LOOPS Team Showcase"
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0.01 : 0.25 }}
      onClick={() => {
        if (pinnedId) {
          setPinnedId(null);
          setHoveredId(null);
        }
      }}
      className="fixed inset-0 z-[1000] flex flex-col overflow-hidden bg-[#03060C]"
    >
      {/* Keyframes local to the 4 LOOPS showcase */}
      {!prefersReduced && (
        <style>{`
          @keyframes hudScanLine {
            0% { transform: translateY(0); opacity: 0; }
            15% { opacity: 0.9; }
            85% { opacity: 0.65; }
            100% { transform: translateY(230px); opacity: 0; }
          }
          @keyframes suitSparkleRise {
            0% { transform: translate(0, 0) scale(0.4); opacity: 0; }
            22% { opacity: 1; }
            75% { opacity: 0.7; }
            100% { transform: translate(var(--dx), var(--dy)) scale(1.1); opacity: 0; }
          }
          @keyframes dataStreamDrift {
            0% { transform: translateY(-20%); opacity: 0; }
            20% { opacity: 0.2; }
            80% { opacity: 0.14; }
            100% { transform: translateY(115%); opacity: 0; }
          }
        `}</style>
      )}

      {/* Innovative Cinematic Background Layer */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
        {/* Subtle technical grid */}
        <div
          className="absolute inset-0 opacity-[0.42]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,106,0,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,106,0,0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 85% 75% at 50% 42%, #000 30%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 75% at 50% 42%, #000 30%, transparent 100%)",
          }}
        />

        {/* Faint flowing orange data streams */}
        {DATA_STREAMS.map((s, idx) => (
          <div
            key={idx}
            className="absolute top-0 select-none font-mono text-[10px] leading-[2] tracking-[0.26em] text-ember-400/20"
            style={{
              left: s.left,
              writingMode: "vertical-rl",
              animation: prefersReduced
                ? "none"
                : `dataStreamDrift ${s.duration} linear ${s.delay} infinite`,
            }}
          >
            {`${s.text} · ${s.text}`}
          </div>
        ))}

        {/* Dynamic radial spotlight tracking active member */}
        <div
          className="absolute inset-0 transition-[background] duration-500 ease-out"
          style={{
            background: activeMember
              ? `radial-gradient(ellipse 42% 62% at ${activeMember.centerX}% 42%, rgba(255,106,0,0.22), rgba(255,138,0,0.06) 45%, transparent 72%)`
              : "radial-gradient(ellipse 58% 58% at 50% 44%, rgba(255,106,0,0.14), transparent 72%)",
          }}
        />

        {/* Subtle corner circuit accents */}
        <svg viewBox="0 0 320 140" className="absolute left-0 top-0 h-32 w-64 opacity-[0.14]">
          <path d="M0 36 H94 L124 66 H210" fill="none" stroke="#FF6A00" strokeWidth="1" />
          <circle cx="210" cy="66" r="3" fill="#FF6A00" />
          <path d="M0 64 H64 L88 88 H160" fill="none" stroke="#FF8A00" strokeWidth="0.8" />
          <circle cx="160" cy="88" r="2.5" fill="#FF8A00" />
        </svg>
        <svg viewBox="0 0 320 140" className="absolute right-0 top-0 h-32 w-64 -scale-x-100 opacity-[0.14]">
          <path d="M0 36 H94 L124 66 H210" fill="none" stroke="#FF6A00" strokeWidth="1" />
          <circle cx="210" cy="66" r="3" fill="#FF6A00" />
          <path d="M0 64 H64 L88 88 H160" fill="none" stroke="#FF8A00" strokeWidth="0.8" />
          <circle cx="160" cy="88" r="2.5" fill="#FF8A00" />
        </svg>
      </div>

      {/* Global SVG Feathered Masks (mounted for BOTH desktop & mobile so mask lookup always succeeds) */}
      <svg className="pointer-events-none fixed h-0 w-0 overflow-hidden" aria-hidden>
        <defs>
          <filter id="featheredMaskBlur" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="0.004" />
          </filter>
          {TEAM_MEMBERS.map((m) => (
            <mask
              key={`svgmask-${m.id}`}
              id={`soft-mask-${m.id}`}
              maskUnits="objectBoundingBox"
              maskContentUnits="objectBoundingBox"
            >
              <polygon
                points={m.svgPoints
                  .split(" ")
                  .map((pt) => {
                    const [x, y] = pt.split(",").map(Number);
                    return `${x / 100},${y / 100}`;
                  })
                  .join(" ")}
                fill="white"
                filter="url(#featheredMaskBlur)"
              />
            </mask>
          ))}
          {TEAM_MEMBERS.map((m) => (
            <mask
              key={`dress-${m.id}`}
              id={`dress-mask-${m.id}`}
              maskUnits="objectBoundingBox"
              maskContentUnits="objectBoundingBox"
            >
              <polygon
                points={m.dressPoints
                  .split(" ")
                  .map((pt) => {
                    const [x, y] = pt.split(",").map(Number);
                    return `${x / 100},${y / 100}`;
                  })
                  .join(" ")}
                fill="white"
              />
            </mask>
          ))}
        </defs>
      </svg>

      {/* Top Controls (Always Above Artwork) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
        <button
          ref={homeBtnRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Return to portfolio home"
          className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#050A12]/75 text-white backdrop-blur-md transition hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 sm:h-11 sm:w-11"
        >
          <Home className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <AnimatePresence>
          {!activeMember && (
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
              className="hidden rounded-full border border-ember-500/40 bg-[#050A12]/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ember-300 backdrop-blur-md md:inline-block"
            >
              Hover or click a team member
            </motion.span>
          )}
        </AnimatePresence>

        <div className="pointer-events-auto relative">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setInfoOpen((v) => !v);
            }}
            aria-label="How to explore 4 LOOPS"
            aria-expanded={infoOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#050A12]/75 text-white backdrop-blur-md transition hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500 sm:h-11 sm:w-11"
          >
            <Info className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <AnimatePresence>
            {infoOpen && (
              <motion.div
                onClick={(e) => e.stopPropagation()}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
                className="absolute right-0 top-12 w-64 rounded-xl border border-ember-500/45 bg-[#060C14]/95 p-3.5 text-xs leading-relaxed text-white/80 shadow-[0_18px_48px_rgba(0,0,0,0.85)] backdrop-blur-xl"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-ember-400">
                  Controls
                </p>
                <p className="mt-1.5 text-[11.5px] text-white/75">
                  Hover over any member to preview their HUD profile and color highlight. Click to pin open. Press <span className="font-mono text-white">← / →</span> to switch and <span className="font-mono text-white">Esc</span> to close.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* DESKTOP FULL-WIDTH EDGE-TO-EDGE STAGE (locked aspect-[4/3] so SVG masks align 100.0% pixel-accurately!) */}
      <div className="relative hidden flex-1 overflow-hidden md:flex md:items-start md:justify-center">
        <div
          className="relative w-full shrink-0"
          style={{ aspectRatio: "4 / 3" }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* OVERSIZED "4 LOOPS" TYPOGRAPHY BEHIND THE 4 PORTRAITS */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[2.5%] z-0 flex items-center justify-center leading-none"
          >
            <div
              className="flex items-baseline justify-center font-display uppercase leading-[0.82] tracking-[-0.025em]"
              style={{ fontSize: "clamp(9rem, 25vw, 28rem)" }}
            >
              <span
                className="mr-[0.05em]"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "2.5px rgba(255,255,255,0.82)",
                }}
              >
                4
              </span>
              <span className="text-ember-500 drop-shadow-[0_0_54px_rgba(255,106,0,0.3)]">
                LOOPS
              </span>
            </div>
          </div>

          {/* BASE CUTOUT LAYER — consistent natural lighting across all 4 portraits; gently desaturated when a member is focused */}
          <img
            src={asset("images/team/4-loops-cutout.png")}
            alt="4 LOOPS team from left to right: Aritra Pal, Ayan Kumar Mondal, Arpan Biswas, and Aritra Adak"
            draggable={false}
            className="pointer-events-none absolute inset-0 z-10 h-full w-full object-fill select-none transition-[filter] duration-300 ease-out"
            style={{
              filter: activeMember
                ? "grayscale(0.92) brightness(0.76) contrast(1.04)"
                : "grayscale(0) brightness(1) contrast(1)",
            }}
          />

          {/* SELECTIVE FULL-COLOR FEATHERED LAYER (softly masked to the exact active member — zero hard edges, zero face clipping!) */}
          <AnimatePresence>
            {activeMember && (
              <motion.img
                key={`color-${activeMember.id}`}
                src={asset("images/team/4-loops-cutout.png")}
                alt=""
                aria-hidden
                draggable={false}
                initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.34, ease: "easeOut" }}
                style={{
                  WebkitMaskImage: `url(#soft-mask-${activeMember.id})`,
                  maskImage: `url(#soft-mask-${activeMember.id})`,
                  filter: "drop-shadow(0 0 18px rgba(255,106,0,0.22))",
                }}
                className="pointer-events-none absolute inset-0 z-20 h-full w-full object-fill select-none"
              />
            )}
          </AnimatePresence>

          {/* DRESS SPARKLE EFFECT LAYER — strictly masked to active member's suit/shoulders/lapels */}
          <AnimatePresence>
            {activeMember && !prefersReduced && (
              <motion.div
                key={`sparkles-${activeMember.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                style={{
                  WebkitMaskImage: `url(#dress-mask-${activeMember.id})`,
                  maskImage: `url(#dress-mask-${activeMember.id})`,
                }}
                className="pointer-events-none absolute inset-0 z-[25]"
                aria-hidden
              >
                {activeMember.sparkles.map((sp, sIdx) => (
                  <span
                    key={sIdx}
                    style={
                      {
                        left: `${sp.x}%`,
                        top: `${sp.y}%`,
                        width: `${sp.size * 2}px`,
                        height: `${sp.size * 2}px`,
                        "--dx": `${sp.driftX}px`,
                        "--dy": `${sp.driftY}px`,
                        animation: `suitSparkleRise ${sp.duration} ease-out ${sp.delay} infinite`,
                      } as React.CSSProperties
                    }
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    {sp.star ? (
                      <svg viewBox="0 0 16 16" className="h-full w-full drop-shadow-[0_0_6px_#FF8A00]">
                        <path
                          d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z"
                          fill="#FFD27D"
                        />
                      </svg>
                    ) : (
                      <span className="block h-full w-full rounded-full bg-gradient-to-br from-amber-200 to-ember-500 shadow-[0_0_10px_#FF6A00]" />
                    )}
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* FULL-HEIGHT INVISIBLE HOVER/CLICK HOTSPOTS (non-overlapping horizontal bands) */}
          <div className="absolute inset-0 z-30">
            {TEAM_MEMBERS.map((member) => {
              const [x1, x2] = member.hotspotX;
              const isPinned = pinnedId === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  onMouseEnter={() => enterMember(member.id)}
                  onMouseLeave={scheduleLeave}
                  onFocus={() => enterMember(member.id)}
                  onBlur={scheduleLeave}
                  onClick={() =>
                    setPinnedId((cur) => (cur === member.id ? null : member.id))
                  }
                  aria-label={`${isPinned ? "Unpin" : "Pin"} ${member.name} — ${member.role}`}
                  aria-pressed={isPinned}
                  style={{
                    left: `${x1}%`,
                    width: `${x2 - x1}%`,
                    top: "4%",
                    height: "96%",
                  }}
                  className="absolute cursor-pointer bg-transparent focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember-400/70"
                />
              );
            })}
          </div>
        </div>

        {/* DESKTOP FLOATING FUTURISTIC HUD PANEL (fixed near bottom so it never clips or covers faces!) */}
        <AnimatePresence mode="wait">
          {activeMember && (
            <motion.aside
              key={activeMember.id}
              onMouseEnter={() => enterMember(activeMember.id)}
              onMouseLeave={scheduleLeave}
              onClick={(e) => e.stopPropagation()}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, x: "-50%" }}
              transition={{ duration: prefersReduced ? 0.01 : 0.26, ease: [0.22, 1, 0.36, 1] }}
              style={{ left: `${panelLeftPct}%` }}
              className="fixed bottom-6 z-40 w-[370px] max-w-[90vw] lg:w-[410px]"
            >
              {/* Small animated connector line pointing up toward the active member */}
              <div
                aria-hidden
                className="pointer-events-none mx-auto mb-1 flex flex-col items-center"
              >
                <span className="h-2 w-2 rounded-full bg-ember-400 shadow-[0_0_10px_#FF6A00]" />
                <span className="h-5 w-px bg-gradient-to-b from-ember-400 to-ember-500/30" />
              </div>

              <HudProfilePanel
                member={activeMember}
                pinned={pinnedId === activeMember.id}
                prefersReduced={prefersReduced}
                onClose={() => {
                  setPinnedId(null);
                  setHoveredId(null);
                }}
              />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* MOBILE LAYOUT (< md): full-width responsive artwork + 4 tap buttons + stacked HUD panel */}
      <div className="relative z-10 flex flex-1 flex-col overflow-y-auto pt-16 pb-6 md:hidden" onClick={(e) => e.stopPropagation()}>
        <div className="relative w-full shrink-0" style={{ aspectRatio: "4 / 3" }}>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[2%] z-0 flex items-center justify-center leading-none"
          >
            <div className="flex items-baseline font-display text-[22vw] uppercase leading-[0.82] tracking-[-0.025em]">
              <span style={{ color: "transparent", WebkitTextStroke: "1.5px rgba(255,255,255,0.8)" }}>4</span>
              <span className="ml-1 text-ember-500">LOOPS</span>
            </div>
          </div>

          <img
            src={asset("images/team/4-loops-cutout.png")}
            alt="4 LOOPS team from left to right: Aritra Pal, Ayan Kumar Mondal, Arpan Biswas, and Aritra Adak"
            className={`absolute inset-0 z-10 h-full w-full object-fill transition-[filter] duration-300 ${
              activeMember ? "grayscale brightness-[0.76]" : ""
            }`}
          />

          {activeMember && (
            <img
              src={asset("images/team/4-loops-cutout.png")}
              alt=""
              aria-hidden
              style={{
                WebkitMaskImage: `url(#soft-mask-${activeMember.id})`,
                maskImage: `url(#soft-mask-${activeMember.id})`,
              }}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-fill"
            />
          )}
        </div>

        {/* 4 Selectable Name Buttons */}
        <div className="mx-auto mt-4 w-full max-w-md px-4">
          <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Select team member">
            {TEAM_MEMBERS.map((m) => {
              const selected = activeMember?.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setPinnedId((cur) => (cur === m.id ? null : m.id))}
                  className={`rounded-xl border px-3 py-2.5 font-condensed text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    selected
                      ? "border-ember-500 bg-ember-500 text-[#120800] shadow-[0_0_18px_rgba(255,106,0,0.35)]"
                      : "border-white/15 bg-[#080E16]/90 text-white/85"
                  }`}
                >
                  {m.name}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeMember ? (
              <motion.div
                key={`mob-${activeMember.id}`}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: prefersReduced ? 0.01 : 0.24 }}
                className="mt-3"
              >
                <HudProfilePanel
                  member={activeMember}
                  pinned={pinnedId === activeMember.id}
                  prefersReduced={prefersReduced}
                  onClose={() => {
                    setPinnedId(null);
                    setHoveredId(null);
                  }}
                />
              </motion.div>
            ) : (
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-ember-300/80">
                Select a team member
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>,
    document.body
  );
}
