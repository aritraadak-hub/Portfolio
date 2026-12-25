import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Section from "./Section";
import {
  CERTIFICATIONS,
  CERTIFICATION_CATEGORIES,
  TOTAL_CERTIFICATE_ARTWORKS,
  type Certification,
  type CertificationCategory,
} from "@/lib/certificatesData";
import { asset } from "@/lib/data";
import {
  Award,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Hash,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Search,
  Sparkles,
  Trophy,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

type FilterCategory = "All" | CertificationCategory;

function formatIndex(n: number): string {
  return String(n + 1).padStart(2, "0");
}

function getLatestDateLabel(items: Certification[]): string {
  if (!items.length) return "—";
  const latest = items.reduce((best, cur) => (cur.sortDate > best.sortDate ? cur : best), items[0]);
  return latest.issueDate;
}

/**
 * Keeps public-facing portfolio descriptions clean while preserving all real
 * certificate facts without altering the underlying data registry.
 */
function formatPublicDescription(text?: string): string | undefined {
  if (!text) return undefined;
  return text
    .replace(/\s*LinkedIn entry includes\s+Credential ID\s+([^.]+)\s+and an external credential link\s*\([^)]*\)\./i, "")
    .replace(/\s*\(listed as [^)]*on LinkedIn\)/i, "")
    .trim();
}

/* ========================================================================
   Certificate Detail Viewer Modal
   Fullscreen-grade inspection with zoom, pan/scroll, fullscreen toggle,
   multi-artwork switcher, prev/next navigation, and keyboard controls.
   ======================================================================== */
function CertificateViewerModal({
  items,
  activeIndex,
  artworkIndex,
  onSelectCert,
  onSelectArtwork,
  onClose,
}: {
  items: Certification[];
  activeIndex: number;
  artworkIndex: number;
  onSelectCert: (index: number) => void;
  onSelectArtwork: (idx: number) => void;
  onClose: () => void;
}) {
  const cert = items[activeIndex];
  const safeArtworkIdx = Math.min(artworkIndex, Math.max(0, cert.artworks.length - 1));
  const artwork = cert.artworks[safeArtworkIdx];

  const [zoom, setZoom] = useState(1);
  const [fitToScreen, setFitToScreen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({
    w: artwork.width,
    h: artwork.height,
  });
  const modalRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; scrollLeft: number; scrollTop: number } | null>(null);

  useEffect(() => {
    setNaturalSize({ w: artwork.width, h: artwork.height });
  }, [artwork.image, artwork.width, artwork.height]);

  const handlePrev = useCallback(() => {
    const nextIdx = (activeIndex - 1 + items.length) % items.length;
    onSelectCert(nextIdx);
    onSelectArtwork(0);
    setFitToScreen(true);
    setZoom(1);
  }, [activeIndex, items.length, onSelectCert, onSelectArtwork]);

  const handleNext = useCallback(() => {
    const nextIdx = (activeIndex + 1) % items.length;
    onSelectCert(nextIdx);
    onSelectArtwork(0);
    setFitToScreen(true);
    setZoom(1);
  }, [activeIndex, items.length, onSelectCert, onSelectArtwork]);

  const zoomIn = useCallback(() => {
    setFitToScreen(false);
    setZoom((z) => Math.min(3, Number((z + 0.25).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setFitToScreen(false);
    setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))));
  }, []);

  const resetToFit = useCallback(() => {
    setFitToScreen(true);
    setZoom(1);
    if (stageRef.current) {
      stageRef.current.scrollTo({ left: 0, top: 0 });
    }
  }, []);

  const setNativeZoom = useCallback(() => {
    setFitToScreen(false);
    setZoom(1);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (fitToScreen || !stageRef.current) return;
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: stageRef.current.scrollLeft,
      scrollTop: stageRef.current.scrollTop,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragRef.current || !stageRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    stageRef.current.scrollLeft = dragRef.current.scrollLeft - dx;
    stageRef.current.scrollTop = dragRef.current.scrollTop - dy;
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragRef.current = null;
  };

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && modalRef.current) {
        await modalRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen permission errors gracefully
    }
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  const handlePrevArtwork = useCallback(() => {
    if (cert.artworks.length <= 1) return;
    onSelectArtwork((safeArtworkIdx - 1 + cert.artworks.length) % cert.artworks.length);
  }, [cert.artworks.length, onSelectArtwork, safeArtworkIdx]);

  const handleNextArtwork = useCallback(() => {
    if (cert.artworks.length <= 1) return;
    onSelectArtwork((safeArtworkIdx + 1) % cert.artworks.length);
  }, [cert.artworks.length, onSelectArtwork, safeArtworkIdx]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => undefined);
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft") {
        if (cert.artworks.length > 1) {
          handlePrevArtwork();
        } else if (items.length > 1) {
          handlePrev();
        }
      } else if (e.key === "ArrowRight") {
        if (cert.artworks.length > 1) {
          handleNextArtwork();
        } else if (items.length > 1) {
          handleNext();
        }
      } else if (e.key === "[") {
        if (items.length > 1) handlePrev();
      } else if (e.key === "]") {
        if (items.length > 1) handleNext();
      } else if (e.key === "+" || e.key === "=") {
        zoomIn();
      } else if (e.key === "-") {
        zoomOut();
      } else if (e.key === "0") {
        resetToFit();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [
    cert.artworks.length,
    handleNext,
    handleNextArtwork,
    handlePrev,
    handlePrevArtwork,
    items.length,
    onClose,
    resetToFit,
    zoomIn,
    zoomOut,
  ]);

  // Reset to fit-to-screen when switching artworks
  useEffect(() => {
    setFitToScreen(true);
    setZoom(1);
  }, [cert.id, safeArtworkIdx]);

  return createPortal(
    <div
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate viewer for ${cert.title}`}
      className="fixed inset-0 z-[1000] flex flex-col bg-[#04070C]/95 backdrop-blur-xl"
    >
      {/* Top toolbar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] bg-[#080E16]/95 px-3 py-2.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex shrink-0 items-center rounded-md border border-ember-500/40 bg-ember-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-ember-400">
            {formatIndex(activeIndex)} / {String(items.length).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-display text-sm font-bold tracking-wide text-white sm:text-base">
              {cert.title}
            </h3>
            <p className="truncate text-[11px] text-slate-400">
              {cert.issuer} · {cert.issueDate}
            </p>
          </div>
        </div>

        {/* Zoom & window controls */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <div className="hidden items-center gap-1 rounded-lg border border-white/[0.08] bg-white/[0.03] px-1.5 py-1 sm:flex">
            <button
              type="button"
              onClick={zoomOut}
              disabled={!fitToScreen && zoom <= 0.5}
              aria-label="Zoom out"
              className="rounded p-1 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-35"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[44px] text-center font-mono text-[11px] text-slate-200">
              {fitToScreen ? "Fit" : `${Math.round(zoom * 100)}%`}
            </span>
            <button
              type="button"
              onClick={zoomIn}
              disabled={!fitToScreen && zoom >= 3}
              aria-label="Zoom in"
              className="rounded p-1 text-slate-300 transition hover:bg-white/10 hover:text-white disabled:opacity-35"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={setNativeZoom}
              className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition ${
                !fitToScreen && zoom === 1
                  ? "bg-ember-500/20 text-ember-300"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
              title="View at 100% native pixels"
            >
              1:1
            </button>
            <button
              type="button"
              onClick={resetToFit}
              aria-label="Fit to screen"
              title="Fit to screen"
              className={`rounded p-1 transition ${
                fitToScreen
                  ? "bg-ember-500/20 text-ember-300"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:border-ember-500/40 hover:text-white sm:inline-flex"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          {items.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:border-ember-500/40 hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-300 transition hover:border-ember-500/40 hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="ml-1 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-slate-200 transition hover:border-ember-500/50 hover:bg-ember-500/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main split content */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        {/* Image Stage — crisp dimension-based zoom & drag-to-pan (no blurry transform scaling) */}
        <div className="relative flex min-h-0 flex-1 flex-col bg-[#06090E]">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className={`relative flex min-h-0 flex-1 overflow-auto p-3 sm:p-5 ${
              fitToScreen
                ? "items-center justify-center"
                : isDragging
                ? "cursor-grabbing select-none"
                : "cursor-grab"
            }`}
          >
            <img
              src={asset(artwork.image)}
              alt={`${cert.title} — ${artwork.label}`}
              onLoad={(e) => {
                const img = e.currentTarget;
                if (img.naturalWidth && img.naturalHeight) {
                  setNaturalSize({ w: img.naturalWidth, h: img.naturalHeight });
                }
              }}
              onDoubleClick={() => {
                if (fitToScreen) {
                  setFitToScreen(false);
                  setZoom(1.5);
                } else {
                  resetToFit();
                }
              }}
              style={
                fitToScreen
                  ? undefined
                  : {
                      width: `${Math.round(naturalSize.w * zoom)}px`,
                      maxWidth: "none",
                      height: "auto",
                    }
              }
              className={`m-auto rounded-md border border-white/[0.1] bg-[#0B0F16] shadow-[0_24px_70px_rgba(0,0,0,0.72)] select-none ${
                fitToScreen
                  ? "max-h-full max-w-full w-auto h-auto object-contain"
                  : "block shrink-0"
              }`}
              draggable={false}
            />

            {/* Floating Previous/Next IMAGE arrows (separate from certificate navigation) */}
            {cert.artworks.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrevArtwork();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label="Previous image of this certificate"
                  className="absolute left-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/75 text-white shadow-lg backdrop-blur-sm transition hover:border-ember-500 hover:bg-ember-500 hover:text-black"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNextArtwork();
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label="Next image of this certificate"
                  className="absolute right-3 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/20 bg-black/75 text-white shadow-lg backdrop-blur-sm transition hover:border-ember-500 hover:bg-ember-500 hover:text-black"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>

          {/* Bottom bar: multi-image switcher + counter + mobile zoom */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#080E16]/95 px-4 py-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {cert.artworks.length > 1 ? (
                <>
                  <span className="rounded border border-ember-500/40 bg-ember-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ember-300">
                    Image {safeArtworkIdx + 1} / {cert.artworks.length}
                  </span>
                  {cert.artworks.map((aw, idx) => (
                    <button
                      key={aw.image}
                      type="button"
                      onClick={() => onSelectArtwork(idx)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[11px] font-medium transition ${
                        idx === safeArtworkIdx
                          ? "border-ember-500 bg-ember-500/20 text-ember-200"
                          : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      <img
                        src={asset(aw.thumbnail)}
                        alt=""
                        className="h-4 w-6 rounded-[2px] object-cover"
                        aria-hidden
                      />
                      <span>{aw.label}</span>
                    </button>
                  ))}
                </>
              ) : (
                <span className="text-[11px] text-slate-400">{artwork.label}</span>
              )}
              <span className="rounded border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                {naturalSize.w}×{naturalSize.h}px
              </span>
            </div>

            {/* Mobile zoom buttons */}
            <div className="flex items-center gap-1 sm:hidden">
              <button
                type="button"
                onClick={zoomOut}
                disabled={!fitToScreen && zoom <= 0.5}
                aria-label="Zoom out"
                className="rounded border border-white/10 bg-white/[0.04] p-1 text-slate-300 disabled:opacity-35"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[38px] text-center font-mono text-[10px] text-slate-200">
                {fitToScreen ? "Fit" : `${Math.round(zoom * 100)}%`}
              </span>
              <button
                type="button"
                onClick={zoomIn}
                disabled={!fitToScreen && zoom >= 3}
                aria-label="Zoom in"
                className="rounded border border-white/10 bg-white/[0.04] p-1 text-slate-300 disabled:opacity-35"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetToFit}
                aria-label="Fit to screen"
                className="rounded border border-white/10 bg-white/[0.04] p-1 text-slate-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <span className="hidden text-[10px] text-slate-500 sm:inline">
              Double-click to zoom · Drag to pan when zoomed · Arrow keys to browse · Esc to close
            </span>
          </div>
        </div>

        {/* Metadata Sidebar */}
        <aside className="w-full shrink-0 overflow-y-auto border-t border-white/[0.08] bg-[#090F17] p-4 sm:p-5 lg:w-[340px] lg:border-l lg:border-t-0 xl:w-[370px]">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-ember-500/35 bg-ember-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ember-400">
              {cert.category === "Hackathon Winner" && <Trophy className="h-3 w-3" />}
              {cert.category}
            </span>
            {cert.level && (
              <span className="inline-flex items-center rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                {cert.level}
              </span>
            )}
          </div>

          <h4 className="mt-3 font-display text-xl font-bold leading-tight text-white">
            {cert.title}
          </h4>
          <p className="mt-1 text-xs text-slate-400">{cert.credentialType}</p>

          <dl className="mt-4 space-y-2.5 border-y border-white/[0.07] py-4 text-xs">
            <div className="flex items-start gap-2.5">
              <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-400" />
              <div className="min-w-0">
                <dt className="text-[10px] uppercase tracking-wider text-slate-500">Issuing Organization</dt>
                <dd className="text-slate-200">{cert.issuer}</dd>
                {cert.institution && (
                  <dd className="mt-0.5 text-[11px] text-slate-400">{cert.institution}</dd>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-400" />
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-slate-500">Issued</dt>
                <dd className="text-slate-200">{cert.issueDate}</dd>
              </div>
            </div>

            {cert.credentialId && (
              <div className="flex items-start gap-2.5">
                <Hash className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-400" />
                <div className="min-w-0">
                  <dt className="text-[10px] uppercase tracking-wider text-slate-500">Credential ID</dt>
                  <dd className="break-all font-mono text-[11px] text-slate-200">{cert.credentialId}</dd>
                </div>
              </div>
            )}

            {cert.score && (
              <div className="flex items-start gap-2.5">
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-400" />
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-slate-500">Score</dt>
                  <dd className="font-semibold text-white">{cert.score}</dd>
                  {cert.scoreBreakdown && (
                    <dd className="mt-0.5 text-[11px] text-slate-400">{cert.scoreBreakdown}</dd>
                  )}
                </div>
              </div>
            )}
          </dl>

          {cert.description && (
            <p className="mt-4 text-xs leading-relaxed text-slate-300">
              {formatPublicDescription(cert.description)}
            </p>
          )}

          {cert.skills.length > 0 && (
            <div className="mt-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Associated Skills
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {cert.verificationUrl && (
            <a
              href={cert.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ember mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black"
            >
              Verify Credential <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </aside>
      </div>
    </div>,
    document.body
  );
}

/* ========================================================================
   Main Interactive Certification Vault Section
   Compact, single-viewport-friendly obsidian-ember showcase matching
   the portfolio design system while displaying every original certificate
   completely uncropped (`object-contain`).
   ======================================================================== */
export default function Certificates() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [featuredArtworkIdx, setFeaturedArtworkIdx] = useState(0);
  const [artworkSlideDir, setArtworkSlideDir] = useState<1 | -1>(1);
  const [viewerOpen, setViewerOpen] = useState(false);

  const thumbRailRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Dynamic summary statistics derived strictly from CERTIFICATIONS
  const uniqueIssuersCount = useMemo(
    () => new Set(CERTIFICATIONS.map((c) => c.issuer)).size,
    []
  );
  const latestDate = useMemo(() => getLatestDateLabel(CERTIFICATIONS), []);

  // Only non-empty categories with accurate counts
  const categoryCounts = useMemo(() => {
    const map = new Map<CertificationCategory, number>();
    for (const c of CERTIFICATIONS) {
      map.set(c.category, (map.get(c.category) ?? 0) + 1);
    }
    return CERTIFICATION_CATEGORIES.filter((cat) => (map.get(cat) ?? 0) > 0).map((cat) => ({
      category: cat,
      count: map.get(cat) ?? 0,
    }));
  }, []);

  // Filtered certificates
  const filteredCerts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CERTIFICATIONS.filter((cert) => {
      if (selectedCategory !== "All" && cert.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.institution?.toLowerCase().includes(q) ?? false) ||
        (cert.credentialId?.toLowerCase().includes(q) ?? false) ||
        cert.category.toLowerCase().includes(q) ||
        cert.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  // Keep activeIndex valid when filters/search shrink results
  const safeActiveIndex = filteredCerts.length
    ? Math.min(activeIndex, filteredCerts.length - 1)
    : 0;
  const activeCert = filteredCerts[safeActiveIndex];
  const safeArtworkIdx = activeCert
    ? Math.min(featuredArtworkIdx, Math.max(0, activeCert.artworks.length - 1))
    : 0;
  const activeArtwork = activeCert?.artworks[safeArtworkIdx];

  const selectArtwork = useCallback(
    (nextIdx: number) => {
      if (!activeCert || nextIdx === safeArtworkIdx) return;
      setArtworkSlideDir(nextIdx > safeArtworkIdx ? 1 : -1);
      setFeaturedArtworkIdx(nextIdx);
    },
    [activeCert, safeArtworkIdx]
  );

  const handlePrevArtwork = useCallback(() => {
    if (!activeCert || activeCert.artworks.length <= 1) return;
    setArtworkSlideDir(-1);
    setFeaturedArtworkIdx(
      (prev) => (prev - 1 + activeCert.artworks.length) % activeCert.artworks.length
    );
  }, [activeCert]);

  const handleNextArtwork = useCallback(() => {
    if (!activeCert || activeCert.artworks.length <= 1) return;
    setArtworkSlideDir(1);
    setFeaturedArtworkIdx((prev) => (prev + 1) % activeCert.artworks.length);
  }, [activeCert]);

  const handleStageTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleStageTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || !activeCert || activeCert.artworks.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const dx = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) >= 45) {
      if (dx < 0) handleNextArtwork();
      else handlePrevArtwork();
    }
  };

  const selectCert = useCallback((idx: number) => {
    setActiveIndex(idx);
    setFeaturedArtworkIdx(0);
    setArtworkSlideDir(1);
  }, []);

  const handlePrev = useCallback(() => {
    if (!filteredCerts.length) return;
    setActiveIndex((prev) => (prev - 1 + filteredCerts.length) % filteredCerts.length);
    setFeaturedArtworkIdx(0);
  }, [filteredCerts.length]);

  const handleNext = useCallback(() => {
    if (!filteredCerts.length) return;
    setActiveIndex((prev) => (prev + 1) % filteredCerts.length);
    setFeaturedArtworkIdx(0);
  }, [filteredCerts.length]);

  // Reset active index when filter or query changes
  useEffect(() => {
    setActiveIndex(0);
    setFeaturedArtworkIdx(0);
  }, [selectedCategory, searchQuery]);

  // Smoothly scroll the selected thumbnail into view inside the rail only
  useEffect(() => {
    const rail = thumbRailRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLButtonElement>(`[data-thumb-index="${safeActiveIndex}"]`);
    if (!activeBtn) return;
    const left = activeBtn.offsetLeft - rail.clientWidth / 2 + activeBtn.clientWidth / 2;
    rail.scrollTo({
      left: Math.max(0, left),
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, [safeActiveIndex, prefersReduced]);

  const transition = prefersReduced
    ? { duration: 0.01 }
    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <Section id="certificates" word="CERTIFICATIONS" inverted compact>
      {/* Top Heading + Compact Inline Summary Stats */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={transition}
          className="min-w-0"
        >
          {/* Minimal geometric ember accent detail */}
          <div className="mb-1.5 flex items-center gap-2.5" aria-hidden>
            <span className="h-1.5 w-1.5 rotate-45 bg-ember-500 shadow-[0_0_10px_rgba(255,106,0,0.65)]" />
            <span className="h-px w-10 bg-gradient-to-r from-ember-500 via-ember-500/60 to-transparent" />
            <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-ember-400/90">
              Credentials
            </span>
          </div>

          <h2 className="font-display text-huge uppercase leading-[1.02] text-white">
            Certifications<span className="text-ember-500 text-glow">.</span>
          </h2>

          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-white/60 sm:text-sm">
            Professional certifications and achievements reflecting my continuous learning,
            technical expertise, and commitment to innovation.
          </p>
        </motion.div>

        {/* Dynamic Compact Stat Strip */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 border-l border-ember-500/30 pl-4 sm:grid-cols-4 lg:shrink-0">
          <div>
            <div className="font-display text-2xl font-bold leading-none text-white sm:text-[1.7rem]">
              {CERTIFICATIONS.length}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">
              Certifications
              <span className="block text-[9px] tracking-normal text-ember-400/90">
                {TOTAL_CERTIFICATE_ARTWORKS} artworks
              </span>
            </div>
          </div>
          <div>
            <div className="font-display text-2xl font-bold leading-none text-white sm:text-[1.7rem]">
              {uniqueIssuersCount}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">
              Issuing Orgs
            </div>
          </div>
          <div>
            <div className="font-display text-xl font-bold leading-none text-ember-400 sm:text-[1.45rem]">
              {latestDate}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">
              Latest Issued
            </div>
          </div>
          <div>
            <div className="font-display text-2xl font-bold leading-none text-white sm:text-[1.7rem]">
              {categoryCounts.length}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.16em] text-slate-400">
              Categories
            </div>
          </div>
        </div>
      </div>

      {/* Filter Pills + Compact Search Row */}
      <div className="mt-4 flex flex-col gap-2.5 border-y border-white/[0.07] py-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
          role="tablist"
          aria-label="Filter certifications by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "All"}
            onClick={() => setSelectedCategory("All")}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
              selectedCategory === "All"
                ? "border-ember-500 bg-ember-500 text-black shadow-[0_0_18px_rgba(255,106,0,0.3)]"
                : "border-white/[0.09] bg-white/[0.03] text-slate-300 hover:border-ember-500/40 hover:text-white"
            }`}
          >
            All
            <span
              className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                selectedCategory === "All" ? "bg-black/20 text-black" : "bg-white/[0.07] text-slate-400"
              }`}
            >
              {CERTIFICATIONS.length}
            </span>
          </button>

          {categoryCounts.map(({ category, count }) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition ${
                  active
                    ? "border-ember-500 bg-ember-500 text-black shadow-[0_0_18px_rgba(255,106,0,0.3)]"
                    : "border-white/[0.09] bg-white/[0.03] text-slate-300 hover:border-ember-500/40 hover:text-white"
                }`}
              >
                {category === "Hackathon Winner" && <Trophy className="h-3 w-3" />}
                {category}
                <span
                  className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                    active ? "bg-black/20 text-black" : "bg-white/[0.07] text-slate-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative w-full shrink-0 lg:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search title, issuer, skill…"
            aria-label="Search certifications"
            className="w-full rounded-full border border-white/[0.1] bg-[#060C14]/90 py-1.5 pl-8 pr-8 text-xs text-white placeholder-slate-500 transition focus:border-ember-500/60 focus:outline-none focus:ring-1 focus:ring-ember-500/40"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:text-white"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {/* Main Vault Showcase */}
      {!activeCert || !activeArtwork ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#0B1118]/75 py-16 text-center">
          <Layers className="h-8 w-8 text-slate-500" />
          <p className="mt-3 font-display text-lg font-semibold text-white">
            No matching certificates found
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Try clearing your search term or switching back to All categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-ember-500/50 bg-ember-500/15 px-4 py-1.5 text-xs font-medium text-ember-300 transition hover:bg-ember-500 hover:text-black"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
          </button>
        </div>
      ) : (
        <div
          className="mt-4 space-y-3"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              handlePrev();
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              handleNext();
            }
          }}
        >
          {/* Featured Certificate Card */}
          <div className="relative overflow-hidden rounded-2xl border border-ember-500/25 bg-gradient-to-br from-[#0C121B]/96 via-[#080D14]/98 to-[#06090F] p-3.5 sm:p-5 shadow-[0_24px_64px_rgba(0,0,0,0.6),0_0_32px_rgba(255,106,0,0.05)]">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/55 to-transparent"
              aria-hidden
            />

            {/* Technical corner brackets */}
            <span className="pointer-events-none absolute left-2.5 top-2.5 h-3 w-3 border-l border-t border-ember-500/50" aria-hidden />
            <span className="pointer-events-none absolute right-2.5 top-2.5 h-3 w-3 border-r border-t border-ember-500/50" aria-hidden />
            <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-ember-500/30" aria-hidden />
            <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-3 w-3 border-b border-r border-ember-500/30" aria-hidden />

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCert.id}
                initial={prefersReduced ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { duration: 0.28, ease: "easeOut" }
                }
                className="relative grid gap-4 lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                {/* Left: Crisp Full-Resolution Multi-Image Gallery (separate image nav vs cert nav) */}
                <div className="flex min-w-0 flex-col lg:col-span-6">
                  {/* Clean top bar keeping index, functional image counter & Preview button outside the certificate */}
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded border border-ember-500/35 bg-[#070B11] px-2 py-0.5 font-mono text-[10px] font-semibold text-ember-400">
                        {formatIndex(safeActiveIndex)}
                      </span>
                      {activeCert.artworks.length > 1 && (
                        <button
                          type="button"
                          onClick={handleNextArtwork}
                          title="Click to cycle certificate images"
                          aria-label={`Image ${safeArtworkIdx + 1} of ${activeCert.artworks.length} — click for next image`}
                          className="inline-flex items-center gap-1 rounded border border-ember-500/40 bg-ember-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-ember-300 transition hover:bg-ember-500 hover:text-black"
                        >
                          <Layers className="h-2.5 w-2.5" />
                          {safeArtworkIdx + 1} / {activeCert.artworks.length}
                        </button>
                      )}
                      <span className="hidden font-mono text-[10px] text-slate-500 sm:inline">
                        {activeArtwork.width}×{activeArtwork.height}px
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setViewerOpen(true)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#070B11] px-3 py-1 text-[10px] font-medium text-white transition-colors hover:border-ember-500/60 hover:bg-ember-500 hover:text-black"
                    >
                      <Maximize2 className="h-3 w-3" /> Preview
                    </button>
                  </div>

                  {/* Unobstructed preview stage with side < / > IMAGE arrows & mobile swipe */}
                  <div
                    className="relative flex items-center gap-2"
                    onTouchStart={handleStageTouchStart}
                    onTouchEnd={handleStageTouchEnd}
                  >
                    {activeCert.artworks.length > 1 && (
                      <button
                        type="button"
                        onClick={handlePrevArtwork}
                        aria-label="Previous certificate image"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-[#070B11] text-slate-200 transition hover:border-ember-500 hover:bg-ember-500 hover:text-black sm:h-9 sm:w-9"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => setViewerOpen(true)}
                      aria-label={`Inspect ${activeCert.title} — ${activeArtwork.label} fullscreen`}
                      className="group relative flex h-[250px] min-w-0 flex-1 items-center justify-center overflow-hidden rounded-xl border border-white/[0.12] bg-[#070B11] p-2.5 transition-colors duration-200 hover:border-ember-500/55 sm:h-[310px] lg:h-[340px] xl:h-[375px] focus:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={activeArtwork.image}
                          src={asset(activeArtwork.image)}
                          alt={`${activeCert.title} — ${activeArtwork.label}`}
                          initial={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, x: artworkSlideDir * 20 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, x: artworkSlideDir * -20 }
                          }
                          transition={
                            prefersReduced
                              ? { duration: 0.01 }
                              : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
                          }
                          className="h-auto max-h-full w-auto max-w-full rounded-[4px] object-contain"
                          decoding="async"
                        />
                      </AnimatePresence>
                    </button>

                    {activeCert.artworks.length > 1 && (
                      <button
                        type="button"
                        onClick={handleNextArtwork}
                        aria-label="Next certificate image"
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 bg-[#070B11] text-slate-200 transition hover:border-ember-500 hover:bg-ember-500 hover:text-black sm:h-9 sm:w-9"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  {/* Active image name + clickable artwork thumbnails when multiple images exist */}
                  <div className="mt-2.5 flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="truncate font-medium text-slate-300">
                        {activeArtwork.label}
                      </span>
                      {activeCert.artworks.length > 1 && (
                        <span className="shrink-0 font-mono text-[10px] text-ember-400">
                          {safeArtworkIdx + 1} / {activeCert.artworks.length} images
                        </span>
                      )}
                    </div>

                    {activeCert.artworks.length > 1 && (
                      <div
                        className="flex flex-wrap items-center gap-2"
                        role="tablist"
                        aria-label={`Images for ${activeCert.title}`}
                      >
                        {activeCert.artworks.map((aw, idx) => {
                          const selected = idx === safeArtworkIdx;
                          return (
                            <button
                              key={aw.image}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => selectArtwork(idx)}
                              className={`flex items-center gap-2 rounded-lg border px-2 py-1 text-left transition ${
                                selected
                                  ? "border-ember-500 bg-ember-500/15 text-white shadow-[0_0_12px_rgba(255,106,0,0.2)]"
                                  : "border-white/[0.1] bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-white"
                              }`}
                            >
                              <div className="flex h-8 w-11 shrink-0 items-center justify-center overflow-hidden rounded bg-[#050A11] p-0.5">
                                <img
                                  src={asset(aw.thumbnail)}
                                  alt=""
                                  aria-hidden
                                  className="max-h-full max-w-full object-contain"
                                />
                              </div>
                              <span className="text-[11px] font-medium leading-tight">
                                {aw.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Editorial Details */}
                <div className="flex min-w-0 flex-col lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full border border-ember-500/35 bg-ember-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-ember-400">
                      {activeCert.category === "Hackathon Winner" && <Trophy className="h-3 w-3" />}
                      {activeCert.category}
                    </span>
                    {activeCert.level && (
                      <span className="inline-flex items-center rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                        {activeCert.level}
                      </span>
                    )}
                    <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                      <Calendar className="h-3 w-3 text-ember-400" />
                      {activeCert.issueDate}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold uppercase leading-[1.02] tracking-tight text-white sm:text-3xl lg:text-[2rem]">
                    {activeCert.title}
                  </h3>

                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5 font-medium text-white">
                      <Building2 className="h-3.5 w-3.5 text-ember-400" />
                      {activeCert.issuer}
                    </span>
                    {activeCert.institution && (
                      <span className="text-slate-400">· {activeCert.institution}</span>
                    )}
                  </div>

                  {activeCert.description && (
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                      {formatPublicDescription(activeCert.description)}
                    </p>
                  )}

                  {/* Compact Verified Meta Chips */}
                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                    {activeCert.credentialId && (
                      <span className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-200">
                        <Hash className="h-3 w-3 shrink-0 text-ember-400" />
                        <span className="truncate">{activeCert.credentialId}</span>
                      </span>
                    )}

                    {activeCert.score && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200">
                        <Sparkles className="h-3 w-3 text-amber-400" />
                        Score: {activeCert.score}
                      </span>
                    )}

                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300">
                      <Award className="h-3 w-3 text-ember-400" />
                      {activeCert.credentialType}
                    </span>
                  </div>

                  {activeCert.scoreBreakdown && (
                    <p className="mt-1.5 font-mono text-[10px] text-slate-400">
                      {activeCert.scoreBreakdown}
                    </p>
                  )}

                  {/* Skills */}
                  {activeCert.skills.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {activeCert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Action Bar */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setViewerOpen(true)}
                        className="btn-ember inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold uppercase tracking-wider text-black"
                      >
                        <Eye className="h-3.5 w-3.5" /> View Certificate
                      </button>

                      {activeCert.verificationUrl && (
                        <a
                          href={activeCert.verificationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition hover:border-ember-500/50 hover:text-ember-300"
                        >
                          Verify Credential <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    {filteredCerts.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handlePrev}
                          aria-label="Previous certificate"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition hover:border-ember-500/60 hover:bg-ember-500/15 hover:text-white"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="min-w-[52px] text-center font-mono text-[11px] text-slate-300">
                          <span className="font-semibold text-ember-400">
                            {formatIndex(safeActiveIndex)}
                          </span>{" "}
                          / {String(filteredCerts.length).padStart(2, "0")}
                        </span>
                        <button
                          type="button"
                          onClick={handleNext}
                          aria-label="Next certificate"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition hover:border-ember-500/60 hover:bg-ember-500/15 hover:text-white"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Interactive Horizontal Thumbnail Gallery Rail */}
          <div className="relative">
            <div
              ref={thumbRailRef}
              className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2 pt-1 [scrollbar-color:rgba(255,106,0,0.45)_transparent] [scrollbar-width:thin]"
              aria-label="Certificate thumbnail gallery"
            >
              {filteredCerts.map((cert, idx) => {
                const isSelected = idx === safeActiveIndex;
                return (
                  <button
                    key={cert.id}
                    type="button"
                    data-thumb-index={idx}
                    onClick={() => selectCert(idx)}
                    aria-label={`Select certificate ${idx + 1}: ${cert.title}`}
                    aria-pressed={isSelected}
                    className={`group relative flex w-[168px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border p-2 text-left transition-all duration-300 sm:w-[186px] ${
                      isSelected
                        ? "border-ember-500 bg-gradient-to-b from-[#161E2A] to-[#0B1118] shadow-[0_0_22px_rgba(255,106,0,0.22)] -translate-y-0.5"
                        : "border-white/[0.08] bg-[#0B1118]/80 hover:border-ember-500/40 hover:bg-[#101822]"
                    }`}
                  >
                    <div className="relative flex h-[74px] w-full items-center justify-center overflow-hidden rounded-lg border border-white/[0.08] bg-[#070B11] p-1">
                      <img
                        src={asset(cert.thumbnail)}
                        alt={`${cert.title} thumbnail`}
                        loading="lazy"
                        decoding="async"
                        className={`max-h-full max-w-full w-auto h-auto rounded-[3px] object-contain transition-opacity duration-200 ${
                          isSelected ? "opacity-100" : "opacity-85 group-hover:opacity-100"
                        }`}
                      />
                      <span
                        className={`absolute left-1 top-1 rounded px-1 py-0.2 font-mono text-[9px] font-semibold ${
                          isSelected
                            ? "bg-ember-500 text-black"
                            : "bg-black/75 text-slate-300"
                        }`}
                      >
                        {formatIndex(idx)}
                      </span>
                      {cert.artworks.length > 1 && (
                        <span className="absolute right-1 top-1 rounded bg-black/75 px-1 py-0.2 font-mono text-[9px] text-amber-300">
                          ×{cert.artworks.length}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 min-w-0">
                      <p
                        className={`truncate text-[11px] font-semibold leading-snug ${
                          isSelected ? "text-white" : "text-slate-300 group-hover:text-white"
                        }`}
                      >
                        {cert.title}
                      </p>
                      <div className="mt-0.5 flex items-center justify-between gap-1 text-[10px] text-slate-500">
                        <span className="truncate">{cert.issuerTag}</span>
                        <span className="shrink-0 font-mono">{cert.issueDate}</span>
                      </div>
                    </div>

                    {isSelected && (
                      <span
                        className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-ember-500 shadow-[0_0_8px_#FF6A00]"
                        aria-hidden
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle count footer */}
          <div className="flex items-center justify-end text-[10px] font-mono text-slate-400">
            Showing {safeActiveIndex + 1} of {filteredCerts.length}
            {filteredCerts.length !== CERTIFICATIONS.length ? ` (filtered from ${CERTIFICATIONS.length})` : ""}
          </div>
        </div>
      )}

      {/* Fullscreen Zoom Viewer Modal */}
      {viewerOpen && activeCert && (
        <CertificateViewerModal
          items={filteredCerts}
          activeIndex={safeActiveIndex}
          artworkIndex={safeArtworkIdx}
          onSelectCert={(idx) => setActiveIndex(idx)}
          onSelectArtwork={(idx) => setFeaturedArtworkIdx(idx)}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </Section>
  );
}
