import type { Metadata } from "next";
import { About } from "@/components/sections/about";
import { SkillsShowcase } from "@/components/sections/skills";
import { createPageMetadata } from "@/app/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Ujjwal Shukla is a B.Tech CSE student at Lloyd Institute (AKTU) and a ServiceNow Developer Associate at Consultiquo, building full-stack and AI-powered products.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="pt-6">
      <About headingAs="h1" tone="background" />
      <SkillsShowcase />
    </div>
  );
}
