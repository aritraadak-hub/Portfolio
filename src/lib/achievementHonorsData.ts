/**
 * Time Machine ("• My story") Milestone Data
 *
 * Matches the exact 5-milestone structure of the reference website's
 * Time Machine section (`https://portfolio-ayankumar.vercel.app/#achievements`),
 * adapted for Team 4 LOOPS / Aritra Adak without first-person text belonging
 * to another author. Event photos reuse only verified local assets already
 * present under `public/images/projects/`.
 */

export interface MilestonePhoto {
  src: string;
  alt: string;
}

export interface TimeMachineMilestone {
  id: string;
  year: string;
  month: string;
  dateRange: string;
  calendarHighlightDays: number[];
  calendarProjectBadge: string;
  /** 0 = Monday ... 6 = Sunday offset for calendar grid alignment. */
  startDayOffset: number;
  totalDays: number;
  role: string;
  organization: string;
  location: string;
  points: string[];
  photos?: MilestonePhoto[];
  /** Links directly to shared entries in `src/lib/certificatesData.ts`. */
  relatedCertificateIds?: string[];
}

export const TIMEMACHINE_MILESTONES: TimeMachineMilestone[] = [
  {
    id: "m-2026-wins",
    year: "2026",
    month: "NOVEMBER",
    dateRange: "OCT – DEC 2026 · 5× WINNER",
    calendarHighlightDays: [14, 15, 16, 28, 29, 30],
    calendarProjectBadge: "AeroAtlas 2.0, Maitri, AeroAtlas, FUNBOARD & Type.e",
    startDayOffset: 6,
    totalDays: 30,
    role: "5× Winner with Team 4 LOOPS",
    organization:
      "Anibotix × NASA JPL • NASA Space Apps • MLH Hacktoberfest • Jadavpur University",
    location: "Haldia & Kolkata, West Bengal",
    points: [
      "Space Robotics & Microwave Technology Summit & Business Pitch Competition (Anibotix Robotics in association with NASA JPL, 19 Dec): Won the business pitch with AeroAtlas 2.0 — showing that how a product is envisioned and presented matters as much as what is built.",
      "Bug Busters: Code Kolkata 2026 (Jadavpur University, 30 Nov): Reached the final, then won the 3-hour build challenge with Maitri, an Android app.",
      "NASA Space Apps Challenge 2026 — Haldia: Winners with AeroAtlas, a Mars exploration & EVA planning simulator (36 hours).",
      "Hack4Haldia '26 (MLH × Voyage): First win, with FUNBOARD — plus the “Base to Scaled Project using AI Tools” award.",
      "Hack Day Haldia × GRID Community (MLH Hacktoberfest): Special Mention for Type.e.",
    ],
    photos: [
      {
        src: "images/projects/aeroatlas-3.webp",
        alt: "Team 4 LOOPS with fellow winners on stage at NASA Space Apps Challenge Haldia 2026.",
      },
      {
        src: "images/projects/aeroatlas-5.webp",
        alt: "Winner trophy and certificate next to the AeroAtlas Mars globe demo.",
      },
      {
        src: "images/projects/maitri-3.webp",
        alt: "Team 4 LOOPS with the Bug Busters: Code Kolkata 2026 winners' trophy.",
      },
      {
        src: "images/projects/maitri-4.webp",
        alt: "Team 4 LOOPS at Jadavpur University after winning with Maitri.",
      },
      {
        src: "images/projects/maitri-2.webp",
        alt: "Building Maitri during the 3-hour Bug Busters challenge at Jadavpur University.",
      },
      {
        src: "images/projects/funboard-5.webp",
        alt: "Team 4 LOOPS with participants after winning Hack4Haldia '26.",
      },
      {
        src: "images/projects/funboard-1.webp",
        alt: "Team 4 LOOPS building FUNBOARD at Hack4Haldia '26.",
      },
    ],
    relatedCertificateIds: [
      "nasa-space-apps-2026",
      "bug-busters-code-kolkata-2026",
      "hacktoberfest-haldia-grid-community-2026",
      "hacktoberfest-haldia-voyage-2026",
    ],
  },
  {
    id: "m-2026-finalist",
    year: "2026",
    month: "SEPTEMBER",
    dateRange: "AUG – OCT 2026 · FINALIST RUNS",
    calendarHighlightDays: [12, 13, 20, 26, 27],
    calendarProjectBadge: "SANJEEVANI, MatchVision & KARIGAR",
    startDayOffset: 1,
    totalDays: 30,
    role: "6× Hackathon Finalist",
    organization: "IIT Guwahati • NIT Delhi • CodeVoyage",
    location: "National Competitions",
    points: [
      "Hackyard Build 2026: SANJEEVANI selected for the in-person final at IIT Guwahati.",
      "CodeVoyage: Top 35 of 850+ teams — built MatchVision in the 8-hour finals.",
      "Build with Bharat 2.0 (NIT Delhi): Semi-finalists in the top 50 of 1500+ teams with KARIGAR.",
    ],
    relatedCertificateIds: [
      "hackyard-build-2026",
      "codevoyage-2026",
      "build-with-bharat-2-0",
    ],
  },
  {
    id: "m-2026-hack",
    year: "2026",
    month: "JULY",
    dateRange: "MAY – JUL 2026 · NATIONAL HACKATHONS",
    calendarHighlightDays: [9, 10, 11, 12, 20, 21, 22],
    calendarProjectBadge: "SETU & DECODE SIH 2026",
    startDayOffset: 2,
    totalDays: 31,
    role: "National Hackathon Finalist",
    organization: "TEJAS INDIA • OSCode",
    location: "National Competitions",
    points: [
      "TEJAS India 2026: Final 30 of 750+ teams with SETU in the Bihar Tourism track.",
      "DECODE SIH 2026 (OSCode): Participated in DECODE SIH 2026, organized by OSCode with the MLH & partner ecosystem, focused on Smart India Hackathon preparation and innovation.",
    ],
    relatedCertificateIds: [
      "decode-sih-2026",
      "tejas-india-hackathon-2026",
    ],
  },
  {
    id: "m-2025-edu",
    year: "2025",
    month: "AUGUST",
    dateRange: "2025 - 2029",
    calendarHighlightDays: [5, 6, 7, 8, 18, 19, 20, 21],
    calendarProjectBadge: "B.Tech CSE (AI & ML) at HIT",
    startDayOffset: 4,
    totalDays: 31,
    role: "B.Tech, Computer Science & Engineering (AI & ML)",
    organization: "Haldia Institute of Technology",
    location: "West Bengal, India",
    points: [
      "Undergraduate engineering in Artificial Intelligence and Machine Learning.",
      "Rigorous foundations in Data Structures, Neural Networks, Computer Vision, and Operating Systems.",
      "Core member of Team 4 LOOPS — building and competing together since year one.",
      "NPTEL certifications: Introduction to Programming in C (IIT Kanpur, Elite), Problem Solving through Programming in C (IIT Kharagpur) and The Joy of Computing using Python (Elite).",
    ],
    relatedCertificateIds: ["nptel-intro-programming-c"],
  },
];
