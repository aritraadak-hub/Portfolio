import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const bufRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bufRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector(".line"),
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const back = () => {
    const lenis = window.__lenis;
    if (lenis) lenis.scrollTo(0, { duration: 1.4 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-[#050A12]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-10 sm:py-14">
        {/* animated divider */}
        <div ref={bufRef} className="mb-8 h-px w-full origin-left bg-gradient-to-r from-ember-500 via-ember-500/30 to-transparent">
          <div className="line h-px w-full" />
        </div>

        <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <button onClick={back} className="group flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}uploads/logo.png`}
                alt="Portfolio logo"
                className="h-9 w-auto object-contain drop-shadow-[0_0_12px_rgba(255,106,0,0.45)] transition-transform duration-200 group-hover:scale-105"
              />
              <span className="font-condensed text-sm uppercase tracking-[0.2em] text-white/70">
                Aritra <span className="text-ember-500">Adak</span>
              </span>
            </button>
            <p className="mt-2 max-w-xs text-xs text-white/40">
              AI/ML developer building practical machine learning systems.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-white/50">
            <a href="https://github.com/aritraadak-hub" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ember-500">GitHub</a>
            <a href="https://www.linkedin.com/in/aritra-adak-941408395/" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ember-500">LinkedIn</a>
            <a href={profile.googleSkills} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ember-500">Google Skills</a>
            <a href={`mailto:${profile.email}`} className="transition-colors hover:text-ember-500">Email</a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-5 text-xs text-white/35 sm:flex-row">
          <p>© {new Date().getFullYear()} Aritra Adak. All rights reserved.</p>
          <button onClick={back} className="flex items-center gap-2 transition-colors hover:text-ember-500">
            Back to top <span aria-hidden>↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}