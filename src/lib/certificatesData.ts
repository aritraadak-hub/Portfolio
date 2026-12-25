/**
 * Verified Certification Vault Registry
 *
 * Full-resolution original certificate images live at `images/certificates/*.jpg`
 * (800px–1929px for 13/15 artworks; 481px–491px for DECODE SIH & Tejas India),
 * while lightweight copies live at `images/certificates/thumbs/*.jpg` for fast
 * loading inside the horizontal thumbnail rail.
 */

export type CertificationCategory =
  | "Hackathon Winner"
  | "Hackathon"
  | "Programming"
  | "Cloud & AI"
  | "Career Skills";

export interface CertificateArtwork {
  label: string;
  image: string;
  thumbnail: string;
  width: number;
  height: number;
  aspectNote?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issuerTag: string;
  recipient: string;
  issueDate: string;
  /** Numeric YYYYMM used strictly for chronological sorting. */
  sortDate: number;
  credentialId?: string;
  credentialType: string;
  level?: string;
  score?: string;
  scoreBreakdown?: string;
  institution?: string;
  verificationUrl?: string;
  /** Primary full-resolution certificate image path relative to Vite base. */
  image: string;
  /** Lightweight thumbnail path for the horizontal selector rail. */
  thumbnail: string;
  /** All certificate artworks attached to this entry (primary first). */
  artworks: CertificateArtwork[];
  category: CertificationCategory;
  skills: string[];
  description?: string;
  highlightNote?: string;
  lowResSource?: boolean;
  sourceNote?: string;
  accentColor: string;
}

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  "Hackathon Winner",
  "Hackathon",
  "Programming",
  "Cloud & AI",
  "Career Skills",
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "nasa-space-apps-2026",
    title: "NASA SPACE APPS CHALLENGE 2026",
    issuer: "NASA - National Aeronautics and Space Administration",
    issuerTag: "NASA",
    recipient: "ARITRA ADAK",
    issueDate: "Dec 2026",
    sortDate: 202612,
    credentialType: "Winner & Participation Certificates",
    level: "Winner",
    institution: "Webcraftzs Technologies × Haldia Institute of Technology",
    image: "images/certificates/nasa-space-apps-2026-winner.jpg",
    thumbnail: "images/certificates/thumbs/nasa-space-apps-2026-winner.jpg",
    artworks: [
      {
        label: "Winner Certificate",
        image: "images/certificates/nasa-space-apps-2026-winner.jpg",
        thumbnail: "images/certificates/thumbs/nasa-space-apps-2026-winner.jpg",
        width: 853,
        height: 1280,
        aspectNote: "Portrait poster",
      },
      {
        label: "Galactic Problem Solver",
        image: "images/certificates/nasa-space-apps-2026-participation.jpg",
        thumbnail: "images/certificates/thumbs/nasa-space-apps-2026-participation.jpg",
        width: 1056,
        height: 816,
      },
    ],
    category: "Hackathon Winner",
    skills: ["Space Tech", "Hackathon", "Problem Solving"],
    description:
      "Awarded Winner Certificate at NASA Space Apps Challenge Haldia alongside the official Galactic Problem Solver Certificate of Participation.",
    highlightNote: "2 Attached Certificates",
    accentColor: "#3B82F6",
  },
  {
    id: "winter-hacks-2026",
    title: "Winter Hacks",
    issuer: "WeMakeDevs",
    issuerTag: "WMD",
    recipient: "ARITRA ADAK",
    issueDate: "Dec 2026",
    sortDate: 202612,
    credentialId: "CJPXQ-W2K5F",
    credentialType: "Certificate of Participation",
    image: "images/certificates/winter-hacks-participation.jpg",
    thumbnail: "images/certificates/thumbs/winter-hacks-participation.jpg",
    artworks: [
      {
        label: "Certificate of Participation",
        image: "images/certificates/winter-hacks-participation.jpg",
        thumbnail: "images/certificates/thumbs/winter-hacks-participation.jpg",
        width: 1280,
        height: 904,
      },
    ],
    category: "Hackathon",
    skills: ["Hackathon", "Team Collaboration"],
    description:
      "Participated in Winter Hacks organized by WeMakeDevs in collaboration with AWS Builder Center (17–20 December 2026).",
    accentColor: "#38BDF8",
  },
  {
    id: "bug-busters-code-kolkata-2026",
    title: "BUG BUSTERS : CODE KOLKATA",
    issuer: "Bug Busters",
    issuerTag: "BB",
    recipient: "ARITRA ADAK",
    issueDate: "Nov 2026",
    sortDate: 202611,
    credentialId: "BugBusters30112026-273d6299",
    credentialType: "Winner & Finalist Certificates",
    level: "Winner",
    image: "images/certificates/bug-busters-code-kolkata-winner.jpg",
    thumbnail: "images/certificates/thumbs/bug-busters-code-kolkata-winner.jpg",
    artworks: [
      {
        label: "Winner Certificate",
        image: "images/certificates/bug-busters-code-kolkata-winner.jpg",
        thumbnail: "images/certificates/thumbs/bug-busters-code-kolkata-winner.jpg",
        width: 1280,
        height: 853,
      },
      {
        label: "Finalist Certificate",
        image: "images/certificates/bug-busters-code-kolkata-finalist.jpg",
        thumbnail: "images/certificates/thumbs/bug-busters-code-kolkata-finalist.jpg",
        width: 1280,
        height: 853,
      },
    ],
    category: "Hackathon Winner",
    skills: ["Hackathon", "Innovation", "Rapid Prototyping"],
    description:
      "Recognized with both a Finalist Certificate and a Winner Certificate at Bug Busters : Code Kolkata.",
    highlightNote: "2 Attached Certificates",
    accentColor: "#14B8A6",
  },
  {
    id: "hacktoberfest-haldia-grid-community-2026",
    title: "Hacktoberfest Hack Day Haldia x Grid Community",
    issuer: "Grid_Community",
    issuerTag: "GC",
    recipient: "ARITRA ADAK",
    issueDate: "Nov 2026",
    sortDate: 202611,
    credentialType: "Winner Certificate",
    level: "Winner",
    image: "images/certificates/hacktoberfest-haldia-grid-community-winner.jpg",
    thumbnail: "images/certificates/thumbs/hacktoberfest-haldia-grid-community-winner.jpg",
    artworks: [
      {
        label: "Winner Certificate",
        image: "images/certificates/hacktoberfest-haldia-grid-community-winner.jpg",
        thumbnail: "images/certificates/thumbs/hacktoberfest-haldia-grid-community-winner.jpg",
        width: 1280,
        height: 926,
      },
    ],
    category: "Hackathon Winner",
    skills: ["Open Source", "Hackathon", "MLH"],
    description:
      "Winning Team Certificate of Achievement for Hacktoberfest 26 Hack Day Haldia hosted by Grid_Community with Major League Hacking (MLH).",
    accentColor: "#EC4899",
  },
  {
    id: "hacktoberfest-haldia-voyage-2026",
    title: "Hacktoberfest Hack Day Haldia x Voyage",
    issuer: "Hacktoberfest × FoET",
    issuerTag: "HF",
    recipient: "ARITRA ADAK",
    issueDate: "Nov 2026",
    sortDate: 202611,
    credentialType: "Winner Certificate",
    level: "Winner",
    image: "images/certificates/hacktoberfest-haldia-voyage-winner.jpg",
    thumbnail: "images/certificates/thumbs/hacktoberfest-haldia-voyage-winner.jpg",
    artworks: [
      {
        label: "Winner Certificate",
        image: "images/certificates/hacktoberfest-haldia-voyage-winner.jpg",
        thumbnail: "images/certificates/thumbs/hacktoberfest-haldia-voyage-winner.jpg",
        width: 800,
        height: 565,
      },
    ],
    category: "Hackathon Winner",
    skills: ["AI Tools", "Open Source", "Hackathon"],
    description:
      "Certificate of Achievement — won \"Base to Scaled Project using AI Tools\" with Team E: Live Whiteboard at Hacktoberfest Hack Day Haldia × Voyage (supported by MLH & DigitalOcean).",
    accentColor: "#F97316",
  },
  {
    id: "hackyard-build-2026",
    title: "Hackyard Build 2026",
    issuer: "Hackyard",
    issuerTag: "HY",
    recipient: "ARITRA ADAK",
    issueDate: "Oct 2026",
    sortDate: 202610,
    credentialType: "Certificate of Participation",
    institution: "Haldia Institute of Technology",
    image: "images/certificates/hackyard-build-2026-participation.jpg",
    thumbnail: "images/certificates/thumbs/hackyard-build-2026-participation.jpg",
    artworks: [
      {
        label: "Certificate of Participation",
        image: "images/certificates/hackyard-build-2026-participation.jpg",
        thumbnail: "images/certificates/thumbs/hackyard-build-2026-participation.jpg",
        width: 1280,
        height: 874,
      },
    ],
    category: "Hackathon",
    skills: ["Hackathon", "Engineering"],
    description:
      "Certificate of Participation issued via Unstop for participating in Hackyard Build 2026.",
    accentColor: "#60A5FA",
  },
  {
    id: "codevoyage-2026",
    title: "CodeVoyage 2026",
    issuer: "Institute of Engineering & Management (IEM)",
    issuerTag: "IEM",
    recipient: "ARITRA ADAK",
    issueDate: "Sep 2026",
    sortDate: 202609,
    credentialType: "Certificate of Participation",
    institution: "IEM & UEM",
    image: "images/certificates/codevoyage-2026-participation.jpg",
    thumbnail: "images/certificates/thumbs/codevoyage-2026-participation.jpg",
    artworks: [
      {
        label: "Certificate of Participation",
        image: "images/certificates/codevoyage-2026-participation.jpg",
        thumbnail: "images/certificates/thumbs/codevoyage-2026-participation.jpg",
        width: 800,
        height: 589,
      },
    ],
    category: "Hackathon",
    skills: ["Hackathon", "Competitive Coding"],
    description:
      "Certificate of Participation awarded for CodeVoyage 2026 organized by Institute of Engineering & Management (IEM).",
    accentColor: "#2563EB",
  },
  {
    id: "build-with-bharat-2-0",
    title: "BUILD WITH BHARAT 2.0",
    issuer: "CodeVerse",
    issuerTag: "CV",
    recipient: "ARITRA ADAK",
    issueDate: "Sep 2026",
    sortDate: 202609,
    credentialType: "Certificate of Participation",
    image: "images/certificates/build-with-bharat-2-participation.jpg",
    thumbnail: "images/certificates/thumbs/build-with-bharat-2-participation.jpg",
    artworks: [
      {
        label: "Certificate of Appreciation",
        image: "images/certificates/build-with-bharat-2-participation.jpg",
        thumbnail: "images/certificates/thumbs/build-with-bharat-2-participation.jpg",
        width: 800,
        height: 565,
      },
    ],
    category: "Hackathon",
    skills: ["Hackathon", "Software Building"],
    description:
      "Certificate of Appreciation for BUILD WITH BHARAT 2.0 with CodeVerse, HackCulture, and Logitech.",
    accentColor: "#FF6A00",
  },
  {
    id: "nptel-intro-programming-c",
    title: "INTRODUCTION TO PROGRAMMING IN C",
    issuer: "NPTEL",
    issuerTag: "NPTEL",
    recipient: "ARITRA ADAK",
    issueDate: "Sep 2026",
    sortDate: 202609,
    credentialId: "NPTEL26CS113S356900047",
    credentialType: "Elite Certificate of Completion",
    level: "ELITE",
    score: "67%",
    scoreBreakdown: "Online Assignments: 22.92/25 · Proctored Exam: 43.5/75",
    institution: "Indian Institute of Technology Kanpur",
    image: "images/certificates/nptel-intro-programming-c.jpg",
    thumbnail: "images/certificates/thumbs/nptel-intro-programming-c.jpg",
    artworks: [
      {
        label: "Elite Certificate (IIT Kanpur)",
        image: "images/certificates/nptel-intro-programming-c.jpg",
        thumbnail: "images/certificates/thumbs/nptel-intro-programming-c.jpg",
        width: 1929,
        height: 1364,
      },
    ],
    category: "Programming",
    skills: ["C (Programming Language)", "Problem Solving", "Fundamentals"],
    description:
      "8-week NPTEL Online Certification (JUL–SEP 2026) funded by MoE, Govt. of India through SWAYAM and offered by IIT Kanpur. Consolidated score 67% (1,650 candidates certified; 3 credits recommended).",
    highlightNote: "ELITE · 67%",
    accentColor: "#E35205",
  },
  {
    id: "decode-sih-2026",
    title: "DECODE SIH 2026",
    issuer: "OSCode",
    issuerTag: "OSC",
    recipient: "ARITRA ADAK",
    issueDate: "Aug 2026",
    sortDate: 202608,
    credentialType: "Certificate of Participation",
    image: "images/certificates/decode-sih-2026-participation.jpg",
    thumbnail: "images/certificates/thumbs/decode-sih-2026-participation.jpg",
    artworks: [
      {
        label: "Certificate of Participation",
        image: "images/certificates/decode-sih-2026-participation.jpg",
        thumbnail: "images/certificates/thumbs/decode-sih-2026-participation.jpg",
        width: 481,
        height: 340,
      },
    ],
    category: "Hackathon",
    skills: ["Hackathon", "SIH Prep", "Innovation"],
    description:
      "Participation Certificate for DECODE SIH 2026 organized by OSCode (with MLH & partner ecosystem).",
    lowResSource: true,
    accentColor: "#10B981",
  },
  {
    id: "tejas-india-hackathon-2026",
    title: "Tejas India Hackathon",
    issuer: "Startup Bihar",
    issuerTag: "SB",
    recipient: "ARITRA ADAK",
    issueDate: "Aug 2026",
    sortDate: 202608,
    credentialType: "Certificate of Participation",
    institution: "Startup Cell & Department of CSE, GEC Jamui",
    image: "images/certificates/tejas-india-hackathon-participation.jpg",
    thumbnail: "images/certificates/thumbs/tejas-india-hackathon-participation.jpg",
    artworks: [
      {
        label: "Certificate of Participation",
        image: "images/certificates/tejas-india-hackathon-participation.jpg",
        thumbnail: "images/certificates/thumbs/tejas-india-hackathon-participation.jpg",
        width: 491,
        height: 347,
      },
    ],
    category: "Hackathon",
    skills: ["Hackathon", "Startups", "Innovation"],
    description:
      "Certificate of Participation for Tejas India Hackathon under Startup Bihar, DPIIT, and Institution's Innovation Council.",
    lowResSource: true,
    accentColor: "#06B6D4",
  },
  {
    id: "simplilearn-google-cloud-ai",
    title: "Innovating with Google Cloud AI",
    issuer: "Simplilearn",
    issuerTag: "SL",
    recipient: "ARITRA ADAK",
    issueDate: "Feb 2026",
    sortDate: 202602,
    credentialId: "9873029",
    credentialType: "Certificate of Completion",
    institution: "Google Cloud × Simplilearn SkillUP",
    image: "images/certificates/simplilearn-google-cloud-ai.jpg",
    thumbnail: "images/certificates/thumbs/simplilearn-google-cloud-ai.jpg",
    artworks: [
      {
        label: "Declaration of Completion",
        image: "images/certificates/simplilearn-google-cloud-ai.jpg",
        thumbnail: "images/certificates/thumbs/simplilearn-google-cloud-ai.jpg",
        width: 800,
        height: 565,
      },
    ],
    category: "Cloud & AI",
    skills: ["Google Cloud Dataflow", "Google Cloud AI", "Cloud Computing"],
    description:
      "Completed the Innovating with Google Cloud AI online course on Simplilearn SkillUP in association with Google Cloud.",
    accentColor: "#4285F4",
  },
  {
    id: "hp-life-professional-networking",
    title: "Professional Networking For Career Growth",
    issuer: "HP LIFE",
    issuerTag: "HP",
    recipient: "ARITRA ADAK",
    issueDate: "Feb 2026",
    sortDate: 202602,
    credentialId: "4eOa7ad3-19db-4ea9-8bed-cf6415460940",
    credentialType: "Certificate of Completion",
    institution: "HP Foundation",
    image: "images/certificates/hp-life-professional-networking.jpg",
    thumbnail: "images/certificates/thumbs/hp-life-professional-networking.jpg",
    artworks: [
      {
        label: "Certificate of Completion",
        image: "images/certificates/hp-life-professional-networking.jpg",
        thumbnail: "images/certificates/thumbs/hp-life-professional-networking.jpg",
        width: 800,
        height: 565,
      },
    ],
    category: "Career Skills",
    skills: ["Networking", "Personal Branding", "Career Growth"],
    description:
      "Completed the HP LIFE online course covering practical networking strategies, personal branding, and digital tools for career growth.",
    accentColor: "#0096D6",
  },
];

export const TOTAL_CERTIFICATE_ARTWORKS = CERTIFICATIONS.reduce(
  (sum, c) => sum + c.artworks.length,
  0
);
