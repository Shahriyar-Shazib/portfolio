'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, X, ArrowUpRight, FlaskConical } from 'lucide-react';
import { projects } from '@/lib/data';
import { asset, cn } from '@/lib/utils';
import type { Project, ProjectAccent } from '@/types';
import SectionHeader from './SectionHeader';

type Filter = 'all' | Project['category'];

const EASE = [0.2, 0.8, 0.2, 1] as const;

const CATEGORY_LABELS: Record<Project['category'], string> = {
  enterprise: 'Enterprise',
  fullstack: 'Full Stack',
  web: 'Web App',
  api: 'API',
};

/**
 * ECHO runs on one accent, so the old six-colour scheme collapses to two
 * tones. The data's `accent` still selects, which keeps per-project rhythm in
 * the grid without reintroducing a rainbow.
 */
const TONE: Record<ProjectAccent, 'amber' | 'teal'> = {
  amber: 'amber',
  crimson: 'amber',
  violet: 'teal',
  indigo: 'teal',
  sky: 'teal',
  emerald: 'teal',
};

function toneOf(project: Project) {
  return TONE[project.accent ?? 'violet'];
}

/** "Central Recruitment" -> "CR", "NewsPulse" -> "NP", "SSPPOS" -> "SS". */
function monogram(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length > 1) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  // Single word: prefer its internal capitals (NewsPulse -> NP, DriveAU -> DA).
  const caps = title.match(/[A-Z]/g);
  if (caps && caps.length >= 2) {
    return caps[0] + caps[1];
  }
  return title.slice(0, 2).toUpperCase();
}

/**
 * Card/modal cover. Shows the project's screenshot when there is one and falls
 * back to a monogram plate when there isn't, so the grid stays even either way.
 */
function ProjectCover({
  project,
  className,
  sizes,
}: {
  project: Project;
  className?: string;
  sizes: string;
}) {
  const tone = toneOf(project);

  return (
    <div className={cn('relative overflow-hidden bg-ground-sec', className)}>
      {project.image ? (
        <>
          <Image
            src={asset(project.image)}
            alt={`${project.title} home page`}
            fill
            sizes={sizes}
            className="object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-echo group-hover:scale-[1.04]"
          />
          {/* Scrim keeps the badges legible over any screenshot and ties the
              shot back into the dark ground. */}
          <div
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,12,14,0.9),rgba(10,12,14,0.25)_55%,rgba(10,12,14,0.55))]"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden="true" />
          <div
            className={cn(
              'absolute inset-0',
              tone === 'amber'
                ? 'bg-[radial-gradient(ellipse_70%_60%_at_30%_70%,rgba(232,145,60,0.20),transparent_70%)]'
                : 'bg-[radial-gradient(ellipse_70%_60%_at_30%_70%,rgba(46,107,114,0.26),transparent_70%)]'
            )}
            aria-hidden="true"
          />
          <span
            className={cn(
              'absolute bottom-4 left-5 font-display text-4xl font-extrabold tracking-display',
              tone === 'amber' ? 'text-amber' : 'text-ink-sec'
            )}
            aria-hidden="true"
          >
            {monogram(project.title)}
          </span>
        </>
      )}
    </div>
  );
}

function StatusChip({ project }: { project: Project }) {
  if (project.status === 'prototype') {
    return (
      <span className="label inline-flex items-center gap-1.5 border border-dashed border-[color:var(--hairline)] px-2 py-0.5">
        <FlaskConical className="h-3 w-3" aria-hidden="true" />
        Prototype
      </span>
    );
  }
  if (project.status === 'production') {
    return (
      <span className="label inline-flex items-center gap-1.5">
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-75 motion-safe:animate-ping" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
        </span>
        Production
      </span>
    );
  }
  return null;
}

function ProjectCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (trigger: HTMLElement) => void;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? undefined : { opacity: 0, y: 12 }}
      transition={{ duration: 0.45, ease: EASE, delay: Math.min(index, 6) * 0.04 }}
      className="group relative flex flex-col"
    >
      {/* Cover */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[color:var(--hairline)]">
        <ProjectCover
          project={project}
          className="absolute inset-0"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
        />
        <div className="absolute right-4 top-4 z-10 flex flex-col items-end gap-2">
          {project.featured && <span className="label !text-ink">Featured</span>}
          {project.year && <span className="label">{project.year}</span>}
        </div>
      </div>

      {/* Meta */}
      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline gap-4">
          <span className="label shrink-0">{String(index + 1).padStart(2, '0')}</span>
          <h3 className="font-display text-2xl lowercase leading-tight tracking-display text-ink transition-colors duration-300 ease-echo group-hover:text-amber">
            {/* Stretched link: the whole card opens the details dialog. */}
            <button
              type="button"
              onClick={(e) => onOpen(e.currentTarget)}
              aria-haspopup="dialog"
              className="rounded-sm text-left after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)] focus-visible:ring-offset-4 focus-visible:ring-offset-[color:var(--ground)]"
            >
              {project.title}
              <span className="sr-only"> — view details</span>
            </button>
          </h3>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="label">{CATEGORY_LABELS[project.category]}</span>
          <StatusChip project={project} />
        </div>

        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-readable">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="tag">
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="tag">+{project.technologies.length - 4}</span>
          )}
        </div>

        {/* Actions sit above the stretched link so they stay clickable. */}
        <div className="hairline-t mt-6 flex items-center justify-between gap-3 pt-4">
          <span className="label transition-colors duration-300 ease-echo group-hover:!text-ink">
            View details
          </span>
          <div className="relative z-10 flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} source code on GitHub`}
                className="text-ink-sec transition-colors duration-300 ease-echo hover:text-amber focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)]"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="label inline-flex items-center gap-1.5 rounded-full border border-[color:var(--hairline)] px-3.5 py-1.5 !text-ink transition-colors duration-300 ease-echo hover:border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)]"
              >
                Visit
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span className="sr-only">{project.title} live site (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = `project-${project.id}-title`;

  // Escape to close, background scroll locked, and focus kept inside the
  // dialog rather than tabbing out into the page behind it.
  useEffect(() => {
    const panel = panelRef.current;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;

      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) {
        e.preventDefault();
        panel.focus();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panel?.focus();

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end justify-center bg-[rgba(10,12,14,0.82)] backdrop-blur-sm sm:items-center sm:p-4"
    >
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.35, ease: EASE }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full overflow-y-auto border border-[color:var(--hairline)] bg-ground focus:outline-none sm:max-h-[90vh] sm:max-w-3xl"
      >
        <div className="relative aspect-[16/9] max-h-[38vh] w-full sm:max-h-none">
          <ProjectCover
            project={project}
            className="absolute inset-0"
            sizes="(max-width: 640px) 100vw, 768px"
          />
          <span
            className="absolute left-1/2 top-2 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-ink/40 sm:hidden"
            aria-hidden="true"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--hairline)] bg-ground/70 text-ink-sec backdrop-blur-sm transition-colors duration-300 ease-echo hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="label">{CATEGORY_LABELS[project.category]}</span>
            <StatusChip project={project} />
            {project.year && <span className="label">{project.year}</span>}
          </div>

          <h2
            id={titleId}
            className="mt-5 font-display text-3xl lowercase leading-tight tracking-display text-ink sm:text-4xl"
          >
            {project.title}
          </h2>

          <p className="mt-5 leading-relaxed text-readable">{project.longDescription}</p>

          <div className="hairline-t mt-9 pt-7">
            <h3 className="label mb-5">Key Features</h3>
            <ul className="space-y-3">
              {project.highlights.map((h) => (
                <li
                  key={h}
                  className="relative pl-5 text-sm leading-relaxed text-readable before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2.5 before:bg-amber"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="hairline-t mt-9 pt-7">
            <h3 className="label mb-5">Tech Stack</h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.github || project.live) && (
            <div className="hairline-t mt-9 flex flex-wrap gap-3 pt-7">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <ExternalLink className="h-4 w-4" />
                  Visit Live Site
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <Github className="h-4 w-4" />
                  Source Code
                </a>
              )}
            </div>
          )}

          {project.status === 'prototype' && (
            <p className="mt-7 text-xs leading-relaxed text-readable">
              This is a design and engineering prototype. Listings, pricing and user data
              shown on the live site are sample data.
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reduce = useReducedMotion();
  // Focus goes back to the card that opened the dialog, not to the page top.
  const triggerRef = useRef<HTMLElement | null>(null);

  // Only offer filters that actually match something, with live counts.
  const filters = useMemo(() => {
    const order: Project['category'][] = ['enterprise', 'fullstack', 'web', 'api'];
    const present = order
      .filter((c) => projects.some((p) => p.category === c))
      .map((c) => ({
        label: CATEGORY_LABELS[c],
        value: c as Filter,
        count: projects.filter((p) => p.category === c).length,
      }));
    return [{ label: 'All', value: 'all' as Filter, count: projects.length }, ...present];
  }, []);

  const filtered = useMemo(
    () => (activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)),
    [activeFilter]
  );

  const closeModal = useCallback(() => {
    setSelectedProject(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="04"
          label="Portfolio"
          title="featured projects"
          accent="projects"
          lede="Production systems and prototypes I've built and shipped across news, marketplaces, retail and enterprise operations."
        />

        {/* Filters */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-12 flex flex-wrap gap-2"
        >
          {filters.map(({ label, value, count }) => {
            const active = activeFilter === value;
            return (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(value)}
                className={cn(
                  'label inline-flex items-center gap-2 rounded-full border px-4 py-2 transition-colors duration-300 ease-echo',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--ground)]',
                  active ? 'border-ink !text-ink' : 'border-[color:var(--hairline)] hover:!text-ink'
                )}
              >
                {label}
                <span className="tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <motion.div
          layout={!reduce}
          className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={(trigger) => {
                  triggerRef.current = trigger;
                  setSelectedProject(project);
                }}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && <ProjectModal project={selectedProject} onClose={closeModal} />}
      </AnimatePresence>
    </section>
  );
}
