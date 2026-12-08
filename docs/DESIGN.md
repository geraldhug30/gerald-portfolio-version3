# Design & build plan

## Brief
A professional portfolio for Gerald Hero C. Hug, a customer service representative
and former quality control analyst in Angeles City. Audience: recruiters and hiring
managers in BPO / customer experience. Primary job: present his experience credibly and
make it easy to get in touch.

## Visual direction
- **Motif: the call floor.** Work history is a "call log" (monospace periods, CSR/QC/TL
  queue tags), the hero card is an "on shift" status ticket.
- **Headline:** "Calm on the line. Sharp on the details." pairs his two strengths,
  customer support and quality control.
- **Palette** from the portrait: charcoal slate (suit), navy (tie), pale paper base,
  one warm amber accent used sparingly. Light and dark themes follow the OS.
- **Type:** Bricolage Grotesque (display and body) + IBM Plex Mono (labels, dates).
- **Motion:** Framer Motion fade-up on scroll, Tailwind hover transitions, smooth
  scrolling, all disabled for `prefers-reduced-motion`.
- All images, buttons and cards are rounded.

## Content decisions
- All content comes from the résumé. Typos were fixed and bullets tightened; the
  summary was rewritten in first person. Gerald should review `src/content/profile.ts`.
- The street address is **not** published; only the city. Phone and email are shown
  on the contact page.

## Plan (as executed)
1. Tooling: Next.js 14 App Router, TypeScript strict, Tailwind 3 + daisyUI 4, ESLint
   with security rules (`react/no-danger`, `no-eval`, …), Vitest.
2. Tests first for `sanitizeText` and `contactSchema` (tests/), then implementation.
3. Data: Mongoose `Message` model with indexes; cached connection; `sanitizeFilter`.
4. Contact: server action → honeypot → rate limit → sanitize + validate → save.
5. Auth: env-based admin, bcrypt hash, signed httpOnly JWT cookie, middleware guard,
   re-check inside every server action, login rate limit.
6. Dashboard: stats, status filters, mark read/new/archived, delete, reply by email.
7. Pages: Home, About, Contact, Login, Dashboard, 404; security headers + CSP.
8. Docs, .gitignore, zip packaging script.
