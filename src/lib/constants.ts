export const SITE_CONFIG = {
  name: "Ujjwal Shukla",
  shortName: "Ujjwal",
  role: "Software Engineer & Builder",
  description:
    "Ujjwal Shukla — software engineer and B.Tech CSE student building AI-powered, full-stack products with Next.js, TypeScript, PostgreSQL, Supabase and the Gemini API.",
  url: "https://ujjwalportfolio2.vercel.app",
  location: "Delhi, India",
  links: {
    email: "ujjwalshukla291@gmail.com",
    github: "https://github.com/techieujjwal",
    linkedin: "https://linkedin.com/in/ujjwal-shukla88821",
    leetcode: "https://leetcode.com/u/ujjwal_LIET/",
    leetcodeUsername: "ujjwal_LIET",
    phone: "+91 8882194557",
    phoneHref: "tel:+918882194557",
    resume: "/resume/resume.pdf",
  },
} as const;

export const NAV_ITEMS = [
  { label: "Home", href: "/#hero", section: "hero" },
  { label: "Projects", href: "/#work", section: "work" },
  { label: "LeetCode", href: "/#leetcode", section: "leetcode" },
  { label: "Experience", href: "/#experience", section: "experience" },
  { label: "Skills", href: "/#skills", section: "skills" },
  { label: "Achievements", href: "/#achievements", section: "achievements" },
  { label: "About", href: "/#about", section: "about" },
  { label: "Contact", href: "/#contact", section: "contact" },
] as const;

export const HOME_SECTIONS = [
  "hero",
  "work",
  "leetcode",
  "experience",
  "skills",
  "achievements",
  "about",
  "contact",
] as const;
