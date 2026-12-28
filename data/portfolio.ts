export interface NavItem {
  label: string;
  href: string;
}

export type SkillCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "cloud-tools"
  | "ai-integrations";

export interface SkillItem {
  id: string;
  name: string;
  iconKey: string;
  label?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  summary: string;
  items: readonly SkillItem[];
}

export type ToolkitCategoryId =
  | "frontend"
  | "backend"
  | "database"
  | "languages"
  | "cloud-deployment"
  | "ai-integrations"
  | "dev-tools"
  | "cs-fundamentals";

export interface ToolkitCategory {
  id: ToolkitCategoryId;
  index: string;
  specCode: string;
  label: string;
  summary: string;
  items: readonly (SkillItem & { label: string })[];
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export interface ProjectEntry {
  id: string;
  index: string;
  title: string;
  isPrimary?: boolean;
  /** Verified short description. Leave null until verified copy is provided. */
  description: string | null;
  /** Expected local asset path once added under /public/projects/. */
  expectedAssetPath: string;
  /** Actual verified screenshot metadata. Null when asset is not yet present. */
  screenshot: ProjectScreenshot | null;
  /** Verified technology stack tags. Empty array until verified stack is provided. */
  techStack: readonly string[];
  /** Verified live demo URL. Null until actual URL is provided. */
  liveUrl: string | null;
  /** Verified GitHub repository URL. Null until actual URL is provided. */
  githubUrl: string | null;
}

export interface EducationEntry {
  degree: string;
  status: string;
  period: string | null;
  institution: string | null;
  focus: string;
  isCurrent?: boolean;
}

export type JourneyCategory =
  | "Academic Coursework"
  | "Academic & Independent Projects"
  | "Professional Experience";

export interface DevelopmentJourneyEntry {
  id: string;
  index: string;
  category: JourneyCategory;
  role: string;
  organization: string;
  dates: string;
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export interface CertificationImage {
  src: string;
  alt: string;
}

export interface CertificationEntry {
  id: string;
  index: string;
  title: string;
  issuer: string;
  issueDate: string | null;
  credentialUrl: string | null;
  image: CertificationImage | null;
}

export interface AboutInterest {
  index: string;
  title: string;
  detail: string;
}

export interface AboutSectionContent {
  eyebrow: string;
  heading: string;
  paragraphs: readonly string[];
  interestsHeading: string;
  interests: readonly AboutInterest[];
  pullQuote: string;
}

export type TvChannelId =
  | "about"
  | "projects"
  | "skills"
  | "education"
  | "contact";

export interface TvChannelMeta {
  id: TvChannelId;
  channelNumber: string;
  label: string;
  frequency: string;
}

export interface ProfilePhoto {
  src: string;
  alt: string;
}

/**
 * Centralized portfolio data.
 *
 * MISSING ASSETS / URLS FOR LATER COMPLETION:
 * - Education metadata: optionally add verified SSC details to `EDUCATION_TIMELINE`
 * - Project screenshots: add images under /public/projects/ (code-nova.png, spendlens.png, chitchat.png, imagify.png, waypoint.png) and set `screenshot` per project
 * - Project details: populate `description`, `techStack`, `liveUrl`, and `githubUrl` per project
 */
export const PORTFOLIO_IDENTITY = {
  brandMark: "ZS.",
  name: "Zubaida Samani",
  role: "Full-Stack Developer",
  studentStatus: "Computer Engineering Student",
  intro:
    "Building thoughtful full-stack web applications, dependable software systems, and practical AI integrations with an eye for clean engineering and expressive interfaces.",
  location: {
    city: "Mumbai",
    country: "India",
    lat: 19.076,
    lon: 72.8777,
    label: "19.08° N, 72.88° E",
  },
  expectedPhotoPath: "/profile.jpeg",
  profilePhoto: {
    src: "/profile.jpeg",
    alt: "Portrait of Zubaida Samani",
  } as ProfilePhoto | null,
  resumeUrl: "/resume.pdf" as string | null,
  email: "samanizubaida48@gmail.com" as string | null,
  socials: {
    github: "https://github.com/Samani-zubaida" as string | null,
    linkedin: "https://www.linkedin.com/in/zubaida-samani-b6591a386/" as
      | string
      | null,
  },
} as const;

export const ABOUT_CONTENT: AboutSectionContent = {
  eyebrow: "02 / ABOUT ME",
  heading: "Behind the code.",
  paragraphs: [
    "I'm Zubaida Samani, a Computer Engineering diploma student at Government Polytechnic Mumbai (2024–2027) and a full-stack developer based in Mumbai. My work centers on full-stack web development—bridging clean, responsive user interfaces with structured backend systems.",
    "Through building web applications such as Code Nova, SpendLens, ChitChat, ZubSphere, and WayPoint, I've developed practical experience turning ideas into functional software solutions. Right now, I'm focused on learning modern web technologies, sharpening software engineering fundamentals, and exploring practical AI integrations.",
  ],
  interestsHeading: "Currently focused on",
  interests: [
    {
      index: "01",
      title: "Full-stack web development",
      detail:
        "Designing end-to-end web experiences from accessible interfaces to APIs and data models.",
    },
    {
      index: "02",
      title: "Building practical software solutions",
      detail:
        "Focusing on real-world usability, clean structure, and maintainable engineering.",
    },
    {
      index: "03",
      title: "AI integrations",
      detail:
        "Connecting modern language models and intelligent workflows into everyday software products.",
    },
    {
      index: "04",
      title: "Learning new technologies",
      detail:
        "Continuously exploring emerging web standards, 3D graphics, and developer tooling.",
    },
    {
      index: "05",
      title: "Problem-solving and software engineering",
      detail:
        "Breaking down ambiguous challenges into reliable, well-structured systems.",
    },
  ],
  pullQuote:
    "Focused on clarity in design, precision in code, and continuous growth as an engineer.",
};

export const EDUCATION_TIMELINE: readonly EducationEntry[] = [
  {
    degree: "Diploma in Computer Engineering",
    status: "Currently pursuing",
    period: "2024–2027",
    institution: "Government Polytechnic Mumbai",
    focus:
      "Core computer engineering fundamentals, software development, data structures, and full-stack application design.",
    isCurrent: true,
  },
  // TODO: Add SSC education entry here once verified school/year details are available.
];

/**
 * Verified academic work and independent full-stack development journey.
 * TODO: Add verified internships or professional roles with `category: "Professional Experience"`.
 */
export const DEVELOPMENT_JOURNEY: readonly DevelopmentJourneyEntry[] = [
  {
    id: "independent-builds",
    index: "01",
    category: "Academic & Independent Projects",
    role: "Full-Stack Developer",
    organization: "Independent & Academic Builds · Mumbai",
    dates: "Ongoing",
    summary:
      "Designing and building practical full-stack web applications and exploring modern AI integrations alongside academic studies.",
    highlights: [
      "Developed portfolio web projects including Code Nova, SpendLens, ChitChat, ZubSphere, and WayPoint.",
      "Built responsive interfaces and full-stack application flows using Next.js, React, TypeScript, Tailwind CSS, and Node.js.",
      "Integrated interactive 3D web experiences with Three.js / React Three Fiber and accessible motion with Motion.",
      "Explored LLM integrations, AI workflows, and structured outputs for smarter software features.",
    ],
    tags: ["Next.js", "TypeScript", "Full-Stack Web", "AI Integrations"],
  },
  {
    id: "diploma-engineering",
    index: "02",
    category: "Academic Coursework",
    role: "Computer Engineering Student",
    organization: "Government Polytechnic Mumbai",
    dates: "2024–2027",
    summary:
      "Building a strong foundation in computer engineering principles, software design, and problem-solving through coursework and hands-on lab work.",
    highlights: [
      "Studying core computer engineering fundamentals, data structures, and structured database modeling with SQL and relational systems.",
      "Applying software engineering principles to transform coursework concepts into clean, maintainable web software.",
      "Strengthening version control and collaborative workflows using Git, GitHub, and modern developer tooling.",
    ],
    tags: ["Computer Engineering", "Data Structures", "SQL", "Software Engineering"],
  },
];

/**
 * Verified certifications & continuous learning records.
 * TODO: Add verified certificates here (with optional `/certificates/<file>.png` images and credentialUrl).
 */
export const CERTIFICATIONS: readonly CertificationEntry[] = [];

export const TV_CHANNELS: readonly TvChannelMeta[] = [
  {
    id: "about",
    channelNumber: "CH 01",
    label: "About",
    frequency: "MUM · 19.08N",
  },
  {
    id: "projects",
    channelNumber: "CH 02",
    label: "Projects",
    frequency: "WORK · 05",
  },
  {
    id: "skills",
    channelNumber: "CH 03",
    label: "Skills",
    frequency: "STACK · 05",
  },
  {
    id: "education",
    channelNumber: "CH 04",
    label: "Education",
    frequency: "GPM · 24–27",
  },
  {
    id: "contact",
    channelNumber: "CH 05",
    label: "Contact",
    frequency: "PING · IN",
  },
];

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    summary: "Interactive interfaces, type-safe UI systems, and 3D web graphics.",
    items: [
      { id: "nextjs", name: "Next.js", iconKey: "nextjs" },
      { id: "react", name: "React", iconKey: "react" },
      { id: "typescript", name: "TypeScript", iconKey: "typescript" },
      { id: "tailwind", name: "Tailwind CSS", iconKey: "tailwind" },
      { id: "threejs", name: "Three.js / R3F", iconKey: "threejs" },
      { id: "motion", name: "Motion", iconKey: "motion" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    summary: "Server architecture, API design, and full-stack application logic.",
    items: [
      { id: "nodejs", name: "Node.js", iconKey: "nodejs" },
      { id: "rest-apis", name: "REST APIs", iconKey: "api" },
      { id: "server-actions", name: "Full-Stack Web", iconKey: "server" },
    ],
  },
  {
    id: "database",
    label: "Database",
    summary: "Structured relational and document data modeling.",
    items: [
      { id: "postgresql", name: "PostgreSQL", iconKey: "database" },
      { id: "sql", name: "SQL", iconKey: "sql" },
      { id: "nosql", name: "Document Stores", iconKey: "layers" },
    ],
  },
  {
    id: "cloud-tools",
    label: "Cloud & Tools",
    summary: "Version control, deployment workflows, and developer tooling.",
    items: [
      { id: "git", name: "Git", iconKey: "git" },
      { id: "github", name: "GitHub", iconKey: "github" },
      { id: "vercel", name: "Cloud Deployment", iconKey: "cloud" },
      { id: "tooling", name: "Modern Tooling", iconKey: "terminal" },
    ],
  },
  {
    id: "ai-integrations",
    label: "AI Integrations",
    summary: "Embedding intelligent workflows and model APIs into software.",
    items: [
      { id: "llm-apis", name: "LLM Integrations", iconKey: "sparkles" },
      { id: "ai-workflows", name: "AI Workflows", iconKey: "workflow" },
      { id: "prompt-systems", name: "Structured Outputs", iconKey: "cpu" },
    ],
  },
];

/**
 * Categorized verified technical toolkit spanning coursework and project builds.
 */
export const TECHNICAL_TOOLKIT: readonly ToolkitCategory[] = [
  {
    id: "frontend",
    index: "01",
    specCode: "FE-UI",
    label: "Frontend",
    summary:
      "Responsive user interfaces, interactive motion, and 3D web experiences.",
    items: [
      { id: "fe-html5", name: "HTML5", iconKey: "html5", label: "Markup" },
      { id: "fe-css3", name: "CSS3", iconKey: "css3", label: "Styling" },
      { id: "fe-js", name: "JavaScript", iconKey: "javascript", label: "Scripting" },
      { id: "fe-ts", name: "TypeScript", iconKey: "typescript", label: "Typed UI" },
      { id: "fe-react", name: "React.js", iconKey: "react", label: "UI Library" },
      { id: "fe-nextjs", name: "Next.js", iconKey: "nextjs", label: "Framework" },
      { id: "fe-tailwind", name: "Tailwind CSS", iconKey: "tailwind", label: "Utility CSS" },
      { id: "fe-motion", name: "Framer Motion", iconKey: "motion", label: "Motion" },
      { id: "fe-three", name: "Three.js", iconKey: "threejs", label: "3D Engine" },
      { id: "fe-r3f", name: "React Three Fiber", iconKey: "threejs", label: "3D React" },
      { id: "fe-rwd", name: "Responsive Web Design", iconKey: "responsive", label: "Layout" },
    ],
  },
  {
    id: "backend",
    index: "02",
    specCode: "BE-API",
    label: "Backend",
    summary:
      "Server runtimes, real-time sockets, authentication, and structured API architecture.",
    items: [
      { id: "be-node", name: "Node.js", iconKey: "nodejs", label: "Runtime" },
      { id: "be-express", name: "Express.js", iconKey: "server", label: "Web Server" },
      { id: "be-python", name: "Python", iconKey: "python", label: "Backend" },
      { id: "be-rest", name: "REST APIs", iconKey: "api", label: "Interface" },
      { id: "be-api-int", name: "API Integration", iconKey: "workflow", label: "Services" },
      { id: "be-socketio", name: "Socket.IO", iconKey: "socketio", label: "Real-Time" },
      { id: "be-jwt", name: "JWT Authentication", iconKey: "auth", label: "Security" },
      { id: "be-mvc", name: "MVC Architecture", iconKey: "layers", label: "Pattern" },
    ],
  },
  {
    id: "database",
    index: "03",
    specCode: "DB-DATA",
    label: "Database",
    summary:
      "Relational schemas, NoSQL document stores, and ODM data modeling.",
    items: [
      { id: "db-mongodb", name: "MongoDB", iconKey: "database", label: "NoSQL" },
      { id: "db-mongoose", name: "Mongoose", iconKey: "layers", label: "ODM" },
      { id: "db-sql", name: "SQL", iconKey: "sql", label: "Queries" },
      { id: "db-supabase", name: "Supabase", iconKey: "supabase", label: "BaaS" },
      { id: "db-postgres", name: "PostgreSQL", iconKey: "database", label: "Relational" },
    ],
  },
  {
    id: "languages",
    index: "04",
    specCode: "LANG-SYS",
    label: "Programming Languages",
    summary:
      "Core systems, object-oriented, scripting, and full-stack languages.",
    items: [
      { id: "lang-c", name: "C", iconKey: "code", label: "Systems" },
      { id: "lang-cpp", name: "C++", iconKey: "code", label: "OOP / Systems" },
      { id: "lang-java", name: "Java", iconKey: "java", label: "OOP" },
      { id: "lang-python", name: "Python", iconKey: "python", label: "General" },
      { id: "lang-js", name: "JavaScript", iconKey: "javascript", label: "Web" },
      { id: "lang-ts", name: "TypeScript", iconKey: "typescript", label: "Typed Web" },
    ],
  },
  {
    id: "cloud-deployment",
    index: "05",
    specCode: "OPS-CLOUD",
    label: "Cloud & Deployment",
    summary:
      "Cloud hosting, containerization, and production deployment platforms.",
    items: [
      { id: "ops-aws", name: "AWS", iconKey: "cloud", label: "Cloud" },
      { id: "ops-vercel", name: "Vercel", iconKey: "vercel", label: "Frontend Host" },
      { id: "ops-render", name: "Render", iconKey: "server", label: "App Host" },
      { id: "ops-docker", name: "Docker", iconKey: "docker", label: "Containers" },
    ],
  },
  {
    id: "ai-integrations",
    index: "06",
    specCode: "AI-INT",
    label: "AI & Integrations",
    summary:
      "Generative AI SDKs, conversational integrations, and cloud media services.",
    items: [
      { id: "ai-gemini", name: "Gemini API", iconKey: "sparkles", label: "Model API" },
      { id: "ai-llm", name: "LLM API Integration", iconKey: "workflow", label: "AI Flow" },
      { id: "ai-chatbot", name: "AI Chatbot Integration", iconKey: "bot", label: "Assistant" },
      { id: "ai-cloudinary", name: "Cloudinary", iconKey: "media", label: "Media Cloud" },
    ],
  },
  {
    id: "dev-tools",
    index: "07",
    specCode: "DEV-KIT",
    label: "Development Tools",
    summary:
      "Version control, API inspection, bundling, and daily editor workflows.",
    items: [
      { id: "tool-git", name: "Git", iconKey: "git", label: "Version Control" },
      { id: "tool-github", name: "GitHub", iconKey: "github", label: "Collaboration" },
      { id: "tool-vscode", name: "VS Code", iconKey: "vscode", label: "Editor" },
      { id: "tool-postman", name: "Postman", iconKey: "postman", label: "API Testing" },
      { id: "tool-npm", name: "npm", iconKey: "npm", label: "Packages" },
      { id: "tool-vite", name: "Vite", iconKey: "vite", label: "Build Tool" },
    ],
  },
  {
    id: "cs-fundamentals",
    index: "08",
    specCode: "CS-CORE",
    label: "Computer Science Fundamentals",
    summary:
      "Core academic engineering concepts powering reliable software design.",
    items: [
      { id: "cs-dsa", name: "Data Structures and Algorithms", iconKey: "dsa", label: "Problem Solving" },
      { id: "cs-oop", name: "Object-Oriented Programming", iconKey: "oop", label: "Paradigm" },
      { id: "cs-dbms", name: "DBMS", iconKey: "database", label: "Data Systems" },
      { id: "cs-swe", name: "Software Engineering", iconKey: "swe", label: "Architecture" },
    ],
  },
];

export const FEATURED_PROJECTS: readonly ProjectEntry[] = [
  {
    id: "code-nova",
    index: "01",
    title: "Code Nova",
    isPrimary: true,
    // TODO: Add verified project description
    description: null,
    expectedAssetPath: "/projects/code-nova.png",
    screenshot: {
      src: "/projects/code-nova.png",
      alt: "Code Nova application screenshot",
    },
    // TODO: Add verified technology stack tags
    techStack: [],
    liveUrl: "https://code-nova-ashen.vercel.app/",
    githubUrl: "https://github.com/Samani-zubaida/CodeNova",
  },
  {
    id: "spendlens",
    index: "02",
    title: "SpendLens",
    // TODO: Add verified project description
    description: null,
    expectedAssetPath: "/projects/spendlens.png",
    screenshot: {
      src: "/projects/spendlens.png",
      alt: "SpendLens application screenshot",
    },
    // TODO: Add verified technology stack tags
    techStack: [],
    liveUrl: "https://spend-lens-woad.vercel.app/",
    githubUrl: "https://github.com/Samani-zubaida/SpendLens",
  },
  {
    id: "chitchat",
    index: "03",
    title: "ChitChat",
    // TODO: Add verified project description
    description: null,
    expectedAssetPath: "/projects/chitchat.png",
    screenshot: {
      src: "/projects/chitchat.png",
      alt: "ChitChat application screenshot",
    },
    // TODO: Add verified technology stack tags
    techStack: [],
    liveUrl: "https://chit-chat-seven-tan.vercel.app/login",
    githubUrl: "https://github.com/Samani-zubaida/chit-Chat",
  },
  {
    id: "imagify",
    index: "04",
    title: "Imagify",
    // TODO: Add verified project description
    description: null,
    expectedAssetPath: "/projects/imagify.png",
    screenshot: {
      src: "/projects/imagify.png",
      alt: "Imagify application screenshot",
    },
    // TODO: Add verified technology stack tags
    techStack: [],
    liveUrl: "https://imagify-bice-omega.vercel.app/",
    githubUrl: "https://github.com/Samani-zubaida/imagify",
  },
  {
    id: "waypoint",
    index: "05",
    title: "WayPoint",
    // TODO: Add verified project description
    description: null,
    expectedAssetPath: "/projects/waypoint.png",
    screenshot: {
      src: "/projects/waypoint.png",
      alt: "WayPoint application screenshot",
    },
    // TODO: Add verified technology stack tags
    techStack: [],
    liveUrl: "https://way-point-blush.vercel.app/",
    githubUrl: "https://github.com/Samani-zubaida/WayPoint",
  },
];
