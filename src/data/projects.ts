export type ProjectCategory = "ai" | "fullstack" | "web" | "data";

export interface Project {
  id: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  meta: string;
  tagline: string;
  description: string;
  architecture: string[];
  contributions: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  demoUrl?: string;
  demoLabel?: string;
  githubUrl?: string;
  domainLabel?: string;
  featured: boolean;
}

export const projectCategories: { value: "all" | ProjectCategory; label: string }[] = [
  { value: "all", label: "All work" },
  { value: "ai", label: "AI" },
  { value: "fullstack", label: "Full-stack" },
  { value: "web", label: "Web" },
  { value: "data", label: "Data" },
];

export const projects: Project[] = [
  {
    id: "drishti",
    title: "Drishti — MPLADS Anomaly Analysis",
    shortTitle: "Drishti",
    category: "ai",
    meta: "Smart India Hackathon 2026",
    tagline: "AI-powered anomaly analysis for public spending.",
    description:
      "A Smart India Hackathon 2026 platform that surfaces anomalies, potential fraud and inefficiencies in MPLADS implementation — with every finding traceable back to its source. Note: the hosted Vercel link below exposes the Express API status endpoint; the Next.js frontend is documented in the repository.",
    architecture: [
      "Three-tier architecture: Next.js web frontend, Node.js/Express API, and PostgreSQL 16 database.",
      "Search powered by PostgreSQL trigram (pg_trgm) and full-text (tsvector) indexing — no external search engine.",
      "Layered data workflow combining official MP allocation and work data, provenance-tracked acquisition, and citizen photo verification.",
    ],
    contributions: [
      "Designed the three-tier architecture and layered data model for MPLADS datasets.",
      "Built data validation and integrity checks across official and citizen-submitted records.",
      "Linked analysis results back to source evidence instead of opaque risk scores.",
    ],
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    image: "/images/projects/drishti/drishti.webp",
    imageAlt: "Drishti MPLADS anomaly analysis dashboard preview",
    demoUrl: "https://sih-2026-api.vercel.app",
    demoLabel: "API status",
    githubUrl: "https://github.com/techieujjwal/SIH2026",
    domainLabel: "sih-2026-api.vercel.app",
    featured: true,
  },
  {
    id: "syncverse",
    title: "SyncVerse — AI Learning & Career Roadmaps",
    shortTitle: "SyncVerse",
    category: "fullstack",
    meta: "AI learning platform",
    tagline: "Personalized career guidance and learning roadmaps, powered by Gemini.",
    description:
      "A peer-to-peer learning platform featuring AI-generated learning roadmaps, an AI explainer, curated company/program directories, and peer discovery — built on React, Vite, and Supabase.",
    architecture: [
      "Single-page React 18 + Vite + TypeScript frontend styled with Tailwind CSS and shadcn/ui.",
      "Supabase backend handling Auth (with email confirmation), RLS-protected Postgres tables (roadmaps, profiles), and Edge Functions.",
      "Server-side Supabase Edge Functions (generate-roadmap, gemini-explainer) proxy Gemini API requests so prompts and keys stay off the client.",
    ],
    contributions: [
      "Built the AI roadmap generator and explainer flows powered by Gemini via Supabase Edge Functions.",
      "Integrated Supabase authentication, user profile triggers, and cached roadmap persistence.",
      "Implemented protected routes, company/program directories, and peer discovery views.",
    ],
    technologies: [
      "React",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Supabase",
      "PostgreSQL",
      "Gemini API",
    ],
    image: "/images/projects/syncverse/syncverse.webp",
    imageAlt: "SyncVerse AI learning platform interface preview",
    demoUrl: "https://sync-verse01.vercel.app",
    demoLabel: "Live site",
    githubUrl: "https://github.com/techieujjwal/syncVerse01",
    domainLabel: "sync-verse01.vercel.app",
    featured: true,
  },
  {
    id: "community-dashboard",
    title: "Coders Circle — Community Dashboard",
    shortTitle: "Community Dashboard",
    category: "fullstack",
    meta: "Analytics portal",
    tagline: "A real-time analytics portal for a growing developer community.",
    description:
      "A full-stack dashboard built for Coders Circle to monitor, analyze and engage community members — tracking activity, growth, engagement trends and top contributors.",
    architecture: [
      "React dashboard backed by Node.js and Express REST APIs.",
      "PostgreSQL and Supabase Realtime for live member activity and metrics.",
      "Charting layer for engagement trends, growth and leaderboards.",
    ],
    contributions: [
      "Built the KPI overview for members, active users and growth.",
      "Added real-time activity updates with Supabase Realtime.",
      "Designed leaderboards, announcements and engagement charts.",
    ],
    technologies: [
      "TypeScript",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase Realtime",
      "Recharts",
      "REST APIs",
    ],
    image: "/images/projects/community-dashboard/community.webp",
    imageAlt: "Coders Circle community dashboard analytics preview",
    demoUrl: "https://community-dashboard-beige.vercel.app",
    demoLabel: "Live site",
    githubUrl: "https://github.com/techieujjwal/community-dashboard",
    domainLabel: "community-dashboard-beige.vercel.app",
    featured: true,
  },
  {
    id: "portfolio-v2",
    title: "Developer Portfolio v2",
    shortTitle: "Portfolio v2",
    category: "web",
    meta: "Personal site",
    tagline: "A responsive, motion-led portfolio built with Next.js and TypeScript.",
    description:
      "The second generation of my personal portfolio: a mobile-first, component-driven site with a dark editorial UI and Framer Motion interactions, deployed on Vercel.",
    architecture: [
      "Next.js App Router with TypeScript and Tailwind CSS.",
      "Component-based sections for projects, skills, achievements and experience.",
      "Vercel deployment with CI/CD workflows.",
    ],
    contributions: [
      "Built responsive, mobile-first layouts adapted across screen sizes.",
      "Implemented interaction and scroll transitions with Framer Motion.",
      "Shipped to Vercel with a component-based architecture.",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Vercel",
    ],
    image: "/images/projects/portfolio-v2.webp",
    imageAlt: "Developer Portfolio v2 dark interface preview",
    demoUrl: "https://ujjwalportfolio2.vercel.app",
    demoLabel: "Live site",
    githubUrl: "https://github.com/techieujjwal/portfolio2.0",
    domainLabel: "ujjwalportfolio2.vercel.app",
    featured: true,
  },
  {
    id: "student-result-analyzer",
    title: "Student Result Analyzer",
    shortTitle: "Result Analyzer",
    category: "data",
    meta: "Python tool",
    tagline: "Marks management and analysis with pandas and matplotlib.",
    description:
      "A Python tool that manages and analyzes student marks from CSV files — computing averages, top scorers and subject-wise performance with clear visualizations.",
    architecture: [
      "CSV file storage for student records.",
      "pandas for record analysis and summary statistics.",
      "matplotlib bar charts for subject-wise marks.",
    ],
    contributions: [
      "Built record management and search by roll number.",
      "Computed averages, top scorers and lowest scorers per subject.",
      "Visualized subject-wise performance with matplotlib.",
    ],
    technologies: ["Python", "pandas", "matplotlib", "CSV"],
    image: "/images/student-result-analyzer/result.webp",
    imageAlt: "Student Result Analyzer chart preview",
    githubUrl: "https://github.com/techieujjwal/Student-result-analyzer",
    featured: false,
  },
  {
    id: "portfolio-v1",
    title: "Personal Portfolio v1",
    shortTitle: "Portfolio v1",
    category: "web",
    meta: "HTML · CSS · JS",
    tagline: "Where the whole thing started — built from scratch with vanilla web tech.",
    description:
      "My first personal portfolio, built with only HTML, CSS and JavaScript: a single-page site with theme toggling, smooth scrolling and a working contact form.",
    architecture: [
      "Static single-page site in semantic HTML, CSS and vanilla JavaScript.",
      "CSS variables for theming with preference saved in local storage.",
      "Formspree-powered contact form.",
    ],
    contributions: [
      "Built a responsive layout for mobile, tablet and desktop.",
      "Implemented theme toggling, typing effect and scroll transitions.",
      "Added an interactive pixel grid and a functional contact form.",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Formspree"],
    image: "/images/projects/portfolio-v1/portfolio4.webp",
    imageAlt: "Personal Portfolio v1 preview",
    demoUrl: "https://techieujjwal.github.io/portfolio/",
    demoLabel: "Live site",
    githubUrl: "https://github.com/techieujjwal/portfolio",
    domainLabel: "techieujjwal.github.io/portfolio",
    featured: false,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
