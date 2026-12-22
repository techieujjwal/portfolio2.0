import type { Metadata } from "next";
import { Projects } from "@/components/sections/projects";
import { createPageMetadata } from "@/app/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Selected projects by Ujjwal Shukla: Drishti, SyncVerse, Community Dashboard, Developer Portfolio v2, Student Result Analyzer and Portfolio v1.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <Projects />
    </div>
  );
}
