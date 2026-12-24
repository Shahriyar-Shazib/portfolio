'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { ComponentType, SVGProps } from 'react';
import { Mail, MapPin, Github, Linkedin, PhoneCall, Gitlab, ArrowUpRight } from 'lucide-react';
import { contact } from '@/lib/data';
import { whatsappHref, WHATSAPP_PREFILL } from '@/lib/links';
import WhatsAppGlyph from './icons/WhatsAppGlyph';
import SectionHeader from './SectionHeader';

const EASE = [0.2, 0.8, 0.2, 1] as const;

/*
 * There is no contact form here, and there was not one before: the markup for
 * it sat commented out in this file, and its submit handler only waited 1.5s
 * and then claimed "Message Sent!" without sending anything. Uncommenting it
 * would have told visitors their message had arrived while dropping it. The
 * dead markup and its state are gone; git history has them if a real form is
 * ever wired up to a handler that actually posts somewhere.
 */

interface Detail {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href: string | null;
  external?: boolean;
}

const DETAILS: Detail[] = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: PhoneCall, label: 'Mobile', value: contact.phone, href: `tel:${contact.phone}` },
  {
    icon: WhatsAppGlyph,
    label: 'WhatsApp',
    value: 'Message on WhatsApp',
    href: whatsappHref(WHATSAPP_PREFILL),
    external: true,
  },
  { icon: MapPin, label: 'Location', value: contact.location, href: null },
];

const PROFILES = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Shahriyar-Shazib',
    sub: '@Shahriyar-Shazib',
  },
  {
    icon: Gitlab,
    label: 'GitLab',
    href: 'https://gitlab.com/Shahriyar-Shazib-0',
    sub: '@Shahriyar-Shazib-0',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shahriyar-shazib-b8aa55163/',
    sub: 'Shahriyar Shazib',
  },
];

function Row({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
  href?: string | null;
  external?: boolean;
}) {
  const body = (
    <>
      <Icon
        className="mt-0.5 h-4 w-4 shrink-0 text-ink-sec transition-colors duration-300 ease-echo group-hover:text-amber"
        aria-hidden="true"
      />
      <span className="label w-24 shrink-0">{label}</span>
      <span className="min-w-0 flex-1 break-words text-sm text-ink transition-colors duration-300 ease-echo group-hover:text-amber">
        {value}
      </span>
      {href && (
        <ArrowUpRight
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-sec opacity-0 transition-opacity duration-300 ease-echo group-hover:opacity-100"
          aria-hidden="true"
        />
      )}
    </>
  );

  const className =
    'hairline-b group flex items-start gap-4 py-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)] focus-visible:ring-offset-4 focus-visible:ring-offset-[color:var(--ground)]';

  if (!href) {
    return <div className={className}>{body}</div>;
  }
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={className}
    >
      {body}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}

export default function Contact() {
  const reduce = useReducedMotion();
  const rise = reduce ? {} : { initial: { opacity: 0, y: 16 }, whileInView: { opacity: 1, y: 0 } };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-inner">
        <SectionHeader
          index="07"
          label="Get In Touch"
          title="let's work together"
          accent="work together"
          lede="Have a project in mind? I'd love to discuss how we can bring your ideas to life."
        />

        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <motion.div
            {...rise}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <h3 className="label hairline-b block pb-4">Contact</h3>
            {DETAILS.map((d) => (
              <Row key={d.label} {...d} />
            ))}

            {/* Availability. The old emerald pill measured 1.66:1 on this
                ground — well under AA for its size. */}
            <div className="mt-10 flex items-center gap-3">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full rounded-full bg-amber opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
              </span>
              <p className="text-sm text-ink">Open to new opportunities &amp; freelance work</p>
            </div>
          </motion.div>

          <motion.div
            {...rise}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
          >
            <h3 className="label hairline-b block pb-4">Follow</h3>
            {PROFILES.map(({ icon, label, href, sub }) => (
              <Row key={label} icon={icon} label={label} value={sub} href={href} external />
            ))}

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${contact.email}`} className="btn-primary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send an Email
              </a>
              <a
                href={whatsappHref(WHATSAPP_PREFILL)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <WhatsAppGlyph className="h-4 w-4" aria-hidden="true" />
                WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
