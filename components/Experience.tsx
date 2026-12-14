'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { experiences } from '@/lib/data';
import SectionHeader from './SectionHeader';

const EASE = [0.2, 0.8, 0.2, 1] as const;

export default function Experience() {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section id="experience" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="03"
          label="Work Experience"
          title="career timeline"
          accent="timeline"
        />

        {/* Column headings: the table's spine on desktop, hidden on mobile
            where each entry stacks and the labels would just be noise. */}
        <div className="hairline-b hidden grid-cols-[9rem_1fr_14rem] gap-8 pb-4 lg:grid">
          <span className="label">Period</span>
          <span className="label">Role / Company</span>
          <span className="label">Stack</span>
        </div>

        <div>
          {experiences.map((exp, i) => (
            <motion.article
              key={exp.company}
              {...rise}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: EASE, delay: i * 0.08 }}
              className="hairline-b group grid gap-5 py-9 lg:grid-cols-[9rem_1fr_14rem] lg:gap-8"
            >
              {/* Period */}
              <div className="flex items-start gap-3">
                <span className="label whitespace-nowrap !text-ink">{exp.period}</span>
                {exp.current && (
                  <>
                    {/* aria-label is prohibited on a bare span: with no role it
                        has nothing to label, so screen readers may drop it.
                        The dot is decoration; the text carries the meaning. */}
                    <span
                      className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                    <span className="sr-only">Current role</span>
                  </>
                )}
              </div>

              {/* Role, company, responsibilities */}
              <div>
                <h3 className="font-display text-2xl lowercase leading-tight tracking-display text-ink sm:text-[1.75rem]">
                  {exp.role}
                </h3>
                <p className="mt-1.5 text-sm text-amber">{exp.company}</p>

                <ul className="mt-5 space-y-2.5">
                  {exp.description.map((desc) => (
                    <li
                      key={desc}
                      className="relative pl-5 text-sm leading-relaxed text-readable before:absolute before:left-0 before:top-[0.6em] before:h-px before:w-2.5 before:bg-[color:var(--hairline)]"
                    >
                      {desc}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap content-start gap-2">
                {exp.technologies.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
