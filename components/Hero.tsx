'use client';

import { useRef, useState, useEffect } from 'react';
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
      {/* The roles slide through a clipped line rather than crossfading.
          Fading meant every change passed through frames where the text sat
          at a fraction of its opacity — contrast audits sample those frames
          and read it as ~1:1 against the ground, which is both a failing
          score and, briefly, true. Sliding keeps the text at full strength
          the whole way and clips it at the line box instead. */}
      <span className="relative inline-block overflow-hidden align-bottom" aria-hidden="true">
        {/* Reserves the line box so rotating never shifts the layout. */}
        <span className="invisible whitespace-nowrap">{LONGEST_ROLE}</span>
        <AnimatePresence mode="wait">
          <motion.span
            key={i}
            initial={{ y: '110%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-110%' }}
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
  const joined = useMotionValue(0);
  const p = reduce ? settled : scrollYProgress;
  // The split is the one transform whose end state is wrong at rest: it pulls
  // the halves of the name apart, so a settled value of 1 would leave someone
  // on reduced motion reading "SHAH RIYAR". It gets its own source, pinned to
  // the joined state, while everything else still settles open.
  const splitP = reduce ? joined : scrollYProgress;

  // The portal: a centred column of the portrait that widens to full bleed.
  // 27% leaves a ~170px column on a 375px screen, too narrow to read as a
  // portrait, so small viewports start more open.
  //
  // Everything the portal animates is sized for a wide viewport, and three of
  // those values break the name on a phone:
  //
  //   split  ±60px pulls "Shah|riyar" into two words at 375px, where the type
  //          is ~32px rather than ~120px — the gap stops reading as kerning.
  //   scale  1.12 on an already full-width wordmark pushes both ends off the
  //          screen: "HAH ... RIYA".
  //   inset  27% leaves a ~170px column, too narrow to read as a portal.
  //
  // So the phone gets its own set: the name stays one word at its natural
  // size, and the portal alone carries the motion.
  const [metrics, setMetrics] = useState({ inset: 27, split: 60, scale: 1.12, track: '-0.05em' });
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const apply = () =>
      setMetrics(
        mq.matches
          ? { inset: 14, split: 8, scale: 1, track: '-0.015em' }
          : { inset: 27, split: 60, scale: 1.12, track: '-0.05em' }
      );
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);
  const closedInset = metrics.inset;

  const inset = useTransform(p, [0, 1], [closedInset, 0]);
  const clipPath = useMotionTemplate`inset(0 ${inset}% 0 ${inset}%)`;
  const imageScale = useTransform(p, [0, 1], [1.15, 1]);
  const duotoneOpacity = useTransform(p, [0, 1], [0, 0.4]);
  // Same reasoning: at rest the name should sit at its natural size and
  // tracking, not at the zoomed end of the scroll.
  const wordScale = useTransform(splitP, [0, 1], [1, metrics.scale]);
  const wordTracking = useTransform(splitP, [0, 1], ['0em', metrics.track]);
  const splitLeft = useTransform(splitP, [0, 1], [0, -metrics.split]);
  const splitRight = useTransform(splitP, [0, 1], [0, metrics.split]);
  const detailOpacity = useTransform(p, [0, 0.45, 1], [0, 0, 1]);
  const hintOpacity = useTransform(p, [0, 0.25], [1, 0]);

  return (
    <section id="hero" className="relative">
      {/* Scroll track: the stage sticks while this scrolls past. */}
      <div ref={trackRef} className="relative h-[200vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-ground">
          {/* Typographic ground: the wordmark is the subject, not a backdrop */}
          <motion.div style={{ clipPath }} className="absolute inset-0 z-10">
            <div className="absolute inset-0 bg-ground-sec" aria-hidden="true" />
            <div className="grid-bg absolute inset-0" aria-hidden="true" />
            <motion.div
              style={{ scale: imageScale }}
              className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,rgba(232,145,60,0.16),transparent_70%)]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_75%_80%,rgba(46,107,114,0.18),transparent_70%)]"
              aria-hidden="true"
            />
            <motion.div style={{ opacity: duotoneOpacity }} className="duotone-overlay" />
            {/* Vignette. The amber and teal washes lifted the corners enough
                that the ground read brown rather than black, and the wordmark
                sat on a haze instead of a dark field. This pulls the edges
                back down to the ground colour and leaves the centre lit. */}
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_78%_62%_at_50%_45%,transparent_28%,rgba(10,12,14,0.55)_62%,rgba(10,12,14,0.92)_100%)]"
              aria-hidden="true"
            />
            {/* Top and bottom bands, so the navbar and the corner metadata sit
                on solid dark rather than on the glow. */}
            <div
              className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(10,12,14,0.95),transparent)]"
              aria-hidden="true"
            />
            <div
              className="absolute inset-x-0 bottom-0 h-48 bg-[linear-gradient(to_top,rgba(10,12,14,0.95),transparent)]"
              aria-hidden="true"
            />
          </motion.div>

          {/* Wordmark: the two lines part in opposite directions.
              This used to split each line mid-word — "Shah|riyar" — which is
              what ECHO does, but ECHO's wordmark is one short word where the
              gap still reads as kerning. At nine letters it just read as two
              words, "SHAH RIYAR", at every width. Moving whole lines keeps
              each name intact and still parts with the portal. */}
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center px-4">
            <motion.h1
              style={{ scale: wordScale, letterSpacing: wordTracking }}
              className="relative z-0 select-none text-center font-display text-[clamp(1.9rem,8.4vw,7.5rem)] font-extrabold uppercase leading-[0.86] text-ink"
              // Two block spans would otherwise be read as "ShahriyarShazib".
              aria-label="Shahriyar Shazib"
            >
              <motion.span style={{ x: splitLeft }} className="block whitespace-nowrap">
                Shahriyar
              </motion.span>
              <motion.span style={{ x: splitRight }} className="block whitespace-nowrap">
                Shazib
              </motion.span>
            </motion.h1>

            {/* Side bands. The dark reaches in over the ends of the name, so
                the outer letters fall away into the ground instead of stopping
                at a hard edge: roughly a letter and a half on a phone, about
                one on a wide screen, where the type is far larger.
                They sit between the wordmark and the lines beneath it — at
                full height above everything they also ate "LARAVEL" down to
                "AVEL", so the role and tech lines are lifted back over them. */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-36 bg-[linear-gradient(to_right,rgb(10,12,14)_46%,rgba(10,12,14,0.88)_72%,transparent)] sm:w-52 lg:w-72"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-36 bg-[linear-gradient(to_left,rgb(10,12,14)_46%,rgba(10,12,14,0.88)_72%,transparent)] sm:w-52 lg:w-72"
              aria-hidden="true"
            />

            <p className="label relative z-20 mt-7 text-center !text-ink-sec sm:mt-9">
              Web Application Developer
            </p>

            {/* Second tier: arrives as the portal opens */}
            <motion.div
              style={{ opacity: detailOpacity }}
              className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6"
            >
              {['Laravel', 'React', 'MySQL', 'REST APIs'].map((tech) => (
                <span key={tech} className="label">
                  {tech}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Corner metadata, held through the whole portal */}
          <CornerMeta
            className="left-5 top-24 sm:left-8 lg:left-12"
            lines={['Est. 2021', 'Dhaka, Bangladesh']}
          />
          <CornerMeta
            className="bottom-10 right-5 sm:bottom-14 sm:right-8 lg:right-12"
            lines={['Currently', 'Analyzen Bangladesh']}
            align="right"
          />
          <div className="pointer-events-none absolute bottom-10 left-5 z-50 flex flex-col gap-1 sm:bottom-14 sm:left-8 lg:left-12">
            <span className="label">Status</span>
            <span className="flex items-center gap-2 font-display text-sm tracking-display text-ink">
              <span className="relative flex h-1.5 w-1.5">
                {!reduce && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                )}
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
              </span>
              Available for work
            </span>
          </div>

          {!reduce && (
            <motion.div
              style={{ opacity: hintOpacity }}
              className="absolute bottom-10 left-1/2 z-50 hidden -translate-x-1/2 flex-col items-center gap-2 sm:bottom-14 md:flex"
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
