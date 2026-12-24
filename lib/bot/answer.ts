/**
 * Answer composition for the portfolio assistant.
 *
 * Phase 1 answers locally from `lib/data.ts`. This is the ONE file a future
 * LLM layer replaces: `answer()` keeps its signature, and `retrieveContext()`
 * from ./retrieve supplies the grounding. Nothing here invents a fact — when
 * the data does not cover a question, the reply says so and points at email.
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

export const STARTER_CHIPS = ['Tech stack', 'Current role', 'Best projects', 'How to contact'];

const MAIL: BotLink = { label: 'Email Shazib', href: `mailto:${contact.email}` };

function list(items: string[], max = 4): string {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  const joined =
    shown.length > 1 ? `${shown.slice(0, -1).join(', ')} and ${shown[shown.length - 1]}` : shown[0];
  return rest > 0 ? `${joined}, plus ${rest} more` : joined;
}

function techAnswer(keys: string[]): BotReply {
  const parts: string[] = [];
  const links: BotLink[] = [];
  for (const key of keys.slice(0, 2)) {
    const u = techUsage(key);
    const name = displayTech(key);
    if (!u.skill && u.projects.length === 0 && u.experiences.length === 0) continue;

    const lead = u.skill
      ? `Yes — ${name} is one of his listed skills, at ${u.skill.level}% (${u.skill.category}).`
      : `Yes — he's used ${name}, though it isn't one of his headline skills.`;

    const where: string[] = [];
    if (u.experiences.length) {
      where.push(
        `at ${list(
          u.experiences.map((e) => e.company),
          3,
        )}`,
      );
    }
    if (u.projects.length) {
      where.push(
        `in ${u.projects.length} project${u.projects.length > 1 ? 's' : ''} — ${list(
          u.projects.map((p) => p.title),
          3,
        )}`,
      );
    }
    parts.push(where.length ? `${lead} He's used it ${where.join(', and ')}.` : lead);

    const live = u.projects.find((p) => p.live);
    if (live?.live) links.push({ label: `See ${live.title}`, href: live.live });
  }

  if (parts.length === 0) {
    return missing(`I don't have anything on that in his portfolio data.`);
  }
  return {
    text: parts.join('\n\n'),
    links,
    chips: ['Show me that project', 'What else does he use?', 'How to contact'],
    grounded: true,
  };
}

function missing(reason: string): BotReply {
  return {
    text: `${reason}\n\nI only answer from what's published on this site, so I'd rather not guess. Shazib can tell you directly.`,
    links: [MAIL],
    chips: STARTER_CHIPS,
    grounded: false,
  };
}

export function answer(query: string): BotReply {
  const q = query.trim();
  if (!q) {
    return { text: 'Ask me anything about his work.', chips: STARTER_CHIPS, grounded: true };
  }

  const intent = detectIntent(q);

  if (intent === 'greeting') {
    return {
      text: `Hello. I answer questions about Shazib's work — his stack, his experience, the things he's built, and how to reach him.\n\nWhat would you like to know?`,
      chips: STARTER_CHIPS,
      grounded: true,
    };
  }

  // Honest gaps: the data genuinely does not contain these.
  if (intent === 'rate') {
    return missing(`His rate isn't published here.`);
  }
  if (intent === 'education') {
    return missing(`His education isn't listed on this site.`);
  }

  if (intent === 'resume') {
    return {
      text: `His CV is on the site — the Download CV button in the intro, or the link below.`,
      links: [{ label: 'Download CV', href: asset(contact.resume) }, MAIL],
      chips: ['Current role', 'Tech stack', 'How to contact'],
      grounded: true,
    };
  }

  if (intent === 'contact') {
    return {
      text: `Email is best: ${contact.email}\nPhone: ${contact.phone}\nBased in ${contact.location}.`,
      links: [MAIL, ...socials.map((s) => ({ label: s.label, href: s.href }))],
      chips: ['Is he available?', 'Current role', 'Best projects'],
      grounded: true,
    };
  }

  if (intent === 'availability') {
    return {
      text: `Yes — he's open to new opportunities. He's currently ${currentRole.role} at ${currentRole.company} (${currentRole.period}), and based in ${contact.location}, so GMT+6 and open to remote.\n\nEmail is the fastest way to start a conversation.`,
      links: [MAIL],
      chips: ['How to contact', 'Tech stack', 'Best projects'],
      grounded: true,
    };
  }

  if (intent === 'current') {
    return {
      text: [
        `${currentRole.role} at ${currentRole.company}, ${currentRole.period}.`,
        ...currentRole.description.map((d) => `• ${d}`),
      ].join('\n'),
      chips: ['Earlier roles', 'Tech stack', 'Is he available?'],
      grounded: true,
    };
  }

  if (intent === 'location') {
    return {
      text: `${contact.location} — GMT+6, and open to remote work.`,
      chips: ['Is he available?', 'How to contact', 'Current role'],
      grounded: true,
    };
  }

  if (intent === 'years') {
    return {
      text: `${yearsExperience} years, across ${experiences.length} companies — ${list(
        experiences.map((e) => e.company),
        3,
      )}. The earliest role on the site starts ${experiences[experiences.length - 1].period.split('–')[0].trim()}.`,
      chips: ['Work history', 'Tech stack', 'Best projects'],
      grounded: true,
    };
  }

  if (intent === 'positioning') {
    const avg = (c: string) => {
      const inCat = skills.filter((s) => s.category === c);
      return inCat.reduce((n, s) => n + s.level, 0) / (inCat.length || 1);
    };
    const be = skills.filter((s) => s.category === 'backend');
    const fe = skills.filter((s) => s.category === 'frontend');
    return {
      text: `Full stack, weighted to the back end — backend averages ${Math.round(avg('backend'))}% against ${Math.round(avg('frontend'))}% on the front.\n\nBackend: ${be
        .map((s) => `${s.name} ${s.level}%`)
        .join(
          ', ',
        )}\nFrontend: ${fe.map((s) => `${s.name} ${s.level}%`).join(', ')}\n\nIn practice he builds the Laravel API and the React client that consumes it.`,
      chips: ['Best projects', 'Current role', 'How to contact'],
      grounded: true,
    };
  }

  if (intent === 'domains') {
    return {
      text: [
        `${systemsBuilt.length} kinds of system, across ${projects.length} projects on the site:`,
        ...systemsBuilt.map((s) => `• ${s.title} — ${s.description}`),
      ].join('\n'),
      chips: ['Best projects', 'Tech stack', 'How to contact'],
      grounded: true,
    };
  }

  // A named technology beats a generic list question.
  const tech = techInQuery(q);
  if (tech.length) return techAnswer(tech);

  // A strong hit on a named project or company beats a generic list too.
  const hits = retrieve(q, 3);
  if (hits.length && hits[0].score >= 6) {
    const top = hits[0].entry;
    return {
      text: top.text,
      links: top.href ? [{ label: `Open ${top.title}`, href: top.href }] : undefined,
      chips: ['What did he use?', 'Other projects', 'How to contact'],
      grounded: true,
    };
  }

  if (intent === 'projects_all') {
    const featured = projects.filter((p) => p.featured);
    return {
      text: [
        `${projects.length} projects are on the site. The featured ones:`,
        ...featured.map((p) => `• ${p.title} — ${p.description}`),
      ].join('\n'),
      chips: [featured[0]?.title ?? 'Tech stack', 'What does he build?', 'How to contact'],
      grounded: true,
    };
  }

  if (intent === 'skills_all') {
    const byCat = ['backend', 'frontend', 'database', 'devops', 'tools'] as const;
    return {
      text: byCat
        .map((c) => {
          const inCat = skills.filter((s) => s.category === c);
          return inCat.length
            ? `${c[0].toUpperCase()}${c.slice(1)}: ${inCat.map((s) => `${s.name} ${s.level}%`).join(', ')}`
            : '';
        })
        .filter(Boolean)
        .join('\n'),
      chips: ['Where has he used Laravel?', 'Best projects', 'Current role'],
      grounded: true,
    };
  }

  if (intent === 'experience') {
    return {
      text: experiences.map((e) => `• ${e.role}, ${e.company} (${e.period})`).join('\n'),
      chips: ['Current role', 'Best projects', 'Tech stack'],
      grounded: true,
    };
  }

  if (intent === 'who') {
    return {
      text: `Shahriyar Shazib — Full Stack Developer with ${yearsExperience} years building production systems, currently ${currentRole.role} at ${currentRole.company}.\n\nHe works mainly in Laravel and React over REST APIs, on MySQL. The domains he's shipped in: ${list(
        systemsBuilt.map((s) => s.title.replace(/ (Systems|Platforms|Solutions)$/, '')),
        4,
      )}.`,
      chips: ['Tech stack', 'Best projects', 'Is he available?'],
      grounded: true,
    };
  }

  // "Do you know X?" where X is nothing in the data. Saying which stack he
  // DOES have is far more useful than a bare "no".
  if (
    /\b(do(es)? (you|he) know|know|used|worked with|experience (with|in)|familiar with|comfortable with)\b/i.test(
      q,
    )
  ) {
    const top = skills.filter((s) => s.level >= 85).map((s) => s.name);
    return {
      text: `That isn't in his published stack. What the site does list: ${list(top, 6)}.\n\nIf he's picked it up since, he's the one to ask.`,
      links: [MAIL],
      chips: STARTER_CHIPS,
      grounded: false,
    };
  }

  // Weaker match — still grounded, just less certain.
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

  return missing(`I don't have an answer for that.`);
}
