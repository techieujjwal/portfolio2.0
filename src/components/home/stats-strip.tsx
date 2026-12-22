import { AnimatedNumber } from "@/components/ui/animated-number";
import { awardsData, certificationsData } from "@/data/achievements";
import { experienceData } from "@/data/experience";
import { projects } from "@/data/projects";
import { Reveal } from "@/components/animations/reveal";

const stats = [
  { value: projects.length, label: "Projects shipped", hint: "AI · full-stack · data" },
  {
    value: experienceData.length,
    label: "Roles & internships",
    hint: "Work · community",
  },
  { value: awardsData.length, label: "Top 15 finishes", hint: "HackIndia · Zero Day AI" },
  { value: certificationsData.length, label: "Certifications", hint: "Azure · IBM · security" },
];

export function StatsStrip() {
  return (
    <section
      aria-label="Snapshot"
      className="relative border-y border-border bg-surface"
    >
      <div className="mx-auto max-w-[1380px] px-5 md:px-10 lg:px-14">
        <ul className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-x md:divide-y-0">
          {stats.map((stat, index) => (
            <li
              key={stat.label}
              className="flex flex-col justify-between px-4 py-7 odd:border-r odd:border-border md:px-6 md:py-9 md:odd:border-r-0"
            >
              <Reveal delay={index * 0.04}>
                <div>
                  <span className="block font-mono text-4xl font-bold tabular-nums leading-none tracking-[-0.04em] text-foreground md:text-5xl">
                    <AnimatedNumber value={stat.value} minDigits={2} />
                  </span>
                </div>
                <div className="mt-5">
                  <p className="text-sm font-medium text-foreground">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                    {stat.hint}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
