'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Github, Gitlab, Linkedin, Mail } from 'lucide-react';
import { contact, socials } from '@/lib/data';
import { asset } from '@/lib/utils';

const ROLES = [
  'Laravel Specialist',
  'React Developer',
  'Full Stack Engineer',
  'API Architect',
  'PHP Expert',
];

const SOCIAL_ICONS: Record<string, typeof Github> = {
  GitHub: Github,
  GitLab: Gitlab,
  LinkedIn: Linkedin,
};

const EASE = [0.2, 0.8, 0.2, 1] as const;

/** Widest role: reserves the line box so rotation never reflows the page. */
const LONGEST_ROLE = ROLES.reduce((a, b) => (b.length > a.length ? b : a));

/** Rotates the role line with a crossfade. */
function RotatingRole({ paused }: { paused: boolean }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, [paused]);

  if (paused) {
    // No rotation under reduced motion: show every role instead of hiding four.
    return <span className="text-ink-sec">{ROLES.join(' · ')}</span>;
  }

  return (
    <>
      {/* Screen readers get the whole list once, not a line that mutates. */}
      <span className="sr-only">{ROLES.join(', ')}</span>
      <span className="relative inline-block align-bottom" aria-hidden="true">
        {/* Reserves the line box so rotating never clips or shifts the layout. */}
        <span className="invisible whitespace-nowrap">{LONGEST_ROLE}</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute left-0 top-0 whitespace-nowrap text-ink"
          >
            {ROLES[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

function CornerMeta({
  className,
  lines,
  align = 'left',
}: {
  className: string;
  lines: [string, string];
  align?: 'left' | 'right';
}) {
  return (
    <div className={`pointer-events-none absolute z-50 flex flex-col gap-1 ${className}`}>
      <span className={`label ${align === 'right' ? 'text-right' : ''}`}>{lines[0]}</span>
      <span
        className={`font-display text-sm tracking-display text-ink ${
          align === 'right' ? 'text-right' : ''
        }`}
      >
        {lines[1]}
      </span>
    </div>
  );
}

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Under reduced motion the portal renders in its final, open state: the
  // hooks below still run unconditionally, they just read a constant.
  const settled = useMotionValue(1);
  const p = reduce ? settled : scrollYProgress;

  // The portal: a centred column of the portrait that widens to full bleed.
  // 27% leaves a ~170px column on a 375px screen, too narrow to read as a
  // portrait, so small viewports start more open.
  const [closedInset, setClosedInset] = useState(27);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const apply = () => setClosedInset(mq.matches ? 14 : 27);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  const inset = useTransform(p, [0, 1], [closedInset, 0]);
  const clipPath = useMotionTemplate`inset(0 ${inset}% 0 ${inset}%)`;
  const imageScale = useTransform(p, [0, 1], [1.15, 1]);
  const duotoneOpacity = useTransform(p, [0, 1], [0, 0.4]);
  const wordScale = useTransform(p, [0, 1], [1, 1.12]);
  const wordTracking = useTransform(p, [0, 1], ['0em', '-0.05em']);
  const splitLeft = useTransform(p, [0, 1], [0, -60]);
  const splitRight = useTransform(p, [0, 1], [0, 60]);
  const metaOpacity = useTransform(p, [0, 1], [1, 0]);

  return (
    <section id="hero" className="relative">
      {/* Scroll track: the stage sticks while this scrolls past. */}
      <div ref={trackRef} className="relative h-[200vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-ground">
          {/* Portrait, revealed through a widening centre column */}
          <motion.div style={{ clipPath }} className="absolute inset-0 z-10">
            <motion.div style={{ scale: imageScale }} className="absolute inset-0">
              <Image
                src={asset('/hero-portrait.webp')}
                alt="Shahriyar Shazib"
                fill
                priority
                sizes="100vw"
                className="object-cover object-[center_12%]"
              />
            </motion.div>
            <motion.div style={{ opacity: duotoneOpacity }} className="duotone-overlay" />
            {/* Keeps the wordmark legible wherever it crosses the photo. */}
            <div
              className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,12,14,0.92)_0%,rgba(10,12,14,0.5)_28%,rgba(10,12,14,0.42)_55%,rgba(10,12,14,0.9)_100%)]"
              aria-hidden="true"
            />
            {/* Desaturates the portrait so it reads as ground, not as subject. */}
            <div
              className="absolute inset-0 bg-ground/35 [backdrop-filter:grayscale(0.45)]"
              aria-hidden="true"
            />
          </motion.div>

          {/* Wordmark */}
          <div className="absolute inset-0 z-40 flex items-center justify-center">
            <motion.h1
              style={{ scale: wordScale, letterSpacing: wordTracking }}
              className="select-none whitespace-nowrap font-display text-[clamp(2.5rem,11vw,9rem)] font-extrabold uppercase leading-none text-ink"
            >
              <motion.span style={{ x: splitLeft }} className="inline-block">
                Sha
              </motion.span>
              <motion.span style={{ x: splitRight }} className="inline-block">
                zib
              </motion.span>
            </motion.h1>
          </div>

          <motion.div style={{ opacity: metaOpacity }}>
            <CornerMeta
              className="left-5 top-24 sm:left-8 lg:left-12"
              lines={['Est. 2021', 'Dhaka, Bangladesh']}
            />
            <CornerMeta
              className="bottom-24 right-5 sm:right-8 lg:right-12"
              lines={['Currently', 'Analyzen Bangladesh']}
              align="right"
            />
          </motion.div>

          {!reduce && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="absolute bottom-8 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
            >
              <span className="label">Scroll</span>
              <motion.span
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ArrowDown className="h-4 w-4 text-ink-sec" />
              </motion.span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Introduction */}
      <div className="relative z-10 bg-ground section-padding">
        <div className="container-inner grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <p className="label mb-7">Available for new opportunities</p>
            <p className="font-display text-3xl leading-[1.15] tracking-display text-ink sm:text-4xl lg:text-[2.75rem]">
              <RotatingRole paused={!!reduce} />
            </p>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-readable sm:text-lg">
              Full Stack Developer with <span className="text-ink">4+ years</span> of experience
              building scalable web applications and enterprise systems. Passionate about clean
              architecture, performance, and developer experience.
            </p>
          </div>

          <div className="flex flex-col justify-end gap-8">
            <div className="flex flex-wrap gap-3">
              <a href="#projects" className="btn-primary">
                View My Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={asset(contact.resume)} download className="btn-secondary">
                <Download className="h-4 w-4" />
                Download CV
              </a>
            </div>

            <div className="hairline-t flex items-center gap-5 pt-7">
              {[
                ...socials.map((s) => ({
                  icon: SOCIAL_ICONS[s.label] ?? Github,
                  href: s.href,
                  label: s.label,
                })),
                { icon: Mail, href: `mailto:${contact.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="text-ink-sec transition-colors duration-300 ease-echo hover:text-amber"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
