# Portfolio redesign — ECHO design language

**Status:** awaiting approval. Nothing implemented.
**Source design:** ECHO | Portal Experience (Superdesign draft `3369132b`)
**Target:** `shahriyar-shazib.github.io/portfolio`
**Written:** 2026-12-14

---

## 1. What I understand you're asking for

Re-skin the portfolio in the ECHO visual language — editorial/brutalist, near-black
and bone, oversized display type, the animated "portal" hero — while **keeping every
piece of current content and data**: the 8 projects, the CV-accurate experience
timeline, skills, contact details, CV link.

### Assumptions I'm making

| # | Assumption | If wrong |
|---|---|---|
| A1 | Content is frozen. This is styling and layout only — no new copy, no new projects. | Say so; copy changes are cheap to fold in now, expensive later. |
| A2 | The violet identity is being retired, including the `shazib.dev` logo mark. | Big one. Flagged in §3. |
| A3 | ECHO is a *reference*, not a pixel spec. Your content is a portfolio, not a record label; sections map by intent. | Say if you want it closer or looser. |
| A4 | Still GitHub Pages, still static export, still free. | — |
| A5 | English only, dark only (no light mode). Matches the current site. | — |

---

## 2. Can it still be hosted on GitHub? — Yes

Nothing in ECHO needs a server:

- **Fonts** (Syne, Sora) come from Google Fonts via `next/font`, which *self-hosts*
  them at build time — they end up as static files in `_next/static`, so there isn't
  even a runtime request to Google.
- **The portal animation** is CSS transforms driven by a scroll position. Client-side JS.
- **Images** are your own files in `public/`, already working.
- No API routes, no database, no server rendering.

`output: 'export'` keeps working unchanged. Same workflow, same URL, same cost (zero).

The one real constraint is **payload**: two font families instead of two, plus the hero
image. Budget and mitigation in §6.

---

## 3. Conflicts and open questions

### 3.1 This retires your current brand — confirm
ECHO's palette is bone-on-near-black with amber/teal accents. Your violet
(`263 70% 65%`) disappears, as does the `shazib.dev` monogram in the navbar.

**Why it matters beyond taste:** ECHO reads as a *design studio*. For agencies,
product teams and startups that's an upgrade — it signals craft. For a corporate HR
screener skimming 40 portfolios, a conventional dev portfolio is easier to categorise.
You're a Laravel/React developer, not a designer, so this is a deliberate bet on the
former audience.

**I think the bet is worth taking** — your current site looks like a template, and
templates don't get remembered. But it's your career, so say the word if you'd rather
keep violet and take only the layout ideas.

### 3.2 "Animated" social card is not possible
LinkedIn, X, Slack and iMessage all render OG images as **static** bitmaps. A GIF or
video will not animate — most show frame one, some fail entirely. The card gets
redesigned in the new theme (§5, Phase 4); the animation lives on the site.

### 3.3 Contrast: ECHO's muted grey fails WCAG at body size
`--muted: #6C7378` on `--ground: #0A0C0E` measures about **4.0:1**. WCAG AA needs
**4.5:1** for normal text. ECHO uses it for tiny uppercase labels, which is exactly
where it's worst.

**I will not ship that.** Plan: keep `#6C7378` for large/decorative text only, and add
`--muted-readable: #858D92` (~5.2:1) for anything at body size. Your site is a hiring
asset; failing contrast on your own contact details is a real cost, and nobody will
see the 2-point hue difference.

### 3.4 Which word splits in the hero?
ECHO splits `EC | HO`. Options for you: `SHA | ZIB` (6 letters, splits evenly —
my pick), `SHAH | RIYAR`, or `SHAHRIYAR` over `SHAZIB` on two lines. I'll use
`SHA | ZIB` unless told otherwise.

### 3.5 The hero portrait may not survive the treatment
ECHO's hero image is a high-contrast studio photograph that reads at 14vw behind
giant type. Your `profile.png` is a lit corporate headshot on a plain background —
it may look flat under a duotone at that scale. **I'll build Phase 1 with it and show
you.** If it doesn't hold up, options are a duotone/grain treatment, a crop, or
dropping the photo for a typographic hero.

### 3.6 Projects on a light section?
ECHO alternates near-black with bone-white sections. Visually it's the strongest move
in the design. But your project cards carry **screenshots of dark UIs** — on a bone
background they'd read as holes. Recommendation: keep Projects dark, use the bone
section for Experience or Contact where it's pure type. Decide at Phase 2.

---

## 4. Options

| | Scope | Effort | Result |
|---|---|---|---|
| **A. Tokens only** | Swap palette + fonts, keep every layout | ~1 phase | Looks like a recolour. The violet template becomes a bone template. **Not recommended** — you'd pay for a change nobody notices. |
| **B. Tokens + hero** | New design system, rebuild Hero, restyle the rest in place | ~2 phases | ~70% of the impact. Hero is genuinely striking, but scrolling past it returns you to the old card-grid rhythm. The seam shows. |
| **C. Full port** ✅ | New design system + every section rebuilt to ECHO's structural patterns | 4 phases | Coherent top to bottom. The Experience table and numbered index are the parts that make it read as designed rather than skinned. |

**Recommendation: C, phased, with a review gate after each phase.**

The reason B is tempting but wrong: ECHO's identity isn't the colours, it's the
*structure* — hairline rules, ghost numerals, the data table, generous negative space.
Keep the card grid and you've bought a palette. The honest tradeoff is that C touches
11 components including the 591-line `Projects.tsx` I just rewrote; that's where the
regression risk sits, which is why it gets its own phase and its own review.

---

## 5. Execution plan

Current state: 11 components, 2,709 lines, framer-motion in 10 of them,
**169 hardcoded colour classes** past the CSS variables (65 in `Projects.tsx` alone).
So this is not a variable swap — the hardcoded values are the actual work.

Branch: `feat/echo-redesign` off `master`. Nothing deploys until you merge.

### Phase 1 — Design system + Navbar + Hero
- `app/globals.css`: replace the shadcn HSL set with ECHO tokens
  (`--ground #0A0C0E`, `--ground-sec #101317`, `--ink #EDE7DC`, `--ink-sec #9EA5A8`,
  `--muted #6C7378`, `--muted-readable #858D92`, `--hairline rgba(237,231,220,.13)`,
  `--amber #E8913C`, `--teal #2E6B72`)
- `tailwind.config.js`: map those; add `label` utility (uppercase, `0.15em`),
  display tracking `-0.03em`, ECHO's easing `cubic-bezier(.2,.8,.2,1)`
- `app/layout.tsx`: Inter/JetBrains → **Syne** (display) + **Sora** (body)
- `Navbar.tsx`: hairline rule, wide-tracked caps, pill CTA
- `Hero.tsx`: the portal — `SHA | ZIB` splitting over the portrait, panels sliding
  out ±105%, image settling 1.15→1.0, duotone to 0.4, corner metadata
  (`EST. 2021`, `DHAKA, BANGLADESH`, `CURRENTLY / ANALYZEN`)

Built with framer-motion `useScroll`/`useTransform` rather than ECHO's raw scroll
listener — already a dependency, and it gives `useReducedMotion` for free.

**→ Review gate. This is where you judge the direction, and the portrait question (§3.5).**

### Phase 2 — Narrative sections
- `About.tsx` → manifesto: large statement, one amber-accented phrase, ghost `01`
- `Experience.tsx` → **editorial table** (`YEARS / ROLE / COMPANY / STACK`).
  The single best mapping in this design; your 3 CV-accurate roles suit it exactly.
- `Skills.tsx` + `SystemsBuilt.tsx` → numbered index (`01.` `02.`) with hairlines

### Phase 3 — Projects + supporting
- `Projects.tsx` (591 lines, highest risk): cards → editorial list/grid with ghost
  numerals and hairlines. **Preserve:** the 8 projects, filters with live counts,
  the accessible modal (Escape, scroll lock, `aria-modal`), stretched-link pattern,
  monogram fallback for the two projects without screenshots, prototype disclaimers.
- `Stats.tsx`, `GitHubActivity.tsx`: restyle to hairline/label system

### Phase 4 — Close-out
- `Contact.tsx` + `Footer.tsx` ("stay in resonance" register, your real socials)
- **Regenerate `public/og.png`** in the new theme via `tools/og-card.html`
- Full QA: contrast audit, reduced-motion pass, mobile (375px), Lighthouse,
  and a check that no content was lost against the live site

A `docs/progress-phase-N.md` lands after each phase.

---

## 6. Risks

| Risk | Mitigation |
|---|---|
| Content loss across 11 rewritten components | Diff the rendered text of the new build against the live site; the 8 projects and 3 roles are asserted explicitly |
| `Projects.tsx` a11y regressions | Its own phase; re-run the modal/filter checks from last session |
| Payload: 2 font families + hero image | `next/font` self-hosts and subsets; hero image to WebP; budget ≤250 KB added |
| Scroll animation jank on mobile | Transform/opacity only (compositor-friendly); simplified mobile hero; `useReducedMotion` honoured |
| Contrast failures | §3.3 — `--muted-readable` for body text, audited in Phase 4 |
| `next@15.1.0` CVE-2025-66478 still unpatched | Pre-existing, out of scope, separate branch — still recommended |

---

## 7. What I need from you

1. **Go / no-go on retiring the violet identity** (§3.1)
2. **Hero wordmark split** — `SHA | ZIB` unless you say otherwise (§3.4)
3. Anything in the current site you consider untouchable

Then I start Phase 1 and stop at the gate.
