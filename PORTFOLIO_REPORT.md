# Portfolio report

Last update: 2026-12-23.

## Design
A person's page, not a product's: it opens with who Benjamin is and what they do, then About, Projects, Experience, Education and Contact. Moderate type sizes and more text than decoration.

One continuous dark page (`#0c0c0e`), neutral, with thin grey rules. The screenshots bring the only colour. Every section uses the same grid: title on the left, content on the right. The menu stays in view from 600 px up and marks the current section.

One typeface, Archivo (Omnibus-Type, SIL Open Font License, copy in `assets/fonts`). Weight and width carry the hierarchy.

Each project shows its real screens, set by `screens` in `src/content.mjs`: a browser with a phone, or two phones showing input and result. Below 600 px one phone stands alone.

Motion is CSS only: a page transition and a small rise of the phones on scroll. It never hides content and respects reduced motion.

## Copy rules
First person, sober and professional. Facts come only from the résumés in `cv/` and the project repositories. No long dashes. "Benjamin" without accent. In the footer "200ok.dev" links to its Instagram; it is never presented as a web domain. No invented figures. `npm run validate` checks the dash, name and link rules. 
## Screenshots
Real apps, taken in a browser. dividimos? uses made-up people and amounts. Rincones is the public app with its API answers replaced in the browser by made-up wines: no account and no database involved.

## Pending
1. Not checked: Safari, Firefox, a real phone and a screen reader.
2. After deploying, confirm that Vercel Analytics still records visits under the content security policy.
3. `assets/Resume_*.pdf`: old, unlinked, still public.
4. `assets/Profile*`: not used by any page.
5. Playa y Sol's quote builder is left out of the projects for now.
