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
import { contact, experiences, socials } from '@/lib/data';
import { asset, cn } from '@/lib/utils';

const ROLES = [
  'Laravel Specialist',
  'React Developer',
  'Full Stack Engineer',
  'API Architect',
  'PHP Expert',
];

/**
 * The quick facts beside the intro paragraph. The right-hand column used to
 * hold nothing but the two buttons and the social row, pinned to the bottom,
 * which left its whole upper half blank next to a three-line paragraph.
 *
 * Everything here is read from `lib/data` where the data already exists, so
 * the strip cannot drift out of step with the Experience section below it.
 */
const currentRole = experiences.find((e) => e.current) ?? experiences[0];

const HERO_FACTS: { term: string; detail: string; meta?: string }[] = [
  {
    term: 'Based',
    detail: contact.location,
    meta: 'GMT+6 \u00b7 open to remote',
  },
  {
    term: 'Currently',
    detail: `${currentRole.role}, ${currentRole.company}`,
    meta: currentRole.period,
  },
  {
    term: 'Building',
    detail: 'Microzen 2, an in-house SaaS micro-finance platform',
    meta: 'Admin \u00b7 HRM \u00b7 MIS \u00b7 IMS',
  },
  {
    term: 'Works in',
    detail: 'Laravel \u00b7 React \u00b7 MySQL \u00b7 REST APIs',
    meta: 'Sanctum, Docker, AWS, Git',
  },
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
  id,
}: {
  className: string;
  lines: [string, string];
  align?: 'left' | 'right';
  /** Lets the chat launcher find this block and sit clear of it. */
  id?: string;
}) {
  return (
    <div id={id} className={`pointer-events-none absolute z-50 flex flex-col gap-1 ${className}`}>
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
  //
  // Clamping the phone to scale 1 and an 8px split did stop the clipping, but
  // it also left the phone with no motion worth seeing: the portal moved and
  // nothing else. The fix is to spend the phone's motion where it has room.
  // Sideways it has almost none — the name already runs nearly edge to edge —
  // but vertically there is plenty, so the two lines part up and down instead,
  // and the scale rises just far enough to read without pushing the ends off.
  // Three tiers, not two. The font size is clamped, so below ~360px it stops
  // shrinking with the viewport while the viewport keeps getting narrower —
  // the name runs nearly edge to edge with about 12px to spare. A 1.045 scale
  // and a 10px split were measured putting it 3px past both edges at 320px,
  // so the narrowest tier gets no scale and no sideways split at all, and
  // carries its motion vertically and through the portal instead.
  const WIDE = { inset: 27, partY: 16, scale: 1.12, track: '-0.05em' };
  const [metrics, setMetrics] = useState(WIDE);
  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 359px)');
    const phone = window.matchMedia('(max-width: 767px)');
    const apply = () =>
      setMetrics(
        narrow.matches
          ? { inset: 18, partY: 8, scale: 1, track: '-0.02em' }
          : phone.matches
            ? { inset: 20, partY: 10, scale: 1.03, track: '-0.015em' }
            : WIDE,
      );
    apply();
    narrow.addEventListener('change', apply);
    phone.addEventListener('change', apply);
    return () => {
      narrow.removeEventListener('change', apply);
      phone.removeEventListener('change', apply);
    };
    // WIDE is a module-level constant in all but name; it never changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const closedInset = metrics.inset;

  // The ambient drift below is held back until the page has settled. Measured
  // running from the first frame it cost 0.8s of LCP and three performance
  // points on mobile (5.2s / 81 against 4.4s / 84): a large gradient repainting
  // under the blend-mode layer competes with the work that actually gets the
  // page on screen. Started late it costs nothing and still does its job,
  // which is to keep the stage alive for someone who is sitting and looking.
  const [ambient, setAmbient] = useState(false);
  useEffect(() => {
    if (reduce) return;
    const start = () => setAmbient(true);
    const ric = (window as Window & { requestIdleCallback?: typeof requestIdleCallback })
      .requestIdleCallback;
    if (ric) {
      const id = ric(start, { timeout: 4000 });
      return () =>
        (
          window as Window & { cancelIdleCallback?: typeof cancelIdleCallback }
        ).cancelIdleCallback?.(id);
    }
    const t = setTimeout(start, 3000);
    return () => clearTimeout(t);
  }, [reduce]);

  const inset = useTransform(p, [0, 1], [closedInset, 0]);
  const clipPath = useMotionTemplate`inset(0 ${inset}% 0 ${inset}%)`;
  const imageScale = useTransform(p, [0, 1], [1.15, 1]);
  const duotoneOpacity = useTransform(p, [0, 1], [0, 0.4]);
  // Same reasoning: at rest the name should sit at its natural size and
  // tracking, not at the zoomed end of the scroll.
  const wordScale = useTransform(splitP, [0, 1], [1, metrics.scale]);
  const wordTracking = useTransform(splitP, [0, 1], ['0em', metrics.track]);
  // The lines part vertically, and only vertically. They used to slide apart
  // sideways as well — ECHO's signature move — but measured at half scroll
  // that put "Shahriyar" 32px left of centre and 67px at full scroll, and
  // because it is the longer of the two lines the whole wordmark read as
  // left-aligned rather than as a deliberate split. Scale, tracking and the
  // vertical parting are all symmetric about the centre line, so the name now
  // stays centred wherever the scroll happens to be.
  const partUp = useTransform(splitP, [0, 1], [0, -metrics.partY]);
  const partDown = useTransform(splitP, [0, 1], [0, metrics.partY]);
  const detailOpacity = useTransform(p, [0, 0.45, 1], [0, 0, 1]);
  // The centred stack rides up as the portal opens, to make room for the
  // third tier hanging below it. On an unscrolled page the lift is zero, so
  // the wordmark lands dead centre; by the time the text underneath is at
  // full strength the whole group has cleared the bottom corner metadata.
  //
  // How much lift that takes is not a constant, and not a function of the
  // stage height either. The corner metadata is pinned to the bottom edge
  // while the stack is centred, so a short stage puts the two closer
  // together and needs MORE lift — but a short stage is also exactly where
  // lifting runs the wordmark up under the navbar. Two flat values and then
  // a height formula each failed one side of that: 64px left the domain row
  // 32px into the status line on a 680px stage, and the formula that fixed
  // that clipped "SHAHRIYAR" behind the navbar at the same height.
  //
  // So it is measured instead, from the two things that actually bound it.
  // Both reads are of heights, not positions, so they do not depend on the
  // lift currently applied and stay correct when measured mid-scroll.
  const liftGroupRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const [liftPx, setLiftPx] = useState(0);
  useEffect(() => {
    // The wordmark has to stay clear of the TOP-LEFT corner metadata, not
    // merely of the navbar: "Based in / Dhaka" sits at top-24, and lifting
    // only to the navbar ran SHAHRIYAR straight through it.
    const TOP_META = 152;
    const CORNERS = 116; // bottom corner metadata plus a gap above it
    const DESIRED = 64; // the rise is the point, so never lift less than this
    const measure = () => {
      const group = liftGroupRef.current;
      const detail = detailRef.current;
      if (!group || !detail) return;
      const vh = window.innerHeight;
      const groupH = group.getBoundingClientRect().height;
      const detailH =
        detail.getBoundingClientRect().height +
        parseFloat(window.getComputedStyle(detail).marginTop || '0');
      const stackTop = (vh - groupH) / 2;
      const wanted = stackTop + groupH + detailH - (vh - CORNERS);
      const allowed = stackTop - TOP_META;
      setLiftPx(Math.max(0, Math.round(Math.min(Math.max(DESIRED, wanted), allowed))));
    };
    measure();
    // Measured on mount alone, this reads a wordmark still set in the
    // fallback face: Syne arrives later and is taller, so the stack grows
    // and the lift computed against the short version overshoots — enough
    // at 680px to run SHAHRIYAR through the "Based in" corner. Re-measure
    // once the real face is in.
    document.fonts?.ready.then(measure).catch(() => {});
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  const stackLift = useTransform(p, [0.45, 1], [0, -liftPx]);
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
            {/* The warm wash drifts on a long loop. Without it the stage is
                completely still until someone scrolls, which reads as a static
                image rather than a page that is alive. One transformed element,
                so it stays cheap. */}
            <motion.div
              style={{ scale: imageScale }}
              animate={
                ambient ? { x: ['-2.5%', '2.5%', '-2.5%'], y: ['-2%', '1.5%', '-2%'] } : undefined
              }
              transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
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

          {/* Wordmark: the two lines part vertically as the portal opens.
              Two earlier versions of this move are worth not repeating. It
              first split each line mid-word — "Shah|riyar", which is what ECHO
              does — but ECHO's wordmark is one short word where the gap still
              reads as kerning; at nine letters it just read as two words. It
              then moved whole lines sideways, which kept both names intact but
              pulled them off centre. Vertical parting is symmetric, so it
              works at any width and never fights the centring. */}
          <div className="absolute inset-0 z-40 flex flex-col items-center justify-center px-4">
            {/* Side bands: dark drawn in from both edges to frame the stage.
                They sit BEHIND everything in this layer. Painted over the
                wordmark they swallowed the first and last letters, so the
                name read "HAHRIYAR" — the one thing on the page that has to
                be legible. They darken the ground only; the name and the
                lines beneath it stay at full strength on top. */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-0 w-36 bg-[linear-gradient(to_right,rgb(10,12,14)_46%,rgba(10,12,14,0.88)_72%,transparent)] sm:w-52 lg:w-72"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-0 w-36 bg-[linear-gradient(to_left,rgb(10,12,14)_46%,rgba(10,12,14,0.88)_72%,transparent)] sm:w-52 lg:w-72"
              aria-hidden="true"
            />

            {/* Only the group below lifts, never the bands above it. The
                bands are absolute and sized to the stage; inside a
                transformed element they would resolve against that element
                instead, and the lift would leave 64px of unbanded ground
                along the bottom edge. */}
            <motion.div
              ref={liftGroupRef}
              style={{ y: stackLift }}
              className="flex w-full flex-col items-center"
            >
              <motion.h1
                style={{ scale: wordScale, letterSpacing: wordTracking }}
                className="relative z-10 select-none text-center font-display text-[clamp(1.9rem,8.4vw,7.5rem)] font-extrabold uppercase leading-[0.86] text-ink"
                // Two block spans would otherwise be read as "ShahriyarShazib".
                aria-label="Shahriyar Shazib"
              >
                {/* Two spans per line, because one element cannot take both a
                  scroll-driven motion value and a mount animation on the same
                  axis. Outer: the entrance, played once. Inner: the portal's
                  own transforms, driven by scroll for as long as the page lives. */}
                <motion.span
                  initial={reduce ? false : { y: '0.42em' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.08 }}
                  className="block"
                >
                  <motion.span style={{ y: partUp }} className="block whitespace-nowrap">
                    Shahriyar
                  </motion.span>
                </motion.span>
                <motion.span
                  initial={reduce ? false : { y: '-0.42em' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.18 }}
                  className="block"
                >
                  <motion.span style={{ y: partDown }} className="block whitespace-nowrap">
                    Shazib
                  </motion.span>
                </motion.span>
              </motion.h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.55 }}
                className="label relative z-20 mt-9 text-center !text-ink-sec sm:mt-12"
              >
                Web Application Developer
              </motion.p>

              {/* Second and third tiers, sharing a wrapper that is only as tall
                as the tech row: the third tier hangs off its bottom edge, out
                of flow.

                This matters because an element at opacity 0 still takes its
                space. With the third tier in normal flow, the centred stack
                was its full height taller from the moment the page loaded, so
                the wordmark sat high on an unscrolled page — the one view
                every visitor sees first, and the only one some of them see.
                Out of flow, the landing view centres exactly as it did before
                the text existed, and the text drops in beneath the tech row
                as the portal opens. */}
              <div className="relative z-20 mt-6 flex w-full flex-col items-center">
                <motion.div
                  style={{ opacity: detailOpacity }}
                  className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-6"
                >
                  {['Laravel', 'React', 'MySQL', 'REST APIs'].map((tech) => (
                    <span key={tech} className="label">
                      {tech}
                    </span>
                  ))}
                </motion.div>

                <motion.div
                  ref={detailRef}
                  style={{ opacity: detailOpacity }}
                  className="absolute left-1/2 top-full mt-8 flex w-[min(100%,38rem)] -translate-x-1/2 flex-col items-center gap-5 px-2 text-center sm:mt-10 [@media(max-height:760px)]:mt-5"
                >
                  <span
                    className="hairline-t block w-12 [@media(max-height:760px)]:hidden"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-readable sm:text-base">
                    Four years turning business processes into software — micro-finance platforms,
                    POS and inventory systems, recruitment tools and aviation portals — built on{' '}
                    <span className="text-ink">Laravel</span> and{' '}
                    <span className="text-ink">React</span>, over REST APIs that web and mobile
                    clients share.
                  </p>
                  <div className="hidden flex-wrap items-center justify-center gap-x-4 gap-y-2 min-[420px]:flex [@media(max-height:760px)]:!hidden">
                    {['Micro-finance', 'POS', 'Recruitment', 'Aviation', 'E-commerce'].map(
                      (domain) => (
                        <span key={domain} className="label">
                          {domain}
                        </span>
                      ),
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Corner metadata, held through the whole portal */}
          <CornerMeta
            className="left-5 top-24 sm:left-8 lg:left-12"
            lines={['Based in', 'Dhaka, Bangladesh']}
          />
          {/* Below 360px this collided with "Available for work" in the
              opposite corner — the two ran together as one line. The status
              is the more useful of the two, so this one stands down there. */}
          <CornerMeta
            id="hero-corner-right"
            className="bottom-10 right-5 hidden min-[360px]:flex sm:bottom-14 sm:right-8 lg:right-12"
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
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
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
          {/* Left: the pitch, then the two things to do about it. The buttons
              and the social row used to live in the right-hand column, which
              left this one ending at the paragraph while the facts beside it
              ran ~310px further down — a column of dead space under the only
              prose on the screen. Under the pitch they also read in the right
              order: who he is, then hire him. */}
          <div className="flex flex-col gap-10">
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

          <div>
            <dl>
              {HERO_FACTS.map((fact, i) => (
                <div
                  key={fact.term}
                  className={cn(
                    'flex flex-col gap-1 py-4 sm:flex-row sm:gap-6',
                    i > 0 && 'hairline-t',
                  )}
                >
                  <dt className="label shrink-0 sm:w-28 sm:pt-1">{fact.term}</dt>
                  <dd className="text-sm leading-relaxed">
                    <span className="text-ink">{fact.detail}</span>
                    {fact.meta && <span className="mt-1 block text-ink-sec">{fact.meta}</span>}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
