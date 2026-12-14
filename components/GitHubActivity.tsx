'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { GitCommit, Star, BookOpen, Users } from 'lucide-react';
import SectionHeader from './SectionHeader';

const EASE = [0.2, 0.8, 0.2, 1] as const;

const GITHUB_USERNAME = 'Shahriyar-Shazib';

/**
 * These four figures are hand-written claims, not fetched from the GitHub API.
 * The contribution graph below is live, so a visitor can compare the two.
 * Either confirm these against the profile or drop them — see
 * docs/progress-phase-3.md.
 */
const githubStats = [
  { label: 'Public Repos', value: '20+', icon: BookOpen },
  { label: 'Contributions (yr)', value: '500+', icon: GitCommit },
  { label: 'Stars Earned', value: '50+', icon: Star },
  { label: 'Followers', value: '30+', icon: Users },
];

export default function GitHubActivity() {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section id="open-source" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="06"
          label="Open Source"
          title="github activity"
          accent="activity"
          lede="Consistent contributor, always pushing code."
        />

        <div className="grid grid-cols-2 lg:grid-cols-4">
          {githubStats.map(({ label, value, icon: Icon }, i) => (
            <motion.div
              key={label}
              {...rise}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
              className="hairline-t px-0 py-7 sm:px-7 sm:first:pl-0 lg:[&:nth-child(4n+1)]:pl-0"
            >
              <Icon className="mb-4 h-4 w-4 text-ink-sec" aria-hidden="true" />
              <div className="font-display text-4xl leading-none tracking-display text-ink">
                {value}
              </div>
              <div className="label mt-3">{label}</div>
            </motion.div>
          ))}
        </div>
        <div className="hairline-t" />

        {/* Contribution graph: live, pulled from the public profile */}
        <motion.div
          {...rise}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          className="mt-14 border border-[color:var(--hairline)] p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 className="label">Contribution Graph</h3>
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="label !text-ink transition-colors duration-300 ease-echo hover:!text-amber"
            >
              View Profile →
            </a>
          </div>
          <div className="overflow-hidden bg-ground-sec p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://ghchart.rshah.org/e8913c/${GITHUB_USERNAME}`}
              alt={`${GITHUB_USERNAME}'s GitHub contribution chart for the last year`}
              className="h-auto w-full"
              loading="lazy"
              /* ghchart draws empty days near-white, which on this ground read
                 louder than the active ones — the graph came out inverted.
                 Inverting it puts the dark back behind the data; the second
                 hue-rotate brings the amber back after invert turns it blue,
                 and the labels, dark-on-white at source, land light-on-dark. */
              style={{ filter: 'invert(1) hue-rotate(180deg) saturate(1.25)' }}
            />
          </div>
          <p className="label mt-5 text-center">GitHub contributions in the last year</p>
        </motion.div>
      </div>
    </section>
  );
}
