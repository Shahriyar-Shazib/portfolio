# Phase 4 — Contact, Footer, social card, QA

**Branch:** `feat/echo-redesign` · **Status:** complete · **Not deployed**
**Date:** 2026-12-14

The redesign is now complete across all four phases. Merging to `master` is what
publishes it: the Pages workflow runs on push to `master`.

## Done

| File | Change |
|---|---|
| `components/Contact.tsx` | Hairline rows; 1.66:1 failure fixed; 133 lines of dead form removed |
| `components/Footer.tsx` | Hairline columns; `shazib.dev` monogram replaced; role wording aligned |
| `components/Hero.tsx` | Reduced-motion split fixed |
| `components/Experience.tsx` | `aria-label` on a bare span replaced |
| `app/icon.svg` | New — the site declared no icon at all |
| `tools/og-card.html`, `tools/fonts/` | Card rebuilt in this theme, self-hosted fonts |
| `public/og.png` | Regenerated, 413 KB → 94 KB |

## The contact form was a trap

The form markup was already commented out in `Contact.tsx`. Its submit handler did this:

```js
await new Promise((resolve) => setTimeout(resolve, 1500));
setStatus('success');   // "Message Sent!"
```

It waited 1.5 seconds and claimed the message was sent. It posted nowhere. Uncommenting it
— the obvious thing for anyone tidying this file later — would have shown visitors a
success screen while silently dropping every enquiry.

Removed, along with its state and handlers. `git show 5f836e9^:components/Contact.tsx` has
it if a real form is ever wired to a handler that actually posts somewhere. **There is no
contact form on the site now**; contact runs through the mailto links, as it did before.

## Three defects the QA pass found

**Reduced motion left the name split.** The hero portal settles open at a progress value of
1, and I reused that single value for every transform. But the split's end state is *apart*,
so settling the portal open also pulled the name into "SHAH RIYAR" / "SHA ZIB" permanently
for anyone with reduced motion on. Split, scale and tracking now read a separate source
pinned to the joined state. Verified by rendering with `--force-prefers-reduced-motion`.

**`aria-label` on a bare `<span>`.** The amber current-role dot carried its meaning in an
`aria-label`, which is prohibited on an element with no role and may be dropped entirely.
The dot is now `aria-hidden` with `sr-only` text beside it.

**No favicon at all.** No icon file, no `<link rel="icon">`. Browsers fell back to
`/favicon.ico` at the origin root, which 404s, and tabs showed a default glyph. Added
`app/icon.svg`; Next emits the link with the basePath applied.

## Lighthouse, production export

| | Perf | A11y | Best Practices | SEO |
|---|---|---|---|---|
| Desktop | 98 | 100 | 100 | 100 |
| Mobile | 81 | 100 | 100 | 100 |

Accessibility and best practices were 96/96 before the ARIA and favicon fixes.

## Known, not fixed: mobile LCP 5.2s

Mobile performance is 81, held down by LCP. The breakdown:

```
TTFB          451 ms
Load Delay      0 ms
Load Time       0 ms
Render Delay 4741 ms   <-- all of it
```

The LCP element is the hero wordmark. The text **is** server-rendered — it is in the HTML,
so this is not a blank-until-hydrated bug. Fonts are preloaded with `font-display: swap`.
What delays the paint is main-thread work: **968 KB of JS**, because framer-motion drives
animation in every section and Lighthouse's mobile profile throttles CPU 4×.

Desktop LCP is 1.1 s, so this is specific to throttled mobile.

Fixing it properly means cutting JS — lazy-loading below-fold sections, or replacing
framer-motion with CSS for the simple reveals. That is a real piece of work, not a tweak,
and it is not what this redesign was asked to do, so it is left for a decision rather than
rushed in at the end.

## Verified

- Build clean; contrast re-measured across **917 elements: 0 failures**
- Mobile 375px: no horizontal overflow on any section
- **Content diff against the live site: nothing lost.** Every content token present live is
  present in the new export, several at higher counts (e.g. "Web Application Developer"
  3 → 5). Everything that should be absent — raifa, Investors Voice, E-Soft, shazib.dev,
  shazib@example.com, the Microzen internal host — is absent in both.
- `violet` now appears only as `ProjectAccent` key names in `Projects.tsx`, not as colour

## Carried forward

- Mobile LCP, above
- `public/profileold.png` (2.5 MB) still exported and unreferenced — safe to delete
- `next@15.1.0` CVE-2025-66478 — still unpatched, deliberately untouched
- Stats' "20+ Projects Delivered" is the one figure on the site with nothing behind it
  (8 projects shown); the other three are backed by the page's own data

## To publish

Merge `feat/echo-redesign` into `master`. That triggers the Pages deploy; the site went
live in roughly 90 seconds last time.
