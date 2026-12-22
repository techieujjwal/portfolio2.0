import type { ReactNode } from "react";

export * from "@/data/projects";
export * from "@/data/skills";
export * from "@/data/experience";
export * from "@/data/achievements";

export interface SectionProps {
  className?: string;
}

export interface AnimationProps {
  delay?: number;
  duration?: number;
  once?: boolean;
}

export type Theme = "dark";

export interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
}

export interface LeetCodeDifficultyStat {
  solved: number;
  submissions: number;
}

export interface LeetCodeCalendar {
  year: number;
  activeDays: number;
  streak: number;
  maxStreak: number;
  submissions: number;
  days: Record<string, number>;
}

export interface LeetCodeData {
  username: string;
  profileUrl: string;
  ranking: number | null;
  totalSolved: number;
  totalSubmissions: number;
  difficulty: {
    easy: LeetCodeDifficultyStat;
    medium: LeetCodeDifficultyStat;
    hard: LeetCodeDifficultyStat;
  };
  activeYears: number[];
  year: number;
  calendar: LeetCodeCalendar;
  badge: { name: string; icon: string } | null;
}
