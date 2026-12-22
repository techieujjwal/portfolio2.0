export interface Skill {
  name: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description:
      "Core languages I use across full-stack applications, systems coursework, and data scripts.",
    skills: [
      { name: "Python" },
      { name: "C" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "SQL" },
      { name: "C++" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Component systems, responsive typography, and restrained motion for fast web interfaces.",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "Framer Motion" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Database",
    description:
      "Relational modeling, authentication, and persistence layers behind the interface.",
    skills: [
      { name: "PostgreSQL" },
      { name: "Supabase" },
      { name: "MySQL" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description:
      "Version control, cloud deployment, and enterprise workflow platforms used in daily delivery.",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Vercel" },
      { name: "ServiceNow" },
      { name: "Microsoft Azure" },
    ],
  },
  {
    id: "ai-data",
    title: "AI & Data",
    description:
      "Generative AI integration, data manipulation, and analytical visualization.",
    skills: [
      { name: "Gemini API" },
      { name: "Pandas" },
      { name: "Matplotlib" },
      { name: "Power BI" },
    ],
  },
];
