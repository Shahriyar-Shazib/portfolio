# Phase 1 — design system, Navbar, Hero

**Branch:** `feat/echo-redesign` · **Status:** complete, awaiting review · **Not deployed**
**Date:** 2026-12-14

## Done

| File | Change |
|---|---|
| `app/globals.css` | Rewritten. ECHO tokens; shadcn HSL vars remapped, not removed; `.label` / `.display` / `.hairline-*` / `.ghost-num` primitives added |
| `tailwind.config.ts` | Syne/Sora families, `tracking-display`, `tracking-label`, `ease-echo`, ECHO colours as utilities |
| `app/layout.tsx` | Inter → Syne + Sora via `next/font`; Google preconnects removed |
| `components/Navbar.tsx` | Wide-tracked caps, hairline rule, amber active underline, full-screen mobile sheet with Escape + scroll lock |
| `components/Hero.tsx` | Portal hero on a 200vh scroll track; rotating role; all prior content kept |
| `app/page.tsx` | `overflow-x-hidden` → `overflow-x-clip` |
| `public/hero-portrait.webp` | New, 1000×1695, 101 KB |

## Decisions made during the phase

**The hero portrait was dropped** (plan §3.5 risk, confirmed). `profile.png` is a tight
headshot; in the portal column the face fills the frame at any crop, and the wordmark
landed across his eyes. The ground is now texture — grid plus amber key light and teal
counter-light. The portrait version is the preceding commit, so restoring it is a single
revert. **This is the main thing to review.**

**Two greys, not one.** ECHO's `--muted` #6C7378 measures 4.04:1 on the ground and fails
WCAG AA for body text. Kept as `--ink-faint` for large/decorative type; `--readable`
#858D92 (5.77:1) added for body copy.

**Old class names kept alive.** `.glow`, `.orb`, `.glass` etc. are neutralised rather than
deleted so the ~169 hardcoded colour call sites in unconverted sections restyle instead of
breaking. They get removed section by section in later phases.

## Bugs found and fixed

1. **`overflow-x-hidden` on `<main>` broke `position: sticky`** everywhere — it makes the
   element a scroll container. The portal could not work until this changed to
   `overflow-x-clip`.
2. **`profile.png` is 325×552** and was being upscaled to full width across the site.
   `profileold.png` (1208×2048) was the real source, sitting unused. The hero image is now
   derived from it.
3. **Rotating role clipped its own text** — the animated span sat 10px above its
   `overflow-hidden` wrapper. Rebuilt to reserve the line box and animate inside it.
4. **Navbar was unreadable** over the light part of the hero at rest; it now carries its
   own gradient before the scrolled state kicks in.

## Verified

- `npm run build` clean; 178 kB first load
- Content intact in the export: all 8 projects, Saffron, Geeksntechnology, email, phone — 1 occurrence each
- Fonts self-hosted: **0** references to `fonts.googleapis.com` / `gstatic`, 5 `.woff2` emitted
- Contrast on the ground: ink 15.82:1 · ink-sec 7.79:1 · readable 5.77:1 · amber 7.92:1 · both buttons 15.9:1 — **no failures**
- `ink-faint` 4.04:1 confirmed failing, hence decorative-only
- Mobile 375px: no horizontal overflow (scrollWidth 375 = clientWidth), wordmark 258px
- Sticky measured correct: `stageTop` 0, stage height = viewport, clip fully open at progress 1

## Not verified

- **Reduced motion is code-verified only.** The `useReducedMotion` path renders the portal
  open with no scroll-linked movement, but the browser tool cannot emulate
  `prefers-reduced-motion`, so it has not been seen rendered.
- No Lighthouse run yet — scheduled for Phase 4.

## Carried forward

- Violet remains in `Footer`, `GitHubActivity`, `About`, `Skills`, `Experience`, `Projects`,
  `Stats`, `SystemsBuilt` — Phases 2–4
- `Footer` still shows the `shazib.dev` monogram
- `public/profileold.png` (2.5 MB) is still exported and unreferenced — safe to delete
- `next@15.1.0` CVE-2025-66478 still unpatched (out of scope)

## Next

Phase 2 — About as manifesto, Experience as the editorial table, Skills/SystemsBuilt as a
numbered index.
