import { Hero } from "@/components/sections/hero";
import { StatsStrip } from "@/components/home/stats-strip";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { LeetCodeSection } from "@/components/sections/leetcode";
import { Experience } from "@/components/sections/experience";
import { SkillsShowcase } from "@/components/sections/skills";
import { Achievements } from "@/components/sections/achievements";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <FeaturedProjects />
      <LeetCodeSection />
      <Experience />
      <SkillsShowcase />
      <Achievements />
      <About />
      <Contact />
    </>
  );
}
