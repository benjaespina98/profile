# Portfolio report

Last update: 2026-12-29.

## Design
Light, quiet palette with one tinted band per project. Source Serif 4 for headings, Inter for text. Hero with the name as the title, a tagline and a one-line description that match the 200 OK Instagram bio. Dark footer with the 200ok.dev logo. DollarTracker goes first with a wider layout and its own domain (`featured` and `domain` in `src/content.mjs`). Each project shows a browser frame (16:10) and a phone frame (390 x 844) with real screenshots of the public apps; below 600 px only the phone. No photo and no animations.

## Positioning
The page presents Benjamin Espina. 200 OK (signature 200ok.dev) is the studio and appears only as the signature in the footer. No "we", no invented team, clients or results.

## Copy rules
Sober and impersonal. No long dashes. "Benjamin" without accent. Each project text is one short, descriptive sentence and only names what is live: DollarTracker's markets, gold and crypto sections are switched off. "200ok.dev" and its logo link to Instagram; it is never presented as a web domain. No invented figures. `npm run validate` checks the dash, name and link rules.

## Screenshots
`assets/{id}-600.webp`, `{id}-1280.webp` (desktop) and `{id}-phone.webp`; the featured project adds `{id}-1920.webp`. DollarTracker: taken from production on 2026-12-29. dividimos? shows made-up people and amounts. Rincones shows the sommelier and the recommendations.

## Pending
1. Résumés: `cv/` holds the current Full Stack PDFs, without photo. They still say `dollartracker.vercel.app` and "mercados": update them from their source.
2. `assets/Resume_*.pdf`: old, unlinked, still public.
3. `assets/Profile*`: no longer used by the home page or /links.
4. Playa y Sol's quote builder is left out of the projects for now.
5. Check the redirects on a Vercel preview.
