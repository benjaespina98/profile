# Portfolio report

Last update: 2026-12-29.

## Design
One continuous near-white background with petrol blue details. Source Serif 4 for headings, Inter for text. The name spans the column, followed by a tagline and a one-line description that match the 200 OK Instagram bio. The three projects share one layout: text row, then a desktop frame (8:5) and a phone frame of equal height; below 600 px only the phone, with the main screen. DollarTracker goes first and links to its own domain. The 200ok.dev logo is a CSS watermark in each project and in the footer, always on free space. No photo and no animations.

## Positioning
The page presents Benjamin Espina. 200 OK (signature 200ok.dev) is the studio and appears only as the signature in the footer. No "we", no invented team, clients or results.

## Copy rules
Sober and impersonal. No long dashes. "Benjamin" without accent. Each project text is one short, descriptive sentence and only names what is live: DollarTracker's markets, gold and crypto sections are switched off. "200ok.dev" and its logo link to Instagram; it is never presented as a web domain. No invented figures. `npm run validate` checks the dash, name and link rules.

## Screenshots
`assets/shots/{id}-desktop`, `{id}-phone` (main screen) and `{id}-detail` (second screen), in AVIF and WebP, exported from 3x captures. DollarTracker and dividimos?: production, 2026-12-29, with made-up people and amounts. Rincones: branch `claude/sommelier-stock-y-busqueda-206e21`, not in production yet, with made-up wines and sample texts. Publish these after that version.

## Pending
1. Résumés: `cv/` holds the current Full Stack PDFs, without photo. They still say `dollartracker.vercel.app` and "mercados": update them from their source.
2. `assets/Resume_*.pdf`: old, unlinked, still public.
3. `assets/Profile*`: no longer used by the home page or /links.
4. Playa y Sol's quote builder is left out of the projects for now.
5. Check the redirects on a Vercel preview.
