'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { answer, STARTER_CHIPS } from '@/lib/bot/answer';
import type { BotLink } from '@/lib/bot/answer';
import { whatsappHref, WHATSAPP_PREFILL } from '@/lib/links';
import { cn } from '@/lib/utils';
import WhatsAppGlyph from './icons/WhatsAppGlyph';

interface Message {
  id: number;
  role: 'user' | 'bot';
  text: string;
  links?: BotLink[];
  chips?: string[];
  grounded?: boolean;
}

const GREETING: Message = {
  id: 0,
  role: 'bot',
  text: "Ask me about Shazib's work — his stack, where he's worked, what he's built, or how to reach him.\n\nI answer only from what's published on this site.",
  chips: STARTER_CHIPS,
  grounded: true,
};

export default function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [draft, setDraft] = useState('');
  const [thinking, setThinking] = useState(false);
  // The hero's bottom-right corner metadata sits exactly where the launcher
  // does, so the launcher waits until the visitor is past the hero stage.
  const [pastHero, setPastHero] = useState(false);

  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep the newest message in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Escape closes the panel from anywhere.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || thinking) return;

      setMessages((m) => [...m, { id: nextId.current++, role: 'user', text }]);
      setDraft('');

      // The lookup is instant; a brief pause reads as a reply rather than a
      // search result. Skipped when the visitor has asked for reduced motion.
      const reply = answer(text);
      const commit = () => {
        setMessages((m) => [
          ...m,
          {
            id: nextId.current++,
            role: 'bot',
            text: reply.text,
            links: reply.links,
            chips: reply.chips,
            grounded: reply.grounded,
          },
        ]);
        setThinking(false);
      };

      if (reduce) {
        commit();
      } else {
        setThinking(true);
        timer.current = setTimeout(commit, 320);
      }
    },
    [reduce, thinking],
  );

  return (
    <>
      {/* Launcher cluster. WhatsApp drops out while the panel is open, so the
          panel never has to dodge a second button. */}
      {(pastHero || open) && (
        <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
          {!open && (
            <a
              href={whatsappHref(WHATSAPP_PREFILL)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message Shazib on WhatsApp"
              title="Message on WhatsApp"
              className={cn(
                'glass flex h-11 w-11 items-center justify-center transition-colors duration-300',
                'hover:border-[color:var(--amber)] focus-visible:outline-none',
                'focus-visible:ring-1 focus-visible:ring-[color:var(--amber)]',
              )}
            >
              <WhatsAppGlyph className="h-[18px] w-[18px] text-[#25D366]" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="portfolio-assistant"
            aria-label={open ? 'Close the assistant' : 'Ask about Shazib'}
            className={cn(
              'flex items-center gap-2.5 px-4 py-3',
              'glass text-ink transition-colors duration-300',
              'hover:border-[color:var(--amber)] focus-visible:outline-none',
              'focus-visible:ring-1 focus-visible:ring-[color:var(--amber)]',
            )}
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <MessageSquare className="h-4 w-4 text-amber" aria-hidden="true" />
            )}
            <span className="label !text-ink-sec">{open ? 'Close' : 'Ask'}</span>
          </button>
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            id="portfolio-assistant"
            role="dialog"
            aria-label="Portfolio assistant"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className={cn(
              'glass fixed z-[60] flex flex-col',
              'bottom-20 left-4 right-4 max-h-[min(32rem,70vh)]',
              'sm:bottom-24 sm:left-auto sm:right-8 sm:w-[23rem]',
            )}
          >
            <header className="hairline-b px-4 py-3">
              <span className="label block !text-ink">Portfolio assistant</span>
              <span className="label mt-1 block !text-ink-faint">Reads this site · no AI</span>
            </header>

            <div
              ref={scrollRef}
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((m) => (
                <div key={m.id} className={cn(m.role === 'user' && 'flex justify-end')}>
                  <div className={cn('max-w-[92%]', m.role === 'user' && 'text-right')}>
                    <p
                      className={cn(
                        'whitespace-pre-wrap text-sm leading-relaxed',
                        m.role === 'user' && 'text-ink-sec',
                        m.role === 'bot' && 'text-readable',
                      )}
                    >
                      {m.text}
                    </p>

                    {m.links && m.links.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.links.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target={l.href.startsWith('http') ? '_blank' : undefined}
                            rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="label border border-[color:var(--hairline)] px-2.5 py-1.5 !text-ink transition-colors hover:border-[color:var(--amber)]"
                          >
                            {l.label}
                          </a>
                        ))}
                      </div>
                    )}

                    {m.chips && m.chips.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {m.chips.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => send(c)}
                            className="label border border-[color:var(--hairline)] px-2.5 py-1.5 transition-colors hover:border-[color:var(--amber)] hover:!text-ink"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {thinking && (
                <p className="label !text-ink-faint" aria-hidden="true">
                  thinking…
                </p>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="hairline-t flex items-center gap-2 px-3 py-3"
            >
              <label htmlFor="assistant-input" className="sr-only">
                Ask a question about Shazib
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask a question…"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent px-1 py-1 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
              />
              <button
                type="submit"
                disabled={!draft.trim() || thinking}
                aria-label="Send"
                className="p-2 text-ink-sec transition-colors hover:text-amber disabled:opacity-30"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
