'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { contact } from '@/lib/data';
import { asset } from '@/lib/utils';
import SectionHeader from './SectionHeader';

const EASE = [0.2, 0.8, 0.2, 1] as const;

const principles = [
  {
    title: 'Clean Code Advocate',
    description: 'Committed to SOLID principles, DRY code, and maintainable architecture.',
  },
  {
    title: 'Full Stack Depth',
    description: 'From database schema design to pixel-perfect UI — end-to-end ownership.',
  },
  {
    title: 'Performance Focused',
    description: 'Obsessed with query optimization, caching, and fast-loading experiences.',
  },
  {
    title: 'Team Player',
    description: 'Experienced in collaborative workflows, code reviews, and Agile sprints.',
  },
];

export default function About() {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section id="about" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="01"
          label="About"
          title="building robust systems that scale"
          accent="robust systems"
        />

        <div className="grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <motion.div
            {...rise}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
            className="space-y-6 text-base leading-relaxed text-readable"
          >
            <p>
              I&apos;m <span className="text-ink">Shahriyar Shazib</span>, a Software Engineer with
              over <span className="text-amber">4 years</span> of experience crafting
              production-grade web applications. My core expertise lies in{' '}
              <span className="text-ink">Laravel</span> and <span className="text-ink">React</span>,
              where I bridge the gap between elegant backends and intuitive user interfaces.
            </p>
            <p>
              I&apos;ve worked across three companies — from startups to established tech firms —
              delivering everything from POS systems and financial platforms to recruitment tools
              and aviation management portals. I take pride in writing code that is not just
              functional, but maintainable and scalable.
            </p>
            <p>
              Currently at <span className="text-ink">Analyzen Bangladesh Ltd</span>, where I
              architect RESTful APIs, mentor junior developers, and contribute to the full product
              lifecycle.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <a href="#contact" className="btn-primary">
                Get In Touch
              </a>
              <a href={asset(contact.resume)} download className="btn-secondary">
                Resume
              </a>
            </div>
          </motion.div>

          {/* The portrait, with room to be a portrait. */}
          <motion.div
            {...rise}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative aspect-square w-full max-w-[380px] overflow-hidden rounded-full border border-[color:var(--hairline)]">
              <Image
                src={asset('/hero-portrait.webp')}
                alt="Shahriyar Shazib"
                fill
                sizes="(max-width: 1024px) 70vw, 380px"
                className="object-cover object-[center_15%]"
              />
            </div>
          </motion.div>
        </div>

        {/* Principles, as an index rather than cards */}
        <div className="mt-20">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              {...rise}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.06 }}
              className="hairline-t grid gap-2 py-6 sm:grid-cols-[4rem_1fr_1.4fr] sm:items-baseline sm:gap-8"
            >
              <span className="label">{String(i + 1).padStart(2, '0')}.</span>
              <h3 className="font-display text-xl lowercase tracking-display text-ink">{p.title}</h3>
              <p className="text-sm leading-relaxed text-readable">{p.description}</p>
            </motion.div>
          ))}
          <div className="hairline-t" />
        </div>
      </div>
    </section>
  );
}
