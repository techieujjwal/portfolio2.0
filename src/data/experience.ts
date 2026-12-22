export type ExperienceType = "work" | "internship" | "ambassador" | "community";

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  type: ExperienceType;
  current?: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

export const experienceTypeLabels: Record<ExperienceType, string> = {
  work: "Full-time",
  internship: "Internship",
  ambassador: "Ambassador",
  community: "Community",
};

export const experienceData: Experience[] = [
  {
    id: "consultiquo",
    company: "Consultiquo",
    role: "ServiceNow Developer Associate",
    duration: "Jul 2026 — Present",
    location: "Delhi, India · Hybrid",
    type: "work",
    current: true,
    description:
      "Building workflow automation and integrations on ServiceNow as part of the Consultiquo team.",
    achievements: [
      "Build and maintain ServiceNow automations that shorten manual processes.",
      "Work with APIs and integration workflows across ServiceNow.",
      "Collaborate with the team on platform configuration and delivery.",
    ],
    technologies: ["ServiceNow", "Workflow Automation", "API Management"],
  },
  {
    id: "coders-circle",
    company: "Coders Circle",
    role: "Co-Founder",
    duration: "Aug 2025 — Present",
    location: "Greater Noida, India",
    type: "community",
    current: true,
    description:
      "Co-founded a student-led tech community focused on coding culture, learning tracks and collaborative projects.",
    achievements: [
      "Designed learning tracks, coding bootcamps and project initiatives.",
      "Delivered community events and mentorship for student developers.",
      "Built a space for students to learn, build and ship together.",
    ],
    technologies: ["Community Building", "Mentorship", "Events", "Web Development"],
  },
  {
    id: "google-student-ambassador",
    company: "Google",
    role: "Student Ambassador",
    duration: "Nov 2025 — Feb 2026",
    location: "Delhi, India · Remote",
    type: "ambassador",
    description:
      "Selected as a Google Student Ambassador to help students explore AI tools and build with Google technologies.",
    achievements: [
      "Hosted AI workshops and student learning sessions.",
      "Guided students in using Gemini and Google AI tools.",
      "Built a mentorship and peer-learning environment on campus.",
    ],
    technologies: ["AI Tools", "Gemini API", "Public Speaking", "Community"],
  },
  {
    id: "ibm-ai-intern",
    company: "IBM",
    role: "Artificial Intelligence Intern",
    duration: "Aug 2025 — Sep 2025",
    location: "Delhi, India · Remote",
    type: "internship",
    description:
      "Artificial Intelligence Intern under the IBM Future Skills Program, working across the AI/ML workflow.",
    achievements: [
      "Completed an AI/ML internship covering data preprocessing, model building and model evaluation workflows.",
      "Applied machine learning algorithms to datasets for analysis and insight generation.",
    ],
    technologies: ["Python", "Machine Learning", "Data Preprocessing", "Model Evaluation"],
  },
  {
    id: "makeintern",
    company: "MakeIntern",
    role: "App Development Intern",
    duration: "Jul 2025",
    location: "West Delhi, India · Remote",
    type: "internship",
    description:
      "Worked on UI/UX and mobile application flows for real-world projects in a one-month internship program.",
    achievements: [
      "Designed and improved UI/UX for mobile application prototypes.",
      "Worked on app structure and user flow in a live project environment.",
      "Delivered a functional prototype within the one-month program.",
    ],
    technologies: ["UI/UX Design", "App Prototyping", "Mobile App Design"],
  },
];
