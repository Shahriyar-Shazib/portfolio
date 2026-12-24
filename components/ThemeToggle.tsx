'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

type Theme = 'dark' | 'light';

/**
 * The applied theme is set by the inline script in app/layout.tsx before
 * paint, so this component reads it off the document rather than owning it.
 * Rendering starts from `null` and fills in after mount: the server has no
 * way to know the visitor's choice, and guessing produces a hydration
 * mismatch plus a visibly wrong icon on the first frame.
 */
export default function ThemeToggle({ className }: { className?: string }) {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const applied = document.documentElement.getAttribute('data-theme');
    setTheme(applied === 'light' ? 'light' : 'dark');
  }, []);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    const el = document.documentElement;
    el.setAttribute('data-theme', next);
    // Tailwind's own dark: variant keys off the class, so keep both in step.
    el.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Private browsing can refuse storage; the toggle still works for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
      className={cn(
        'flex h-9 w-9 items-center justify-center text-ink-sec',
        'transition-colors duration-300 ease-echo hover:text-amber',
        'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[color:var(--amber)]',
        className,
      )}
    >
      {/* Invisible until mounted, so the first frame never shows the wrong icon. */}
      <span className={cn('transition-opacity', theme ? 'opacity-100' : 'opacity-0')}>
        {theme === 'light' ? (
          <Moon className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Sun className="h-4 w-4" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
