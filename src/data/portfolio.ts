export type ProjectCategory = "All" | "Freelance" | "Android" | "Full-Stack" | "AI / LLM";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">[];
  status: string;
  year: string;
  client?: string;
  summary: string;
  highlights: string[];
  stack: string[];
  github?: string;
  live?: string;
  featured?: boolean;
}

export const PROFILE = {
  name: "Devang Varshney",
  shortName: "DEVANG.SYS",
  role: "AI & Full-Stack Software Developer",
  studio: "Stratum Dev Studio",
  studioUrl: "https://stratumdevstudio.in",
  studioEmail: "stratumdevstudio@gmail.com",
  personalEmail: "itsmedevu16@gmail.com",
  phone: "+91 89291 62504",
  location: "Bisauli, Badaun, Uttar Pradesh – 243720",
  github: "https://github.com/techiedevang",
  githubSecondary: "https://github.com/devangtechie",
  linkedin: "https://linkedin.com/in/devang-varshney",
  headline: "DEVANG VARSHNEY",
  tagline:
    "Engineering production full-stack platforms, native Android systems, and AI-powered software for ambitious founders and businesses.",
  stats: [
    { label: "CLIENT DELIVERIES", value: "5+", detail: "Web, Android & Custom" },
    { label: "DSA PROBLEMS", value: "300+", detail: "2★ CodeChef · 1474" },
    { label: "API OPTIMIZATION", value: "35%", detail: "Faster DB Retrieval" },
    { label: "POST-DELIVERY SLA", value: "365d", detail: "Stratum Bug-Fix Support" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "sms-sender-krishna",
    index: "01",
    title: "SMS Sender",
    subtitle: "Native Android Automation · Krishna Roadlines",
    category: ["Freelance", "Android"],
    status: "DELIVERED",
    year: "2026",
    client: "Sunder Singh · Krishna Roadlines",
    summary:
      "Custom-built native Android application developed through Stratum Dev Studio to automate routine customer and business SMS reminders via the device cellular network with full delivery logs and background scheduling.",
    highlights: [
      "Email/password & Google Sign-In with Firebase Authentication",
      "One-time & recurring SMS scheduling via AlarmManager + WorkManager",
      "Native cellular dispatch using Android SmsManager with sent/failed history",
      "Hybrid persistence: Firebase Firestore cloud sync + Room / SQLite local DB",
      "System notifications for failed dispatches & 365-day bug-fix support SLA",
    ],
    stack: [
      "Kotlin",
      "Jetpack Compose",
      "Material 3",
      "Firebase Auth",
      "Firestore",
      "Room / SQLite",
      "AlarmManager",
      "WorkManager",
      "SmsManager",
    ],
    featured: true,
  },
  {
    id: "smiley-films-mvp",
    index: "02",
    title: "Smiley Films MVP",
    subtitle: "Mumbai Production House Digital Platform",
    category: ["Freelance", "Full-Stack"],
    status: "SHIPPED",
    year: "2026",
    client: "Smiley Films · Mumbai",
    summary:
      "Editorial showcase platform for a Mumbai-based production house producing feature films, short films, and digital content since 2017 — engineered with cinematic pacing, responsive media galleries, and motion choreography.",
    highlights: [
      "Built on Next.js 16 + React 19 with high-craft Tailwind v4 architecture",
      "Custom Framer Motion transitions with editorial serif + geometric pairing",
      "Dedicated showcase sections for feature films, shorts, and digital stills",
      "Production-deployed on Netlify with SEO metadata and Web App Manifest",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Framer Motion", "Tailwind CSS"],
    live: "https://www.smileyfilms.in/",
    featured: true,
  },
  {
    id: "biztech",
    index: "03",
    title: "Biztech",
    subtitle: "Freelance Business Technology Web Platform",
    category: ["Freelance", "Full-Stack"],
    status: "LIVE",
    year: "2026",
    client: "Freelance Client",
    summary:
      "Modern TypeScript web application engineered for business technology workflows, built for rapid load performance, clean responsive UI, and seamless Vercel edge deployment.",
    highlights: [
      "Architected with TypeScript and modular component design",
      "Responsive layout tuned for desktop and mobile conversion",
      "Live production deployment hosted on Vercel",
    ],
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Vercel"],
    github: "https://github.com/devangtechie/biztech",
    live: "https://biztech-three.vercel.app/",
    featured: true,
  },
  {
    id: "planet-of-films",
    index: "04",
    title: "Planet of Films",
    subtitle: "Freelance Film & Media Showcase Platform",
    category: ["Freelance", "Full-Stack"],
    status: "SHIPPED",
    year: "2026",
    client: "Freelance Client",
    summary:
      "Custom TypeScript web platform crafted for film and media presentation, focusing on immersive visual hierarchy, fast media browsing, and clean client-side interactions.",
    highlights: [
      "TypeScript-first architecture with responsive media grid",
      "Clean visual storytelling engineered for film portfolios",
      "Structured for easy content updates and future scaling",
    ],
    stack: ["TypeScript", "React", "Tailwind CSS", "Responsive UI"],
    live: "https://planetoffilms.com/",
  },
  {
    id: "shop-inventory-android",
    index: "05",
    title: "Shop Inventory App",
    subtitle: "Native Android Stock & Retail Tracker",
    category: ["Freelance", "Android"],
    status: "DELIVERED",
    year: "2026",
    client: "Retail Business Client",
    summary:
      "Dedicated native Android application built to simplify daily shop stock management, product tracking, low-stock visibility, and quick inventory updates on mobile devices.",
    highlights: [
      "Fast mobile-first item entry, stock adjustments, and search",
      "Structured local & cloud-ready inventory records for shopkeepers",
      "Built for reliable day-to-day retail operations without complex setup",
    ],
    stack: ["Android", "Kotlin", "Jetpack Compose", "SQLite / Room", "Material 3"],
  },
  {
    id: "codeedge",
    index: "06",
    title: "CodeEdge",
    subtitle: "IDE-Styled DSA & SDE Interview Prep Platform",
    category: ["Full-Stack"],
    status: "OPEN SOURCE",
    year: "2025",
    summary:
      "Multi-user campus placement and SDE interview preparation companion featuring a sleek dark-themed IDE interface, DSA problem tracking, mock interview scheduling, and company-specific pipelines.",
    highlights: [
      "Java 17 & Spring Boot backend with Spring Security and BCrypt hashing",
      "RESTful APIs documented via Swagger/OpenAPI with MongoDB persistence",
      "Containerized with Docker and deployed in production on Render",
    ],
    stack: ["Java 17", "Spring Boot", "Spring Security", "MongoDB", "Docker", "Swagger"],
    github: "https://github.com/techiedevang/codeEdge",
    featured: true,
  },
  {
    id: "nexus-study",
    index: "07",
    title: "Nexus",
    subtitle: "AI-Powered Collaborative Study Platform",
    category: ["Full-Stack", "AI / LLM"],
    status: "BUILT",
    year: "2025",
    summary:
      "Full-stack collaborative study workspace combining role-based shared notes, Google OAuth 2.0 + JWT security, and an embedded AI study assistant for topic summaries, Q&A, and automated flashcards.",
    highlights: [
      "JWT & Google OAuth 2.0 authentication with role-based access control",
      "PostgreSQL relational schema for shared notes and user workspaces",
      "AI assistant delivering summaries, contextual Q&A, and flashcard decks",
    ],
    stack: ["Spring Boot", "PostgreSQL", "JWT", "OAuth 2.0", "AI / LLM"],
  },
  {
    id: "echoflow",
    index: "08",
    title: "EchoFlow",
    subtitle: "AI Speech-Therapy Web Application",
    category: ["Full-Stack", "AI / LLM"],
    status: "BUILT",
    year: "2025",
    summary:
      "Interactive speech-therapy platform pairing a React/TypeScript/Vite frontend with a Flask REST API, MongoDB storage, and Google Gemini API feedback — automated with Docker Compose & GitHub Actions CI.",
    highlights: [
      "Gemini API-powered intelligent speech feedback loops",
      "React + TypeScript + Vite responsive interface",
      "Full Docker Compose setup with GitHub Actions CI pipeline",
    ],
    stack: ["React", "TypeScript", "Flask", "MongoDB", "Gemini API", "Docker", "CI/CD"],
    github: "https://github.com/techiedevang/EchoFlow",
  },
  {
    id: "onlinewishes",
    index: "09",
    title: "OnlineWishes",
    subtitle: "Interactive Digital Greeting & Card Platform",
    category: ["Full-Stack"],
    status: "LIVE",
    year: "2025",
    summary:
      "End-to-end digital wishing card web app with animated templates, Firebase authentication/storage, Express backend, and integrated Razorpay checkout flow.",
    highlights: [
      "Vite + React + Tailwind v4 frontend with Motion animations",
      "Firebase Auth, Firestore & Razorpay payment integration",
      "Express API server with custom email & card delivery workflows",
    ],
    stack: ["React", "TypeScript", "Vite", "Express", "Firebase", "Razorpay"],
    github: "https://github.com/techiedevang/onlinewishes",
  },
  {
    id: "sizesnap",
    index: "10",
    title: "SizeSnap",
    subtitle: "Privacy-First Image Compressor, Exam Photo & PDF Tool",
    category: ["Full-Stack"],
    status: "LIVE",
    year: "2026",
    summary:
      "Free browser-based utility that compresses photos to exact KB targets (10KB, 20KB, 50KB, 140KB PDFs) with 1-click presets for SSC, UPSC, CUET, Railway & PAN photo/signature resizing — 100% client-side privacy.",
    highlights: [
      "Exact target-KB image & PDF compression directly in the browser",
      "1-click dimension presets for SSC, UPSC, CUET, Railway & PAN forms",
      "Zero server uploads — complete client-side privacy & instant processing",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API", "Browser Processing"],
    live: "https://www.sizesnap.in/",
    featured: true,
  },
  {
    id: "ai-voice-detection",
    index: "11",
    title: "AI Voice Detection",
    subtitle: "Deepfake & Synthetic Audio Detection System",
    category: ["AI / LLM"],
    status: "OPEN SOURCE",
    year: "2025",
    summary:
      "Python-based AI system designed to analyze audio samples and detect AI-generated or synthetic speech patterns from authentic human recordings.",
    highlights: [
      "Audio feature extraction & ML classification pipeline in Python",
      "Built to distinguish synthetic/cloned voice audio from real speech",
      "Modular codebase structured for research and API deployment",
    ],
    stack: ["Python", "Machine Learning", "Audio Processing", "Deep Learning"],
    github: "https://github.com/techiedevang/AI-Generated-Voice-Detection",
  },
  {
    id: "weather-gpt",
    index: "12",
    title: "Weather-GPT",
    subtitle: "Conversational AI Weather Assistant",
    category: ["AI / LLM"],
    status: "OPEN SOURCE",
    year: "2025",
    summary:
      "AI-powered conversational weather assistant in Python combining real-time weather data with natural-language LLM responses for intuitive forecasts and queries.",
    highlights: [
      "Natural-language weather querying powered by LLM integration",
      "Live weather data fetching with clean Python backend logic",
      "Open-source project available on GitHub",
    ],
    stack: ["Python", "LLM", "Weather API", "NLP"],
    github: "https://github.com/techiedevang/Weather-GPT",
  },
];

export const EXPERIENCE = [
  {
    period: "JUL 2026 — PRESENT · 6 MOS",
    year: "2026",
    role: "Founder",
    company: "Stratum Dev Studio",
    type: "Self-employed",
    location: "India",
    points: [
      "Founded custom software development studio delivering web platforms, native Android apps, custom CMS, business software, and AI automation.",
      "Shipped end-to-end client projects including Krishna Roadlines SMS Sender, Smiley Films MVP, Biztech, Planet of Films, and Shop Inventory.",
      "Managed complete SDLC: requirements, architecture, UI/UX, development, testing, deployment, and 365-day post-delivery support.",
    ],
    skills: ["Next.js", "Android / Kotlin", "Spring Boot", "AI / LLM"],
  },
  {
    period: "MAY 2026 — NOV 2026 · 7 MOS",
    year: "2026",
    role: "Contributor",
    company: "GirlScript Summer of Code",
    type: "Open Source",
    location: "Remote",
    points: [
      "Active open-source contributor collaborating with maintainers and developers across production repositories.",
      "Submitted clean, reviewed pull requests focusing on bug fixes, feature enhancements, and code quality.",
    ],
    skills: ["Open Source", "Git / GitHub", "Collaboration", "Code Review"],
  },
  {
    period: "JUL 2026 — AUG 2026 · 2 MOS",
    year: "2026",
    role: "AI/ML Intern",
    company: "QSkill",
    type: "Internship",
    location: "Ghaziabad, UP",
    points: [
      "Worked on applied Artificial Intelligence and Machine Learning workflows, model experimentation, and Python-based automation.",
      "Explored data preprocessing, evaluation, and practical AI integration patterns.",
    ],
    skills: ["Artificial Intelligence", "Machine Learning", "Python"],
  },
  {
    period: "MAY 2026 — AUG 2026 · 4 MOS",
    year: "2026",
    role: "Software Engineer Intern",
    company: "QSkill",
    type: "Internship",
    location: "Remote",
    points: [
      "Worked on a full-stack project using Java & Spring Boot, building backend features and integrating them with the frontend in a sprint-driven environment.",
      "Delivered assigned sprint tasks reliably, strengthening hands-on full-stack delivery skills.",
    ],
    skills: ["Java", "Spring Boot", "Full-Stack", "Agile Sprints"],
  },
  {
    period: "MAY 2025 — NOV 2025 · 7 MOS",
    year: "2025",
    role: "Java Developer",
    company: "The Developers Arena",
    type: "Internship",
    location: "Ghaziabad, UP · Remote",
    points: [
      "Developed and maintained core backend modules using Java, Spring Boot, and RESTful APIs with MySQL CRUD operations.",
      "Implemented JWT authentication, API testing, and query optimizations to improve application performance.",
      "Collaborated in Agile sprints, daily stand-ups, code reviews, and Git/GitHub version control.",
    ],
    skills: ["Java", "Spring Boot", "MySQL", "REST APIs", "JWT"],
  },
  {
    period: "AUG 2024 — NOV 2024 · 4 MOS",
    year: "2024",
    role: "Software Developer Using JAVA",
    company: "Apple Tree Infotech",
    type: "Internship",
    location: "Ghaziabad, UP · On-site",
    points: [
      "Developed backend modules using Java and Spring Boot, improving reliability and system performance.",
      "Built and integrated RESTful APIs and optimized MySQL queries to reduce data retrieval time.",
      "Followed clean coding, unit testing, debugging, and Agile sprint collaboration practices.",
    ],
    skills: ["Java", "Java Swing", "Spring Boot", "MySQL", "REST APIs"],
  },
];

export const SKILL_GROUPS = [
  {
    code: "01",
    title: "Languages",
    items: ["Java", "Python", "TypeScript", "JavaScript", "Kotlin", "C++"],
  },
  {
    code: "02",
    title: "Backend & APIs",
    items: [
      "Spring Boot",
      "Spring Security",
      "Hibernate / JPA",
      "JWT / OAuth 2.0",
      "Node.js / Express",
      "Flask / FastAPI",
    ],
  },
  {
    code: "03",
    title: "Frontend & Mobile",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Jetpack Compose",
      "Material 3",
      "Android SDK",
    ],
  },
  {
    code: "04",
    title: "AI & LLM Systems",
    items: [
      "OpenAI API",
      "Google Gemini API",
      "Ollama",
      "RAG / FAISS",
      "Prompt Engineering",
      "AI Chatbots",
    ],
  },
  {
    code: "05",
    title: "Data & Persistence",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase Firestore",
      "Room / SQLite",
    ],
  },
  {
    code: "06",
    title: "Cloud & DevOps",
    items: ["Docker", "Docker Compose", "AWS (EC2, S3)", "GitHub Actions", "Git", "Swagger"],
  },
];

export const ACHIEVEMENTS = [
  "300+ DSA problems solved · 2★ CodeChef (Div 3, Rating 1474)",
  "Smart India Hackathon, India AI Impact Buildathon, HackWithUttarPradesh",
  "Google Solution Challenge & HACKFEST participant",
  "AWS Academy Graduate — Cloud Architecting",
  "Certifications: Full Stack Development Using Java & AI/ML Using Python",
];
