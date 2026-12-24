# Portfolio assistant — Phase 1 (retrieval)

**Status:** built, tested, committed locally as `eab6d1f`. **Not pushed.**
**Date:** 2026-12-24

---

## What was decided, and why

The portfolio is a Next.js **static export** (`output: 'export'`) on GitHub Pages.
There is no server and no API route, so there is **nowhere to hide an API key** —
anything in the browser bundle is public.

| Option | Verdict |
|---|---|
| Key in the client bundle | Never. `NEXT_PUBLIC_*`, `.env` read at build, GitHub Secrets into a client build — all end up public |
| Real LLM | Needs a proxy holding the key. No LLM API has a usable free tier |
| **Retrieval bot (this phase)** | **Chosen.** Free forever, no key, no backend, cannot hallucinate, cannot break |

Phase 2 (Cloudflare Workers AI) stays open — see below.

---

## Files added

| File | Responsibility |
|---|---|
| `lib/bot/knowledge.ts` | Builds a searchable index **from `lib/data.ts` at module load**. Nothing is copied, so the bot cannot drift from what the page renders |
| `lib/bot/retrieve.ts` | Intent patterns + token scoring. `retrieveContext()` is the Phase 2 seam |
| `lib/bot/answer.ts` | Answer composition. **The one file a model layer replaces** |
| `components/ChatWidget.tsx` | Panel, suggested chips, links, reduced-motion aware |
| `app/page.tsx` | Mounts `<ChatWidget />` after `<Footer />` (2 lines) |

No existing component was changed. No dependency was added — `framer-motion`
and `lucide-react` were already in the project.

---

## What it answers

Greeting · who he is · full stack · any specific technology · current role ·
work history · years of experience · all projects · any named project or
company · domain questions ("have you built e-commerce") · backend-vs-frontend
positioning · location and timezone · availability · contact · CV.

**Questions it refuses to guess at**, by design:

- **Rate / salary** — not in the data → says so, points at email
- **Education** — not in the data → says so, points at email
- **Unknown technology** ("do you know Vue") → says it isn't in his published
  stack, then lists what *is*, which is more use to a recruiter than "no"
- Anything else ungrounded → explicit miss, never an invented answer

---

## Verification

**Logic** — 60+ questions run through `answer()` directly via a scratch
harness (Node 22 `--experimental-strip-types`). 0 empty answers.
Five bugs found this way and fixed:

| Bug | Fix |
|---|---|
| "where did you study" returned his *location* | `education` pattern was missing `study/studied` |
| "what is he doing now" fell through to no answer | `current` pattern was missing bare `now` |
| "have you built e-commerce" scored 7, threshold was 8 | threshold lowered to 6 |
| "do you know next.js" gave a bare miss | added the unknown-technology branch |
| "is he a backend or frontend dev" returned one skill row | added `positioning` intent |

**Browser** — built site served locally and driven end to end:

- Panel background opaque `rgb(16,19,23)`, opacity 1, no bleed-through
- No horizontal overflow at **375px** (panel 343px) or 1024px
- Launcher correctly **absent on the landing view**, present after scroll
- Full question → answer → link → chip round trip confirmed

**Build** — `npx tsc --noEmit` clean; `npm run build` 5/5 pages, export 3/3.
Home route 78.7 kB / 184 kB first load.

---

## Known gaps (content, not code)

1. **Next.js is not in `lib/data.ts`** — yet this portfolio is built in it.
   Asked "do you know Next.js", the bot correctly says it isn't in his stack.
   Worth adding to `skills` if true.
2. **No education data.** Recruiters ask. Currently an honest miss.
3. `stats` claims **20+ projects**; `projects` holds 9. The bot says "9 projects
   are on the site", which is accurate but sits oddly beside the counter.

---

## Phase 2 — Cloudflare Workers AI (not started)

Free and self-limiting: **10,000 Neurons/day**, and on the Workers Free plan
exceeding it **fails with an error rather than billing**. Workers Free also
gives 100,000 requests/day. **No API key exists** — the model is reached
through a Worker binding (`[ai] binding = "AI"`), so there is nothing to leak.

Design: the retrieval layer picks the ~500 relevant tokens, the model only
phrases the answer. Roughly 10× more messages/day than sending all ~4,500
tokens of `lib/data.ts` every call, and it grounds harder.

Needs: a Cloudflare account (**check whether signup asks for a card**), a
Worker with per-IP rate limiting, a `max_tokens` cap, and CORS pinned to the
site's origin. Avoid the paid-only models (`kimi-k2.6`, `glm-5.x`,
`deepseek-v4.x`, `inkling-2-small`).

The widget already falls back to local retrieval, so an outage or a spent daily
allowance degrades the answers rather than showing a broken bot.

---

## Version log

| # | Change |
|---|---|
| 1 | Knowledge index, retrieval, answer composition, widget; 5 logic bugs fixed |
| 2 | Launcher scroll-gated — it was sitting on the hero's corner metadata; header labels stacked, they wrapped to four lines at 23rem |
| 3 | Answers rewritten in a human voice — they read as table dumps. Exposed two bugs: lowercasing a first character to splice it mid-sentence mangled proper nouns (`Bangla`→`bangla`, `RESTful`→`rESTful`), and "he's been at 3 companies since" named the first company among those that came after it |
| 4 | Replies the bot can't ground now carry email, phone and location in the message itself, plus GitHub/GitLab/LinkedIn. Exposed an accessibility bug: those replies were styled `--ink-faint`, which `globals.css` documents as failing WCAG AA for body text — now `--readable` like every other reply |
| 5 | `tel:` Call button added beside Email on every contact path, so it dials straight from a phone |
| 6 | WhatsApp button added beside Email and Call on every contact path. `wa.me` link, derived from `contact.phone` — **assumes WhatsApp is on that number**. It opens a chat the visitor types into themselves; the prefill only marks the lead as coming from the portfolio |
| 7 | Floating WhatsApp icon added above the Ask launcher, so a visitor can start a chat without opening the assistant. Scroll-gated like the launcher, and it drops out while the panel is open so the panel never has to dodge it. `wa.me` link moved to `lib/links.ts` and shared with the bot |
| 8 | Contact section brought up to match: WhatsApp row beside Email and Mobile, WhatsApp button beside Send an Email. Glyph extracted to `components/icons/WhatsAppGlyph.tsx` and shared with the floating button. (Mobile was already a `tel:` link — my earlier note that it wasn't was wrong.) |
| 9 | Launcher and WhatsApp icon now show on the landing view instead of appearing after a scroll, and sit in a row rather than a stack (a 375px hero leaves only ~111px between the tech list and the status row). They step above the hero's `#hero-corner-right` block while it would sit under them, measured against that element rather than a scroll fraction — the fraction left them sitting on "Analyzen Bangladesh" from scrollY 700-900, and tracking the block unconditionally drove them off the top of the viewport past scrollY 1500. Swept 0-2600px at 375px and 1234px: no overlap, never off-screen |
