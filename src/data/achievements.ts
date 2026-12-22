export interface Achievement {
  id: string;
  title: string;
  organization: string;
  metric?: string;
  scaleNote?: string;
  description: string;
  type: "award" | "certification";
}

export const achievementsData: Achievement[] = [
  {
    id: "zero-day-ai-2025",
    title: "Zero Day AI Hacking 2025",
    organization: "Zero Day AI Hacking",
    metric: "Top 15",
    description: "Placed in the Top 15 at Zero Day AI Hacking 2025.",
    type: "award",
  },
  {
    id: "hackindia-2025",
    title: "HackIndia 2025",
    organization: "HackIndia",
    metric: "Top 15",
    scaleNote: "among 900+ teams",
    description: "Placed in the Top 15 at HackIndia 2025 among 900+ teams.",
    type: "award",
  },
  {
    id: "cert-cybersecurity",
    title: "Cybersecurity & Ethical Hacking",
    organization: "Certificate",
    description:
      "Completed certification in cybersecurity and ethical hacking fundamentals.",
    type: "certification",
  },
  {
    id: "cert-azure",
    title: "Microsoft Azure",
    organization: "Microsoft",
    description: "Completed Microsoft Azure certification.",
    type: "certification",
  },
  {
    id: "cert-ibm-ai",
    title: "IBM Artificial Intelligence",
    organization: "IBM",
    description: "Completed IBM Artificial Intelligence certification.",
    type: "certification",
  },
];

export const awardsData = achievementsData.filter((item) => item.type === "award");
export const certificationsData = achievementsData.filter(
  (item) => item.type === "certification"
);

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
}

export const educationData: Education[] = [
  {
    id: "lloyd",
    institution: "Lloyd Institute of Engineering & Technology (AKTU)",
    degree: "B.Tech in Computer Science and Engineering",
    duration: "Jul 2024 — Apr 2028",
    location: "Greater Noida, India",
  },
  {
    id: "class-xii",
    institution: "Modern Era Convent, Janakpuri",
    degree: "Class XII — CBSE",
    duration: "2024",
    location: "New Delhi, India",
  },
  {
    id: "class-x",
    institution: "St. Francis de Sales School, Janakpuri",
    degree: "Class X — CBSE",
    duration: "2022",
    location: "New Delhi, India",
  },
];
