export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
}

export interface RoleFocus {
  id: string;
  label: string;
  headline: string;
  subtext: string;
  highlights: string[];
  codeFile: string;
  codeSnippet: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  durationBadge: string;
  type: string;
  summary: string;
  bullets: string[];
  metrics: { label: string; value: string }[];
  skills: string[];
}

export interface ProjectModule {
  name: string;
  badge: string;
  description: string;
  capabilities: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: "Full-Stack MERN" | "Next.js & Scale" | "Enterprise & Data";
  liveUrl?: string;
  liveLabel?: string;
  featuredStat: { value: string; label: string };
  tech: string[];
  summary: string;
  highlights: string[];
  architectureModules: ProjectModule[];
}

export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  shortName: string;
  period: string;
  score: string;
}

export const PALETTE_SWATCHES: PaletteSwatch[] = [
  { name: "Ink Navy", hex: "#141B2D", role: "Primary Ink & Deep Surfaces" },
  { name: "Pearl White", hex: "#F4F1EA", role: "Warm Editorial Canvas" },
  { name: "Electric Coral", hex: "#FF5A4E", role: "Interactive Accent & Signals" },
];

export const PROFILE = {
  name: "Nisha Rani",
  title: "MERN Full-Stack Developer",
  tagline: "React.js · Next.js · Node.js · MongoDB · Python",
  location: "Ghaziabad, India 201001",
  phone: "+91 8368426305",
  email: "nishaa.1220@gmail.com",
  linkedin: "https://www.linkedin.com/in/nisha-r-72a185181",
  linkedinDisplay: "linkedin.com/in/nisha-r-72a185181",
  github: "https://github.com/nishaa22",
  githubDisplay: "github.com/nishaa22",
  summary:
    "MERN Full-Stack Developer with 3+ years of experience delivering responsive, scalable web applications and single-page applications (SPAs). Strong in JavaScript, TypeScript, component-based architecture, RESTful API integration, and state management, with working knowledge of server-side technologies, FastAPI, and Generative AI (GenAI). Collaborates closely with clients, designers, and engineering teams.",
  heroStats: [
    { value: "3+", label: "Years Experience" },
    { value: "40+", label: "APIs Integrated" },
    { value: "40+", label: "Responsive Pages" },
    { value: "5", label: "Major Platforms" },
  ],
};

export const ROLE_FOCUSES: RoleFocus[] = [
  {
    id: "mern",
    label: "MERN Full-Stack",
    headline: "End-to-end web platforms built for scale and clarity.",
    subtext:
      "Architecting MongoDB schemas, Express & Node.js REST services, and responsive React/Next.js interfaces that turn complex workflows into intuitive products.",
    highlights: ["MongoDB & Express.js", "RESTful API Integration", "Role-Based Dashboards"],
    codeFile: "architecture.ts",
    codeSnippet: `export const stackArchitecture = {
  client: ["React.js", "Next.js", "TypeScript", "Tailwind CSS"],
  state: ["Redux Toolkit", "React Query", "WebSockets"],
  server: ["Node.js", "Express.js", "FastAPI", "Python"],
  database: "MongoDB",
  delivery: { portals: 3, apisIntegrated: "40+", uptimeFocus: true }
};`,
  },
  {
    id: "nextjs",
    label: "Next.js & UI Systems",
    headline: "High-craft, multi-browser interfaces across 40+ pages.",
    subtext:
      "Bridging design and backend teams with reusable component libraries, SEO-friendly Next.js routes, and pixel-accurate cross-browser polish.",
    highlights: ["15+ Freelance Screens", "40+ SEO Pages", "4-Browser QA Polish"],
    codeFile: "ui-system.tsx",
    codeSnippet: `export const uiEngineering = {
  frameworks: ["Next.js", "React.js", "Storybook"],
  styling: ["Tailwind CSS", "MUI", "Ant Design", "Chakra UI", "Sass"],
  validation: ["React Hook Form", "Zod"],
  quality: { issuesResolved: "25+", browsersVerified: 4 }
};`,
  },
  {
    id: "python-genai",
    label: "Python, FastAPI & GenAI",
    headline: "Expanding modern web apps with FastAPI and GenAI.",
    subtext:
      "Extending full-stack MERN foundations with Python services, high-throughput FastAPI endpoints, and Generative AI capabilities.",
    highlights: ["Python & FastAPI", "Generative AI (GenAI)", "Real-Time Data Flows"],
    codeFile: "genai-service.py",
    codeSnippet: `from fastapi import FastAPI

app = FastAPI(title="Nisha.Dev.Services")

@app.get("/capabilities")
async def get_capabilities():
    return {
        "core": ["MERN", "Next.js", "TypeScript"],
        "expanding": ["Python", "FastAPI", "GenAI"],
        "collaboration": "Clients · Designers · Engineering"
    }`,
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "toadster",
    role: "MERN Full-Stack Developer",
    company: "Toadster Technologies",
    period: "Jan 2026 – Nov 2026",
    durationBadge: "11 mos",
    type: "Full-Stack",
    summary:
      "Owned end-to-end feature development across the MERN stack while expanding backend and AI capabilities into Python, FastAPI, and Generative AI.",
    bullets: [
      "Built end-to-end features on MongoDB, Express.js, React.js, and Node.js, powering React interfaces with RESTful backend services.",
      "Expanded expertise in 3 further areas: Python, FastAPI, and GenAI.",
    ],
    metrics: [
      { label: "Core Stack", value: "MERN" },
      { label: "New Domains", value: "3 Areas" },
      { label: "Focus", value: "E2E Delivery" },
    ],
    skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs", "Python", "FastAPI", "GenAI"],
  },
  {
    id: "concie",
    role: "Freelance Frontend Developer",
    company: "Concie",
    period: "Jan 2025 – Dec 2025",
    durationBadge: "12 mos",
    type: "Freelance",
    summary:
      "Led client-facing frontend engineering for a 12-month engagement, shipping responsive Next.js interfaces from discovery through Vercel production deployment.",
    bullets: [
      "Built 15+ responsive screens with Next.js and Tailwind CSS from client requirements during a 12-month freelance engagement.",
      "Connected frontend workflows to 2 backend technologies (Node.js, MongoDB) through REST APIs, partnering with backend developers.",
      "Owned client communication for feature delivery, from requirement clarification to Vercel deployment, with Git version control.",
    ],
    metrics: [
      { label: "Screens Built", value: "15+" },
      { label: "Engagement", value: "12 mos" },
      { label: "Deployment", value: "Vercel + Git" },
    ],
    skills: ["Next.js", "Tailwind CSS", "Node.js", "MongoDB", "REST APIs", "Git", "Vercel"],
  },
  {
    id: "hexadecimal",
    role: "Frontend Developer",
    company: "Hexadecimal Software Pvt. Ltd.",
    period: "Apr 2024 – Aug 2024",
    durationBadge: "5 mos",
    type: "Product Team",
    summary:
      "Collaborated tightly with design and backend teams to ship mobile-friendly Next.js experiences and harden cross-browser reliability.",
    bullets: [
      "Developed mobile-friendly website pages with Next.js and 2 styling methods (Tailwind CSS, custom CSS).",
      "Transformed inputs from 2 teams (design and backend) into polished, user-focused interfaces.",
      "Resolved 25+ page issues with the team lead by reproducing errors, checking browser behavior, and retesting updates across 4 major browsers.",
    ],
    metrics: [
      { label: "Issues Resolved", value: "25+" },
      { label: "Browsers QA'd", value: "4 Major" },
      { label: "Teams Bridged", value: "Design + API" },
    ],
    skills: ["Next.js", "Tailwind CSS", "CSS3", "Responsive Web Design", "REST APIs"],
  },
  {
    id: "excellence",
    role: "Frontend Developer",
    company: "Excellence Technologies Pvt. Ltd.",
    period: "Jun 2022 – Mar 2024",
    durationBadge: "22 mos",
    type: "Full-Time",
    summary:
      "Spent 22 months turning client requirements into structured UI architectures, reusable component libraries, and API-connected React/Next.js products.",
    bullets: [
      "Converted client requirements into development tasks and planned features with the team over 22 months.",
      "Created reusable UI components using React.js, Next.js, Sass/SCSS, and 4 UI libraries (MUI, Ant Design, Chakra UI, Bootstrap).",
      "Integrated REST APIs, implemented interface changes, and fixed defects across React.js and Next.js applications.",
    ],
    metrics: [
      { label: "Tenure", value: "22 mos" },
      { label: "UI Libraries", value: "4 Mastered" },
      { label: "Core Stack", value: "React + Next" },
    ],
    skills: [
      "React.js",
      "Next.js",
      "Sass/SCSS",
      "Material UI (MUI)",
      "Ant Design",
      "Chakra UI",
      "Bootstrap",
      "REST APIs",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "fleet-management",
    title: "Fleet Management and Vehicle Servicing Platform",
    subtitle: "Multi-Tenant Enterprise Operations Suite",
    category: "Enterprise & Data",
    featuredStat: { value: "40+ APIs", label: "3 Portals · 7 Core Features" },
    tech: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "React Query",
      "Tailwind CSS",
      "AG Grid",
      "Recharts",
      "WebSockets",
      "Zod",
    ],
    summary:
      "Engineered a multi-tenant application with 3 portals (Admin, Client, Workshop) covering vehicle registration, service bookings, repair tracking, and billing.",
    highlights: [
      "Engineered a multi-tenant application with 3 portals (Admin, Client, Workshop) covering vehicle registration, service bookings, repair tracking, and billing.",
      "Integrated 40+ APIs and implemented 7 core features: role-based access control (RBAC), protected routes, bulk Excel uploads, data tables, analytics dashboards, real-time notifications, and form validation.",
    ],
    architectureModules: [
      {
        name: "Admin Portal",
        badge: "RBAC & Analytics",
        description:
          "Centralized fleet oversight with role-based access control, protected routes, Recharts analytics dashboards, and AG Grid operational tables.",
        capabilities: [
          "Role-based access control (RBAC) & protected routes",
          "Recharts KPI & servicing analytics dashboards",
          "High-volume AG Grid data tables with bulk Excel uploads",
        ],
      },
      {
        name: "Client Portal",
        badge: "Bookings & Billing",
        description:
          "Self-service portal for fleet owners to register vehicles, schedule servicing, review billing, and receive live repair updates.",
        capabilities: [
          "Vehicle registration & Zod-validated booking forms",
          "Real-time WebSockets repair status notifications",
          "Transparent servicing history & billing tracking",
        ],
      },
      {
        name: "Workshop Portal",
        badge: "Repair Execution",
        description:
          "Dedicated bay workflow for technicians and service managers to update inspection stages and synchronize parts/billing.",
        capabilities: [
          "Live repair tracking synced across 40+ REST endpoints",
          "React Query cache invalidation for instant UI state",
          "Redux Toolkit multi-step workflow state management",
        ],
      },
    ],
  },
  {
    id: "merachallans",
    title: "MeraChallans",
    subtitle: "Online Challan Management System",
    category: "Full-Stack MERN",
    liveUrl: "https://merachallan.com",
    liveLabel: "merachallan.com",
    featuredStat: { value: "4 Modules", label: "2 Dashboards · Payment Gateway" },
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    summary:
      "Structured 2 dashboards (user and admin) to track 3 challan statuses (pending, processing, paid), with payment gateway integration for pending dues.",
    highlights: [
      "Structured 2 dashboards (user and admin) to track 3 challan statuses (pending, processing, paid), with payment gateway integration for pending dues.",
      "Delivered 4 admin modules for advocates, coupons, challan records, and payments.",
    ],
    architectureModules: [
      {
        name: "User Dashboard",
        badge: "3 Status Lifecycle",
        description:
          "Streamlined citizen interface to check traffic challans across Pending, Processing, and Paid states and settle dues online.",
        capabilities: [
          "Real-time tracking across pending, processing & paid states",
          "Integrated payment gateway flow for pending dues",
          "Coupon application and digital payment receipts",
        ],
      },
      {
        name: "Admin Command Center",
        badge: "4 Core Modules",
        description:
          "Full-stack MERN operations suite built on Express.js and MongoDB to manage legal advocates, discount coupons, records, and settlements.",
        capabilities: [
          "Advocates module for case assignment & verification",
          "Coupons engine & challan records management",
          "Payments reconciliation ledger backed by MongoDB",
        ],
      },
    ],
  },
  {
    id: "hexahome",
    title: "HexaHome",
    subtitle: "Real Estate Marketplace",
    category: "Next.js & Scale",
    liveUrl: "https://hexahome.in",
    liveLabel: "hexahome.in",
    featuredStat: { value: "40+ Pages", label: "5 User Groups · 4 Journeys" },
    tech: ["Next.js", "Tailwind CSS", "REST APIs", "Responsive Web Design"],
    summary:
      "Crafted 40+ responsive pages for a residential and commercial property platform serving 5 user groups: owners, brokers, agents, builders, and home seekers.",
    highlights: [
      "Crafted 40+ responsive pages for a residential and commercial property platform serving 5 user groups: owners, brokers, agents, builders, home seekers.",
      "Improved SEO and connected APIs across 4 user journeys (buy, sell, rent, invest).",
    ],
    architectureModules: [
      {
        name: "Buy & Invest Journeys",
        badge: "SEO + Discovery",
        description:
          "Server-rendered Next.js property listings and residential/commercial detail pages engineered for search visibility and fast mobile browsing.",
        capabilities: [
          "SEO-optimized Next.js routing & metadata structure",
          "40+ responsive pages tailored for desktop & mobile",
          "Live API connectivity for residential & commercial inventory",
        ],
      },
      {
        name: "Sell & Rent Journeys",
        badge: "5 User Personas",
        description:
          "Dedicated onboarding and listing workflows serving property owners, brokers, agents, builders, and home seekers.",
        capabilities: [
          "Role-tailored journeys for 5 real estate user groups",
          "Modular Tailwind CSS UI components for rapid iteration",
          "Connected REST API workflows for listing submission",
        ],
      },
    ],
  },
  {
    id: "gobyhomes",
    title: "GoByHomes",
    subtitle: "Property Discovery & Scheduling",
    category: "Next.js & Scale",
    liveUrl: "https://gobyhomes.com",
    liveLabel: "gobyhomes.com",
    featuredStat: { value: "2 Workflows", label: "Google Calendar Sync" },
    tech: ["Chakra UI", "Google Calendar", "React.js", "REST APIs"],
    summary:
      "Synced Google Calendar to streamline 2 workflows: administrator scheduling and client notifications on a property discovery platform.",
    highlights: [
      "Synced Google Calendar to streamline 2 workflows: administrator scheduling and client notifications.",
    ],
    architectureModules: [
      {
        name: "Admin Scheduling",
        badge: "Calendar Sync",
        description:
          "Automated property tour and consultation scheduling synchronized directly with Google Calendar.",
        capabilities: [
          "Two-way calendar slot coordination for administrators",
          "Accessible Chakra UI scheduling controls",
        ],
      },
      {
        name: "Client Notifications",
        badge: "Automated Alerts",
        description:
          "Timely tour confirmations and schedule updates delivered to clients without manual intervention.",
        capabilities: [
          "Real-time event triggers from Google Calendar sync",
          "Consistent property discovery UX",
        ],
      },
    ],
  },
  {
    id: "carbonzero",
    title: "Carbonzero",
    subtitle: "Carbon Emissions Estimation",
    category: "Enterprise & Data",
    liveUrl: "https://propertypwr.com",
    liveLabel: "propertypwr.com",
    featuredStat: { value: "Industrial", label: "Emissions Calculator UI" },
    tech: ["React.js", "Material UI (MUI)", "Axios", "Redux", "REST APIs"],
    summary:
      "Designed the interface for industrial emissions calculation, consuming REST APIs and managing application state.",
    highlights: [
      "Designed the interface for industrial emissions calculation, consuming REST APIs and managing application state.",
    ],
    architectureModules: [
      {
        name: "Emissions Calculation Engine UI",
        badge: "Redux + Axios",
        description:
          "Structured Material UI interface enabling industrial teams to input operational parameters and compute carbon footprint metrics.",
        capabilities: [
          "Predictable Redux state management across multi-factor inputs",
          "Reliable Axios REST API integration for calculation endpoints",
          "Clean Material UI forms and structured result breakdowns",
        ],
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    name: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Python", "HTML5", "CSS3"],
  },
  {
    id: "frontend",
    name: "Frontend",
    items: ["React.js", "Next.js", "React Hooks", "Context API", "Responsive Web Design"],
  },
  {
    id: "backend",
    name: "Backend & Database",
    items: ["Node.js", "Express.js", "FastAPI", "MongoDB", "GenAI"],
  },
  {
    id: "state",
    name: "State & Data",
    items: ["Redux", "Redux Toolkit", "React Query", "Axios", "REST APIs", "WebSockets"],
  },
  {
    id: "ui",
    name: "UI & Styling",
    items: [
      "Tailwind CSS",
      "Material UI (MUI)",
      "Ant Design",
      "Chakra UI",
      "Bootstrap",
      "Sass/SCSS",
    ],
  },
  {
    id: "tools",
    name: "Tools & Libraries",
    items: [
      "Git",
      "Vercel",
      "Firebase",
      "Storybook",
      "React Hook Form",
      "Zod",
      "AG Grid",
      "Recharts",
      "Google Calendar",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    shortName: "MCA",
    period: "2018 – 2020",
    score: "8.67 SGPA",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    shortName: "BCA",
    period: "2015 – 2018",
    score: "72.44%",
  },
];
