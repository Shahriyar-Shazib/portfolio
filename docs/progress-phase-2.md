# Phase 2 — About, Experience, Skills, SystemsBuilt

**Branch:** `feat/echo-redesign` · **Status:** complete, awaiting review · **Not deployed**
**Date:** 2026-12-14

## Done

| File | Change |
|---|---|
| `components/SectionHeader.tsx` | **New.** Shared ghost numeral + label + lowercase display heading, one amber accent phrase |
| `components/About.tsx` | Manifesto. Principles become a hairline index; portrait moves here as a circular plate |
| `components/Experience.tsx` | Editorial table: Period / Role+Company / Stack, hairline rows, amber dot for current |
| `components/Skills.tsx` | Numbered index; proficiency as a hairline rule; filters carry live counts |
| `components/SystemsBuilt.tsx` | Numerals and hairlines instead of icon tiles; glyph kept small and inline |
| `components/Hero.tsx` | Full name on two lines; status and employer corners; detail tier fades in on scroll |

Sections are numbered 01 About · 02 Skills · 03 Experience · 04 Projects · 05 Systems.

## Changes you asked for mid-phase

- **Full name in the hero.** `SHAHRIYAR` / `SHAZIB` on two lines, each splitting at the
  portal. Fits 375px (306px wide) with no overflow.
- **The frame was vacant.** Added a role line, a live status block (bottom-left), the
  current employer (bottom-right), and a tech tier that fades in as the portal opens.
  Corner metadata no longer fades out on scroll — only the scroll hint does.

## Defects found and fixed in review

1. **I broke my own contrast rule.** `--ink-faint` (4.04:1, fails AA) was used at 11px for
   section indices, filter counts and list numbers — all information, not decoration.
   Phase 1 defined that token as decorative-only for exactly this reason. All 7 overrides
   removed across 5 files; `.label` now resolves to `--readable` (5.77:1).
   **Re-measured: 0 failures** across hero, about, skills, experience, systems.
2. **`<h1>` accessible name was `"ShahriyarShazib"`** — block layout inserts no separator
   between the two line spans. Now carries an explicit `aria-label`.
3. **Dev server crashed with `Cannot find module './959.js'`** (you hit this). Cause: I ran
   `rm -rf .next` for a production build while `next dev` was serving from it. Process
   changed — the dev server is stopped before any production build now.

## Verified

- `npm run build` clean; export contains all 8 projects, 3 roles, 14 skill rows,
  4 principles, 10 "also worked with" tags, 3 systems entries
- Fonts self-hosted: 5 `.woff2`, **0** Google references. The build logs a failed fetch to
  `fonts.googleapis.com` — `next/font` falls back to its cache, and the output is correct.
  Worth knowing it is not a hard failure.
- Contrast: 0 failures across all five converted sections
- `aria-label="Shahriyar Shazib"` present in the export
- Mobile 375px: no horizontal overflow; hero name 306px; status/employer do not collide

## Not verified

- Reduced motion still code-only — the browser tool cannot emulate it
- No Lighthouse run yet (Phase 4)

## Carried forward

- Violet remains in `Projects`, `Stats`, `GitHubActivity`, `Contact`, `Footer`
- `Footer` still shows the `shazib.dev` monogram
- `Stats` still renders as bordered cards, directly above the About manifesto — it is the
  most visible unconverted block
- `public/profileold.png` (2.5 MB) still exported and unreferenced
- `next@15.1.0` CVE-2025-66478

## Next

Phase 3 — `Projects` (591 lines, the highest-risk file: filters, modal, a11y behaviour all
need preserving), plus `Stats` and `GitHubActivity`.
