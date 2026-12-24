/**
 * Knowledge index for the portfolio assistant.
 *
 * Every fact here is DERIVED from `lib/data.ts` at module load — nothing is
 * copied or restated. That is deliberate: the bot and the page render from one
 * source, so the bot cannot drift out of date when the data changes, and it
 * cannot claim a job, a skill or a project that the site does not show.
 */
import { contact, experiences, projects, skills, socials, stats, systemsBuilt } from '@/lib/data';
import type { Experience, Project, Skill } from '@/types';

/** Strip a trailing version number: "React 18" -> "react", "PHP 8.4" -> "php". */
export function baseTech(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s*\d[\d.]*$/, '')
    .trim();
}

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Words a visitor might type, mapped to the technology names that actually
 * appear in the data. Only map a word when the data genuinely backs it — an
 * alias to something he has not worked with would be a fabrication.
 */
export const TECH_ALIASES: Record<string, string[]> = {
  laravel: ['laravel'],
  php: ['php'],
  react: ['react'],
  reactjs: ['react'],
  'react.js': ['react'],
  redux: ['redux', 'redux toolkit', 'redux-saga'],
  saga: ['redux-saga'],
  js: ['javascript'],
  javascript: ['javascript'],
  jquery: ['jquery'],
  alpine: ['alpine.js'],
  'alpine.js': ['alpine.js'],
  alpinejs: ['alpine.js'],
  tailwind: ['tailwind css'],
  tailwindcss: ['tailwind css'],
  bootstrap: ['bootstrap'],
  vite: ['vite'],
  formik: ['formik'],
  mysql: ['mysql'],
  sql: ['mysql', 'ms sql'],
  mssql: ['ms sql'],
  'ms sql': ['ms sql'],
  'sql server': ['ms sql'],
  database: ['mysql', 'ms sql'],
  db: ['mysql', 'ms sql'],
  api: ['rest apis', 'sanctum api'],
  apis: ['rest apis', 'sanctum api'],
  rest: ['rest apis'],
  restful: ['rest apis'],
  sanctum: ['sanctum', 'sanctum api'],
  auth: ['sanctum', 'sanctum api'],
  authentication: ['sanctum', 'sanctum api'],
  aws: ['aws'],
  cloud: ['aws'],
  docker: ['docker'],
  linux: ['linux'],
  apache: ['apache'],
  cpanel: ['cpanel'],
  git: ['git'],
  github: ['github'],
  gitlab: ['gitlab'],
  postman: ['postman'],
  axios: ['axios'],
};

export type EntryKind = 'skill' | 'experience' | 'project' | 'system';

export interface Entry {
  id: string;
  kind: EntryKind;
  title: string;
  /** Lowercased words that should match this entry. */
  keywords: string[];
  /** Pre-rendered answer text. */
  text: string;
  href?: string;
}

/** Every technology named anywhere in the data, as base names. */
export const allTech: string[] = Array.from(
  new Set([
    ...skills.map((s) => baseTech(s.name)),
    ...experiences.flatMap((e) => e.technologies.map(baseTech)),
    ...projects.flatMap((p) => p.technologies.map(baseTech)),
  ]),
).sort();

/** Where a given technology actually appears. */
export interface TechUsage {
  canonical: string;
  skill?: Skill;
  experiences: Experience[];
  projects: Project[];
}

export function techUsage(canonical: string): TechUsage {
  const key = baseTech(canonical);
  return {
    canonical: key,
    skill: skills.find((s) => baseTech(s.name) === key),
    experiences: experiences.filter((e) => e.technologies.some((t) => baseTech(t) === key)),
    projects: projects.filter((p) => p.technologies.some((t) => baseTech(t) === key)),
  };
}

/** Resolve a user word to the technology names the data uses. */
export function resolveTech(word: string): string[] {
  const w = normalize(word);
  if (TECH_ALIASES[w]) return TECH_ALIASES[w];
  const direct = allTech.find((t) => t === w);
  return direct ? [direct] : [];
}

/** The display name as the data spells it, for a base key. */
export function displayTech(key: string): string {
  const fromSkill = skills.find((s) => baseTech(s.name) === key);
  if (fromSkill) return fromSkill.name;
  for (const p of projects) {
    const hit = p.technologies.find((t) => baseTech(t) === key);
    if (hit) return hit;
  }
  for (const e of experiences) {
    const hit = e.technologies.find((t) => baseTech(t) === key);
    if (hit) return hit;
  }
  return key;
}

export const currentRole: Experience = experiences.find((e) => e.current) ?? experiences[0];

export const yearsExperience: string = stats.find((s) => /years/i.test(s.label))?.value ?? '4+';

/** Built once at module load. */
export const entries: Entry[] = [
  ...skills.map<Entry>((s) => ({
    id: `skill:${baseTech(s.name)}`,
    kind: 'skill',
    title: s.name,
    keywords: [
      normalize(s.name),
      s.category,
      ...Object.keys(TECH_ALIASES).filter((k) => TECH_ALIASES[k].includes(baseTech(s.name))),
    ],
    text: `${s.name} — ${s.level}% (${s.category}).`,
  })),
  ...experiences.map<Entry>((e) => ({
    id: `exp:${normalize(e.company).replace(/\s+/g, '-')}`,
    kind: 'experience',
    title: `${e.role}, ${e.company}`,
    keywords: [
      normalize(e.company),
      normalize(e.role),
      ...e.technologies.map((t) => baseTech(t)),
      e.current ? 'current now present today' : 'previous past former',
    ],
    text: [`${e.role} at ${e.company} (${e.period}).`, ...e.description.map((d) => `• ${d}`)].join(
      '\n',
    ),
  })),
  ...projects.map<Entry>((p) => ({
    id: `project:${p.id}`,
    kind: 'project',
    title: p.title,
    keywords: [
      normalize(p.title),
      normalize(p.id),
      p.category,
      ...p.technologies.map((t) => baseTech(t)),
    ],
    text: [
      `${p.title}${p.year ? ` (${p.year})` : ''} — ${p.description}`,
      `Built with ${p.technologies.join(', ')}.`,
      ...p.highlights.slice(0, 4).map((h) => `• ${h}`),
    ].join('\n'),
    href: p.live,
  })),
  ...systemsBuilt.map<Entry>((s) => ({
    id: `system:${normalize(s.title).replace(/\s+/g, '-')}`,
    kind: 'system',
    title: s.title,
    keywords: [normalize(s.title), normalize(s.description)],
    text: `${s.title} — ${s.description}`,
  })),
];

export { contact, experiences, projects, skills, socials, stats, systemsBuilt };
