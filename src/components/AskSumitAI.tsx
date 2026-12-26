import { useState, useRef, useEffect } from "react";
import { Bot, X, Send, Sparkles, User, ArrowRight, RotateCcw, FileText, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToId } from "@/hooks/use-lenis";
import {
  profile,
  interests,
  skillTrees,
  projects,
  education,
} from "@/lib/data";
import type { Project } from "@/lib/data";
import {
  ARCADE_PROFILE,
  ARCADE_GAMES,
  CLOUD_SKILL_BADGES,
} from "@/lib/googleArcadeData";
import { TIMEMACHINE_MILESTONES } from "@/lib/achievementHonorsData";
import { CERTIFICATIONS, CERTIFICATION_CATEGORIES } from "@/lib/certificatesData";

type MessageAction = {
  label: string;
  href?: string;
  type?: "scroll" | "resume" | "external";
};

type Message = {
  id: string;
  sender: "user" | "ai";
  text: string;
  action?: MessageAction;
};

type AskSumitAIProps = {
  onOpenResume?: () => void;
};

const SUGGESTIONS = [
  "Who is Aritra Adak?",
  "Which projects has he built?",
  "What hackathons has he won?",
  "What are Aritra's strongest skills?",
  "What certifications does he have?",
  "What is his educational background?",
  "Google Arcade Gold League stats?",
  "How can I contact or hire him?",
];

/* Derived strictly from live imported portfolio data (single source of truth) */
const WINNER_PROJECTS = projects.filter((p) => p.areas.includes("award"));
const DEPLOYED_PROJECTS = projects.filter((p) => p.status === "deployed");
const WINNER_CERTIFICATES = CERTIFICATIONS.filter((c) => c.category === "Hackathon Winner");
const UNIQUE_ISSUERS = Array.from(new Set(CERTIFICATIONS.map((c) => c.issuer)));

const WINS_MILESTONE = TIMEMACHINE_MILESTONES.find((m) => m.id === "m-2026-wins");
const FINALIST_MILESTONE = TIMEMACHINE_MILESTONES.find((m) => m.id === "m-2026-finalist");
const NATIONAL_MILESTONE = TIMEMACHINE_MILESTONES.find((m) => m.id === "m-2026-hack");

const HONOURS_SUMMARY = [
  "Space Robotics & Microwave Technology Summit & Business Pitch Competition — 19 Dec 2026",
  "NASA Space Apps Challenge — Dec 2026",
  "Bug Busters : Code Kolkata — 30 Nov 2026",
];

const TEAM_4_LOOPS = {
  name: "Team 4 LOOPS",
  members: "Aritra Pal (Presentation & Showcase Lead), Ayan Kumar Mondal (Lead Developer), Arpan Biswas (Team Lead & Developer), and Aritra Adak (Innovation & Solution Lead)",
  aritraRole: "Innovation & Solution Lead — focuses on idea generation, technical decisions, solution design, and hands-on development.",
};

const OUT_OF_SCOPE_LEGACY_TERMS = [
  "flyrank",
  "gyanverse",
  "beyondword",
  "emotion reader",
  "railsaarthi",
  "sih26028",
  "nextgrade",
  "airline delay",
  "flight delay",
  "karigarsetu",
  "exam proctoring",
  "srmu",
  "ramswaroop",
  "lucknow",
  "aliganj",
  "binnaguri",
  "kendriya vidyalaya",
  "army public school",
  "leetcode",
  "diamond league",
  "gdg lucknow",
  "anthropic",
  "ibm",
  "deloitte",
  "tata",
  "tcs",
  "hackarena",
  "meghdrishti",
  "vicodathon",
  "sumit",
  "bharti",
  "parkinson",
];

const matchesKeyword = (cleanText: string, kw: string): boolean => {
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(?:^|\\s)${escaped}(?:\\s|$)`, "i").test(cleanText);
};

const normalizeText = (raw: string): string =>
  raw
    .toLowerCase()
    .replace(/[?!.,;:'"’“”()[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function findProjectInQuery(clean: string): Project | null {
  // Sort longest title first so "aeroatlas 2.0" matches before "aeroatlas"
  const ordered = [...projects].sort((a, b) => b.title.length - a.title.length);
  for (const proj of ordered) {
    const t = normalizeText(proj.title);
    const slug = normalizeText(proj.slug.replace(/-/g, " "));
    if (clean.includes(t) || (slug.length >= 4 && clean.includes(slug))) {
      return proj;
    }
    if (t === "aeroatlas 2 0" && (clean.includes("aeroatlas 2") || clean.includes("aero atlas 2"))) {
      return proj;
    }
    if (t === "aeroatlas" && clean.includes("aero atlas") && !clean.includes("2")) {
      return proj;
    }
    if (t === "type e" && (clean.includes("type.e") || matchesKeyword(clean, "typee"))) {
      return proj;
    }
  }
  return null;
}

function formatProjectReply(proj: Project): { text: string; action: MessageAction } {
  const techList = proj.technologies.join(", ");
  const lines = [
    `**${proj.title}** — *${proj.category}*`,
    `• **Status**: ${proj.statusLabel}`,
    `• **Overview**: ${proj.blurb}`,
    `• **Tech Stack**: ${techList}`,
  ];
  if (proj.demo) lines.push(`• **Live Demo**: ${proj.demo}`);
  if (proj.repository) lines.push(`• **GitHub**: ${proj.repository}`);

  return {
    text: lines.join("\n"),
    action: proj.demo
      ? { label: `Open ${proj.title} Demo`, href: proj.demo, type: "external" }
      : { label: "Explore Selected Work", href: "#projects", type: "scroll" },
  };
}

/**
 * Generates compact, grounded context from live portfolio modules for an optional
 * server-side AI proxy endpoint (keeps all API keys off client browsers).
 */
function buildGroundedSystemContext(): string {
  const eduText = education
    .map(
      (e) =>
        `- ${e.degree} ${e.major} ${e.specialization} at ${e.institution}, ${e.location} (${e.duration}, ${e.status}). ${e.label}: ${e.courses.join(", ")}.`
    )
    .join("\n");

  const skillsText = skillTrees
    .map((g) => `- ${g.category}: ${g.items.map((i) => i.name).join(", ")}`)
    .join("\n");

  const projText = projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}): ${p.statusLabel}. ${p.blurb} Stack: ${p.technologies.join(", ")}.`
    )
    .join("\n");

  const certText = CERTIFICATIONS.map(
    (c) => `- ${c.title} | ${c.issuer} | ${c.issueDate} | ${c.category}${c.credentialId ? ` | ID: ${c.credentialId}` : ""}`
  ).join("\n");

  const milestoneText = TIMEMACHINE_MILESTONES.map(
    (m) => `- ${m.dateRange}: ${m.role} (${m.organization}). ${m.points.join(" ")}`
  ).join("\n");

  return [
    `You are Ask Aritra AI, the official portfolio assistant for ${profile.fullName}.`,
    `STRICT RULES: Answer ONLY using the verified portfolio data below. Never invent grades, CGPA, internships, jobs, projects, statistics, or certificates. If something is not listed below, say clearly that it is not available in Aritra Adak's portfolio. Be concise, friendly, and professional.`,
    `\nPROFILE:\nName: ${profile.fullName}\nTitle: ${profile.title}\nLocation: ${profile.location}\nEmail: ${profile.email}\nPhone: ${profile.phone}\nGitHub: https://github.com/${profile.githubHandle}\nLinkedIn: ${profile.social.find((s) => s.name === "LinkedIn")?.href ?? ""}\nGoogle Skills: ${profile.googleSkills}\nSummary: ${profile.description.join(" ")}\nFocus Areas: ${interests.join(", ")}`,
    `\nTEAM:\n${TEAM_4_LOOPS.name}: ${TEAM_4_LOOPS.members}. Aritra's role: ${TEAM_4_LOOPS.aritraRole}`,
    `\nEDUCATION (no grades/CGPA published):\n${eduText}`,
    `\nTECHNICAL SKILLS (no proficiency percentages claimed):\n${skillsText}`,
    `\nPROJECTS (${projects.length} total):\n${projText}`,
    `\nTIMELINE MILESTONES:\n${milestoneText}`,
    `\nHONOURS EXHIBITION:\n${HONOURS_SUMMARY.map((h) => `- ${h}`).join("\n")}`,
    `\nGOOGLE ARCADE & SKILLS BOOST:\nLeague: ${ARCADE_PROFILE.league} | Total Profile Points: ${ARCADE_PROFILE.totalPoints} | Total Profile Badges: ${ARCADE_PROFILE.totalProfileBadges} | Arcade Games: ${ARCADE_PROFILE.arcadeGameCount} | Cloud Skill Badges: ${ARCADE_PROFILE.skillBadgeCount} (Verified ${ARCADE_PROFILE.verifiedDate})`,
    `\nCERTIFICATIONS (${CERTIFICATIONS.length} total):\n${certText}`,
  ].join("\n");
}

function FormattedText({ text, isUser = false }: { text: string; isUser?: boolean }) {
  const lines = text.split("\n");

  return (
    <div className="space-y-1.5 break-words">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) {
          return <div key={lineIdx} className="h-1" />;
        }
        const isBullet = line.startsWith("• ") || line.startsWith("- ");
        const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);
        return (
          <p key={lineIdx} className={isBullet ? "pl-3.5 -indent-2 leading-relaxed" : "leading-relaxed"}>
            {parts.map((part, partIdx) => {
              if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
                const boldContent = part.slice(2, -2);
                return (
                  <strong
                    key={partIdx}
                    className={isUser ? "font-bold text-[#140a02]" : "font-semibold text-white"}
                  >
                    {boldContent}
                  </strong>
                );
              }
              if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
                const italicContent = part.slice(1, -1);
                return (
                  <em
                    key={partIdx}
                    className={isUser ? "italic text-[#140a02]/85" : "italic text-white/90"}
                  >
                    {italicContent}
                  </em>
                );
              }
              return <span key={partIdx}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export default function AskSumitAI({ onOpenResume }: AskSumitAIProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: `Hello! I'm **${profile.name}'s** portfolio assistant. Ask me about his **${projects.length} projects**, **hackathon wins**, **skills**, **education**, **${CERTIFICATIONS.length} certifications**, or **Google Arcade Gold League** journey!`,
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const lastTopicRef = useRef<string | null>(null);
  const lastProjectRef = useRef<Project | null>(null);
  const fallbackTurnRef = useRef<number>(0);

  // Clear any legacy client API keys from previous visits to guarantee zero key leakage
  useEffect(() => {
    try {
      localStorage.removeItem("sumit_gemini_api_key");
    } catch {
      // Storage access restricted
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const clearChat = () => {
    lastTopicRef.current = null;
    lastProjectRef.current = null;
    fallbackTurnRef.current = 0;
    setMessages([
      {
        id: "welcome-reset",
        sender: "ai",
        text: `Chat cleared. What would you like to know about ${profile.name}'s projects, skills, certifications, or achievements?`,
      },
    ]);
  };

  const queryLocalKnowledge = (query: string): { text: string; action?: MessageAction } => {
    const raw = query.trim().toLowerCase();
    const clean = normalizeText(raw);
    const words = clean.split(" ").filter(Boolean);
    const hasPhrase = (phrases: string[]) => phrases.some((p) => clean.includes(p));
    const currentEdu = education[education.length - 1];
    const linkedinUrl = profile.social.find((s) => s.name === "LinkedIn")?.href ?? "";
    const githubUrl = profile.social.find((s) => s.name === "GitHub")?.href ?? "";

    // 0. Guardrail: explicitly clarify when asked about legacy/unrelated items not in Aritra's portfolio
    if (
      OUT_OF_SCOPE_LEGACY_TERMS.some((term) =>
        term.length <= 4 ? matchesKeyword(clean, term) : clean.includes(term)
      )
    ) {
      return {
        text: `I don't have any record of that in **${profile.fullName}'s** verified portfolio data. I can share accurate details on his real projects (**AeroAtlas**, **Maitri**, **FUNBOARD**, **SETU**, **KARIGAR**, **MatchVision**, **Type.e**, **AeroAtlas 2.0**, **BookLoop**), **${CERTIFICATIONS.length} certifications**, **education at Haldia Institute of Technology**, or **Google Arcade (${ARCADE_PROFILE.league})** achievements.`,
        action: { label: "Explore Selected Work", href: "#projects", type: "scroll" },
      };
    }

    // 0b. Guardrail: never fabricate grades/CGPA/salary/internships not listed in portfolio
    if (
      ["cgpa", "gpa", "sgpa", "percentage", "marks", "grade", "grades", "score", "salary", "ctc"].some((kw) =>
        matchesKeyword(clean, kw)
      ) || hasPhrase(["notice period"])
    ) {
      return {
        text: `Grades, scores, compensation details, and notice period information are not published in ${profile.name}'s portfolio data. You can check his **Education** section for degree details or reach out directly via email (**${profile.email}**).`,
        action: { label: "Go to Contact", href: "#contact", type: "scroll" },
      };
    }
    if (hasPhrase(["internship", "intern ", "work experience", "previous job", "employer", "company worked"])) {
      return {
        text: `${profile.name}'s portfolio does not list any completed corporate internship or full-time employer yet — he is currently a **${currentEdu.duration}** B.Tech student focused on building projects, competing in national hackathons (**${WINS_MILESTONE?.role ?? "5× Winner with Team 4 LOOPS"}**), and learning applied AI/ML.\n\nHe is **open to work** for internships and opportunities!`,
        action: { label: "Go to Contact", href: "#contact", type: "scroll" },
      };
    }

    // 1. Permission / Opening a question
    if (
      hasPhrase([
        "may i ask",
        "can i ask",
        "could i ask",
        "i have a question",
        "have a question",
        "got a question",
        "quick question",
        "ask you something",
        "ask something",
        "want to ask",
        "wanna ask",
        "one question",
        "can you answer",
      ])
    ) {
      lastTopicRef.current = "prompt";
      return {
        text: `Of course — go right ahead!\n\nAsk me anything about ${profile.name}'s **projects**, **hackathon wins**, **skills**, **education**, **certifications**, **Google Arcade journey**, **Team 4 LOOPS**, or **how to contact him**.`,
      };
    }

    // 2. Natural Greetings
    const greetingWords = ["hey", "hello", "hi", "heyy", "heyya", "hola", "yo", "sup", "howdy", "greetings", "namaste"];
    const greetingPhrases = ["good morning", "good afternoon", "good evening", "hi there", "hello there", "whats up", "what is up"];
    if (
      hasPhrase(greetingPhrases) ||
      (words.length <= 3 && words.some((w) => greetingWords.includes(w)))
    ) {
      lastTopicRef.current = "greeting";
      return {
        text: `Hey there! I'm **${profile.name}'s** portfolio assistant.\n\nWhat would you like to explore — his **${projects.length} projects**, **hackathon wins**, **technical skills**, **${CERTIFICATIONS.length} certifications**, or **resume**?`,
        action: { label: "Explore Selected Work", href: "#projects", type: "scroll" },
      };
    }

    // 3. Small talk
    if (hasPhrase(["how are you", "how r u", "how is it going", "hows it going", "doing good"])) {
      return {
        text: `Doing great, thanks for asking! Ready to help you explore ${profile.name}'s portfolio. What would you like to know?`,
      };
    }
    if (hasPhrase(["are you real", "are you human", "are you a bot", "are you ai", "who made you", "who built you", "who created you", "what are you"])) {
      return {
        text: `I'm **Ask Aritra AI**, the built-in assistant for ${profile.fullName}'s portfolio. Every answer I give comes directly from the verified portfolio data in this site — no fabricated details.`,
        action: { label: "Read About Me", href: "#about", type: "scroll" },
      };
    }

    // 4. Contextual follow-ups about the last discussed project
    if (lastProjectRef.current) {
      const lp = lastProjectRef.current;
      if (hasPhrase(["live link", "demo link", "demo", "try it", "website", "open it", "link to it"])) {
        if (lp.demo) {
          return {
            text: `Here is the live demo for **${lp.title}**: ${lp.demo}`,
            action: { label: `Open ${lp.title} Demo`, href: lp.demo, type: "external" },
          };
        }
        return {
          text: `**${lp.title}** does not currently have a live public demo URL listed in the portfolio (${lp.statusLabel}).`,
          action: lp.repository
            ? { label: `View ${lp.title} Repo`, href: lp.repository, type: "external" }
            : { label: "Explore Selected Work", href: "#projects", type: "scroll" },
        };
      }
      if (hasPhrase(["tech stack", "what tech", "technologies used", "built with", "what stack"])) {
        return {
          text: `**${lp.title}** is built with: **${lp.technologies.join(", ")}**.`,
          action: { label: "Explore Selected Work", href: "#projects", type: "scroll" },
        };
      }
      if (hasPhrase(["problem", "solution", "what does it solve", "how does it work", "features"])) {
        return {
          text: `**${lp.title}** — *Problem & Solution*\n• **Problem**: ${lp.caseStudy.problem}\n• **Solution**: ${lp.caseStudy.solution}`,
          action: { label: "Open Project Case Study", href: "#projects", type: "scroll" },
        };
      }
    }

    // 5. Short affirmations / rejections
    const yesWords = ["yes", "yeah", "yep", "yup", "sure", "ok", "okay", "alright", "definitely", "please", "go ahead"];
    const noWords = ["no", "nope", "nah", "nothing", "not now", "nevermind", "never mind"];
    if (words.length <= 3 && words.some((w) => yesWords.includes(w))) {
      if (lastTopicRef.current === "greeting" || lastTopicRef.current === "prompt" || !lastTopicRef.current) {
        lastTopicRef.current = "projects";
        const highlights = projects
          .slice(0, 4)
          .map((p) => `• **${p.title}** — ${p.category} (*${p.statusLabel}*)`)
          .join("\n");
        return {
          text: `Here are a few highlights from ${profile.name}'s **${projects.length} projects**:\n${highlights}\n\nAsk about any project by name for full details, tech stack, and links!`,
          action: { label: "Browse All Projects", href: "#projects", type: "scroll" },
        };
      }
      return {
        text: `Glad that helps! Feel free to ask about his **skills**, **hackathons**, **certifications**, **education**, **Google Arcade journey**, or **resume**.`,
        action: { label: "Open Resume Preview", type: "resume" },
      };
    }
    if (words.length <= 3 && (words.some((w) => noWords.includes(w)) || hasPhrase(["thats all", "that is all", "nothing else"]))) {
      return {
        text: `No problem at all! Feel free to browse the portfolio or reach out to ${profile.name} anytime.`,
      };
    }

    // 6. Follow-up continuations ("tell me more", "what else", "summary", "overview")
    if (hasPhrase(["what else", "anything else", "tell me more", "more info", "more details", "give me a summary", "overview", "highlights"])) {
      const next =
        lastTopicRef.current === "wins"
          ? "skills"
          : lastTopicRef.current === "skills"
          ? "education"
          : lastTopicRef.current === "education"
          ? "certificates"
          : "wins";
      lastTopicRef.current = next;
      if (next === "wins") {
        return {
          text: `Quick highlights for **${profile.fullName}**:\n• **${projects.length} Projects** (${DEPLOYED_PROJECTS.length} deployed)\n• **Hackathons**: ${WINS_MILESTONE?.role ?? "5× Winner"} & ${FINALIST_MILESTONE?.role ?? "6× Finalist"}\n• **Certifications**: **${CERTIFICATIONS.length} verified entries** across ${UNIQUE_ISSUERS.length} issuers\n• **Google Arcade**: **${ARCADE_PROFILE.league}** · **${ARCADE_PROFILE.totalPoints.toLocaleString()} points** · **${ARCADE_PROFILE.arcadeGameCount} games** · **${ARCADE_PROFILE.skillBadgeCount} skill badges**`,
          action: { label: "View Timeline", href: "#timeline", type: "scroll" },
        };
      }
      if (next === "skills") {
        const grouped = skillTrees
          .map((g) => `• **${g.category}**: ${g.items.map((i) => i.name).join(", ")}`)
          .join("\n");
        return {
          text: `${profile.name}'s technical stack:\n${grouped}`,
          action: { label: "Explore Skills Section", href: "#skills", type: "scroll" },
        };
      }
      if (next === "education") {
        const list = education
          .map((e) => `• **${e.degree}** — ${e.institution} (${e.duration})`)
          .join("\n");
        return {
          text: `${profile.name}'s educational background:\n${list}`,
          action: { label: "View Education", href: "#education", type: "scroll" },
        };
      }
      return {
        text: `${profile.name} has **${CERTIFICATIONS.length} verified certifications** across **${CERTIFICATION_CATEGORIES.join(", ")}**, including **${WINNER_CERTIFICATES.length} Hackathon Winner** entries.`,
        action: { label: "Open Certification Vault", href: "#certificates", type: "scroll" },
      };
    }

    // 7. Help
    if (hasPhrase(["help", "need help", "guide", "what can you do", "options", "commands", "how to use", "how does this work", "assist"])) {
      return {
        text: `Here are great things you can ask me:\n• **"Who is Aritra Adak?"**\n• **"Which projects has he built?"** (or ask about any project by name, e.g. *AeroAtlas*, *Maitri*, *SETU*)\n• **"What hackathons has he won?"**\n• **"What are Aritra's strongest skills?"**\n• **"What certifications does he have?"**\n• **"What is his educational background?"**\n• **"Google Arcade Gold League stats?"**\n• **"How can I contact or hire him?"**`,
        action: { label: "Open Resume Preview", type: "resume" },
      };
    }

    // 8. Specific Project Match (reads live from `projects` in data.ts)
    const matchedProject = findProjectInQuery(clean);
    if (matchedProject) {
      lastTopicRef.current = "projects";
      lastProjectRef.current = matchedProject;
      return formatProjectReply(matchedProject);
    }

    // 9. Specific Certificate Match (reads live from `CERTIFICATIONS`)
    const matchedCert = CERTIFICATIONS.find((c) => {
      const t = normalizeText(c.title);
      const iss = normalizeText(c.issuer);
      if (clean.includes("nasa") && t.includes("nasa")) return true;
      if (clean.includes("bug busters") && t.includes("bug busters")) return true;
      if (clean.includes("nptel") && iss.includes("nptel")) return true;
      if (clean.includes("winter hacks") && t.includes("winter hacks")) return true;
      if (clean.includes("hackyard") && t.includes("hackyard")) return true;
      if (clean.includes("codevoyage") && t.includes("codevoyage")) return true;
      if (clean.includes("build with bharat") && t.includes("build with bharat")) return true;
      if (clean.includes("decode sih") && t.includes("decode sih")) return true;
      if (clean.includes("tejas") && t.includes("tejas")) return true;
      if (clean.includes("simplilearn") && iss.includes("simplilearn")) return true;
      if (clean.includes("hp life") && iss.includes("hp life")) return true;
      if (clean.includes("professional networking") && t.includes("professional networking")) return true;
      if (clean.includes("google cloud ai") && t.includes("google cloud ai")) return true;
      if (clean.includes("grid community") && t.includes("grid community")) return true;
      if (clean.includes("voyage") && t.includes("voyage") && !clean.includes("codevoyage")) return true;
      return false;
    });
    if (
      matchedCert &&
      hasPhrase(["cert", "certificate", "certification", "credential", "nasa", "bug busters", "nptel", "simplilearn", "hp life", "winter hacks", "decode sih", "credential id"])
    ) {
      lastTopicRef.current = "certificates";
      const lines = [
        `**${matchedCert.title}**`,
        `• **Issuer**: ${matchedCert.issuer}`,
        `• **Date**: ${matchedCert.issueDate}`,
        `• **Type**: ${matchedCert.credentialType} (*${matchedCert.category}*)`,
      ];
      if (matchedCert.credentialId) lines.push(`• **Credential ID**: ${matchedCert.credentialId}`);
      if (matchedCert.skills.length) lines.push(`• **Skills**: ${matchedCert.skills.join(", ")}`);
      if (matchedCert.description) lines.push(`• **Details**: ${matchedCert.description}`);
      return {
        text: lines.join("\n"),
        action: { label: "View in Certification Vault", href: "#certificates", type: "scroll" },
      };
    }

    // 10. Specific Google Arcade Game Match
    const matchedGame = ARCADE_GAMES.find((g) => {
      const gt = normalizeText(g.title);
      return clean.includes(gt) || (gt.includes("vaults") && clean.includes("vaults")) || (gt.includes("spans") && clean.includes("spans"));
    });
    if (matchedGame) {
      lastTopicRef.current = "arcade";
      return {
        text: `**${matchedGame.title}** (*${matchedGame.gameType}*)\n• **Earned**: ${matchedGame.earnedDate}\n• **About**: ${matchedGame.description}`,
        action: { label: "View Badge on Google Skills", href: matchedGame.badgeUrl, type: "external" },
      };
    }

    // 11. Who is Aritra / Identity / About Me
    if (
      hasPhrase([
        "who is aritra",
        "who is he",
        "who are you",
        "about aritra",
        "tell me about aritra",
        "introduce aritra",
        "introduce yourself",
        "about him",
        "about me",
      ]) ||
      (clean.includes("tell me about") && (clean.includes("yourself") || clean.includes("him")))
    ) {
      lastTopicRef.current = "about";
      return {
        text: `**${profile.fullName}** is a **${currentEdu.degree}** student specializing in **Artificial Intelligence & Machine Learning** at **${currentEdu.institution}** (*${currentEdu.duration}*), based in **${profile.location}**.\n\nHe builds practical AI, machine learning, and full-stack web applications — with **${projects.length} featured projects**, **${WINS_MILESTONE?.role ?? "5× hackathon wins"}** and **${FINALIST_MILESTONE?.role ?? "6× finalist runs"}** alongside **${TEAM_4_LOOPS.name}** (${TEAM_4_LOOPS.aritraRole}), **${CERTIFICATIONS.length} verified certifications**, and **${ARCADE_PROFILE.league}** standing on Google Skills (**${ARCADE_PROFILE.totalPoints.toLocaleString()} pts**).`,
        action: { label: "Read About Me", href: "#about", type: "scroll" },
      };
    }

    // 12. Why Hire / Availability / Strengths / Opportunities
    if (
      hasPhrase([
        "why hire",
        "why should we hire",
        "strengths",
        "hire aritra",
        "hire him",
        "available",
        "availability",
        "open to work",
        "opportunities",
        "opportunity",
        "relocate",
        "remote",
        "location",
        "where is he from",
        "where does he live",
      ])
    ) {
      lastTopicRef.current = "contact";
      return {
        text: `Yes — **${profile.fullName}** is currently **open to work** (based in **${profile.location}**).\n\nWhy consider him (from verified portfolio data):\n• **Hands-on Builder**: **${projects.length} documented projects** (${DEPLOYED_PROJECTS.length} deployed) across AI/ML, Web, and Android\n• **Proven Hackathon Execution**: **${WINS_MILESTONE?.role ?? "5× Winner with Team 4 LOOPS"}** and **${FINALIST_MILESTONE?.role ?? "6× Hackathon Finalist"}**\n• **Technical Breadth**: Python, C/C++, JavaScript, TypeScript, Kotlin, PyTorch, TensorFlow, React, Node.js, FastAPI, Docker, and Git\n• **Continuous Learning**: **${CERTIFICATIONS.length} verified certifications** + **${ARCADE_PROFILE.arcadeGameCount} Google Arcade games** & **${ARCADE_PROFILE.skillBadgeCount} Cloud skill badges**`,
        action: { label: "Get in Touch", href: "#contact", type: "scroll" },
      };
    }

    // 13. Hackathon Wins & Honours & Awards
    if (
      hasPhrase([
        "hackathons has he won",
        "hackathon win",
        "hackathon wins",
        "won",
        "wins",
        "winner",
        "awards",
        "award",
        "honors",
        "honours",
        "trophy",
        "trophies",
        "prize",
      ])
    ) {
      lastTopicRef.current = "wins";
      const winPoints = (WINS_MILESTONE?.points ?? []).map((p) => `• ${p}`).join("\n");
      const honoursLines = HONOURS_SUMMARY.map((h) => `• ${h}`).join("\n");
      return {
        text: `**${profile.name}** is a **${WINS_MILESTONE?.role ?? "5× Winner with Team 4 LOOPS"}**:\n${winPoints}\n\n**Honours Exhibition:**\n${honoursLines}`,
        action: { label: "View Honours Exhibition", href: "#honours", type: "scroll" },
      };
    }

    // 14. Hackathon Finalists & Timeline / Developer Journey
    if (hasPhrase(["finalist", "semi finalist", "semifinalist", "timeline", "journey", "milestones", "hackathon", "hackathons"])) {
      lastTopicRef.current = "timeline";
      const finalistPts = (FINALIST_MILESTONE?.points ?? []).map((p) => `• ${p}`).join("\n");
      const natPts = (NATIONAL_MILESTONE?.points ?? []).map((p) => `• ${p}`).join("\n");
      return {
        text: `**Hackathon Finalist & National Runs:**\n${finalistPts}\n${natPts}\n\nAsk *"What hackathons has he won?"* for the winning projects and honours!`,
        action: { label: "Explore Timeline", href: "#timeline", type: "scroll" },
      };
    }

    // 15. Team 4 LOOPS
    if (hasPhrase(["4 loops", "4loops", "four loops", "team", "teammates", "team members"])) {
      lastTopicRef.current = "team";
      return {
        text: `**${TEAM_4_LOOPS.name}** is Aritra's hackathon team:\n• **Members**: ${TEAM_4_LOOPS.members}\n• **Aritra's Role**: ${TEAM_4_LOOPS.aritraRole}\n\nYou can also click **4 LOOPS** in the top navbar to open the interactive team showcase.`,
        action: { label: "Explore Timeline", href: "#timeline", type: "scroll" },
      };
    }

    // 16. Projects Overview
    if (
      hasPhrase([
        "all projects",
        "his projects",
        "which projects",
        "what projects",
        "what has he built",
        "what did he build",
        "show me his work",
        "his work",
        "case studies",
        "selected work",
      ]) ||
      matchesKeyword(clean, "projects") ||
      matchesKeyword(clean, "project") ||
      matchesKeyword(clean, "portfolio")
    ) {
      lastTopicRef.current = "projects";
      const list = projects
        .map((p) => `• **${p.title}** — ${p.category} (*${p.statusLabel}*)`)
        .join("\n");
      return {
        text: `**${profile.name}** has **${projects.length} featured projects** (${WINNER_PROJECTS.length} award-recognized, ${DEPLOYED_PROJECTS.length} deployed):\n${list}\n\nAsk about any project by name for its full overview, tech stack, and links!`,
        action: { label: "Browse Selected Work", href: "#projects", type: "scroll" },
      };
    }

    // 17. Technical Skills
    if (
      hasPhrase([
        "skills",
        "strongest skills",
        "tech stack",
        "technologies",
        "languages",
        "frameworks",
        "tools",
        "python",
        "pytorch",
        "tensorflow",
        "react",
        "kotlin",
        "fastapi",
        "docker",
        "three js",
        "ai ml",
        "machine learning",
        "web development",
        "app development",
        "android",
      ])
    ) {
      lastTopicRef.current = "skills";
      const grouped = skillTrees
        .map((g) => `• **${g.category}**: ${g.items.map((i) => i.name).join(", ")}`)
        .join("\n");
      return {
        text: `**${profile.name}'s** technical toolkit spans **${skillTrees.length} categories** across AI/ML, full-stack web, Android, and DevOps:\n${grouped}`,
        action: { label: "Explore Skills Section", href: "#skills", type: "scroll" },
      };
    }

    // 18. Certifications
    if (
      hasPhrase([
        "certificate",
        "certificates",
        "certification",
        "certifications",
        "credential",
        "credentials",
        "nptel",
        "vault",
      ])
    ) {
      lastTopicRef.current = "certificates";
      const list = CERTIFICATIONS.map((c) => `• **${c.title}** — ${c.issuer} (*${c.issueDate}*)`).join("\n");
      return {
        text: `**${profile.name}** has **${CERTIFICATIONS.length} verified certifications** across **${UNIQUE_ISSUERS.length} issuing organizations** (**${WINNER_CERTIFICATES.length} Hackathon Winner** entries):\n${list}`,
        action: { label: "View Certification Vault", href: "#certificates", type: "scroll" },
      };
    }

    // 19. Education
    if (
      hasPhrase([
        "education",
        "educational",
        "college",
        "university",
        "degree",
        "b tech",
        "btech",
        "hit",
        "haldia institute",
        "school",
        "dav",
        "jnv",
        "navodaya",
        "12th",
        "10th",
        "secondary",
        "undergraduate",
        "academic",
      ])
    ) {
      lastTopicRef.current = "education";
      const list = education
        .slice()
        .reverse()
        .map(
          (e) =>
            `• **${e.degree} ${e.major}${e.specialization ? ` ${e.specialization}` : ""}** — ${e.institution}, ${e.location} (*${e.duration} · ${e.status}*)\n  ${e.label}: ${e.courses.join(", ")}`
        )
        .join("\n");
      return {
        text: `**${profile.name}'s** educational background:\n${list}`,
        action: { label: "View Education Timeline", href: "#education", type: "scroll" },
      };
    }

    // 20. Google Arcade & Cloud Skills Boost
    if (
      hasPhrase([
        "arcade",
        "google skills",
        "google cloud",
        "gold league",
        "cloud badge",
        "cloud badges",
        "skill badge",
        "skill badges",
        "badges",
        "points",
        "league",
        "gcp",
      ])
    ) {
      lastTopicRef.current = "arcade";
      const gameSample = ARCADE_GAMES.slice(0, 6)
        .map((g) => `• **${g.title}** (*${g.gameType} · ${g.earnedDate}*)`)
        .join("\n");
      return {
        text: `**Google Arcade & Skills Boost** (verified *${ARCADE_PROFILE.verifiedDate}*):\n• **League**: ${ARCADE_PROFILE.league}\n• **Total Profile Points**: ${ARCADE_PROFILE.totalPoints.toLocaleString()} *(all Google Skills activity)*\n• **Arcade Games**: ${ARCADE_PROFILE.arcadeGameCount}\n• **Cloud Skill Badges**: ${CLOUD_SKILL_BADGES.length} (${ARCADE_PROFILE.totalProfileBadges} total profile badges)\n\nRecent Arcade games:\n${gameSample}`,
        action: { label: "Explore Google Arcade Journey", href: "#google-journey", type: "scroll" },
      };
    }

    // 21. Direct Social Links
    if (matchesKeyword(clean, "github") && !matchesKeyword(clean, "resume")) {
      return {
        text: `You can explore **${profile.name}'s** code and repositories on GitHub at **@${profile.githubHandle}** (also shown live in the **GitHub Activity** section).`,
        action: { label: "Visit GitHub Profile", href: githubUrl, type: "external" },
      };
    }
    if (matchesKeyword(clean, "linkedin")) {
      return {
        text: `Connect with **${profile.name}** directly on **LinkedIn** at **linkedin.com/in/aritra-adak-941408395/**.`,
        action: { label: "Open LinkedIn", href: linkedinUrl, type: "external" },
      };
    }

    // 22. Contact & Reaching Out
    if (hasPhrase(["contact", "email", "mail", "phone", "call", "reach", "message", "connect", "social"])) {
      lastTopicRef.current = "contact";
      return {
        text: `You can reach **${profile.fullName}** directly:\n• **Email**: ${profile.email}\n• **Phone**: ${profile.phone}\n• **Location**: ${profile.location}\n• **GitHub**: github.com/${profile.githubHandle}\n• **LinkedIn**: linkedin.com/in/aritra-adak-941408395/`,
        action: { label: "Go to Contact Form", href: "#contact", type: "scroll" },
      };
    }

    // 23. Resume / CV
    if (["resume", "cv", "curriculum vitae", "biodata", "pdf"].some((kw) => matchesKeyword(clean, kw))) {
      lastTopicRef.current = "resume";
      return {
        text: `**${profile.name}'s** latest resume (**Aritra-Adak-Resume.pdf**) is ready to preview inside the portfolio or download directly.`,
        action: { label: "Open Resume Preview", type: "resume" },
      };
    }

    // 24. Gratitude & Goodbyes
    const thanksWords = ["thanks", "thank", "thx", "awesome", "great", "cool", "nice", "perfect", "bye", "goodbye", "appreciate"];
    if (words.some((w) => thanksWords.includes(w)) && clean.length < 36) {
      return {
        text: `You're very welcome! Let me know if you'd like to explore anything else or reach out to ${profile.name} directly.`,
        action: { label: "Go to Contact Section", href: "#contact", type: "scroll" },
      };
    }

    // 25. Honest varied fallback
    const fallbacks = [
      {
        text: `I don't have specific information on that in ${profile.name}'s verified portfolio data. Want to ask about his **${projects.length} projects**, **hackathon wins**, **skills**, **education**, or **${CERTIFICATIONS.length} certifications**?`,
        action: { label: "Explore Selected Work", href: "#projects", type: "scroll" as const },
      },
      {
        text: `That isn't covered in ${profile.name}'s portfolio data — you can ask him directly via email (**${profile.email}**). Meanwhile, I can summarize his **resume**, **Google Arcade journey**, or **Team 4 LOOPS** achievements!`,
        action: { label: "Go to Contact", href: "#contact", type: "scroll" as const },
      },
    ];
    const picked = fallbacks[fallbackTurnRef.current % fallbacks.length];
    fallbackTurnRef.current += 1;
    return picked;
  };

  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isTyping) return;

    const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const userMsg: Message = { id: uid(), sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    // Optional Server-Side AI Proxy endpoint (keeps API keys completely off client browsers)
    const proxyUrl = import.meta.env.VITE_AI_PROXY_URL;
    if (proxyUrl) {
      try {
        const recentHistory = messages.slice(-6).map((m) => ({
          role: m.sender === "user" ? "user" : "assistant",
          content: m.text,
        }));
        const response = await fetch(proxyUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            query,
            systemContext: buildGroundedSystemContext(),
            history: recentHistory,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          const candidateText = data?.reply || data?.answer || data?.content;
          if (typeof candidateText === "string" && candidateText.trim()) {
            setMessages((prev) => [
              ...prev,
              {
                id: uid(),
                sender: "ai",
                text: candidateText.trim(),
                action: { label: "Explore Selected Work", href: "#projects", type: "scroll" },
              },
            ]);
            setIsTyping(false);
            return;
          }
        }
      } catch (err) {
        console.warn("AI proxy unavailable, falling back to verified portfolio knowledge engine:", err);
      }
    }

    // Instant Grounded Portfolio Knowledge Engine (Zero client API key exposure)
    replyTimerRef.current = window.setTimeout(() => {
      const result = queryLocalKnowledge(query);
      setMessages((prev) => [
        ...prev,
        {
          id: uid(),
          sender: "ai",
          text: result.text,
          action: result.action,
        },
      ]);
      setIsTyping(false);
      replyTimerRef.current = null;
    }, 320);
  };

  const handleActionClick = (action?: Message["action"]) => {
    if (!action) return;
    setOpen(false);

    if (action.type === "resume") {
      if (onOpenResume) {
        onOpenResume();
      } else {
        window.open(profile.resume, "_blank", "noopener,noreferrer");
      }
      return;
    }

    if (action.type === "external" && action.href) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }

    if (action.href) {
      scrollToId(action.href);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] flex items-center gap-2 rounded-full border border-ember-500/45 bg-[#0B1118]/94 p-2 sm:px-3.5 sm:py-2 text-white shadow-[0_14px_34px_rgba(0,0,0,0.6),0_0_24px_rgba(255,106,0,0.22)] backdrop-blur-xl transition-all hover:scale-105 hover:border-ember-500 hover:bg-ember-500 hover:text-[#120800] group"
        aria-label={open ? "Close Ask Aritra AI Assistant" : "Ask Aritra AI Assistant"}
        aria-expanded={open}
      >
        <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ember-500/18 text-ember-500 group-hover:bg-black/15 group-hover:text-[#120800] transition-colors">
          {open ? (
            <X className="h-3.5 w-3.5" />
          ) : (
            <>
              <Bot className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-ember-500 animate-ping" />
            </>
          )}
        </span>
        <span className="hidden pr-1 font-condensed text-xs font-semibold uppercase tracking-[0.18em] sm:inline">
          {open ? "Close AI" : "Ask Aritra AI"}
        </span>
      </button>

      {/* Floating Chat Modal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            role="dialog"
            aria-label="Ask Aritra AI Assistant"
            className="fixed bottom-[4.5rem] sm:bottom-[4.75rem] right-3 sm:right-6 z-[95] flex w-[calc(100vw-1.5rem)] sm:w-[400px] max-w-[420px] max-h-[calc(100dvh-5.75rem)] sm:max-h-[min(600px,calc(100dvh-6.5rem))] flex-col overflow-hidden rounded-2xl border border-ember-500/35 bg-[#090F17]/97 shadow-[0_28px_72px_rgba(0,0,0,0.75),0_0_32px_rgba(255,106,0,0.12)] backdrop-blur-2xl"
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0B1118]/90 px-4 py-3 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary text-black shadow-glow">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base sm:text-lg uppercase leading-none tracking-wide text-white">
                    Ask Aritra AI
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[10.5px] leading-none text-ember-400">
                    <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="truncate">
                      {import.meta.env.VITE_AI_PROXY_URL ? "Secure AI Proxy Mode" : "Verified Portfolio Assistant"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {/* Clear Chat */}
                <button
                  onClick={clearChat}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-white/65 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>

                {/* Close Button */}
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close assistant"
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/5 text-white/65 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat History */}
            <div className="flex-1 min-h-[220px] sm:min-h-[280px] overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex items-start gap-2.5 ${m.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <span
                    className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border text-xs font-semibold ${
                      m.sender === "user"
                        ? "border-white/20 bg-white/15 text-white"
                        : "border-ember-500/30 bg-ember-500/15 text-ember-400"
                    }`}
                  >
                    {m.sender === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                  </span>
                  <div
                    className={`min-w-0 max-w-[84%] rounded-2xl px-3.5 py-2.5 text-[12.5px] sm:text-[13px] ${
                      m.sender === "user"
                        ? "rounded-tr-sm bg-ember-500 text-[#1a0e04] font-medium shadow-sm"
                        : "rounded-tl-sm border border-white/10 bg-white/[0.04] text-white/90"
                    }`}
                  >
                    <FormattedText text={m.text} isUser={m.sender === "user"} />
                    {m.action && (
                      <button
                        onClick={() => handleActionClick(m.action)}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-ember-500/30 bg-ember-500/10 px-3 py-1.5 font-condensed text-[11px] font-semibold uppercase tracking-wider text-ember-400 transition-colors hover:border-ember-500/60 hover:bg-ember-500/20 hover:text-white"
                      >
                        {m.action.type === "resume" && <FileText className="h-3.5 w-3.5 shrink-0" />}
                        {m.action.type === "external" && <ExternalLink className="h-3.5 w-3.5 shrink-0" />}
                        {m.action.type === "scroll" && <ArrowRight className="h-3.5 w-3.5 shrink-0" />}
                        <span>{m.action.label}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2 pl-9 text-xs text-white/55">
                  <Bot className="h-3.5 w-3.5 text-ember-500 animate-spin" />
                  <span>Thinking...</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Suggestion Chips */}
            <div className="shrink-0 border-t border-white/5 bg-white/[0.015] px-4 py-2.5">
              <p className="mb-1.5 text-[9.5px] font-condensed uppercase tracking-[0.2em] text-white/45">
                Suggested Queries
              </p>
              <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => handleSend(s)}
                    className="shrink-0 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-white/70 transition-colors hover:border-ember-500/45 hover:bg-ember-500/10 hover:text-ember-400"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex shrink-0 items-center gap-2 border-t border-white/10 bg-white/[0.02] px-3.5 py-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, skills, certificates..."
                className="h-10 w-full min-w-0 rounded-full border border-white/10 bg-white/[0.04] px-4 text-[13px] text-white placeholder-white/40 outline-none transition-colors focus:border-ember-500/70"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ember-500 text-black shadow-glow transition-all hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
