export interface Skill {
  name: string;
  category: 'backend' | 'frontend' | 'database' | 'devops' | 'tools';
  level: number; // 0-100
  icon?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  startDate: string;
  endDate: string | null;
  description: string[];
  technologies: string[];
  current?: boolean;
}

export type ProjectStatus = 'production' | 'prototype';

export type ProjectAccent = 'violet' | 'crimson' | 'emerald' | 'amber' | 'sky' | 'indigo';

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: 'web' | 'api' | 'fullstack' | 'enterprise';
  featured: boolean;
  image?: string;
  github?: string;
  live?: string;
  highlights: string[];
  /** Year (or range) the work was delivered, e.g. "2026". */
  year?: string;
  /** Whether the live link points at a production system or a prototype. */
  status?: ProjectStatus;
  /** Colour family used for the card cover and badges. Defaults to violet. */
  accent?: ProjectAccent;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
  description?: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface GitHubStats {
  totalCommits: number;
  totalRepos: number;
  totalStars: number;
  followers: number;
}
