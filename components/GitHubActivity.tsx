'use client';

import { motion, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const EASE = [0.2, 0.8, 0.2, 1] as const;

const GITHUB_USERNAME = 'Shahriyar-Shazib';

/**
 * This section deliberately carries no hand-written counts. It used to claim
 * "20+ repos / 500+ contributions / 50+ stars / 30+ followers" as constants,
 * none of them fetched from anywhere — sitting directly above a live graph and
 * a link to the real profile, where any visitor could check them in one click.
 * The graph below is the real record, so it stands on its own.
 */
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

        <motion.div
          {...rise}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="border border-[color:var(--hairline)] p-6 sm:p-10"
        >
          <div className="hairline-b mb-8 flex flex-wrap items-center justify-between gap-4 pb-5">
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

          <div className="overflow-hidden bg-ground-sec p-4 sm:p-6">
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

          <p className="label mt-6 text-center">
            Pulled live from GitHub · last 12 months
          </p>
        </motion.div>
      </div>
    </section>
  );
}
