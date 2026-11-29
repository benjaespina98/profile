# Portfolio report

Last update: 2026-11-29.

## Design
Light, near-neutral palette; the screenshots bring the colour. Source Serif 4 for headings, Inter for text. Type-only hero, one large image per project, photo in About. One soft fade, disabled under `prefers-reduced-motion`.

## Copy rules
Short sentences. First person only in About and experience. No long dashes. "Benjamin" without accent. "200ok.dev" is plain text, never a link. No invented figures. `npm run validate` checks the last three.

## Screenshots still needed
Use made-up data only: no real clients, internal prices or credentials. Size 1200 x 630 (or larger with the same ratio), exported as WebP at 1200 and 600 px wide.

1. **Playa y Sol:** a quote on desktop, with a made-up client and made-up prices. Files `assets/playaysol-1200.webp` and `assets/playaysol-600.webp`.
2. **Rincones:** "My cellar" with made-up bottles (or a bottle entry filled from a label). Replace `assets/rincones-1200.webp` and `assets/rincones-600.webp`.

For Playa y Sol, also set `image: 'playaysol'` in `PROJECTS`, add `alt` under `projects.playaysol` in both languages and run `npm run pages`. For Rincones, update its two `alt` texts.

## Pending
1. Résumés: only the PDFs are in the repository. They still show "Benjamín" and the Claude Code sentence.
2. `assets/Resume_*.pdf`: old, unlinked, still public.
3. Check the redirects on a Vercel preview.
4. NutriPlan: demo and repository links once public.
