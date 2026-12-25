import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Section from "./Section";
import { asset } from "@/lib/data";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Trophy,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

interface HonourItem {
  id: string;
  eventName: string;
  date: string;
  image: string;
  aspectHint: "square" | "landscape" | "portrait";
}

interface HologramPalette {
  name: string;
  hex: string;
  bright: string;
  soft: string;
  rgb: string;
  brightRgb: string;
}

/**
 * Curated futuristic holographic light colors complementing the dark-orange portfolio theme.
 * Assigns each honour a distinct emitter color automatically by index.
 */
const HOLOGRAM_PALETTES: HologramPalette[] = [
  {
    name: "Orange",
    hex: "#FF6A00",
    bright: "#FF9442",
    soft: "#FFD2A8",
    rgb: "255, 106, 0",
    brightRgb: "255, 148, 66",
  },
  {
    name: "Cyan",
    hex: "#06B6D4",
    bright: "#22D3EE",
    soft: "#CFFAFE",
    rgb: "6, 182, 212",
    brightRgb: "34, 211, 238",
  },
  {
    name: "Golden Yellow",
    hex: "#EAB308",
    bright: "#FACC15",
    soft: "#FEF9C3",
    rgb: "234, 179, 8",
    brightRgb: "250, 204, 21",
  },
  {
    name: "Purple",
    hex: "#A855F7",
    bright: "#C084FC",
    soft: "#F3E8FF",
    rgb: "168, 85, 247",
    brightRgb: "192, 132, 252",
  },
  {
    name: "Electric Blue",
    hex: "#3B82F6",
    bright: "#60A5FA",
    soft: "#DBEAFE",
    rgb: "59, 130, 246",
    brightRgb: "96, 165, 250",
  },
  {
    name: "Emerald Green",
    hex: "#10B981",
    bright: "#34D399",
    soft: "#D1FAE5",
    rgb: "16, 185, 129",
    brightRgb: "52, 211, 153",
  },
];

/**
 * Verified Honours data.
 * Strictly displays ONLY: original honour image, event name, and date.
 */
const HONOURS: HonourItem[] = [
  {
    id: "space-robotics-microwave-summit",
    eventName:
      "Space Robotics & Microwave Technology Summit & Business Pitch Competition",
    date: "19 Dec 2026",
    image: "images/honours/space-robotics-microwave-summit.jpg",
    aspectHint: "square",
  },
  {
    id: "nasa-space-apps-challenge",
    eventName: "NASA Space Apps Challenge",
    date: "Dec 2026",
    image: "images/honours/nasa-space-apps-challenge.jpg",
    aspectHint: "landscape",
  },
  {
    id: "bugbusters-code-kolkata",
    eventName: "Bug Busters : Code Kolkata",
    date: "30 Nov 2026",
    image: "images/honours/bugbusters-code-kolkata.jpg",
    aspectHint: "portrait",
  },
];

/* Rising holographic light particles fanning upward from each circular emitter */
const BEAM_PARTICLES = [
  { left: "26%", driftX: "-18px", scatterX: "-34px", size: 3, delay: "0s", duration: "4.2s" },
  { left: "36%", driftX: "-8px", scatterX: "-20px", size: 2.5, delay: "-1.3s", duration: "4.8s" },
  { left: "46%", driftX: "4px", scatterX: "10px", size: 3.5, delay: "-2.6s", duration: "3.9s" },
  { left: "54%", driftX: "-6px", scatterX: "-16px", size: 2, delay: "-0.8s", duration: "5.1s" },
  { left: "63%", driftX: "12px", scatterX: "26px", size: 3, delay: "-3.1s", duration: "4.4s" },
  { left: "72%", driftX: "18px", scatterX: "34px", size: 2.5, delay: "-1.9s", duration: "4.6s" },
  { left: "31%", driftX: "-14px", scatterX: "-28px", size: 2, delay: "-3.7s", duration: "5.4s" },
  { left: "59%", driftX: "10px", scatterX: "24px", size: 2.5, delay: "-2.1s", duration: "4.1s" },
  { left: "42%", driftX: "-10px", scatterX: "-22px", size: 2, delay: "-0.4s", duration: "4.9s" },
  { left: "68%", driftX: "14px", scatterX: "28px", size: 2, delay: "-2.9s", duration: "5.2s" },
];

/* Ambient floating dust motes across the dark exhibition floor */
const AMBIENT_DUST = [
  { left: "6%", top: "22%", size: 2, color: "255,148,66", delay: "0s", duration: "11s" },
  { left: "14%", top: "68%", size: 2.5, color: "255,106,0", delay: "-3s", duration: "13s" },
  { left: "28%", top: "16%", size: 2, color: "34,211,238", delay: "-5s", duration: "12s" },
  { left: "41%", top: "78%", size: 2, color: "6,182,212", delay: "-2s", duration: "14s" },
  { left: "53%", top: "12%", size: 2.5, color: "255,210,168", delay: "-7s", duration: "10.5s" },
  { left: "66%", top: "28%", size: 2, color: "250,204,21", delay: "-4s", duration: "12.5s" },
  { left: "78%", top: "74%", size: 2.5, color: "234,179,8", delay: "-6s", duration: "11.5s" },
  { left: "89%", top: "24%", size: 2, color: "250,204,21", delay: "-1.5s", duration: "13.5s" },
  { left: "94%", top: "60%", size: 2, color: "34,211,238", delay: "-8s", duration: "12s" },
];

function getImageMaxClass(aspectHint: HonourItem["aspectHint"]): string {
  switch (aspectHint) {
    case "portrait":
      return "max-h-[260px] sm:max-h-[285px] lg:max-h-[300px] max-w-[235px] sm:max-w-[250px]";
    case "landscape":
      return "max-h-[245px] sm:max-h-[265px] lg:max-h-[280px] max-w-[330px] sm:max-w-[360px] lg:max-w-[350px]";
    default:
      return "max-h-[250px] sm:max-h-[275px] lg:max-h-[285px] max-w-[265px] sm:max-w-[285px]";
  }
}

/* ========================================================================
   Full-Screen Original Honour Image Viewer
   High-res artwork with Fit, Zoom, Pan, Prev/Next, Keyboard Navigation.
   ======================================================================== */
function HonourViewerModal({
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}: {
  items: HonourItem[];
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}) {
  const prefersReduced = useReducedMotion() ?? false;
  const item = items[activeIndex];
  const palette = HOLOGRAM_PALETTES[activeIndex % HOLOGRAM_PALETTES.length];
  const [fit, setFit] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [naturalSize, setNaturalSize] = useState({ w: 0, h: 0 });
  const [dragging, setDragging] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ sx: number; sy: number; sl: number; st: number } | null>(null);

  const goPrev = useCallback(() => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
    setFit(true);
    setZoom(1);
  }, [activeIndex, items.length, onChangeIndex]);

  const goNext = useCallback(() => {
    onChangeIndex((activeIndex + 1) % items.length);
    setFit(true);
    setZoom(1);
  }, [activeIndex, items.length, onChangeIndex]);

  const zoomIn = useCallback(() => {
    setFit(false);
    setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setFit(false);
    setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))));
  }, []);

  const resetFit = useCallback(() => {
    setFit(true);
    setZoom(1);
    stageRef.current?.scrollTo({ left: 0, top: 0 });
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && items.length > 1) goPrev();
      else if (e.key === "ArrowRight" && items.length > 1) goNext();
      else if (e.key === "+" || e.key === "=") zoomIn();
      else if (e.key === "-") zoomOut();
      else if (e.key === "0") resetFit();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [goNext, goPrev, items.length, onClose, resetFit, zoomIn, zoomOut]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (fit || !stageRef.current) return;
    setDragging(true);
    dragRef.current = {
      sx: e.clientX,
      sy: e.clientY,
      sl: stageRef.current.scrollLeft,
      st: stageRef.current.scrollTop,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragRef.current || !stageRef.current) return;
    stageRef.current.scrollLeft = dragRef.current.sl - (e.clientX - dragRef.current.sx);
    stageRef.current.scrollTop = dragRef.current.st - (e.clientY - dragRef.current.sy);
  };

  const onPointerUp = () => {
    setDragging(false);
    dragRef.current = null;
  };

  return createPortal(
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Honour preview: ${item.eventName}`}
      initial={prefersReduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
      className="fixed inset-0 z-[1000] flex flex-col bg-[#03060C]/97 backdrop-blur-xl"
    >
      {/* Top Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#060B13]/95 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full"
            style={{
              backgroundColor: `rgba(${palette.rgb}, 0.14)`,
              color: palette.bright,
              boxShadow: `0 0 18px rgba(${palette.rgb}, 0.35)`,
            }}
          >
            <Trophy className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-display text-base uppercase tracking-wide text-white sm:text-lg">
              {item.eventName}
            </h3>
            <p
              className="flex items-center gap-1.5 font-mono text-[11px]"
              style={{ color: palette.bright }}
            >
              <Calendar className="h-3 w-3" />
              {item.date}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1 rounded-lg border border-white/[0.1] bg-white/[0.03] px-1.5 py-1 sm:flex">
            <button
              type="button"
              onClick={zoomOut}
              disabled={!fit && zoom <= 0.5}
              aria-label="Zoom out"
              className="rounded p-1 text-white/75 transition hover:bg-white/10 hover:text-white disabled:opacity-35"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[40px] text-center font-mono text-[11px] text-white/90">
              {fit ? "Fit" : `${Math.round(zoom * 100)}%`}
            </span>
            <button
              type="button"
              onClick={zoomIn}
              disabled={!fit && zoom >= 3}
              aria-label="Zoom in"
              className="rounded p-1 text-white/75 transition hover:bg-white/10 hover:text-white disabled:opacity-35"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={resetFit}
              aria-label="Fit to screen"
              className="rounded p-1 text-white/75 transition hover:bg-white/10 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close full-screen honour preview"
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-white/[0.05] text-white transition hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stage with subtle ambient colour behind original high-res artwork */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className={`relative flex min-h-0 flex-1 overflow-auto p-4 sm:p-8 ${
          fit ? "items-center justify-center" : dragging ? "cursor-grabbing select-none" : "cursor-grab"
        }`}
      >
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10"
          style={{
            background: `radial-gradient(ellipse 46% 42% at 50% 52%, rgba(${palette.rgb}, 0.14), transparent 72%)`,
          }}
        />

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Previous honour"
              className="fixed left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition hover:border-white/50 hover:bg-black sm:left-5"
              style={{ boxShadow: `0 0 22px rgba(${palette.rgb}, 0.2)` }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              onPointerDown={(e) => e.stopPropagation()}
              aria-label="Next honour"
              className="fixed right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition hover:border-white/50 hover:bg-black sm:right-5"
              style={{ boxShadow: `0 0 22px rgba(${palette.rgb}, 0.2)` }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <img
          key={item.id}
          src={asset(item.image)}
          alt={item.eventName}
          onLoad={(e) => {
            const el = e.currentTarget;
            if (el.naturalWidth && el.naturalHeight) {
              setNaturalSize({ w: el.naturalWidth, h: el.naturalHeight });
            }
          }}
          onDoubleClick={() => {
            if (fit) {
              setFit(false);
              setZoom(1.5);
            } else {
              resetFit();
            }
          }}
          style={
            fit
              ? {
                  boxShadow: `0 32px 90px rgba(0,0,0,0.88), 0 0 48px rgba(${palette.rgb}, 0.16)`,
                }
              : {
                  width: `${Math.round((naturalSize.w || 1200) * zoom)}px`,
                  maxWidth: "none",
                  height: "auto",
                  boxShadow: `0 32px 90px rgba(0,0,0,0.88), 0 0 48px rgba(${palette.rgb}, 0.16)`,
                }
          }
          className={`m-auto rounded-lg select-none ${
            fit ? "max-h-full max-w-full h-auto w-auto object-contain" : "block shrink-0"
          }`}
          draggable={false}
        />
      </div>

      {/* Footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-white/[0.08] bg-[#060B13]/95 px-4 py-2.5 font-mono text-[11px] text-white/60 sm:px-6">
        <span>
          {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
        <span className="hidden sm:inline">
          Double-click to zoom · Arrow keys to browse · Esc to close
        </span>
      </div>
    </motion.div>,
    document.body
  );
}

/* ========================================================================
   Open Futuristic Holographic Light-Beam Honours Exhibition
   NO cards. NO boxes. NO borders. Only floating original honour images,
   event names, dates, and volumetric rotating coloured light beams rising
   from glowing circular floor emitters.
   ======================================================================== */
export default function Honours() {
  const prefersReduced = useReducedMotion() ?? false;
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const hasHovered = hoveredId !== null;

  return (
    <Section id="honours" word="HONOURS">
      {/* Local GPU-friendly holographic beam, emitter rotation, wave & float animations */}
      <style>{`
        @keyframes holoBeamSway {
          0%, 100% { transform: translateX(-50%) perspective(900px) rotateY(-12deg) skewX(-1.4deg) scaleX(0.98); }
          50% { transform: translateX(-50%) perspective(900px) rotateY(12deg) skewX(1.4deg) scaleX(1.04); }
        }
        @keyframes holoBeamSwayAlt {
          0%, 100% { transform: translateX(-50%) perspective(900px) rotateY(18deg) skewX(2.2deg) scaleX(0.92); opacity: 0.34; }
          50% { transform: translateX(-50%) perspective(900px) rotateY(-18deg) skewX(-2.2deg) scaleX(1.08); opacity: 0.62; }
        }
        @keyframes holoRaySpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes holoRaySpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes holoFloat {
          0%, 100% { transform: translate3d(0, 0, 0) rotateY(-2.4deg) rotateX(0.8deg); }
          50% { transform: translate3d(0, -10px, 8px) rotateY(2.4deg) rotateX(-0.8deg); }
        }
        @keyframes holoParticleRise {
          0% { transform: translate3d(0, 0, 0) scale(0.4); opacity: 0; }
          15% { opacity: 0.95; }
          75% { opacity: 0.55; }
          100% { transform: translate3d(var(--drift-x, 0px), -360px, 0) scale(1.1); opacity: 0; }
        }
        @keyframes holoEmitterPulse {
          0%, 100% { opacity: 0.72; transform: scale(0.97); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        @keyframes holoDustFloat {
          0%, 100% { transform: translate3d(0, 0, 0); opacity: 0.16; }
          50% { transform: translate3d(0, -14px, 0); opacity: 0.58; }
        }
      `}</style>

      {/* Deep Black & Dark Navy Exhibition Environment */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-20 -inset-y-16 -z-10 overflow-hidden"
      >
        {/* Base atmospheric navy/black fade so edges blend seamlessly into adjacent sections */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 92% 72% at 50% 62%, rgba(8,17,30,0.92) 0%, rgba(4,8,16,0.94) 55%, rgba(4,8,16,0) 100%)",
          }}
        />

        {/* Ambient coloured atmospheric washes echoing the three emitters */}
        <div
          className="absolute left-[14%] top-[44%] h-[340px] w-[340px] -translate-y-1/2 rounded-full blur-[125px]"
          style={{ background: "rgba(255, 106, 0, 0.11)" }}
        />
        <div
          className="absolute left-1/2 top-[38%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[135px]"
          style={{ background: "rgba(6, 182, 212, 0.09)" }}
        />
        <div
          className="absolute right-[14%] top-[46%] h-[340px] w-[340px] -translate-y-1/2 rounded-full blur-[125px]"
          style={{ background: "rgba(234, 179, 8, 0.10)" }}
        />

        {/* Slowly rotating ambient holographic rings in deep exhibition space */}
        <div className="absolute left-1/2 top-[60%] h-[580px] w-[580px] -translate-x-1/2 -translate-y-1/2 opacity-20 sm:h-[760px] sm:w-[760px]">
          <div
            className="absolute inset-0 rounded-full border border-dashed border-white/25"
            style={{
              animation: prefersReduced ? "none" : "holoRaySpin 70s linear infinite",
            }}
          />
          <div
            className="absolute inset-[12%] rounded-full border border-ember-500/20"
            style={{
              animation: prefersReduced ? "none" : "holoRaySpinReverse 54s linear infinite",
            }}
          />
        </div>

        {/* Perspective futuristic floor grid receding below the circular emitters */}
        <div
          className="absolute inset-x-[-20%] bottom-[-6%] h-[340px] sm:h-[380px]"
          style={{
            perspective: "760px",
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 48%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 48%, transparent 100%)",
          }}
        >
          <div
            className="h-full w-full origin-bottom"
            style={{
              transform: "rotateX(68deg)",
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,106,0,0.08) 1px, transparent 1px)",
              backgroundSize: "58px 58px",
              maskImage:
                "radial-gradient(ellipse 68% 82% at 50% 80%, #000 18%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 82% at 50% 80%, #000 18%, transparent 100%)",
            }}
          />
        </div>

        {/* Soft drifting exhibition dust particles */}
        {!prefersReduced &&
          AMBIENT_DUST.map((d, idx) => (
            <span
              key={idx}
              className="absolute rounded-full"
              style={{
                left: d.left,
                top: d.top,
                width: `${d.size}px`,
                height: `${d.size}px`,
                backgroundColor: `rgba(${d.color}, 0.9)`,
                boxShadow: `0 0 8px rgba(${d.color}, 0.75)`,
                animation: `holoDustFloat ${d.duration} ease-in-out ${d.delay} infinite`,
              }}
            />
          ))}
      </div>

      {/* Section Heading — Matches Skills, Education, Certifications & Timeline EXACTLY */}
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
            Awards & Recognition
          </span>
        </div>

        <h2 className="font-display text-huge uppercase leading-[1.02] text-white">
          Honours<span className="text-ember-500 text-glow">.</span>
        </h2>
      </motion.div>

      {/* Open Futuristic Holographic Exhibition — ZERO Cards, ZERO Boxes, ZERO Borders */}
      <div className="relative mt-10 grid grid-cols-1 items-end gap-16 sm:mt-12 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-16 lg:mt-14 lg:grid-cols-3 lg:gap-10 xl:gap-12">
        {HONOURS.map((item, idx) => {
          const palette = HOLOGRAM_PALETTES[idx % HOLOGRAM_PALETTES.length];
          const isHovered = hoveredId === item.id;
          const isDimmed = hasHovered && !isHovered;

          return (
            <motion.button
              key={item.id}
              type="button"
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { duration: 0.58, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }
              }
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
              onFocus={() => setHoveredId(item.id)}
              onBlur={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
              onClick={() => setViewerIndex(idx)}
              aria-label={`View honour: ${item.eventName}, ${item.date}`}
              className={`group relative mx-auto flex min-h-[460px] w-full max-w-[390px] cursor-pointer flex-col items-center justify-end bg-transparent pb-0 pt-6 text-center transition-opacity duration-500 focus:outline-none sm:min-h-[485px] lg:min-h-[510px] ${
                isDimmed ? "opacity-60" : "opacity-100"
              } ${
                HONOURS.length % 2 === 1 && idx === HONOURS.length - 1
                  ? "sm:col-span-2 lg:col-span-1"
                  : ""
              }`}
              style={
                {
                  "--beam-hex": palette.hex,
                  "--beam-bright": palette.bright,
                  "--beam-soft": palette.soft,
                  "--beam-rgb": palette.rgb,
                } as CSSProperties
              }
            >
              {/* Soft Atmospheric Halo rising behind the projected image */}
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-[34%] h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 sm:h-[320px] sm:w-[320px]"
                style={{
                  opacity: isHovered ? 0.56 : 0.28,
                  transform: isHovered
                    ? "translate(-50%, -50%) scale(1.12)"
                    : "translate(-50%, -50%) scale(0.96)",
                  background: `radial-gradient(circle at 50% 50%, rgba(${palette.rgb}, 0.42) 0%, rgba(${palette.rgb}, 0.12) 48%, transparent 74%)`,
                  filter: "blur(26px)",
                }}
              />

              {/* VOLUMETRIC UPWARD LIGHT CONE projected from the circular floor emitter */}
              <div
                aria-hidden
                className="pointer-events-none absolute bottom-[26px] left-1/2 z-0 h-[440px] w-full max-w-[390px] -translate-x-1/2 overflow-visible sm:h-[465px] lg:h-[490px]"
              >
                {/* Primary volumetric beam expanding upward */}
                <div
                  className="absolute bottom-0 left-1/2 h-full w-full origin-bottom transition-all duration-500"
                  style={{
                    opacity: isHovered ? 0.92 : 0.52,
                    clipPath: "polygon(33% 100%, 67% 100%, 100% 0%, 0% 0%)",
                    background: `linear-gradient(to top, rgba(${palette.brightRgb}, 0.46) 0%, rgba(${palette.rgb}, 0.22) 26%, rgba(${palette.rgb}, 0.09) 62%, rgba(${palette.rgb}, 0.02) 86%, transparent 100%)`,
                    filter: "blur(8px)",
                    transform: "translateX(-50%)",
                    animation: prefersReduced
                      ? "none"
                      : `holoBeamSway ${isHovered ? 3.8 : 6.4 + idx * 0.8}s ease-in-out infinite`,
                  }}
                />

                {/* Secondary counter-waving 3D light sheet for volumetric depth */}
                <div
                  className="absolute bottom-0 left-1/2 h-[96%] w-[86%] origin-bottom transition-opacity duration-500"
                  style={{
                    opacity: isHovered ? 0.72 : 0.36,
                    clipPath: "polygon(38% 100%, 62% 100%, 96% 0%, 4% 0%)",
                    background: `linear-gradient(to top, rgba(${palette.rgb}, 0.52) 0%, rgba(${palette.brightRgb}, 0.16) 44%, transparent 94%)`,
                    filter: "blur(10px)",
                    transform: "translateX(-50%)",
                    animation: prefersReduced
                      ? "none"
                      : `holoBeamSwayAlt ${isHovered ? 3.2 : 5.6 + idx * 0.9}s ease-in-out infinite`,
                  }}
                />

                {/* Subtle rotating internal light rays */}
                <div
                  className="absolute bottom-0 left-1/2 h-full w-[92%] -translate-x-1/2 origin-bottom transition-opacity duration-500"
                  style={{
                    opacity: isHovered ? 0.8 : 0.34,
                    clipPath: "polygon(34% 100%, 66% 100%, 100% 0%, 0% 0%)",
                    background: `repeating-linear-gradient(90deg, transparent 0%, transparent 10%, rgba(${palette.brightRgb}, 0.22) 12%, transparent 15%)`,
                    maskImage:
                      "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 55%, transparent 98%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 55%, transparent 98%)",
                    animation: prefersReduced
                      ? "none"
                      : `holoBeamSway ${isHovered ? 4.4 : 7.8 + idx * 0.6}s ease-in-out infinite reverse`,
                  }}
                />

                {/* Bright focused core shaft right above the emitter lens */}
                <div
                  className="absolute bottom-0 left-1/2 h-[38%] w-[44%] -translate-x-1/2 origin-bottom transition-all duration-500"
                  style={{
                    opacity: isHovered ? 0.95 : 0.58,
                    clipPath: "polygon(28% 100%, 72% 100%, 100% 0%, 0% 0%)",
                    background: `linear-gradient(to top, rgba(${palette.brightRgb}, 0.68) 0%, rgba(${palette.rgb}, 0.22) 55%, transparent 100%)`,
                    filter: "blur(6px)",
                  }}
                />

                {/* Floating particles rising upward & scattering on hover */}
                {!prefersReduced && (
                  <div
                    className={`absolute inset-x-0 bottom-0 h-full transition-opacity duration-300 ${
                      isHovered ? "opacity-100" : "opacity-65"
                    }`}
                  >
                    {BEAM_PARTICLES.map((p, pIdx) => (
                      <span
                        key={pIdx}
                        className="absolute bottom-[4px] rounded-full transition-all duration-500"
                        style={
                          {
                            left: p.left,
                            width: `${p.size}px`,
                            height: `${p.size}px`,
                            backgroundColor: palette.soft,
                            boxShadow: `0 0 8px ${palette.bright}, 0 0 14px ${palette.hex}`,
                            "--drift-x": isHovered ? p.scatterX : p.driftX,
                            animation: `holoParticleRise ${p.duration} linear ${p.delay} infinite`,
                          } as CSSProperties
                        }
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* FLOATING ORIGINAL HONOUR IMAGE (NO BOX, NO BORDER, NO CARD, NO CROPPING) */}
              <div
                className="relative z-20 flex flex-1 w-full items-center justify-center px-2"
                style={{ perspective: "1000px" }}
              >
                <div
                  className="transition-transform duration-500 ease-out"
                  style={{
                    transform: isHovered
                      ? "translate3d(0, -12px, 28px) scale(1.055)"
                      : "translate3d(0, 0, 0) scale(1)",
                  }}
                >
                  <div
                    style={{
                      animation:
                        prefersReduced || isHovered
                          ? "none"
                          : `holoFloat ${5.2 + idx * 0.7}s ease-in-out ${idx * -0.9}s infinite`,
                    }}
                  >
                    <img
                      src={asset(item.image)}
                      alt={item.eventName}
                      loading="lazy"
                      decoding="async"
                      className={`h-auto w-auto rounded-[4px] object-contain transition-all duration-500 ${getImageMaxClass(
                        item.aspectHint
                      )}`}
                      style={{
                        boxShadow: isHovered
                          ? `0 22px 46px rgba(0,0,0,0.68), 0 0 28px rgba(${palette.rgb}, 0.28)`
                          : `0 16px 36px rgba(0,0,0,0.58), 0 0 18px rgba(${palette.rgb}, 0.16)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* PROJECTED EVENT NAME & DATE floating directly inside the beam (NO BOX) */}
              <div className="relative z-20 mt-4 flex min-h-[78px] w-full max-w-[330px] flex-col items-center justify-start gap-2 px-2">
                <span
                  className="block font-display text-base uppercase leading-[1.16] tracking-[0.025em] transition-all duration-300 sm:text-[17px]"
                  style={{
                    color: isHovered ? "#FFFFFF" : "rgba(255,255,255,0.92)",
                    textShadow: isHovered
                      ? `0 0 20px rgba(${palette.brightRgb}, 0.65), 0 2px 12px rgba(0,0,0,0.9)`
                      : `0 0 12px rgba(${palette.rgb}, 0.3), 0 2px 10px rgba(0,0,0,0.85)`,
                  }}
                >
                  {item.eventName}
                </span>

                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300"
                  style={{
                    color: isHovered ? palette.soft : palette.bright,
                    textShadow: isHovered
                      ? `0 0 16px rgba(${palette.brightRgb}, 0.9), 0 1px 6px rgba(0,0,0,0.9)`
                      : `0 0 10px rgba(${palette.rgb}, 0.45)`,
                  }}
                >
                  <Calendar className="h-3 w-3 shrink-0" />
                  <span>{item.date}</span>
                </span>
              </div>

              {/* GLOWING CIRCULAR HOLOGRAPHIC FLOOR EMITTER */}
              <div
                aria-hidden
                className="pointer-events-none relative z-10 mt-3 flex h-[54px] w-full items-center justify-center"
                style={{ perspective: "460px" }}
              >
                {/* Wide soft floor light reflection beneath emitter */}
                <span
                  className="absolute bottom-[-8px] left-1/2 h-[44px] w-[88%] -translate-x-1/2 rounded-full transition-all duration-500"
                  style={{
                    opacity: isHovered ? 0.98 : 0.62,
                    background: `radial-gradient(ellipse 50% 50% at 50% 50%, rgba(${palette.brightRgb}, 0.56) 0%, rgba(${palette.rgb}, 0.2) 48%, transparent 76%)`,
                    filter: "blur(12px)",
                  }}
                />

                {/* Tilted 3D Circular Emitter Plane with rotating holographic dial rings */}
                <div
                  className="relative flex h-[140px] w-[140px] items-center justify-center sm:h-[156px] sm:w-[156px]"
                  style={{
                    transform: "rotateX(74deg)",
                  }}
                >
                  {/* Outer rotating segmented halo ring */}
                  <span
                    className="absolute inset-0 rounded-full border-2 border-dashed transition-all duration-500"
                    style={{
                      borderColor: isHovered
                        ? `rgba(${palette.brightRgb}, 0.95)`
                        : `rgba(${palette.rgb}, 0.55)`,
                      boxShadow: isHovered
                        ? `0 0 28px rgba(${palette.rgb}, 0.8), inset 0 0 20px rgba(${palette.rgb}, 0.4)`
                        : `0 0 16px rgba(${palette.rgb}, 0.42)`,
                      animation: prefersReduced
                        ? "none"
                        : `holoRaySpin ${isHovered ? 3.5 : 14}s linear infinite`,
                    }}
                  />

                  {/* Mid counter-rotating solid/conic emitter ring */}
                  <span
                    className="absolute inset-[16px] rounded-full transition-all duration-500"
                    style={{
                      border: `1.5px solid rgba(${palette.brightRgb}, ${isHovered ? 0.92 : 0.55})`,
                      background: `conic-gradient(from 0deg, transparent 0deg, rgba(${palette.brightRgb}, 0.45) 60deg, transparent 130deg, rgba(${palette.rgb}, 0.35) 220deg, transparent 300deg)`,
                      boxShadow: `inset 0 0 22px rgba(${palette.rgb}, ${isHovered ? 0.6 : 0.28})`,
                      animation: prefersReduced
                        ? "none"
                        : `holoRaySpinReverse ${isHovered ? 2.8 : 10}s linear infinite`,
                    }}
                  />

                  {/* Inner glowing projector lens ring */}
                  <span
                    className="absolute inset-[36px] rounded-full transition-all duration-500"
                    style={{
                      border: `2px solid ${isHovered ? palette.soft : palette.bright}`,
                      background: `radial-gradient(circle, rgba(255,255,255,0.92) 0%, rgba(${palette.brightRgb}, 0.85) 34%, rgba(${palette.rgb}, 0.45) 68%, transparent 100%)`,
                      boxShadow: isHovered
                        ? `0 0 36px ${palette.bright}, 0 0 60px rgba(${palette.rgb}, 0.95)`
                        : `0 0 22px ${palette.hex}, 0 0 36px rgba(${palette.rgb}, 0.6)`,
                      animation: prefersReduced
                        ? "none"
                        : "holoEmitterPulse 3s ease-in-out infinite",
                    }}
                  />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Full-Resolution Image Preview Viewer */}
      <AnimatePresence>
        {viewerIndex !== null && (
          <HonourViewerModal
            items={HONOURS}
            activeIndex={viewerIndex}
            onChangeIndex={setViewerIndex}
            onClose={() => setViewerIndex(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}
