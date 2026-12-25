# AMOX website (Association of Mongolian Students in Austria)

React 19, Vite and TypeScript with plain CSS, hosted on Vercel. Events and registrations are JSON files in Vercel Blob.

Read the one that fits before you change something:
- `docs/PRODUCT.md`: who the site is for and what matters
- `docs/DESIGN.md`: colours, type, layout
- `docs/SECURITY.md`: registrations, admin access
- `EVENTS_SETUP.md`: how events and registration are set up

## Commands
- `npm run dev`: http://localhost:5173, with the API; data goes to `./.data`
- `npm run build`: type check and build

Before you finish a change, use the `verify` skill, then run `/code-review low` on the diff.

## Things that are easy to get wrong
- **The site is `src/`, `api/` and `public/`.** `app.js`, `styles.css` and `legacy_static_html/` are the old version. Do not edit them.
- **Content is in `src/data/`**, not in the pages.
- **New outside services are blocked** by the Content-Security-Policy in `vercel.json`. It only applies on Vercel, so something can work locally and fail live.
- **Changing `ADMIN_PASSWORD` hides existing registrations**, because their storage path is made from it.
- **Pushing to `main` changes the live site.** Work on a branch and open a pull request.
