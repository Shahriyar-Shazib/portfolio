'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { stats } from '@/lib/data';

const EASE = [0.2, 0.8, 0.2, 1] as const;

export default function Stats() {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section className="relative px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="container-inner">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              {...rise}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: EASE, delay: i * 0.07 }}
              className="hairline-t px-0 py-7 sm:px-7 sm:first:pl-0 lg:[&:nth-child(4n+1)]:pl-0"
            >
              <div className="font-display text-5xl leading-none tracking-display text-ink sm:text-6xl">
                {stat.value}
              </div>
              <div className="label mt-4 !text-ink">{stat.label}</div>
              {stat.description && (
                <div className="mt-1.5 text-xs leading-relaxed text-readable">
                  {stat.description}
                </div>
              )}
            </motion.div>
          ))}
        </div>
        <div className="hairline-t" />
      </div>
    </section>
  );
}
