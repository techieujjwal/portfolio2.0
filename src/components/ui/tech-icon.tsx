import type { ComponentType } from "react";
import {
  SiC,
  SiCplusplus,
  SiCss3,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { VscAzure } from "react-icons/vsc";
import { BarChart3, Database, LineChart, Workflow } from "lucide-react";

type IconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}>;

const ICONS: Record<string, IconComponent> = {
  Python: SiPython as IconComponent,
  C: SiC as IconComponent,
  "C++": SiCplusplus as IconComponent,
  JavaScript: SiJavascript as IconComponent,
  TypeScript: SiTypescript as IconComponent,
  SQL: Database as IconComponent,
  HTML: SiHtml5 as IconComponent,
  CSS: SiCss3 as IconComponent,
  React: SiReact as IconComponent,
  "Next.js": SiNextdotjs as IconComponent,
  "Tailwind CSS": SiTailwindcss as IconComponent,
  "Framer Motion": SiFramer as IconComponent,
  PostgreSQL: SiPostgresql as IconComponent,
  Supabase: SiSupabase as IconComponent,
  MySQL: SiMysql as IconComponent,
  Git: SiGit as IconComponent,
  GitHub: SiGithub as IconComponent,
  Vercel: SiVercel as IconComponent,
  ServiceNow: Workflow as IconComponent,
  Azure: VscAzure as IconComponent,
  "Microsoft Azure": VscAzure as IconComponent,
  "Gemini API": SiGooglegemini as IconComponent,
  Pandas: SiPandas as IconComponent,
  Matplotlib: LineChart as IconComponent,
  "Power BI": BarChart3 as IconComponent,
};

export function TechIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name];
  if (!Icon) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block bg-subtle ${className}`}
      />
    );
  }

  return (
    <Icon
      aria-hidden="true"
      className={className}
    />
  );
}

export const knownTechIcons = Object.keys(ICONS);
