import type { Metadata } from "next";
import { Experience } from "@/components/sections/experience";
import { Achievements } from "@/components/sections/achievements";
import { createPageMetadata } from "@/app/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Experience",
  description:
    "Experience, internships, community roles and verified achievements of Ujjwal Shukla — Consultiquo, Coders Circle, Google Student Ambassador, IBM and MakeIntern.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="min-h-screen pt-6">
      <Experience headingAs="h1" />
      <Achievements borderedTop />
    </div>
  );
}
