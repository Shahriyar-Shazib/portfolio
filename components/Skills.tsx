'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { skills } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Skill } from '@/types';
import SectionHeader from './SectionHeader';

type Category = 'all' | Skill['category'];

const EASE = [0.2, 0.8, 0.2, 1] as const;

const CATEGORIES: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Backend', value: 'backend' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Database', value: 'database' },
  { label: 'DevOps', value: 'devops' },
  { label: 'Tools', value: 'tools' },
];

const ALSO_WORKED_WITH = [
  'Blade Templates',
  'Eloquent ORM',
  'Livewire',
  'Alpine.js',
  'Bootstrap',
  'Redis',
  'Nginx',
  'Docker',
  'Postman',
  'Jira',
];

function SkillRow({ skill, index, reduce }: { skill: Skill; index: number; reduce: boolean }) {
  return (
    <motion.li
      layout={!reduce}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="hairline-b group grid grid-cols-[2.75rem_1fr_3rem] items-center gap-4 py-4"
    >
      <span className="label">{String(index + 1).padStart(2, '0')}.</span>

      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-4">
          <span className="truncate font-display text-lg lowercase tracking-display text-ink">
            {skill.name}
          </span>
          <span className="label shrink-0 capitalize">{skill.category}</span>
        </div>
        {/* Proficiency as a hairline rule rather than a bar. */}
        <div className="mt-2.5 h-px w-full bg-[color:var(--hairline)]">
          <motion.div
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
            style={{ width: `${skill.level}%`, transformOrigin: 'left' }}
            className="h-px bg-amber"
          />
        </div>
      </div>

      <span className="text-right text-sm tabular-nums text-ink-sec">{skill.level}%</span>
    </motion.li>
  );
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const reduce = useReducedMotion();

  const filtered =
    activeCategory === 'all' ? skills : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="02"
          label="Technical Skills"
          title="my tech stack"
          accent="tech stack"
          lede="Technologies I use day-to-day to build robust, scalable applications."
        />

        {/* Filters */}
        <div role="tablist" aria-label="Skill categories" className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map(({ label, value }) => {
            const count =
              value === 'all' ? skills.length : skills.filter((s) => s.category === value).length;
            const isActive = activeCategory === value;
            return (
              <button
                key={value}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(value)}
                className={cn(
                  'label rounded-full border px-4 py-2 transition-colors duration-300 ease-echo',
                  isActive
                    ? 'border-ink !text-ink'
                    : 'border-[color:var(--hairline)] hover:!text-ink'
                )}
              >
                {label}
                <span className="ml-2">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout={!reduce} className="grid gap-x-14 sm:grid-cols-2">
          {filtered.map((skill, i) => (
            <SkillRow key={skill.name} skill={skill} index={i} reduce={!!reduce} />
          ))}
        </motion.ul>

        {/* Also worked with */}
        <div className="mt-16 pt-10 hairline-t">
          <p className="label mb-6">Also worked with</p>
          <div className="flex flex-wrap gap-2">
            {ALSO_WORKED_WITH.map((tech) => (
              <span key={tech} className="tag">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
