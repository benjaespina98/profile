# Portfolio report

Last update: 2026-12-23.

## Design
A personal, professional page: name and role, then Projects, Experience, Education, Skills and an invitation to write. One continuous dark page (`#0b0e14`, close to the navy of the BE icon) with thin rules. The screenshots bring the only colour. The menu stays in view from 600 px up and marks the current section.

/links works as the link hub: portfolio, projects, contact and résumés, with the same rows as the contact section. Instagram is always @200ok.dev.

One typeface, Archivo (Omnibus-Type, SIL Open Font License, copy in `assets/fonts`). Weight and width carry the hierarchy.

Every project uses the same layout (text, desktop screen, phone screen) and comes from `src/projects.mjs`. See "Adding a project" in the README.

Motion is limited to a page transition and hover feedback, and respects reduced motion.

## Copy rules
Sober, professional and brief. First person only in the introduction and the contact invitation. Facts come only from the résumés in `cv/` and the project repositories. No long dashes. "Benjamin" without accent. In the footer "200ok.dev" links to its Instagram; it is never presented as a web domain. No invented figures. `npm run validate` checks the dash, name and link rules. 
## Screenshots
Real apps, taken in a browser. dividimos? uses made-up people and amounts. Rincones is the public app with its API answers replaced in the browser by made-up wines: no account and no database involved.

## Pending
1. Not checked: Safari, Firefox, a real phone and a screen reader.
2. After deploying, confirm that Vercel Analytics still records visits under the content security policy.
3. `assets/Resume_*.pdf`: old, unlinked, still public.
4. `assets/Profile*`: not used by any page.
5. Playa y Sol's quote builder is left out of the projects for now.
