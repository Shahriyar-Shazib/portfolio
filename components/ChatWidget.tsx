'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { answer, STARTER_CHIPS } from '@/lib/bot/answer';
import type { BotLink } from '@/lib/bot/answer';
import { whatsappHref, WHATSAPP_PREFILL } from '@/lib/links';
import { cn } from '@/lib/utils';

/** Lucide dropped brand marks, so the WhatsApp glyph is inline. */
function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.465 3.488" />
    </svg>
  );
}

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
