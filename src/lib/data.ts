export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const profile = {
  name: "Aritra Adak",
  fullName: "Aritra Adak",
  title: "AIML Undergraduate",
  roles: ["AIML Undergraduate","Web Developer", "AI Engineer", "Machine Learning Developer"],
  currentRole: "Web Developer",
  tagline:
    "I'm a B.Tech AI/ML student interested in building practical AI applications. I work with Python, machine learning, web development and data-driven solutions, turning ideas and real-world problems into working projects!",
  short: "B.Tech AI/ML student building practical AI solutions with Python, machine learning, and web development.",
  description: [
    "I'm a B.Tech student specialising in Artificial Intelligence and Machine Learning (2025–2029), passionate about developing practical AI solutions and solving real-world problems through technology. I have hands-on experience building projects across Machine Learning, AI-powered applications, and full-stack web development, combining technical learning with practical implementation.",
    "I have worked on projects including AeroAtlas, Maitri, KARIGAR, SANJEEVANI, Smart Agriculture Copilot, SETU etc, exploring applications of AI, intelligent systems, and web technologies. My technical toolkit includes Python, C, JavaScript, React, Node.js, Tailwind CSS, Git, and GitHub, with a growing focus on machine learning, predictive modelling, and data-driven development. I actively participate in hackathons and collaborative development initiatives, continuously strengthening my problem-solving and engineering skills.",
    "I'm currently expanding my expertise in Generative AI, Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), and applied machine learning, while exploring research opportunities and building impactful, scalable technology solutions.",
  ],
  email: "aritra1adak@gmail.com",
  phone: "+91 9091465621",
  location: "Haldia, West Bengal, India",
  resume: asset("uploads/Aritra-Adak-Resume.pdf"),
  social: [
    { name: "GitHub", href: "https://github.com/aritraadak-hub" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/aritra-adak-941408395/" },
    { name: "Google Skills", href: "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a" },
    { name: "Email", href: "mailto:aritra1adak@gmail.com" },
  ],
  googleSkills: "https://www.skills.google/public_profiles/50941c4a-0683-4dfa-9e9d-1f8f73e3af6a",
  githubHandle: "aritraadak-hub",
};

/* ============================ ABOUT ============================ */
export const stats = [
  { label: "Projects", value: 12, suffix: "+" },
  { label: "Hackathon Winner", value: 5, suffix: "+" },
  { label: "Hackathon Finalist", value: 6, suffix: "+" },
  { label: "Cloud Badges", value: 106, suffix: "" },
];

export const interests = [
  "WEB & APP Development",
  "Generative AI & RAG systems",
  "Machine Learning & Deep Learning",
  "Computer Vision",
  "Data Visualisation & Storytelling",
  "Clean, elegant engineering",
];

/* ================= SKILLS ================= */
export const skillTrees = [
  {
    category: "Languages",
    icon: "code",
    items: [
      { name: "Python", level: 93, tag: "Advanced" },
      { name: "C/C++", level: 97, tag: "Advanced" },
      { name: "HTML/CSS", level: 99, tag: "Advanced" },
      { name: "JavaScript", level: 76, tag: "Intermediate" },
      { name: "TypeScript", level: 82, tag: "Intermediate" },
      { name: "Kotlin", level: 82, tag: "Intermediate" },
    ],
  },
  {
    category: "AI/ML Technologies",
    icon: "brain",
    items: [
      { name: "Pytorch", level: 88, tag: "" },
      { name: "Tensorflow", level: 86, tag: "" },
      { name: "Scikit-Learn", level: 84, tag: "" },
      { name: "OpenCv", level: 80, tag: "" },
      { name: "YOLO", level: 78, tag: "" },
      { name: "MediaPipe", level: 76, tag: "" },
      { name: "Gemini", level: 76, tag: "" },
      { name: "GANs", level: 76, tag: "" },
      { name: "Numpy", level: 76, tag: "" },
      { name: "Pandas", level: 76, tag: "" },
      { name: "Matplotlib", level: 76, tag: "" },
    ],
  },
  {
    category: "Frontend Development",
    icon: "data",
    items: [
      { name: "React", level: 90, tag: "" },
      { name: "Typescript", level: 88, tag: "" },
      { name: "vite", level: 82, tag: "" },
      { name: "Tailwind CSS", level: 88, tag: "" },
      { name: "Three.js", level: 78, tag: "" },
      { name: "HTML5", level: 76, tag: "" },
      { name: "CSS", level: 72, tag: "" },
      { name: "Chart.js", level: 78, tag: "" },
    ],
  },
  {
    category: "Backend & Data",
    icon: "data",
    items: [
      { name: "Node.js", level: 90, tag: "" },
      { name: "Express", level: 88, tag: "" },
      { name: "FastAPI", level: 82, tag: "" },
      { name: "REST APIs", level: 88, tag: "" },
      { name: "Prisma ORM", level: 78, tag: "" },
      { name: "PostreSQL/PostGIS", level: 76, tag: "" },
      { name: "Firebase", level: 72, tag: "" },
      { name: "Socket.io", level: 78, tag: "" },
      { name: "SQLite", level: 78, tag: "" },
    ],
  },
  {
    category: "APP Development",
    icon: "data",
    items: [
      { name: "Kotlin", level: 90, tag: "" },
      { name: "Android", level: 88, tag: "" },
      { name: "Jetpack Compose", level: 82, tag: "" },
      { name: "Firebase", level: 88, tag: "" },
      { name: "FastAPI", level: 78, tag: "" },
    ],
  },
  {
    category: "Development Tools & DevOps",
    icon: "data",
    items: [
      { name: "Git", level: 90, tag: "" },
      { name: "Docker", level: 88, tag: "" },
      { name: "npm", level: 82, tag: "" },
      { name: "Vercel", level: 88, tag: "" },
      { name: "Linux", level: 78, tag: "" },
    ],
  },
];

export const skillRings = [
  { name: "Python", value: 93, icon: "python" },
  { name: "Machine Learning", value: 88, icon: "ml" },
  { name: "Generative AI / RAG", value: 80, icon: "dl" },
  { name: "Data Science", value: 86, icon: "data" },
];

/* ================= PROJECTS ================= */
export type ProjectArea = "web" | "ai-ml" | "android" | "award";

export type ProjectGalleryImage = {
  src: string;
  alt: string;
};

export type ProjectSource = {
  label: string;
  url: string;
};

export type ProjectCaseStudy = {
  problem: string;
  solution: string;
  features: string[];
  architecture: string[];
  contribution: string;
  challenges: string;
  lessons: string;
};

export type Project = {
  id: string;
  index: string;
  slug: string;
  areas: ProjectArea[];
  title: string;
  category: string;
  status: "deployed" | "prototype" | "in-progress" | "concept";
  statusLabel: string;
  blurb: string;
  description: string;
  technologies: string[];
  tech: string[];
  repository?: string;
  github: string;
  demo?: string;
  coverImage?: string;
  coverAlt?: string;
  galleryImages: ProjectGalleryImage[];
  confidential?: string;
  evidence?: {
    summary: string;
    sources: ProjectSource[];
    checked: string;
  };
  caseStudy: ProjectCaseStudy;
};

export const projects: Project[] = [
  {
    id: "01",
    index: "01",
    slug: "aeroatlas",
    areas: ["web", "award"],
    title: "AeroAtlas",
    category: "Mars Exploration & EVA Planner",
    status: "deployed",
    statusLabel: "🏆 NASA Space Apps Haldia — Winner",
    blurb:
      "A browser-based Mars exploration and EVA mission-planning simulator. Winner of the NASA Space Apps Challenge 2026 — Haldia chapter (Interplanetary Survival Guide: Martian Map).",
    description:
      "A browser-based Mars exploration and EVA mission-planning simulator. Winner of the NASA Space Apps Challenge 2026 — Haldia chapter (Interplanetary Survival Guide: Martian Map).",
    technologies: ["JavaScript", "Three.js", "Vite", "A* Pathfinding", "IndexedDB", "Python"],
    tech: ["JavaScript", "Three.js", "Vite", "A* Pathfinding", "IndexedDB", "Python"],
    repository: "https://github.com/ayankrmondal2003-rgb/AeroAtlas",
    github: "https://github.com/ayankrmondal2003-rgb/AeroAtlas",
    demo: "https://aeroatlas.onrender.com",
    coverImage: "images/projects/aeroatlas-1.webp",
    coverAlt: "AeroAtlas pitch slide showing Martian terrain mapping, real NASA data, and smart route planning.",
    galleryImages: [
      { src: "images/projects/aeroatlas-1.webp", alt: "AeroAtlas pitch slide: Martian terrain mapping with real NASA data and smart route planning." },
      { src: "images/projects/aeroatlas-2.webp", alt: "AeroAtlas problem and user-journey slide for a safe Marswalk." },
      { src: "images/projects/aeroatlas-3.webp", alt: "Team 4 LOOPS with fellow winners on stage at NASA Space Apps Challenge Haldia 2026." },
      { src: "images/projects/aeroatlas-4.webp", alt: "Team 4 LOOPS celebrating with the winners' certificate." },
      { src: "images/projects/aeroatlas-5.webp", alt: "Winner trophy and certificate next to the AeroAtlas Mars globe demo." },
      { src: "images/projects/aeroatlas-6.webp", alt: "The team holding the NASA Space Apps trophy." },
      { src: "images/projects/aeroatlas-7.webp", alt: "Webcraftzs winner announcement poster for Team 4 LOOPS." },
    ],
    evidence: {
      summary: "Winning project of NASA Space Apps Challenge 2026, Haldia chapter (36-hour build) with Team 4 LOOPS. Features checked against the project README.",
      sources: [
        { label: "Project README", url: "https://github.com/ayankrmondal2003-rgb/AeroAtlas/blob/main/README.md" },
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem: "A scientifically interesting spot on Mars is not automatically a feasible EVA target. A straight line on a map can't explain climbing effort, oxygen use, or the reserve needed to get back.",
      solution: "One connected browser app that goes from a Mars globe down into Jezero Crater, plans terrain- and oxygen-aware routes, then lets you follow the astronaut from above or through a first-person helmet view.",
      features: [
        "Globe → crater → Marswalk → helmet view while keeping geographic context.",
        "Terrain-aware and oxygen-aware A* route planning with return checks.",
        "Editable EVA assumptions with a ready / caution / no-go readiness gauge.",
        "EVA Journal that records simulated movement and exports PNG reports.",
        "Archived MEDA weather (Perseverance) and NASA DONKI solar advisories.",
      ],
      architecture: [
        "Client-side JavaScript app built with Vite; Three.js renders globe and terrain.",
        "Python terrain pipeline prepares NASA-derived heightmaps and imagery.",
        "IndexedDB stores mission history locally — no cloud account needed.",
        "Optional serverless proxy for NASA DONKI space-weather data.",
      ],
      contribution: "Reference note: Co-built by Team 4 LOOPS (Ayan Kumar Mondal et al.) during the 36-hour NASA Space Apps Challenge, from idea and route-planning logic to the final demo.",
      challenges: "Turning large scientific datasets into a smooth in-browser 3D experience while being honest about missing data and model limits.",
      lessons: "How to scope an ambitious idea into a working demo under a 36-hour deadline, and how to present scientific data clearly to non-experts.",
    },
  },
  {
    id: "02",
    index: "02",
    slug: "maitri",
    areas: ["android", "award"],
    title: "Maitri",
    category: "Android App · Under Wraps",
    status: "in-progress",
    statusLabel: "🏆 Bug Busters, Jadavpur — Winner",
    blurb:
      "An Android app built by Team 4 LOOPS in three hours — winner of Bug Busters: Code Kolkata 2026 at Jadavpur University. It's being improved day by day, and the details are under wraps while it competes in an upcoming hackathon.",
    description:
      "An Android app built by Team 4 LOOPS in three hours — winner of Bug Busters: Code Kolkata 2026 at Jadavpur University. It's being improved day by day, and the details are under wraps while it competes in an upcoming hackathon.",
    technologies: ["Kotlin", "Android"],
    tech: ["Kotlin", "Android"],
    github: "",
    confidential:
      "Maitri is being updated continuously, day by day, as it gets ready for an upcoming hackathon — so its features, design and code are private for now. Details can be walked through in an interview.",
    coverImage: "images/projects/maitri-1.webp",
    coverAlt: "Maitri running on a laptop during Bug Busters: Code Kolkata 2026 at Jadavpur University.",
    galleryImages: [
      { src: "images/projects/maitri-1.webp", alt: "Maitri running on a laptop during Bug Busters: Code Kolkata 2026 at Jadavpur University." },
      { src: "images/projects/maitri-2.webp", alt: "Building Maitri during the 3-hour Bug Busters challenge at Jadavpur University." },
      { src: "images/projects/maitri-3.webp", alt: "Team 4 LOOPS with the Bug Busters: Code Kolkata 2026 winners' trophy." },
      { src: "images/projects/maitri-4.webp", alt: "Team 4 LOOPS at Jadavpur University after winning with Maitri." },
    ],
    evidence: {
      summary: "Winning project at Bug Busters: Code Kolkata 2026, Jadavpur University (3-hour build) with Team 4 LOOPS. The repository and design are private until after its next hackathon.",
      sources: [
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-10",
    },
    caseStudy: {
      problem: "Kept private until after its next hackathon.",
      solution: "Kept private until after its next hackathon.",
      features: [],
      architecture: [],
      contribution: "Reference note: Co-built by Team 4 LOOPS (Arpan Biswas, Aritra Adak, Aritra Pal, Ayan Kumar Mondal) — Maitri won Bug Busters: Code Kolkata 2026 at Jadavpur University.",
      challenges: "Going from idea to a working Android app in just three hours.",
      lessons: "Quick decisions, clear scope, and teamwork win short hackathons.",
    },
  },
  {
    id: "03",
    index: "03",
    slug: "funboard",
    areas: ["web", "award"],
    title: "FUNBOARD",
    category: "Live Whiteboard & AI Ideation Studio",
    status: "prototype",
    statusLabel: "🏆 Hack4Haldia '26 — Winner",
    blurb:
      "An AI-assisted live whiteboard that turns an early idea into an execution blueprint. Team 4 LOOPS' first hackathon win — Hack4Haldia '26 (MLH × Voyage) — plus the “Base to Scaled Project using AI Tools” award.",
    description:
      "An AI-assisted live whiteboard that turns an early idea into an execution blueprint. Team 4 LOOPS' first hackathon win — Hack4Haldia '26 (MLH × Voyage) — plus the “Base to Scaled Project using AI Tools” award.",
    technologies: ["JavaScript", "Node.js", "Express", "AI-assisted planning"],
    tech: ["JavaScript", "Node.js", "Express", "AI-assisted planning"],
    repository: "https://github.com/ayankrmondal2003-rgb/Voyage-Hack4Haldia-26_TEAM-B",
    github: "https://github.com/ayankrmondal2003-rgb/Voyage-Hack4Haldia-26_TEAM-B",
    coverImage: "images/projects/funboard-1.webp",
    coverAlt: "Team 4 LOOPS building FUNBOARD at Hack4Haldia '26.",
    galleryImages: [
      { src: "images/projects/funboard-1.webp", alt: "Team 4 LOOPS building FUNBOARD at Hack4Haldia '26." },
      { src: "images/projects/funboard-2.webp", alt: "Coding through the night at Hack4Haldia '26." },
      { src: "images/projects/funboard-3.webp", alt: "The team pairing on FUNBOARD features." },
      { src: "images/projects/funboard-4.webp", alt: "Final fixes before the FUNBOARD demo." },
      { src: "images/projects/funboard-5.webp", alt: "Team 4 LOOPS with participants after winning Hack4Haldia '26." },
      { src: "images/projects/funboard-6.webp", alt: "All Hack4Haldia '26 participants together." },
      { src: "images/projects/funboard-7.webp", alt: "Hacktoberfest certificate: Base to Scaled Project using AI Tools — Team B: Live Whiteboard." },
      { src: "images/projects/funboard-8.webp", alt: "Hacktoberfest 2026 swag from Hack4Haldia." },
    ],
    evidence: {
      summary: "Winning project at Hack4Haldia '26 (Hacktoberfest Hack Day Haldia × Voyage, an MLH event), with the “Base to Scaled Project using AI Tools” certificate.",
      sources: [
        { label: "Project repository", url: "https://github.com/ayankrmondal2003-rgb/Voyage-Hack4Haldia-26_TEAM-B" },
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem: "Coming up with an idea is only the start — breaking it into requirements, a roadmap, and tasks is the hard part, and it usually happens across scattered tools.",
      solution: "One visual workspace where a team can sketch, brainstorm, and use AI-assisted planning to turn a concept into stages, milestones, and tasks.",
      features: [
        "Live collaborative whiteboard for visual ideation.",
        "AI-assisted planning to structure ideas and next steps.",
        "Execution blueprints with stages, milestones, and tasks.",
        "Central workspace that keeps planning in one place.",
      ],
      architecture: [
        "JavaScript client for the whiteboard and planning views.",
        "Node.js / Express backend for rooms and planning data.",
        "AI-supported workflow for generating structured blueprints.",
      ],
      contribution: "Reference note: Co-built by Team 4 LOOPS (Arpan Biswas, Aritra Adak, Aritra Pal, Ayan Kumar Mondal) during Hack4Haldia '26.",
      challenges: "Scoping a collaborative, AI-assisted tool into a working demo within a single hackathon.",
      lessons: "After nine hackathons without a win, persistence and teamwork mattered as much as the code.",
    },
  },
  {
    id: "04",
    index: "04",
    slug: "type-e",
    areas: ["web", "award"],
    title: "Type.e",
    category: "Typing Speed Trainer",
    status: "deployed",
    statusLabel: "Special Mention · GRID × MLH",
    blurb:
      "An arcade-inspired typing speed trainer with ghost racing, keyboard heatmaps, session analytics, and programming challenges. Special Mention at Hack Day Haldia × GRID Community (MLH Hacktoberfest).",
    description:
      "An arcade-inspired typing speed trainer with ghost racing, keyboard heatmaps, session analytics, and programming challenges. Special Mention at Hack Day Haldia × GRID Community (MLH Hacktoberfest).",
    technologies: ["JavaScript", "HTML", "CSS", "Node.js", "WebSocket", "Chart.js"],
    tech: ["JavaScript", "HTML", "CSS", "Node.js", "WebSocket", "Chart.js"],
    repository: "https://github.com/ayankrmondal2003-rgb/Typing-Speed-Trainer",
    github: "https://github.com/ayankrmondal2003-rgb/Typing-Speed-Trainer",
    demo: "https://typing-speed-trainer-xi.vercel.app",
    coverImage: "images/projects/type.e-1.webp",
    coverAlt: "Type.e typing trainer home screen with practice difficulty, duration, and mode controls.",
    galleryImages: [
      { src: "images/projects/type.e-1.webp", alt: "Type.e typing trainer home screen with practice difficulty, duration, and mode controls." },
      { src: "images/projects/type.e-2.webp", alt: "Participants at Hack Day Haldia × GRID Community, where Type.e earned a Special Mention." },
      { src: "images/projects/type.e-3.webp", alt: "Hacktoberfest 2026 T-shirts and event badge from Hack Day Haldia." },
    ],
    evidence: {
      summary: "Live frontend inspected. Features and architecture checked against README, typing-engine.js, session-analytics.js, script.js, and package.json.",
      sources: [
        { label: "Project README", url: "https://github.com/ayankrmondal2003-rgb/Typing-Speed-Trainer/blob/main/README.md" },
        { label: "Typing engine", url: "https://github.com/ayankrmondal2003-rgb/Typing-Speed-Trainer/blob/main/typing-engine.js" },
        { label: "Session analytics", url: "https://github.com/ayankrmondal2003-rgb/Typing-Speed-Trainer/blob/main/session-analytics.js" },
      ],
      checked: "2026-11-09",
    },
    caseStudy: {
      problem: "Typing practice needs more than a final speed score: users need feedback on accuracy, mistakes, and progress across sessions.",
      solution: "A browser-based practice interface backed by a standalone typing engine and locally stored session analytics. The repository also contains an optional multiplayer server.",
      features: [
        "Timed typing with WPM and accuracy calculation.",
        "Programming snippets and custom-text practice modes.",
        "Session history, personal bests, and keyboard error analysis.",
        "Targeted weak-key practice and personal-best ghost replay.",
        "JSON backup/restore and CSV history export.",
        "Repository includes WebSocket multiplayer with a local-tab fallback.",
      ],
      architecture: [
        "HTML and CSS define the interface; vanilla JavaScript coordinates the views.",
        "typing-engine.js calculates session progress and typing metrics.",
        "session-analytics.js persists session records and personal bests in localStorage.",
        "Bundled Chart.js renders history charts.",
        "An optional Node.js WebSocket server supports multiplayer separately from the static Vercel frontend.",
      ],
      contribution: "Reference note: Built the client-side typing engine, session analytics layer, and UI with local persistence and responsive layout.",
      challenges: "Accurately measuring keystroke timing across different browser event loops and ensuring seamless ghost replaying without jitter.",
      lessons: "Mastered DOM event timing precision, accessible keyboard navigation, and client-side storage serialization.",
    },
  },
  {
    id: "05",
    index: "05",
    slug: "setu",
    areas: ["web", "ai-ml"],
    title: "SETU",
    category: "Bihar Tourism Marketplace",
    status: "deployed",
    statusLabel: "TEJAS India · Final 30 / 750+",
    blurb:
      "A tourism marketplace connecting travellers with Bihar's destinations, festivals, local artisans, guides, and homestays, with an AI travel companion. Final 30 of 750+ teams at TEJAS India Hackathon 2026.",
    description:
      "A tourism marketplace connecting travellers with Bihar's destinations, festivals, local artisans, guides, and homestays, with an AI travel companion. Final 30 of 750+ teams at TEJAS India Hackathon 2026.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "Google Cloud"],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express", "Prisma", "Google Cloud"],
    repository: "https://github.com/ayankrmondal2003-rgb/SETU",
    github: "https://github.com/ayankrmondal2003-rgb/SETU",
    demo: "https://setu-k66w.onrender.com",
    coverImage: "images/projects/setu-1.webp",
    coverAlt: "SETU landing page — Bridges to Bihar's Ancient Soul.",
    galleryImages: [
      { src: "images/projects/setu-1.webp", alt: "SETU landing page — Bridges to Bihar's Ancient Soul." },
      { src: "images/projects/setu-2.webp", alt: "SETU festival page for the Vishnudham Mahotsav." },
      { src: "images/projects/setu-3.webp", alt: "SETU festival detail for the Harihar Kshetra Sonpur Mela." },
      { src: "images/projects/setu-4.webp", alt: "SETU marketplace of Bihar tourism offerings." },
      { src: "images/projects/setu-5.webp", alt: "SETU sign-in screen over a Bihar heritage illustration." },
      { src: "images/projects/setu-6.webp", alt: "SETU role selection between tourist and vendor." },
      { src: "images/projects/setu-7.webp", alt: "TEJAS India Hackathon 2026 participant badges." },
      { src: "images/projects/setu-8.webp", alt: "SETU logo — Explore Bihar, Empower Local." },
    ],
    evidence: {
      summary: "Built with Team 4 LOOPS for TEJAS India Hackathon 2026 (Bihar Tourism track); reached the final 30 of 750+ teams and the offline finale.",
      sources: [
        { label: "Project repository", url: "https://github.com/ayankrmondal2003-rgb/SETU" },
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem: "Local vendors in growing tourist states struggle to reach wider audiences digitally, while tourists lack unified booking platforms for hyper-local experiences.",
      solution: "A unified tourism ecosystem — Explore Bihar, Experience its culture, Empower local communities — tackling discovery, trust, and language barriers in one platform.",
      features: [
        "Interactive destination and tourism map.",
        "AI-powered travel companion for trip planning.",
        "Cultural festival and events calendar.",
        "Local vendor, homestay, and experience marketplace with direct messaging.",
        "Booking and payment workflow with favourites.",
        "Bilingual experience and separate Tourist, Vendor, and Admin views.",
      ],
      architecture: [
        "React, TypeScript, Vite, and Tailwind CSS on the frontend.",
        "Node.js, Express.js, and Prisma ORM on the backend.",
        "JWT-based authentication for tourists, vendors, and admins.",
        "Google Cloud Platform for cloud services and APIs.",
      ],
      contribution: "Reference note: Built by Team 4 LOOPS across the React/TypeScript frontend, marketplace flows, and the AI travel companion.",
      challenges: "Synchronizing complex state across the vendor dashboard and the tourist-facing app within a 24-hour hackathon window.",
      lessons: "Deepened practical skills in rapid dual-sided marketplace architecture, LLM prompt engineering, and payment gateway webhooks under intense hackathon deadlines.",
    },
  },
  {
    id: "06",
    index: "06",
    slug: "karigar",
    areas: ["web", "ai-ml"],
    title: "KARIGAR",
    category: "Artisan Marketplace · “Stories You Can Hold”",
    status: "deployed",
    statusLabel: "Build with Bharat 2.0 · Semi-Finalist",
    blurb:
      "An artisan-focused marketplace where makers showcase their craft, process, and story — with an AI Trust Evidence Engine for buyer transparency. Semi-finalist (Top 50 of 1500+ teams) at Build with Bharat 2.0, NIT Delhi.",
    description:
      "An artisan-focused marketplace where makers showcase their craft, process, and story — with an AI Trust Evidence Engine for buyer transparency. Semi-finalist (Top 50 of 1500+ teams) at Build with Bharat 2.0, NIT Delhi.",
    technologies: ["React", "Vite", "Python", "DINOv2", "YOLO11n", "MediaPipe", "PostgreSQL"],
    tech: ["React", "Vite", "Python", "DINOv2", "YOLO11n", "MediaPipe", "PostgreSQL"],
    repository: "https://github.com/ayankrmondal2003-rgb/karigar-web",
    github: "https://github.com/ayankrmondal2003-rgb/karigar-web",
    demo: "https://karigar-24rr.onrender.com",
    coverImage: "images/projects/karigar-1.webp",
    coverAlt: "KARIGAR home page — Indian, handmade. Stories you can hold.",
    galleryImages: [
      { src: "images/projects/karigar-1.webp", alt: "KARIGAR home page — Indian, handmade. Stories you can hold." },
      { src: "images/projects/karigar-2.webp", alt: "KARIGAR Bengali-language home page." },
      { src: "images/projects/karigar-3.webp", alt: "KARIGAR browse-by-state view — a different story in every state." },
      { src: "images/projects/karigar-4.webp", alt: "KARIGAR West Bengal collection with Kantha stories and clay reveries." },
      { src: "images/projects/karigar-5.webp", alt: "KARIGAR product listings for handmade jewellery." },
      { src: "images/projects/karigar-6.webp", alt: "KARIGAR product page with an AI trust score." },
      { src: "images/projects/karigar-7.webp", alt: "KARIGAR Media Authenticity Check in the seller dashboard." },
      { src: "images/projects/karigar-8.webp", alt: "KARIGAR AI Evidence Analysis report." },
      { src: "images/projects/karigar-9.webp", alt: "KARIGAR sign-in page — bridging artisans to the world." },
      { src: "images/projects/karigar-10.webp", alt: "KARIGAR logo — From Hands to Homes." },
    ],
    evidence: {
      summary: "Built with Team 4 LOOPS for Build with Bharat 2.0 (CodeVerse) at NIT Delhi; semi-finalists in the top 50 of 1500+ teams.",
      sources: [
        { label: "Project repository", url: "https://github.com/ayankrmondal2003-rgb/karigar-web" },
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem: "When we buy something handmade online, we rarely know anything about the person or process behind it — and buyers have little evidence to judge what they're purchasing.",
      solution: "A complete buyer–seller marketplace where artisans show their products, craft, and process, backed by a Trust Evidence Engine that evaluates supporting product and process evidence.",
      features: [
        "Trust Evidence Engine using DINOv2, YOLO11n, MediaPipe, and video analysis.",
        "Voice-assisted product onboarding for artisans.",
        "Process-video evidence and media verification.",
        "Seller inventory and order management with buyer reviews.",
        "Multilingual accessibility and an escrow-oriented transaction flow.",
      ],
      architecture: [
        "React + Vite frontend for buyers and sellers.",
        "Python AI services for computer-vision evidence checks.",
        "PostgreSQL for persistent accounts, listings, and orders.",
        "Deployed on Render with Hugging Face model hosting.",
      ],
      contribution: "Reference note: Co-built by Team 4 LOOPS — product design, full-stack features, and the AI evidence pipeline.",
      challenges: "Using AI to add transparency without over-claiming: the engine gives buyers evidence, it doesn't “guarantee authenticity”.",
      lessons: "A technically strong solution is only one part of a product — users, distribution, and a sustainable model matter just as much.",
    },
  },
  {
    id: "07",
    index: "07",
    slug: "matchvision",
    areas: ["ai-ml"],
    title: "MatchVision",
    category: "Football Match Analytics",
    status: "prototype",
    statusLabel: "CodeVoyage · Top 35 / 850+",
    blurb:
      "A computer-vision system that turns ordinary football footage into player tracking, possession, heatmaps, passing, and coach-ready tactical reports. Built in the CodeVoyage finals — Top 35 of 850+ teams.",
    description:
      "A computer-vision system that turns ordinary football footage into player tracking, possession, heatmaps, passing, and coach-ready tactical reports. Built in the CodeVoyage finals — Top 35 of 850+ teams.",
    technologies: ["Python", "Computer Vision", "Object Tracking", "Sports Analytics"],
    tech: ["Python", "Computer Vision", "Object Tracking", "Sports Analytics"],
    repository: "https://github.com/ayankrmondal2003-rgb/MatchVision-Codevoyage_2",
    github: "https://github.com/ayankrmondal2003-rgb/MatchVision-Codevoyage_2",
    coverImage: "images/projects/matchvision-1.webp",
    coverAlt: "Team 4 LOOPS at the CodeVoyage 2026 finals.",
    galleryImages: [
      { src: "images/projects/matchvision-1.webp", alt: "Team 4 LOOPS at the CodeVoyage 2026 finals." },
      { src: "images/projects/matchvision-2.webp", alt: "The 8-hour CodeVoyage finals countdown." },
      { src: "images/projects/matchvision-3.webp", alt: "CodeVoyage finals list showing Team 4 LOOPS among 35 finalist teams." },
    ],
    evidence: {
      summary: "Built by Team 4 LOOPS for problem statement SP-05 in the 8-hour CodeVoyage 2026 finals (Top 35 of 850+ teams). Features checked against the README.",
      sources: [
        { label: "Project repository", url: "https://github.com/ayankrmondal2003-rgb/MatchVision-Codevoyage_2" },
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-06",
    },
    caseStudy: {
      problem: "Most amateur and school teams have match video but no analyst — turning footage into useful tactical insight is slow and manual.",
      solution: "A pipeline that detects and tracks players and the ball, classifies teams, and converts movement into structured, explainable analytics for coaches.",
      features: [
        "Player and ball tracking with team classification.",
        "Ball possession, heatmaps, and passing analysis.",
        "Tactical shape observations and highlights.",
        "Coach-friendly reports from ordinary match footage.",
      ],
      architecture: [
        "Computer-vision detection and multi-object tracking pipeline.",
        "Football-specific analytics layer for events and metrics.",
        "Web interface for uploading matches and viewing reports.",
      ],
      contribution: "Reference note: Co-built by Team 4 LOOPS during the 8-hour CodeVoyage finals.",
      challenges: "Making tracking reliable on ordinary footage and fitting a full pipeline into an 8-hour final.",
      lessons: "Adapting fast, deciding under pressure, and presenting clearly matter as much as features.",
    },
  },
  {
    id: "08",
    index: "08",
    slug: "aeroatlas-2",
    areas: ["web", "award"],
    title: "AeroAtlas 2.0",
    category: "Planet Exploration & EVA Planning Platform",
    status: "deployed",
    statusLabel: "🏆 Anibotix × NASA JPL Pitch — Winner",
    blurb:
      "A planet-exploration and EVA planning platform: start in the solar system, land on Mars or the Moon's south pole, plan a terrain- and oxygen-aware EVA, then walk it in first person. Pitched by Team 4 LOOPS to win the Space Robotics & Microwave Technology Summit business pitch (Anibotix Robotics × NASA JPL, 19 Dec 2026).",
    description:
      "A planet-exploration and EVA planning platform: start in the solar system, land on Mars or the Moon's south pole, plan a terrain- and oxygen-aware EVA, then walk it in first person. Pitched by Team 4 LOOPS to win the Space Robotics & Microwave Technology Summit business pitch (Anibotix Robotics × NASA JPL, 19 Dec 2026).",
    technologies: ["JavaScript", "Three.js", "WebGL", "Vite", "Python", "Capacitor", "Cloudflare Pages"],
    tech: ["JavaScript", "Three.js", "WebGL", "Vite", "Python", "Capacitor", "Cloudflare Pages"],
    repository: "https://github.com/ayankrmondal2003-rgb/AeroAtlas-2.0",
    github: "https://github.com/ayankrmondal2003-rgb/AeroAtlas-2.0",
    demo: "https://aero-atlas.pages.dev",
    coverImage: "images/projects/aeroatlas-2-1.webp",
    coverAlt: "AeroAtlas 2.0 solar system view showing explorable Mars and Moon orbits with live controls.",
    galleryImages: [
      {
        src: "images/projects/aeroatlas-2-1.webp",
        alt: "AeroAtlas 2.0 solar system view showing explorable Mars and Moon orbits with live controls.",
      },
      {
        src: "images/projects/aeroatlas-2-2.webp",
        alt: "Mars Jezero Crater Marswalk Zone showing terrain-aware EVA route, readiness gauge, and elevation profile.",
      },
      {
        src: "images/projects/aeroatlas-2-3.webp",
        alt: "First-person helmet view on Mars displaying live suit oxygen, metabolic power, and navigation HUD.",
      },
      {
        src: "images/projects/aeroatlas-2-4.webp",
        alt: "Lunar south pole orbital survey highlighting four explorable landing regions from NASA LRO data.",
      },
      {
        src: "images/projects/aeroatlas-2-5.webp",
        alt: "Moonwalk planner at Nobile Rim 1 showing the suggested EVA loop route, sun controls, and data layers.",
      },
    ],
    evidence: {
      summary: "Presented at the Anibotix Space Tech Summit & Business Pitch Challenge on 19 Dec 2026, where Team 4 LOOPS won. Features checked against the project README; the live demo runs on Cloudflare Pages.",
      sources: [
        { label: "Project README", url: "https://github.com/ayankrmondal2003-rgb/AeroAtlas-2.0/blob/main/README.md" },
        { label: "Reference LinkedIn post", url: "https://www.linkedin.com/in/ayan-kumar-mondal-931686392/recent-activity/all/" },
      ],
      checked: "2026-12-21",
    },
    caseStudy: {
      problem: "A scientifically interesting destination is not automatically a feasible EVA target. A straight line on a map can't show climbing effort, oxygen use or the reserve needed to return — and planetary datasets usually need specialist desktop GIS tools to explore.",
      solution: "One browser and Android app that goes solar system → planet → site → helmet view on Mars and the Moon, plans routes against explicit EVA assumptions, and lets students, educators and enthusiasts see why a plan is ready, cautionary or no-go.",
      features: [
        "Solar system on the current date, zooming into Mars (Jezero Crater, HiRISE) or four lunar south-pole sites (LOLA + LROC).",
        "Terrain- and oxygen-aware A* routing for Marswalks and Moonwalks, with return and rover walkback checks.",
        "First-person helmet view with simulated suit oxygen, metabolic power and navigation.",
        "Narrated Story Mode in English, Hindi and Bengali, ending with a quiz for school students.",
        "Mission Ops route comparison, Solar Shield radiation scenarios and printable mission reports.",
        "Archived Perseverance MEDA weather and NASA DONKI solar advisories, kept separate and clearly labelled.",
        "Works without an account; optional school sign-in and cloud workspaces with roles.",
      ],
      architecture: [
        "Client-side JavaScript built with Vite; Three.js / WebGL renders planets, terrain and overlays.",
        "Python pipeline (rasterio, NumPy, SciPy) prepares NASA-derived heightmaps and imagery.",
        "IndexedDB mission journal; optional Firebase, Supabase or SSOJet for sign-in and cloud saves.",
        "Cloudflare Pages + Functions host the site; Capacitor builds the Android app via GitHub Actions.",
      ],
      contribution: "Reference note: Co-built by Team 4 LOOPS as a multi-world exploration platform for Mars and the Moon, and presented it in the winning business pitch.",
      challenges: "Keeping large Mars and Moon datasets smooth on phones as well as laptops, while staying honest about missing data and the limits of an educational model.",
      lessons: "A strong product is only half of a pitch — how clearly you present the vision, the users and the plan decides how it is received.",
    },
  },
  {
    id: "09",
    index: "09",
    slug: "bookloop",
    areas: ["web"],
    title: "BookLoop",
    category: "Campus Textbook Swap",
    status: "deployed",
    statusLabel: "AWS Winter Hacks · Live on AWS",
    blurb:
      "A campus marketplace that gives used textbooks a second semester. Students sell, exchange or donate books before winter break, buyers inspect four photos of the actual copy, and both meet on campus to confirm the handover with a QR code. Built for AWS Winter Hacks and running live on AWS.",
    description:
      "A campus marketplace that gives used textbooks a second semester. Students sell, exchange or donate books before winter break, buyers inspect four photos of the actual copy, and both meet on campus to confirm the handover with a QR code. Built for AWS Winter Hacks and running live on AWS.",
    technologies: ["JavaScript", "Python", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "S3"],
    tech: ["JavaScript", "Python", "AWS Lambda", "API Gateway", "DynamoDB", "Cognito", "S3"],
    repository: "https://github.com/ayankrmondal2003-rgb/Bookloop",
    github: "https://github.com/ayankrmondal2003-rgb/Bookloop",
    demo: "https://1ivlqtpu90.execute-api.ap-southeast-2.amazonaws.com/",
    coverImage: "images/projects/bookloop-1.webp",
    coverAlt: "BookLoop campus textbook swap landing page showing live swap overview and featured textbook listing.",
    galleryImages: [
      {
        src: "images/projects/bookloop-1.webp",
        alt: "BookLoop campus textbook swap landing page showing live swap overview and featured textbook listing.",
      },
      {
        src: "images/projects/bookloop-2.webp",
        alt: "BookLoop light mode campus summary with subject mix chart, price histogram, and buyer/seller steps.",
      },
      {
        src: "images/projects/bookloop-3.webp",
        alt: "BookLoop dark mode Browse books catalog with All, For sale, Exchange, and Free filters.",
      },
      {
        src: "images/projects/bookloop-4.webp",
        alt: "BookLoop textbook detail modal showing Aerospace Structures sample listing and pickup action.",
      },
      {
        src: "images/projects/bookloop-5.webp",
        alt: "BookLoop mobile Request campus pickup dialog with meeting point, date, and IST time selector.",
      },
    ],
    evidence: {
      summary: "Built for AWS Winter Hacks. Listing-to-pickup, two-way chat and wishlist alerts were verified on the live AWS deployment; features checked against the project README.",
      sources: [
        { label: "Project README", url: "https://github.com/ayankrmondal2003-rgb/Bookloop/blob/main/README.md" },
      ],
      checked: "2026-12-21",
    },
    caseStudy: {
      problem: "When students leave campus for winter break, textbooks sit unused for months. A buyer planning next semester needs to know the copy is the right edition in usable condition — and that they can collect it before the seller leaves.",
      solution: "A campus swap where sellers photograph the actual copy, buyers request a daytime pickup at a public spot, and both inspect the book in person before confirming the handover with a QR code. Payment, if any, happens face to face.",
      features: [
        "Sell, exchange or donate a book or a set, with course and semester filters.",
        "Four-photo listings with in-browser blur and darkness checks, plus ISBN scanning and lookup.",
        "Price guide from comparable completed sales, with condition-based fallbacks.",
        "Pickup requests with per-request chat, wishlist alerts and QR-verified handovers.",
        "Ratings after a verified handover, reporting and moderation.",
        "English, Bengali and Hindi; light and dark mode; installable on phones.",
      ],
      architecture: [
        "Vanilla JavaScript front end served through API Gateway.",
        "Python Lambda functions; DynamoDB conditional writes prevent double reservations.",
        "Cognito email accounts with JWT-protected private routes; photos in a private S3 bucket.",
        "Deployed with AWS SAM in Sydney; SQLite local server and Playwright UI tests.",
      ],
      contribution: "Reference note: Built BookLoop for AWS Winter Hacks — product design, front end, AWS back end and tests.",
      challenges: "Keeping reservations consistent when several buyers request the same copy, and protecting privacy in photos and chat without blocking a simple flow.",
      lessons: "Designing around real-world trust — inspecting in person, QR handovers, clear limits — matters as much as the code in a marketplace.",
    },
  },
];

/* ================= EDUCATION ================= */
export const education = [
  {
    id: "01",
    level: "Secondary",
    degree: "Secondary (X)",
    major: "Science Stream",
    specialization: "",
    institution: "Jawahar Navodaya Vidyalaya",
    location: "Howrah, West Bengal",
    duration: "2018 — 2023 · CBSE",
    grade: "",
    status: "Completed",
    label: "Subjects",
    courses: ["Mathematics", "Science", "Social Science", "English", "Bengali"],
  },
  {
    id: "02",
    level: "Senior Secondary",
    degree: "Senior Secondary (XII)",
    major: "Physics, Chemistry, Mathematics, Biology (PCMB)",
    specialization: "",
    institution: "DAV Public School, Township, Haldia",
    location: "Purba Medinipur, West Bengal",
    duration: "2023 — 2025 · CBSE",
    grade: "",
    status: "Completed",
    label: "Subjects",
    courses: ["Mathematics", "Physics", "Chemistry", "Biology", "English"],
  },
  {
    id: "03",
    level: "Undergraduate",
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science & Engineering",
    specialization: "(Artificial Intelligence & Machine Learning)",
    institution: "Haldia Institute of Technology, Haldia",
    location: "Purba Medinipur, West Bengal",
    duration: "2025 — 2029 · Second Year",
    grade: "",
    status: "Pursuing",
    label: "Skills",
    courses: ["Python", "AI", "DSA", "AUTOMATA", "ARCHITECTURE"],
  },
];

/* ================= ACHIEVEMENTS ================= */
export const achievements = [
  { label: "Diamond League Rank", value: 18, suffix: "th", prefix: "#", icon: "trophy" },
  { label: "Cloud Skill Badges", value: 208, suffix: "+", icon: "repo" },
  { label: "Arcade Points", value: 55248, suffix: "", icon: "trophy" },
  { label: "Events & Study Jams", value: 10, suffix: "+", icon: "git" },
];

export const leetcode = [
  { label: "Problems Solved", value: 411, suffix: "+" },
  { label: "Contest Rating", value: null as number | null, suffix: "" },
  { label: "Medium / Hard", value: 301, suffix: "" },
  { label: "Hard Solved", value: 80, suffix: "" },
];

export const githubStats = [
  { label: "Public Repos", value: 14, suffix: "" },
  { label: "Contributions", value: 120, suffix: "+" },
  { label: "Live Apps", value: 6, suffix: "" },
];
