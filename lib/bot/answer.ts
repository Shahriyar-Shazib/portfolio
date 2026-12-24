/**
 * Answer composition for the portfolio assistant.
 *
 * Phase 1 answers locally from `lib/data.ts`. This is the ONE file a future
 * LLM layer replaces: `answer()` keeps its signature, and `retrieveContext()`
 * from ./retrieve supplies the grounding. Nothing here invents a fact — when
 * the data does not cover a question, the reply says so and points at email.
 *
 * Voice: write like a person who knows him, not like a table. Facts come from
 * the data; the sentences around them are written here.
 */
import {
  contact,
  currentRole,
  displayTech,
  experiences,
  projects,
  skills,
  socials,
  systemsBuilt,
  techUsage,
  yearsExperience,
} from '@/lib/bot/knowledge';
import { detectIntent, retrieve, techInQuery } from '@/lib/bot/retrieve';
import { asset } from '@/lib/utils';
import type { Experience, Project, Skill } from '@/types';

export interface BotLink {
  label: string;
  href: string;
}

export interface BotReply {
  text: string;
  links?: BotLink[];
  chips?: string[];
  /** False when the data did not cover the question. Drives the fallback styling. */
  grounded: boolean;
}

export const STARTER_CHIPS = [
  'What does he work in?',
  'Where is he now?',
  'Best projects',
  'Contact',
];

const MAIL: BotLink = { label: 'Email', href: `mailto:${contact.email}` };
/** tel: so it dials straight from a phone, where most of this traffic is. */
const PHONE: BotLink = { label: 'Call', href: `tel:${contact.phone.replace(/\s+/g, '')}` };
/**
 * wa.me opens a chat the visitor types into themselves — nothing is sent on
 * their behalf. The prefill is only so Shazib can see where the lead came from.
 * NOTE: derived from contact.phone, i.e. assumes WhatsApp is on that number.
 */
const WHATSAPP: BotLink = {
  label: 'WhatsApp',
  href: `https://wa.me/${contact.phone.replace(/\D/g, '')}?text=${encodeURIComponent(
    'Hi Shazib — I came from your portfolio site.',
  )}`,
};

/**
 * Shown whenever the bot cannot ground an answer. A dead end is the moment a
 * visitor is most likely to leave, so it carries the full contact details
 * rather than only a link.
 */
const CONTACT_BLOCK = [
  `Shazib can answer it properly:`,
  `— Email: ${contact.email}`,
  `— Phone / WhatsApp: ${contact.phone}`,
  `— Based in ${contact.location} (GMT+6)`,
].join('\n');

/** "a, b and c" — with an optional cap and a natural tail. */
function list(items: string[], max = 4): string {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  const joined =
    shown.length > 1 ? `${shown.slice(0, -1).join(', ')} and ${shown[shown.length - 1]}` : shown[0];
  return rest > 0 ? `${joined}, plus ${rest} more` : joined;
}

const levels = (arr: Skill[]) => arr.map((s) => `${s.name} (${s.level}%)`).join(', ');
const cat = (c: Skill['category']) => skills.filter((s) => s.category === c);

function humanProject(p: Project): string {
  const when = p.year ? `, ${p.year}` : '';
  const out = [`${p.title}${when} — ${p.description}`];
  out.push(`He built it with ${list(p.technologies, 4)}.`);
  const hl = p.highlights.slice(0, 3);
  if (hl.length) out.push(`A few things it does:\n${hl.map((h) => `— ${h}`).join('\n')}`);
  if (p.status === 'prototype') {
    out.push(`It's a working prototype rather than a live production system.`);
  }
  return out.join('\n\n');
}

function humanExperience(e: Experience): string {
  const acts = e.description.slice(0, 4);
  const more = e.description.length > 4 ? '\n\nThere\u2019s more besides.' : '';
  const head = e.current
    ? `He's been at ${e.company} since ${e.period.split('–')[0].trim()}, as ${e.role}.`
    : `He was ${e.role} at ${e.company}, ${e.period}.`;
  const body = e.current ? `What he's on there:` : `What he did there:`;
  return `${head}\n\n${body}\n${acts.map((a) => `— ${a}`).join('\n')}${more}`;
}

function techAnswer(keys: string[]): BotReply {
  const parts: string[] = [];
  const links: BotLink[] = [];

  for (const key of keys.slice(0, 2)) {
    const u = techUsage(key);
    const name = displayTech(key);
    if (!u.skill && u.projects.length === 0 && u.experiences.length === 0) continue;

    const lead = u.skill
      ? `Yes, ${name} is one of his core skills — he rates it ${u.skill.level}%.`
      : `Yes, he's worked with ${name}, though it's not one of the skills he leads with.`;

    const where: string[] = [];
    if (u.experiences.length)
      where.push(
        `at ${list(
          u.experiences.map((e) => e.company),
          3,
        )}`,
      );
    if (u.projects.length) {
      where.push(
        `across ${u.projects.length} project${u.projects.length > 1 ? 's' : ''} — ${list(
          u.projects.map((p) => p.title),
          3,
        )}`,
      );
    }
    parts.push(where.length ? `${lead} He's used it ${where.join(', and ')}.` : lead);

    const live = u.projects.find((p) => p.live);
    if (live?.live) links.push({ label: `See ${live.title}`, href: live.live });
  }

  if (parts.length === 0) return missing(`I don't have anything on that.`);
  return {
    text: `${parts.join('\n\n')}\n\nWant me to go into one of those?`,
    links,
    chips: ['Tell me about that project', 'What else does he use?', 'Contact'],
    grounded: true,
  };
}

function missing(reason: string): BotReply {
  return {
    text: `${reason} I only go on what's on this site, and I'd rather not guess at something like that.\n\n${CONTACT_BLOCK}`,
    links: [MAIL, PHONE, WHATSAPP, ...socials.map((x) => ({ label: x.label, href: x.href }))],
    chips: STARTER_CHIPS,
    grounded: false,
  };
}

export function answer(query: string): BotReply {
  const q = query.trim();
  if (!q) return { text: 'Ask me anything about his work.', chips: STARTER_CHIPS, grounded: true };

  const intent = detectIntent(q);

  if (intent === 'greeting') {
    return {
      text: `Hello. I can tell you about Shazib's work — what he builds, where he's worked, and how to get hold of him.\n\nWhat would you like to know?`,
      chips: STARTER_CHIPS,
      grounded: true,
    };
  }

  if (intent === 'rate') return missing(`His rate isn't published here.`);
  if (intent === 'education') return missing(`His education isn't on the site.`);

  if (intent === 'resume') {
    return {
      text: `You can grab his CV from the site — there's a Download CV button up in the intro, or just use the link below.`,
      links: [{ label: 'Download CV', href: asset(contact.resume) }, MAIL, PHONE, WHATSAPP],
      chips: ['Where is he now?', 'What does he work in?', 'Contact'],
      grounded: true,
    };
  }

  if (intent === 'contact') {
    return {
      text: `Email is the best way to reach him: ${contact.email}. If you'd rather call or message, the number is ${contact.phone} — WhatsApp works on it too.\n\nHe's in ${contact.location}, so GMT+6 — worth bearing in mind if you're calling from Europe or the US.`,
      links: [MAIL, PHONE, WHATSAPP, ...socials.map((s) => ({ label: s.label, href: s.href }))],
      chips: ['Is he available?', 'Where is he now?', 'Best projects'],
      grounded: true,
    };
  }

  if (intent === 'availability') {
    return {
      text: `Yes — he's open to new opportunities. He's working as ${currentRole.role} at ${currentRole.company} at the moment, and he's based in ${contact.location}, so GMT+6 and happy to work remotely.\n\nEmail is the quickest way to start that conversation.`,
      links: [MAIL, PHONE, WHATSAPP],
      chips: ['Contact', 'What does he work in?', 'Best projects'],
      grounded: true,
    };
  }

  if (intent === 'current') {
    return {
      text: humanExperience(currentRole),
      chips: ['Where did he work before?', 'What does he work in?', 'Is he available?'],
      grounded: true,
    };
  }

  if (intent === 'location') {
    return {
      text: `He's in ${contact.location} — that's GMT+6. He's open to remote work, so distance isn't really the issue it used to be.`,
      chips: ['Is he available?', 'Contact', 'Where is he now?'],
      grounded: true,
    };
  }

  if (intent === 'years') {
    const first = experiences[experiences.length - 1];
    return {
      text: `${yearsExperience} years. He started at ${first.company} back in ${first.period.split('–')[0].trim()}, and he's worked at ${experiences.length} companies in that time — ${list(
        experiences.map((e) => e.company),
        3,
      )}.`,
      chips: ['Walk me through his roles', 'What does he work in?', 'Best projects'],
      grounded: true,
    };
  }

  if (intent === 'positioning') {
    const be = cat('backend');
    const fe = cat('frontend');
    const avg = (arr: Skill[]) =>
      Math.round(arr.reduce((n, s) => n + s.level, 0) / (arr.length || 1));
    return {
      text: `Full stack, but the back end is where he's strongest — his backend skills average ${avg(be)}% against ${avg(fe)}% on the front.\n\nIn practice that means he writes the Laravel API and then builds the React client that consumes it, rather than doing one half and handing the other off.`,
      chips: ['Best projects', 'Where is he now?', 'Contact'],
      grounded: true,
    };
  }

  if (intent === 'domains') {
    return {
      text: `Quite a spread — ${systemsBuilt.length} kinds of system across ${projects.length} projects. ${list(
        systemsBuilt.map((s) => s.title),
        8,
      )}.\n\nThe one he's deepest in right now is micro-finance — that's his full-time work at ${currentRole.company}. Ask me about any of the others.`,
      chips: ['Micro-finance work', 'Best projects', 'Contact'],
      grounded: true,
    };
  }

  const tech = techInQuery(q);
  if (tech.length) return techAnswer(tech);

  const hits = retrieve(q, 3);
  if (hits.length && hits[0].score >= 6) {
    const top = hits[0].entry;
    const id = top.id.split(':')[1];
    let text = top.text;
    if (top.kind === 'project') {
      const p = projects.find((x) => x.id === id);
      if (p) text = humanProject(p);
    } else if (top.kind === 'experience') {
      const e = experiences.find(
        (x) =>
          x.company
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') === id,
      );
      if (e) text = humanExperience(e);
    }
    return {
      text,
      links: top.href ? [{ label: `Open ${top.title}`, href: top.href }] : undefined,
      chips: ['What did he use?', 'Other projects', 'Contact'],
      grounded: true,
    };
  }

  if (intent === 'projects_all') {
    const featured = projects.filter((p) => p.featured).slice(0, 3);
    return {
      text: `There are ${projects.length} on the site. The ones he'd lead with:\n\n${featured
        .map((p) => `${p.title} — ${p.description}`)
        .join('\n\n')}\n\nAsk me about any of them by name and I'll go deeper.`,
      chips: [featured[0]?.title ?? 'Contact', 'What else has he built?', 'Contact'],
      grounded: true,
    };
  }

  if (intent === 'skills_all') {
    return {
      text: `His core is the back end — ${levels(cat('backend'))}.\n\nOn the front end he works in ${levels(cat('frontend'))}. For data it's ${levels(cat('database'))}, and for infrastructure and tooling, ${levels([...cat('devops'), ...cat('tools')])}.\n\nDay to day though, it's Laravel and React over REST APIs.`,
      chips: ['Where has he used Laravel?', 'Best projects', 'Where is he now?'],
      grounded: true,
    };
  }

  if (intent === 'experience') {
    return {
      text: `${experiences.length} companies over ${yearsExperience} years.\n\n${experiences
        .map((e) =>
          e.current
            ? `Right now: ${e.role} at ${e.company}, since ${e.period.split('–')[0].trim()}.`
            : `Before that: ${e.role} at ${e.company}, ${e.period}.`,
        )
        .join('\n')}\n\nAsk about any of them and I'll tell you what he did there.`,
      chips: ['Where is he now?', 'Best projects', 'What does he work in?'],
      grounded: true,
    };
  }

  if (intent === 'who') {
    return {
      text: `Shahriyar Shazib — a full stack developer with ${yearsExperience} years behind him, currently ${currentRole.role} at ${currentRole.company}.\n\nHe works mainly in Laravel and React, over REST APIs on MySQL. The kinds of thing he's shipped: ${list(
        systemsBuilt.map((s) => s.title),
        4,
      )}.\n\nAnything in particular you want to dig into?`,
      chips: ['What does he work in?', 'Best projects', 'Is he available?'],
      grounded: true,
    };
  }

  if (
    /\b(do(es)? (you|he) know|know|used|worked with|experience (with|in)|familiar with|comfortable with)\b/i.test(
      q,
    )
  ) {
    const top = skills.filter((s) => s.level >= 85).map((s) => s.name);
    return {
      text: `That one isn't in his published stack. What he does work in: ${list(top, 6)}.\n\nIf he's picked it up since the site was last updated, he'd be the one to ask.\n\n${CONTACT_BLOCK}`,
      links: [MAIL, PHONE, WHATSAPP, ...socials.map((x) => ({ label: x.label, href: x.href }))],
      chips: STARTER_CHIPS,
      grounded: false,
    };
  }

  if (hits.length && hits[0].score >= 4) {
    return {
      text: hits[0].entry.text,
      links: hits[0].entry.href
        ? [{ label: `Open ${hits[0].entry.title}`, href: hits[0].entry.href }]
        : undefined,
      chips: STARTER_CHIPS,
      grounded: true,
    };
  }

  return missing(`I don't have an answer for that one.`);
}
