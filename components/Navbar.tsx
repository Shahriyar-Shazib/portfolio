'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { contact, navItems } from '@/lib/data';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const reduce = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.replace('#', ''));
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock the page behind the mobile sheet.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <motion.header
        initial={reduce ? false : { y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-echo',
          scrolled
            ? 'py-3 bg-ground/85 backdrop-blur-md hairline-b'
            : 'py-6 border-b border-transparent scrim-top',
        )}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Wordmark */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
            }}
            className="font-display text-base lowercase tracking-display text-ink transition-colors duration-300 hover:text-amber"
          >
            shazib<span className="text-amber">.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'label relative py-1 transition-colors duration-300 ease-echo',
                    isActive ? 'text-ink' : 'hover:text-ink',
                  )}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-amber"
                      transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <a
              href={`mailto:${contact.email}`}
              className="label rounded-full border border-[color:var(--hairline)] px-5 py-2.5 !text-ink transition-colors duration-300 ease-echo hover:border-ink"
            >
              Hire Me
            </a>
          </div>

          {/* Reachable on mobile without opening the menu. */}
          <ThemeToggle className="md:hidden" />

          <button
            className="p-2 text-ink md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-center bg-ground px-8 md:hidden"
          >
            <nav className="flex flex-col">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
                  onClick={() => handleNavClick(item.href)}
                  className="hairline-b py-5 text-left font-display text-3xl lowercase tracking-display text-ink"
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>
            <a
              href={`mailto:${contact.email}`}
              className="label mt-10 self-start rounded-full border border-[color:var(--hairline)] px-6 py-3 !text-ink"
            >
              Hire Me
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
