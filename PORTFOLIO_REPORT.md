# Portfolio report

Last update: 2026-12-23.

## Design
One continuous dark page (`#0c0c0e`) with white text, so it reads as a single product. Sections are told apart by a large title, a rule and space, never by a change of background. The menu stays in view from 600 px up and marks the current section.

Colour is a detail: one 4 px rule per project (green Dollar Tracker, violet dividimos?, wine Rincones) in the opening index, above each project, on /links and in the share images. Never as a background. No gradients, shadows or cards.

One typeface, Archivo (Omnibus-Type, SIL Open Font License, copy in `assets/fonts`). Weight and width carry the hierarchy.

Each project has its own composition, set by `screens` in `src/content.mjs`: a browser with a phone, or two phones showing input and result. Below 600 px one phone stands alone.

Motion is CSS only: a page transition and a small rise of the phones on scroll. It never hides content and respects reduced motion.

## Copy rules
Sober and impersonal. No long dashes. "Benjamin" without accent. In the footer "200ok.dev" links to its Instagram; it is never presented as a web domain. No invented figures. `npm run validate` checks the dash, name and link rules. Project headlines describe what the screenshots show: change both together.

## Screenshots
Real apps, taken in a browser. dividimos? uses made-up people and amounts. Rincones is the public app with its API answers replaced in the browser by made-up wines: no account and no database involved.

## Pending
1. Not checked: Safari, Firefox, a real phone and a screen reader.
2. After deploying, confirm that Vercel Analytics still records visits under the content security policy.
3. `assets/Resume_*.pdf`: old, unlinked, still public.
4. `assets/Profile*`: not used by any page.
5. Playa y Sol's quote builder is left out of the projects for now.
