# Security principles

**What we protect, most important first**
1. Event registrations: name, phone, e-mail
2. The admin password
3. Who can change events

**Rules**
- **Registrations are only returned to an admin.** Public endpoints may give a count, never names or contact details.
- **Every admin action checks the password on the server** (`isAdmin` in `api/_lib/core.js`).
- **Check all input on the server**, even when the form already checks it.
- **Ask for as little as possible.** A new field needs a reason, and an update to the privacy page.
- **Keep our promise:** the privacy page says registrations are deleted within 30 days after an event.
- **No tracking cookies and no new outside services** without a decision by the board. The Content-Security-Policy stays strict.
- **Secrets live in Vercel's environment variables**, never in code.
- **This repository is public.** Never commit registrations or exports, and report a weakness privately to the association.

**What we do not worry about:** events and guides are public. One shared admin password and simple spam protection are accepted choices for a small volunteer association.
