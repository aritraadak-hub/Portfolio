import { useEffect, useState } from "react";
import { scrollToId } from "@/hooks/use-lenis";
import { FileText, Users } from "lucide-react";

const NAV = [
  { name: "HOME", href: "#home" },
  { name: "ABOUT", href: "#about" },
  { name: "SKILLS", href: "#skills" },
  { name: "WORK", href: "#projects" },
  { name: "EDUCATION", href: "#education" },
  { name: "TIMELINE", href: "#timeline" },
  { name: "CERTIFICATES", href: "#certificates" },
  { name: "CONTACT", href: "#contact" },
];

type NavigationProps = {
  onOpenResume?: () => void;
  onOpenTeam?: () => void;
};

export default function Navigation({ onOpenResume, onOpenTeam }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = ["home", "about", "skills", "projects", "github", "education", "google-journey", "timeline", "certificates", "honours", "contact"];
    const sectionToNav: Record<string, string> = {
      home: "#home",
      about: "#about",
      skills: "#skills",
      projects: "#projects",
      github: "#projects",
      education: "#education",
      "google-journey": "#education",
      timeline: "#timeline",
      certificates: "#certificates",
      honours: "#certificates",
      contact: "#contact",
    };

    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, sy / docHeight)) : 0);

      let current = "#home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) {
          current = sectionToNav[id] || `#${id}`;
        }
      }
      setActive(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    scrollToId(href);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.07] bg-[#050A12]/88 backdrop-blur-xl shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          : "border-b border-white/[0.04] bg-[#050A12]/45 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-2.5 sm:py-3">
        {/* Brand / Logo */}
        <button onClick={() => go("#home")} className="group flex items-center gap-2.5 shrink-0">
          <img
            src={`${import.meta.env.BASE_URL}uploads/logo.png`}
            alt="Portfolio logo"
            className="h-7 sm:h-8 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,106,0,0.45)] transition-transform duration-200 group-hover:scale-105"
          />
          <span className="font-condensed text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
            Aritra <span className="text-ember-500">Adak</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-3.5 xl:gap-5 lg:flex">
          {NAV.map((n) => (
            <button
              key={n.href}
              onClick={() => go(n.href)}
              className={`relative py-1 font-condensed text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                active === n.href ? "text-ember-500" : "text-white/55 hover:text-white"
              }`}
            >
              {n.name}
              <span
                className={`absolute -bottom-0.5 left-0 h-[1.5px] bg-ember-500 transition-all duration-300 ${
                  active === n.href ? "w-full opacity-100" : "w-0 opacity-0"
                }`}
              />
            </button>
          ))}

          <div className="ml-1 flex items-center gap-2">
            <button
              onClick={() => (onOpenTeam ? onOpenTeam() : go("#contact"))}
              className="group flex items-center gap-1.5 rounded-full border border-ember-500/45 bg-ember-500/10 px-3.5 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-[0.16em] text-ember-400 transition-all hover:bg-ember-500 hover:text-[#120800] hover:shadow-[0_0_22px_rgba(255,106,0,0.4)]"
            >
              <Users className="h-3 w-3 opacity-80 group-hover:opacity-100" />
              <span>4 LOOPS</span>
            </button>

            {onOpenResume && (
              <button
                onClick={onOpenResume}
                className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 font-condensed text-[11px] font-medium uppercase tracking-[0.14em] text-white/80 transition-all hover:border-ember-500/55 hover:text-ember-400"
              >
                <FileText className="h-3 w-3 text-ember-500" />
                <span>Resume</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="grid h-9 w-9 place-items-center rounded-lg border border-white/12 bg-white/[0.03] lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation-menu"
        >
          <div className="space-y-1.5">
            <span className={`block h-px w-[18px] bg-white transition-all ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`block h-px w-[18px] bg-white transition-all ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px w-[18px] bg-white transition-all ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {/* Thin Ember Scroll Progress Indicator */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left bg-gradient-to-r from-ember-600 via-ember-500 to-ember-400"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />

      {/* Mobile Drawer */}
      <div
        id="mobile-navigation-menu"
        className={`lg:hidden overflow-y-auto bg-[#050A12]/96 backdrop-blur-2xl transition-all duration-300 ${
          open ? "max-h-[85vh] border-b border-white/10" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-2 px-6 py-5">
          {NAV.map((n) => (
            <button
              key={n.href}
              onClick={() => go(n.href)}
              className={`py-2 text-left font-condensed text-sm uppercase tracking-[0.2em] border-b border-white/[0.04] ${
                active === n.href ? "text-ember-500 font-semibold" : "text-white/75"
              }`}
            >
              {n.name}
            </button>
          ))}

          {onOpenTeam && (
            <button
              onClick={() => {
                setOpen(false);
                onOpenTeam();
              }}
              className="mt-2 flex items-center gap-2 py-2 text-left font-condensed text-sm uppercase tracking-[0.2em] text-ember-400"
            >
              <Users className="h-4 w-4 text-ember-500" />
              <span>4 LOOPS</span>
            </button>
          )}

          {onOpenResume && (
            <button
              onClick={() => {
                setOpen(false);
                onOpenResume();
              }}
              className="flex items-center gap-2 py-2 text-left font-condensed text-sm uppercase tracking-[0.2em] text-white/80 hover:text-ember-400"
            >
              <FileText className="h-4 w-4 text-ember-500" />
              <span>View Resume</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
