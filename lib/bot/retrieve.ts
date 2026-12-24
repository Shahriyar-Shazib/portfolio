/**
 * Scoring and intent detection for the portfolio assistant.
 *
 * Deliberately boring: token overlap plus a handful of explicit intents. No
 * model, no network, no bundle weight beyond the data itself. `retrieveContext`
 * exists so a future LLM layer can be handed the few hundred relevant tokens
 * instead of the whole dataset.
 */
import { entries, normalize, resolveTech } from '@/lib/bot/knowledge';
import type { Entry } from '@/lib/bot/knowledge';

/** Words carrying no signal for matching. */
const STOP = new Set([
  'a',
  'an',
  'and',
  'any',
  'are',
  'as',
  'at',
  'be',
  'by',
  'can',
  'did',
  'do',
  'does',
  'for',
  'from',
  'get',
  'got',
  'has',
  'have',
  'he',
  'her',
  'him',
  'his',
  'how',
  'i',
  'in',
  'is',
  'it',
  'its',
  'me',
  'much',
  'my',
  'of',
  'on',
  'or',
  'she',
  'should',
  'so',
  'some',
  'tell',
  'that',
  'the',
  'their',
  'them',
  'there',
  'they',
  'this',
  'to',
  'us',
  'was',
  'we',
  'were',
  'what',
  'when',
  'where',
  'which',
  'who',
  'will',
  'with',
  'would',
  'you',
  'your',
  'know',
  'about',
  'give',
  'show',
  'please',
  'hey',
]);

export function tokenize(input: string): string[] {
  return normalize(input)
    .split(' ')
    .filter((t) => t.length > 1 && !STOP.has(t));
}

export type Intent =
  | 'greeting'
  | 'who'
  | 'skills_all'
  | 'experience'
  | 'current'
  | 'projects_all'
  | 'contact'
  | 'availability'
  | 'location'
  | 'years'
  | 'positioning'
  | 'domains'
  | 'resume'
  | 'education'
  | 'rate'
  | 'none';

/** Ordered: the first pattern that matches wins. */
const INTENT_PATTERNS: [Intent, RegExp][] = [
  [
    'greeting',
    /^(hi|hello|hey|yo|salam|assalamu?\s*alaikum|good\s*(morning|evening|afternoon))\b/i,
  ],
  ['rate', /\b(salary|rate|rates|charge|pricing|price|cost|budget|how much)\b/i],
  [
    'education',
    /\b(education|degree|university|college|school|graduat|cgpa|academic|stud(y|ied|ies))\b/i,
  ],
  ['resume', /\b(cv|resume|r[ée]sum[ée]|download)\b/i],
  ['contact', /\b(contact|email|e-mail|mail|reach|phone|call|number|whatsapp|hire|message)\b/i],
  [
    'availability',
    /\b(available|availability|open to work|looking for|freelance|full.?time|part.?time|join|notice period)\b/i,
  ],
  // Must precede 'location': "where do you work" is a job question, not a map question.
  [
    'current',
    /\bwhere\s+(do|does|did|is|are)\b[^?]*\bwork|\b(current|currently|right now|now|these days|present|nowadays|at the moment)\b/i,
  ],
  [
    'location',
    /\b(where|location|located|based|live|lives|country|city|dhaka|bangladesh|remote|timezone|time zone|relocat)\b/i,
  ],
  ['years', /\b(how long|how many years|years of experience|experience.*(years|long))\b/i],
  [
    'positioning',
    /\b(back.?end or front.?end|front.?end or back.?end|what kind of (developer|dev|engineer)|is he an? (back.?end|front.?end)|full.?stack)\b/i,
  ],
  [
    'domains',
    /\b(what (kind|type|sort)s? of (systems?|software|work|things|apps?|products?)|what does he build|domains?|industries|sectors|verticals)\b/i,
  ],
  ['projects_all', /\b(projects?|portfolio|built|build|made|work samples?|case stud)/i],
  [
    'experience',
    /\b(experience|career|history|background|companies|employers?|worked|job|jobs|role|roles)\b/i,
  ],
  [
    'skills_all',
    /\b(skills?|stack|technolog|expertise|tools|languages|frameworks?|good at|strong)\b/i,
  ],
  ['who', /\b(who|yourself|introduce|about him|about shazib|about you|bio)\b/i],
];

export function detectIntent(query: string): Intent {
  for (const [intent, re] of INTENT_PATTERNS) {
    if (re.test(query)) return intent;
  }
  return 'none';
}

export interface Scored {
  entry: Entry;
  score: number;
}

/** Technology names (base keys) the query refers to, if any. */
export function techInQuery(query: string): string[] {
  const n = normalize(query);
  const found = new Set<string>();
  // Longest aliases first so "ms sql" beats "sql".
  const words = n.split(' ');
  for (let size = 3; size >= 1; size--) {
    for (let i = 0; i + size <= words.length; i++) {
      const phrase = words.slice(i, i + size).join(' ');
      for (const canonical of resolveTech(phrase)) found.add(canonical);
    }
  }
  return Array.from(found);
}

export function score(query: string, entry: Entry): number {
  const tokens = tokenize(query);
  if (tokens.length === 0) return 0;
  const title = normalize(entry.title);
  let s = 0;

  // Whole title appearing in the query is the strongest signal.
  if (title.length > 3 && normalize(query).includes(title)) s += 12;

  for (const t of tokens) {
    if (title === t) s += 8;
    else if (title.split(' ').includes(t)) s += 5;
    else if (title.includes(t) && t.length > 3) s += 3;
    for (const k of entry.keywords) {
      if (k === t) s += 4;
      else if (k.split(' ').includes(t)) s += 2;
    }
  }
  return s;
}

export function retrieve(query: string, limit = 4): Scored[] {
  return entries
    .map((entry) => ({ entry, score: score(query, entry) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/**
 * The slice of knowledge relevant to one question, as plain text.
 * Phase 2 sends this to the model instead of the whole dataset.
 */
export function retrieveContext(query: string, limit = 4): string {
  return retrieve(query, limit)
    .map((r) => r.entry.text)
    .join('\n\n');
}
