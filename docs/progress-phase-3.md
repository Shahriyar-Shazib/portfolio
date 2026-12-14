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

## Needs your decision: the GitHub figures are unverified

`GitHubActivity.tsx` states **Public Repos 20+ · Contributions (yr) 500+ · Stars Earned 50+
· Followers 30+**. These are hand-written constants. They are **not** fetched from the
GitHub API, and I could not verify them: the API rate-limited this network and reaching
github.com directly was unavailable in this session.

This matters more than a normal copy issue. The contribution graph directly beneath them
*is* live, and "View Profile" links straight to the real account, so anyone can check in
one click. If the real numbers are lower, the gap shows on your own site.

They predate this redesign and they are claims about your account, so I have not changed
them. Three options:

1. Confirm they are accurate and leave them.
2. Give me the real numbers and I will correct them.
3. Drop the four tiles and keep only the live contribution graph, which needs no claim.

A note to this effect sits in the component source above the constant.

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
