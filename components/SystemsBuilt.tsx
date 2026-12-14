'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  ShoppingCart,
  TrendingUp,
  Users,
  Plane,
  Zap,
  Store,
  Newspaper,
  Handshake,
} from 'lucide-react';
import { systemsBuilt } from '@/lib/data';
import SectionHeader from './SectionHeader';

const EASE = [0.2, 0.8, 0.2, 1] as const;

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  ShoppingCart,
  TrendingUp,
  Users,
  Plane,
  Zap,
  Store,
  Newspaper,
  Handshake,
};

export default function SystemsBuilt() {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section id="systems" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="05"
          label="Domain Expertise"
          title="systems i've built"
          accent="i've built"
          lede="From retail to aviation — I build systems that solve real business problems."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3">
          {systemsBuilt.map((system, i) => {
            const Icon = ICON_MAP[system.icon] ?? Zap;
            return (
              <motion.div
                key={system.title}
                {...rise}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, ease: EASE, delay: (i % 3) * 0.07 }}
                className="hairline-t group px-0 py-8 sm:px-6 sm:first:pl-0 lg:[&:nth-child(3n+1)]:pl-0"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="label">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <Icon className="h-4 w-4 text-ink-sec transition-colors duration-300 ease-echo group-hover:text-amber" />
                </div>
                <h3 className="font-display text-xl lowercase leading-tight tracking-display text-ink">
                  {system.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-readable">{system.description}</p>
              </motion.div>
            );
          })}
        </div>
        <div className="hairline-t" />
      </div>
    </section>
  );
}
