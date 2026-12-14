# Phase 3 — Projects, Stats, GitHub Activity

**Branch:** `feat/echo-redesign` · **Status:** complete, awaiting review · **Not deployed**
**Date:** 2026-12-14

## Done

| File | Change |
|---|---|
| `components/Projects.tsx` | Editorial two-column grid; six-colour accents collapsed to two tones; focus trap and focus restore added |
| `components/Stats.tsx` | Hairline rows with display numerals, no cards |
| `components/GitHubActivity.tsx` | Hairline rows; chart recoloured amber and un-inverted |

Sections now number 01 About · 02 Skills · 03 Experience · 04 Projects · 05 Systems ·
06 Open Source. Contact becomes 07 in Phase 4.

## The contribution graph was reading inverted

ghchart renders days with no contributions as near-white. On this dark ground that put the
*empty* days at full brightness and the active ones in shade — the graph read backwards,
as a white slab fighting the rest of the page. The previous code layered a
`hue-rotate(20deg)` on top of a violet request, which did not address it.

It now requests the amber directly and inverts the image, which puts the dark back behind
the data and brings the active days forward. The month and weekday labels are dark-on-white
at source, so the same inversion lands them light-on-dark; checked at zoom, they stay
legible.

## Resolved: the unverified GitHub figures are gone

`GitHubActivity.tsx` claimed **Public Repos 20+ · Contributions (yr) 500+ · Stars Earned
50+ · Followers 30+**. All four were hand-written constants, fetched from nothing. They sat
directly above a live contribution graph and a link to the real profile, so any visitor
could check them in one click.

Shahriyar chose to drop the tiles. The section now carries the header and the live graph
alone, captioned "Pulled live from GitHub · last 12 months". Verified in the build: `500+`,
`50+` and `30+` appear 0 times. The single remaining `20+` is the Stats section's "Projects
Delivered", which is untouched — see below.

## The Stats numbers, checked against the site's own data

The four figures in `Stats.tsx` are also hand-written, so I checked each against what the
page itself contains:

| Claim | Backing | Verdict |
|---|---|---|
| 4+ Years Experience | Oct 2021 → present = 5y 2m | backed, and conservative |
| 3 Team Collaborations | exactly 3 roles in `experiences` | backed |
| 15+ Technologies | 14 skills + 10 "also worked with" = 24 named | backed |
| 20+ Projects Delivered | 8 projects shown | **not backed by anything on the page** |

The first three stand. "20+ Projects Delivered" is plausible for five years of agency work —
most client projects never reach a portfolio — but nothing on the site supports it, and
unlike the GitHub figures there is no live source beside it to contradict it. Left as-is;
worth a decision at some point.

## Preserved in Projects, and re-tested rather than assumed

- 8 projects, all present in the export
- Filters with live counts: All 8 · Enterprise 3 · Full Stack 1 · Web App 4 (3+1+4=8)
- Filtering verified: Enterprise → Microzen, SSPPOS, Central Recruitment; Web App → 4; All → 8
- Stretched-link card; Visit/GitHub stay clickable above it
- Monogram fallback for the project with no screenshot (7 images across 8 cards)
- Prototype disclaimer
- **Microzen still has no live link**, and its internal module host appears nowhere in the
  export, as before

## Dialog improvements

| | Before | Now |
|---|---|---|
| Tab | escaped into the page behind | trapped inside the dialog, wraps both directions |
| Close | focus dropped to the document root | returns to the card that opened it |

Verified on NewsPulse (2 focusable: Close, Visit Live Site) and on Microzen (1 focusable:
Close — the trap correctly wraps to itself). Escape closes, `body` overflow is restored,
and `role="dialog"`, `aria-modal` and an `aria-labelledby` that resolves to a real element
are all intact.

## Verified

- `npm run build` clean
- 0 broken images
- Contrast across the whole page: **2 failures, both in Contact** (Phase 4). One is my
  checker misreading a `background-clip:text` heading; the other, emerald
  `rgba(110,231,183,.8)` at **1.66:1**, is a real pre-existing failure.
- Mobile 375px: no horizontal overflow, single column, all 8 cards
- `violet` remains only in `Contact.tsx` (11 hits) and `Footer.tsx` (4). The two hits in
  `Projects.tsx` are `ProjectAccent` key names from the data type, not colour classes.

## Not verified

- Reduced motion is still code-only; the browser tool cannot emulate the media query
- No Lighthouse run yet (Phase 4)

## Carried forward

- `Contact.tsx`, `Footer.tsx` — Phase 4, including that 1.66:1 failure
- `Footer` still shows the `shazib.dev` monogram
- `public/profileold.png` (2.5 MB) still exported and unreferenced
- `next@15.1.0` CVE-2025-66478

## Next

Phase 4 — Contact and Footer, regenerate `public/og.png` in the ECHO theme, then full QA:
Lighthouse, reduced motion, and a content diff against the live site.
