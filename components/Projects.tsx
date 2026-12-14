'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ExternalLink, Github, X, CheckCircle2, ArrowUpRight, FlaskConical } from 'lucide-react';
import { projects } from '@/lib/data';
import { cn } from '@/lib/utils';
import type { Project, ProjectAccent } from '@/types';

type Filter = 'all' | Project['category'];

const CATEGORY_LABELS: Record<Project['category'], string> = {
  enterprise: 'Enterprise',
  fullstack: 'Full Stack',
  web: 'Web App',
  api: 'API',
};

/**
 * Full class strings per accent — Tailwind only ships classes it can find as
 * complete literals, so these cannot be built by interpolation.
 */
const ACCENTS: Record<
  ProjectAccent,
  { cover: string; ring: string; text: string; chip: string; glow: string }
> = {
  violet: {
    cover: 'from-violet-500/30 via-violet-500/10 to-transparent',
    ring: 'group-hover:border-violet-500/40',
    text: 'text-violet-300',
    chip: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
    glow: 'group-hover:shadow-violet-500/10',
  },
  crimson: {
    cover: 'from-rose-500/30 via-rose-500/10 to-transparent',
    ring: 'group-hover:border-rose-500/40',
    text: 'text-rose-300',
    chip: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
    glow: 'group-hover:shadow-rose-500/10',
  },
  emerald: {
    cover: 'from-emerald-500/30 via-emerald-500/10 to-transparent',
    ring: 'group-hover:border-emerald-500/40',
    text: 'text-emerald-300',
    chip: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    glow: 'group-hover:shadow-emerald-500/10',
  },
  amber: {
    cover: 'from-amber-500/30 via-amber-500/10 to-transparent',
    ring: 'group-hover:border-amber-500/40',
    text: 'text-amber-300',
    chip: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    glow: 'group-hover:shadow-amber-500/10',
  },
  sky: {
    cover: 'from-sky-500/30 via-sky-500/10 to-transparent',
    ring: 'group-hover:border-sky-500/40',
    text: 'text-sky-300',
    chip: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
    glow: 'group-hover:shadow-sky-500/10',
  },
  indigo: {
    cover: 'from-indigo-500/30 via-indigo-500/10 to-transparent',
    ring: 'group-hover:border-indigo-500/40',
    text: 'text-indigo-300',
    chip: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
    glow: 'group-hover:shadow-indigo-500/10',
  },
};

function accentOf(project: Project) {
  return ACCENTS[project.accent ?? 'violet'];
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/**
 * next/image leaves src untouched when `unoptimized` is set, so a root-relative
 * path would miss the site's basePath and 404 on GitHub Pages.
 */
function asset(src: string) {
  return `${BASE_PATH}${src}`;
}

/** "Investors Voice" -> "IV", "NewsPulse" -> "NP", "SSPPOS" -> "SS". */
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
 * Card/modal cover. Shows the project's screenshot when there is one, and
 * falls back to the accent gradient plus a monogram when there isn't, so the
 * grid stays even whether or not a project has an image.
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
  const accent = accentOf(project);

  return (
    <div
      className={cn('relative overflow-hidden bg-gradient-to-br', accent.cover, className)}
    >
      {project.image ? (
        <>
          <Image
            src={asset(project.image)}
            alt={`${project.title} home page`}
            fill
            sizes={sizes}
            className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105"
          />
          {/* Scrim: keeps the badges legible over any screenshot and ties the
              shot back into the dark theme. */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/45"
            aria-hidden="true"
          />
        </>
      ) : (
        <>
          <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
          <span
            className={cn(
              'absolute left-5 bottom-4 font-mono text-3xl font-bold tracking-tight',
              accent.text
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
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-white/5 text-white/60 border border-dashed border-white/20">
        <FlaskConical className="w-3 h-3" aria-hidden="true" />
        Prototype
      </span>
    );
  }
  if (project.status === 'production') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
        <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
          <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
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
  onOpen: () => void;
}) {
  const accent = accentOf(project);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4, delay: Math.min(index, 6) * 0.05 }}
      className={cn(
        'group relative flex flex-col rounded-2xl glass border border-white/5 overflow-hidden',
        'transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
        accent.ring,
        accent.glow
      )}
    >
      {/* Cover */}
      <div className="relative h-40">
        <ProjectCover
          project={project}
          className="absolute inset-0"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3 z-10 flex flex-col items-end gap-1.5">
          {project.featured && (
            <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-black/50 text-white border border-white/15 backdrop-blur-sm">
              Featured
            </span>
          )}
          {project.year && (
            <span className="font-mono text-[11px] text-white/70">{project.year}</span>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-5">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={cn(
              'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border',
              accent.chip
            )}
          >
            {CATEGORY_LABELS[project.category]}
          </span>
          <StatusChip project={project} />
        </div>

        <h3 className="text-lg font-bold text-white mb-2">
          {/* Stretched link: the whole card opens the details dialog. */}
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-[''] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black rounded-sm"
          >
            {project.title}
            <span className="sr-only"> — view details</span>
          </button>
        </h3>

        <p className="text-sm text-white/50 leading-relaxed mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[11px] bg-white/5 text-white/50 border border-white/5"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-2 py-0.5 rounded-md text-[11px] bg-white/5 text-white/30">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Actions — sit above the stretched link so they stay clickable. */}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4 border-t border-white/5">
          <span className={cn('text-xs font-medium', accent.text)}>View details</span>
          <div className="relative z-10 flex items-center gap-1">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} source code on GitHub`}
                className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className={cn(
                  'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold',
                  'bg-white/5 border border-white/10 text-white/80',
                  'hover:bg-white/10 hover:text-white transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400'
                )}
              >
                Visit
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span className="sr-only">{project.title} live site (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const accent = accentOf(project);
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = `project-${project.id}-title`;

  // Close on Escape and lock background scroll while open.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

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
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={{ opacity: 0, scale: 0.96, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 24 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl glass border border-white/10 shadow-2xl shadow-black/60 focus:outline-none"
      >
        {/* Cover */}
        <div className="relative h-40 sm:h-52">
          <ProjectCover
            project={project}
            className="absolute inset-0"
            sizes="(max-width: 640px) 100vw, 672px"
          />
          {/* Mobile grab handle */}
          <span
            className="sm:hidden absolute top-2 left-1/2 -translate-x-1/2 z-10 h-1 w-10 rounded-full bg-white/40"
            aria-hidden="true"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span
                className={cn(
                  'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border',
                  accent.chip
                )}
              >
                {CATEGORY_LABELS[project.category]}
              </span>
              <StatusChip project={project} />
              {project.year && (
                <span className="font-mono text-[11px] text-white/40">{project.year}</span>
              )}
            </div>
            <h2 id={titleId} className="text-2xl font-bold text-white mb-3">
              {project.title}
            </h2>
            <p className="text-white/60 leading-relaxed">{project.longDescription}</p>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">
              Key Features
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-white/60">
                  <CheckCircle2
                    className={cn('w-4 h-4 mt-0.5 flex-shrink-0', accent.text)}
                    aria-hidden="true"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-3">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-lg text-xs bg-white/5 text-white/60 border border-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {(project.github || project.live) && (
            <div className="flex flex-wrap gap-3 pt-5 border-t border-white/5">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Live Site
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm"
                >
                  <Github className="w-4 h-4" />
                  Source Code
                </a>
              )}
            </div>
          )}

          {project.status === 'prototype' && (
            <p className="mt-5 text-xs text-white/35 leading-relaxed">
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
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const reduceMotion = useReducedMotion();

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
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((p) => p.category === activeFilter),
    [activeFilter]
  );

  const closeModal = useCallback(() => setSelectedProject(null), []);

  const reveal = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: isInView ? { opacity: 1, y: 0 } : {},
          transition: { delay },
        };

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />

      <div className="container-inner" ref={ref}>
        <motion.div {...reveal(0)} className="flex items-center gap-3 mb-4">
          <span className="text-xs font-semibold tracking-widest uppercase text-violet-400">
            Portfolio
          </span>
          <span className="flex-1 h-px bg-gradient-to-r from-violet-500/30 to-transparent" />
        </motion.div>

        <motion.h2
          {...reveal(0.1)}
          className="text-3xl sm:text-4xl font-bold text-white mb-3"
        >
          Featured <span className="gradient-text">Projects</span>
        </motion.h2>

        <motion.p {...reveal(0.15)} className="text-white/50 mb-10 max-w-xl">
          Production systems and prototypes I&apos;ve built and shipped across news,
          marketplaces, retail and enterprise operations.
        </motion.p>

        {/* Filters */}
        <motion.div
          {...reveal(0.2)}
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 mb-10"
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
                  'inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
                  active
                    ? 'bg-violet-500/20 text-violet-300 border border-violet-500/40'
                    : 'glass border border-white/5 text-white/50 hover:text-white/80 hover:border-white/10'
                )}
              >
                {label}
                <span
                  className={cn(
                    'font-mono text-[10px]',
                    active ? 'text-violet-400/80' : 'text-white/30'
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* Project grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal project={selectedProject} onClose={closeModal} />
        )}
      </AnimatePresence>
    </section>
  );
}
