import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { useParallax } from "@/hooks/use-scroll";

type SectionProps = {
  id: string;
  word: string;
  children: ReactNode;
  inverted?: boolean;
  compact?: boolean;
};

/**
 * Full-width cinematic section with a massive background title.
 */
export default function Section({ id, word, children, inverted = false, compact = false }: SectionProps) {
  const wordRef = useRef<HTMLDivElement>(null);
  useParallax(wordRef, 0.3);

  useEffect(() => {
    const el = wordRef.current;
    if (!el) return;
    const fit = () => {
      const chars = word.length;
      if (chars < 1) return;
      const vw = window.innerWidth;
      const px = Math.max(Math.floor(vw / (chars * 0.6)), 48);
      el.style.fontSize = `${px}px`;
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [word]);

  return (
    <section
      id={id}
      className={`relative scroll-mt-16 overflow-hidden ${
        compact ? "py-10 sm:py-11 lg:pt-14 lg:pb-6 xl:pt-16 xl:pb-7" : "py-14 sm:py-18 lg:py-24"
      } ${
        inverted ? "bg-[#080F17]/90 border-y border-white/[0.045]" : "bg-transparent"
      }`}
    >
      {/* Subtle top ember hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/20 to-transparent"
        aria-hidden
      />

      {/* Background typography */}
      <div
        ref={wordRef}
        className="giant-bg absolute inset-x-0 top-4 whitespace-nowrap text-center leading-none select-none pointer-events-none opacity-80"
        aria-hidden
      >
        {word}
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">{children}</div>
    </section>
  );
}