import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Section from "./Section";
import {
  SiPython,
  SiC,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiKotlin,
  SiHtml5,
  SiCss,
  SiPytorch,
  SiTensorflow,
  SiScikitlearn,
  SiOpencv,
  SiYolo,
  SiMediapipe,
  SiGooglegemini,
  SiNumpy,
  SiPandas,
  SiReact,
  SiVite,
  SiTailwindcss,
  SiThreedotjs,
  SiChartdotjs,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiPrisma,
  SiPostgresql,
  SiFirebase,
  SiSocketdotio,
  SiSqlite,
  SiAndroid,
  SiJetpackcompose,
  SiGit,
  SiDocker,
  SiNpm,
  SiVercel,
  SiLinux,
} from "react-icons/si";
import {
  Brain,
  Code2,
  Layout,
  Server,
  Smartphone,
  Wrench,
  Sparkles,
  BarChart3,
  Webhook,
} from "lucide-react";

type TechItem = {
  name: string;
  icon: ReactNode;
  accent: string;
  /** Optional secondary color for dual/multicolor tech accents (top hairline gradient). */
  topGradient?: string;
};

type SkillCategory = {
  title: string;
  icon: ReactNode;
  span: string;
  featured?: boolean;
  items: TechItem[];
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "AI/ML Technologies",
    icon: <Brain className="h-4 w-4 text-ember-500" />,
    span: "md:col-span-2 lg:col-span-7",
    featured: true,
    items: [
      { name: "PyTorch", icon: <SiPytorch />, accent: "#EE4C2C" },
      { name: "TensorFlow", icon: <SiTensorflow />, accent: "#FF6F00" },
      { name: "Scikit-learn", icon: <SiScikitlearn />, accent: "#F7931E" },
      {
        name: "OpenCV",
        icon: <SiOpencv />,
        accent: "#5C3EE8",
        topGradient: "linear-gradient(90deg, transparent, #FF3B30, #34C759, #3B82F6, transparent)",
      },
      { name: "YOLO", icon: <SiYolo />, accent: "#00D8FF" },
      { name: "MediaPipe", icon: <SiMediapipe />, accent: "#00A3B5" },
      {
        name: "Gemini",
        icon: <SiGooglegemini />,
        accent: "#60A5FA",
        topGradient: "linear-gradient(90deg, transparent, #4E8CFF, #A855F7, transparent)",
      },
      { name: "GANs", icon: <Sparkles className="h-4 w-4" />, accent: "#FF6A00" },
      { name: "NumPy", icon: <SiNumpy />, accent: "#4DABCF" },
      { name: "Pandas", icon: <SiPandas />, accent: "#E70488" },
      { name: "Matplotlib", icon: <BarChart3 className="h-4 w-4" />, accent: "#FF8A00" },
    ],
  },
  {
    title: "Programming Languages",
    icon: <Code2 className="h-4 w-4 text-ember-500" />,
    span: "md:col-span-2 lg:col-span-5",
    featured: true,
    items: [
      {
        name: "Python",
        icon: <SiPython />,
        accent: "#3776AB",
        topGradient: "linear-gradient(90deg, transparent, #3776AB, #FFD43B, transparent)",
      },
      { name: "C", icon: <SiC />, accent: "#A8B9CC" },
      { name: "C++", icon: <SiCplusplus />, accent: "#0086D4" },
      { name: "JavaScript", icon: <SiJavascript />, accent: "#F7DF1E" },
      { name: "TypeScript", icon: <SiTypescript />, accent: "#3178C6" },
      { name: "Kotlin", icon: <SiKotlin />, accent: "#9B6BFF" },
      { name: "HTML5", icon: <SiHtml5 />, accent: "#E34F26" },
      { name: "CSS", icon: <SiCss />, accent: "#2965F1" },
    ],
  },
  {
    title: "Frontend Development",
    icon: <Layout className="h-4 w-4 text-ember-500" />,
    span: "md:col-span-1 lg:col-span-5",
    items: [
      { name: "React", icon: <SiReact />, accent: "#61DAFB" },
      { name: "TypeScript", icon: <SiTypescript />, accent: "#3178C6" },
      { name: "Vite", icon: <SiVite />, accent: "#8B6FFF" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, accent: "#38BDF8" },
      { name: "Three.js", icon: <SiThreedotjs />, accent: "#E5E7EB" },
      { name: "HTML5", icon: <SiHtml5 />, accent: "#E34F26" },
      { name: "CSS", icon: <SiCss />, accent: "#2965F1" },
      { name: "Chart.js", icon: <SiChartdotjs />, accent: "#FF6384" },
    ],
  },
  {
    title: "Backend & Data",
    icon: <Server className="h-4 w-4 text-ember-500" />,
    span: "md:col-span-1 lg:col-span-7",
    items: [
      { name: "Node.js", icon: <SiNodedotjs />, accent: "#4CAF50" },
      { name: "Express", icon: <SiExpress />, accent: "#E5E7EB" },
      { name: "FastAPI", icon: <SiFastapi />, accent: "#00B5A5" },
      { name: "REST APIs", icon: <Webhook className="h-4 w-4" />, accent: "#FF8A00" },
      { name: "Prisma ORM", icon: <SiPrisma />, accent: "#A5B4FC" },
      { name: "PostgreSQL / PostGIS", icon: <SiPostgresql />, accent: "#5A8DEE" },
      { name: "Firebase", icon: <SiFirebase />, accent: "#FFCA28" },
      { name: "Socket.io", icon: <SiSocketdotio />, accent: "#E5E7EB" },
      { name: "SQLite", icon: <SiSqlite />, accent: "#4DA8DA" },
    ],
  },
  {
    title: "App Development",
    icon: <Smartphone className="h-4 w-4 text-ember-500" />,
    span: "md:col-span-1 lg:col-span-5",
    items: [
      { name: "Kotlin", icon: <SiKotlin />, accent: "#9B6BFF" },
      { name: "Android", icon: <SiAndroid />, accent: "#3DDC84" },
      { name: "Jetpack Compose", icon: <SiJetpackcompose />, accent: "#4E8CFF" },
      { name: "Firebase", icon: <SiFirebase />, accent: "#FFCA28" },
      { name: "FastAPI", icon: <SiFastapi />, accent: "#00B5A5" },
    ],
  },
  {
    title: "Development Tools & DevOps",
    icon: <Wrench className="h-4 w-4 text-ember-500" />,
    span: "md:col-span-1 lg:col-span-7",
    items: [
      { name: "Git", icon: <SiGit />, accent: "#F05032" },
      { name: "Docker", icon: <SiDocker />, accent: "#2496ED" },
      { name: "npm", icon: <SiNpm />, accent: "#EA4335" },
      { name: "Vercel", icon: <SiVercel />, accent: "#F5F5F5" },
      { name: "Linux", icon: <SiLinux />, accent: "#FCC624" },
    ],
  },
];

function TechTile({ item, featured }: { item: TechItem; featured?: boolean }) {
  const topLine =
    item.topGradient ??
    `linear-gradient(90deg, transparent, ${item.accent}, transparent)`;

  return (
    <div
      className={`group/tile relative flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/[0.09] bg-[#0B1118]/94 transition-[transform,background-color,border-color,box-shadow] ease-out hover:-translate-y-0.5 hover:bg-[#10161E] ${
        featured ? "px-3 py-2" : "px-2.5 py-1.5"
      }`}
      style={{
        transitionDuration: "250ms",
        boxShadow: "0 6px 18px rgba(0,0,0,0.38)",
      }}
    >
      {/* Accent-colored border glow layer on hover */}
      <span
        className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity ease-out group-hover/tile:opacity-100"
        style={{
          transitionDuration: "250ms",
          boxShadow: `inset 0 0 0 1px ${item.accent}66, 0 0 18px ${item.accent}24`,
        }}
        aria-hidden
      />

      {/* Illuminated colored top edge (miniature Arcade Game card signature) */}
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-65 transition-opacity ease-out group-hover/tile:opacity-100"
        style={{
          transitionDuration: "250ms",
          background: topLine,
        }}
        aria-hidden
      />

      {/* Soft ambient accent glow */}
      <span
        className="pointer-events-none absolute -right-5 -top-5 h-14 w-14 rounded-full opacity-0 blur-xl transition-opacity ease-out group-hover/tile:opacity-35"
        style={{
          transitionDuration: "250ms",
          background: item.accent,
        }}
        aria-hidden
      />

      {/* Colored bordered icon pedestal */}
      <span
        className={`relative grid shrink-0 place-items-center rounded-lg border bg-[#060C14]/92 transition-shadow ease-out ${
          featured ? "h-8 w-8 text-[17px]" : "h-7 w-7 text-[15px]"
        }`}
        style={{
          color: item.accent,
          borderColor: `${item.accent}45`,
          boxShadow: `inset 0 0 12px ${item.accent}1A`,
          transitionDuration: "250ms",
        }}
        aria-hidden
      >
        <span
          className="transition-all ease-out group-hover/tile:drop-shadow-[0_0_6px_currentColor]"
          style={{ transitionDuration: "250ms" }}
        >
          {item.icon}
        </span>
      </span>

      {/* Crisp bold skill name */}
      <span
        className={`relative truncate font-semibold tracking-[0.01em] text-white/90 transition-colors ease-out group-hover/tile:text-white ${
          featured ? "text-[13px]" : "text-xs"
        }`}
        style={{ transitionDuration: "250ms" }}
      >
        {item.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Section id="skills" word="SKILLS">
      <div ref={ref}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 data-reveal className="font-display text-huge uppercase leading-[1.05] text-white">
              Skills<span className="text-ember-500 text-glow">.</span>
            </h2>
            <p data-reveal className="mt-3 max-w-2xl text-sm sm:text-base text-white/60">
              A toolkit for turning raw data into intelligence — from language mastery and ML core
              pipelines to vector databases and Generative AI.
            </p>
          </div>
        </div>

        {/* Compact Asymmetric Technology Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.article
              key={category.title}
              onMouseMove={onMove}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl border bg-[#0B1118]/88 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-ember-500/45 hover:shadow-[0_20px_48px_rgba(0,0,0,0.55),0_0_28px_rgba(255,106,0,0.1)] ${
                category.featured
                  ? "border-ember-500/25 p-5 sm:p-6"
                  : "border-white/[0.08] p-4 sm:p-5"
              } ${category.span}`}
            >
              {/* Top illuminated ember edge */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember-500/60 to-transparent transition-opacity duration-500 ${
                  category.featured ? "opacity-90" : "opacity-0 group-hover:opacity-80"
                }`}
                aria-hidden
              />

              {/* Cursor-following spotlight */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(320px circle at var(--mx,50%) var(--my,50%), rgba(255,106,0,0.13), transparent 72%)",
                }}
                aria-hidden
              />

              {/* Category header */}
              <div className="relative mb-4 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`grid shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                      category.featured
                        ? "h-9 w-9 border-ember-500/35 bg-ember-500/15"
                        : "h-8 w-8 border-ember-500/25 bg-ember-500/10 group-hover:border-ember-500/40"
                    }`}
                  >
                    {category.icon}
                  </span>
                  <h3
                    className={`truncate font-condensed font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] ${
                      category.featured ? "text-sm sm:text-base" : "text-xs sm:text-sm"
                    }`}
                  >
                    {category.title}
                  </h3>
                </div>

                {category.featured && (
                  <span className="hidden shrink-0 rounded-full border border-ember-500/30 bg-ember-500/10 px-2.5 py-0.5 font-condensed text-[10px] font-medium uppercase tracking-[0.18em] text-ember-400 sm:inline-block">
                    Core Focus
                  </span>
                )}
              </div>

              {/* Technology logo tiles */}
              <div className="relative flex flex-wrap gap-2 sm:gap-2.5">
                {category.items.map((item) => (
                  <TechTile
                    key={`${category.title}-${item.name}`}
                    item={item}
                    featured={category.featured}
                  />
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
