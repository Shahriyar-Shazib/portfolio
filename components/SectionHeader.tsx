'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.2, 0.8, 0.2, 1] as const;

/**
 * The index/label/title block every section opens with: an oversized ghost
 * numeral, a wide-tracked label and a lowercase display heading.
 */
export default function SectionHeader({
  index,
  label,
  title,
  accent,
  lede,
  className,
}: {
  /** Two-digit section number, e.g."01". */
  index: string;
  label: string;
  /** Rendered lowercase; `accent` within it is picked out in amber. */
  title: string;
  accent?: string;
  lede?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 } };

  const renderTitle = () => {
    if (!accent || !title.includes(accent)) return title;
    const [before, after] = title.split(accent);
    return (
      <>
        {before}
        <span className="text-amber">{accent}</span>
        {after}
      </>
    );
  };

  return (
    <motion.div
      {...rise}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE }}
      className={cn('relative mb-8 sm:mb-10', className)}
    >
      <span
        className="ghost-num pointer-events-none absolute -top-6 left-0 select-none text-[5.5rem] sm:text-[7rem]"
        aria-hidden="true"
      >
        {index}
      </span>

      <div className="relative pt-10 sm:pt-14">
        <div className="hairline-b flex items-baseline gap-4 pb-4">
          <span className="label">{label}</span>
          <span className="flex-1" />
          <span className="label">{index}</span>
        </div>

        <h2 className="mt-7 font-display text-4xl lowercase leading-[1.05] tracking-display text-ink sm:text-5xl lg:text-6xl">
          {renderTitle()}
        </h2>

        {lede && <p className="mt-6 max-w-xl text-base leading-relaxed text-readable">{lede}</p>}
      </div>
    </motion.div>
  );
}
