---
name: verify
description: Check a change to the AMOX website by building it and opening the real pages on a phone-sized and a computer-sized screen. Use before finishing any change to what the site shows or does, but not for docs alone.
---

Run everything from the repository root. If `node_modules` is missing, run `npm ci` first.

1. Run `npm run build`. It checks the types too, and must pass.
2. Run `node .claude/skills/verify/check.cjs /page-you-changed`. Leave the page out to check all main pages (about a minute). It lists crashes, failed requests, broken images and pages wider than the screen.
3. Open the screenshots it names and look at them. They show the top of the page only, so for anything lower down, scroll there with Playwright and take another.
4. For changes to events, registration or `/admin`, run `npm run dev` and go through it for real: add an event, register, register again with the same e-mail (must be refused), fill the event, export the CSV, delete. Local data stays in `./.data` and the local password is `admin`. First make sure `.env.local` has no `BLOB_*` values, because those point at real registrations.
5. Try to break the change: long names, empty fields, a double click, the back button.
6. Say what you ran and what it showed. If something failed, give the error.
