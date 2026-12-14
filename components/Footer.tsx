'use client';

import { Github, Gitlab, Linkedin, Mail } from 'lucide-react';
import { contact, navItems, socials } from '@/lib/data';

const ICONS: Record<string, typeof Github> = {
  GitHub: Github,
  GitLab: Gitlab,
  LinkedIn: Linkedin,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const links = [
    ...socials.map((s) => ({
      icon: ICONS[s.label] ?? Github,
      label: s.label,
      href: s.href,
    })),
    { icon: Mail, label: 'Email', href: `mailto:${contact.email}` },
  ];

  return (
    <footer className="hairline-t relative px-5 pb-10 pt-20 sm:px-8 lg:px-12">
      <div className="container-inner">
        <div className="grid gap-12 sm:grid-cols-3">
          {/* Brand. The old monogram read "shazib.dev", a domain that is not
              his; this matches the navbar wordmark instead. */}
          <div>
            <span className="font-display text-2xl lowercase tracking-display text-ink">
              shazib<span className="text-amber">.</span>
            </span>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-readable">
              Web Application Developer specializing in Laravel &amp; React. Building
              production-grade systems since 2021.
            </p>
          </div>

          <div>
            <h4 className="label hairline-b block pb-4">Navigation</h4>
            <ul>
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.href)}
                    className="block py-2 text-sm text-readable transition-colors duration-300 ease-echo hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="label hairline-b block pb-4">Connect</h4>
            {links.map(({ icon: Icon, label, href }) => {
              const external = href.startsWith('http');
              return (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-3 py-2 text-sm text-readable transition-colors duration-300 ease-echo hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--amber)]"
                >
                  <Icon
                    className="h-4 w-4 transition-colors duration-300 ease-echo group-hover:text-amber"
                    aria-hidden="true"
                  />
                  {label}
                  {external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              );
            })}
          </div>
        </div>

        <div className="hairline-t mt-16 flex flex-col items-center justify-between gap-3 pt-7 sm:flex-row">
          <p className="label">© {currentYear} Shahriyar Shazib. All rights reserved.</p>
          <p className="label">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
