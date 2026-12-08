# Gerald Hug · Portfolio

Professional portfolio for **Gerald Hero C. Hug** with Home, About and Contact pages, a
MongoDB-backed contact form, and a password-protected dashboard to read messages.

**Stack:** Next.js 14 (App Router) · TypeScript · Tailwind CSS 3 + daisyUI 4 ·
Framer Motion · MongoDB + Mongoose · zod · jose · bcryptjs · Vitest · ESLint

---

## Quick start

```bash
npm install
cp .env.example .env.local     # Windows: copy .env.example .env.local
npm run hash-password          # paste the printed line into .env.local
npm run dev                    # http://localhost:3000
```

Fill in `.env.local`:

| Variable | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string with database name (free tier on MongoDB Atlas works) |
| `ADMIN_USERNAME` | Dashboard username |
| `ADMIN_PASSWORD_HASH` | From `npm run hash-password`. **Every `$` must be written `\$`** (the script does this) |
| `AUTH_SECRET` | 32+ random characters: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"` |
| `IP_HASH_SALT` | Another random string |

Then visit `/login` (also linked as "Admin" in the footer) to open the dashboard.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` / `build` / `start` | Develop, build, run production server |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript + security rules) |
| `npm run typecheck` | TypeScript, no emit |
| `npm test` | Vitest unit tests for sanitizing and validation |
| `npm run hash-password` | Create the admin password hash |
| `npm run db:indexes` / `db:indexes:apply` | Dry-run / apply MongoDB indexes (see docs/MIGRATIONS.md) |
| `npm run package` | Zip the source (no node_modules, .next, or .env files) |

## Packaging as a .zip

```bash
npm run package                      # macOS / Linux / Git Bash → ../gerald-hug-portfolio-YYYYMMDD-HHMM.zip
git archive --format=zip -o ../gerald-hug-portfolio.zip HEAD   # any OS, once committed to git
```

## Folder structure

```
├── docs/                 DESIGN.md (design + plan), MIGRATIONS.md (indexes & migrations)
├── public/images/        Portrait
├── scripts/              hash-password, sync-indexes, package-zip
├── src/
│   ├── actions/          Server actions: contact, auth (login/logout), messages (dashboard)
│   ├── app/              Routes: / , /about, /contact, /login, /dashboard, 404, robots
│   ├── components/       Navbar, Footer, Reveal (animation), CallLog, forms, buttons
│   ├── content/          profile.ts: all résumé content in one place
│   ├── lib/              db, auth (JWT), session, sanitize, validation, limits, rate limit, request
│   ├── models/           Message.ts (Mongoose schema + indexes)
│   └── middleware.ts     Protects /dashboard
├── tests/                Vitest unit tests
├── .env.example  .eslintrc.json  .gitignore  next.config.mjs  tailwind.config.ts
```

## Security overview

| Threat | Protection | Where |
| --- | --- | --- |
| Stored XSS | Strip all markup + control chars; NFKC normalization | `lib/sanitize.ts` |
| | React escaping; `dangerouslySetInnerHTML` banned by ESLint | `.eslintrc.json` |
| | Content-Security-Policy and security headers | `next.config.mjs` |
| Bad input | zod schema (types, lengths, email format) + Mongoose limits | `lib/validation.ts`, `models/Message.ts` |
| NoSQL injection | Non-strings rejected; `sanitizeFilter`; ObjectId checks | `lib/db.ts`, `actions/messages.ts` |
| Spam / abuse | Honeypot field, rate limits, 100 kb body cap | `actions/contact.ts`, `next.config.mjs` |
| Brute-force login | 5 tries / 15 min per IP; bcrypt; constant-time compare | `actions/auth.ts` |
| Session theft / CSRF | Signed JWT in httpOnly, Secure, SameSite=Strict cookie; Next's server-action origin check | `lib/auth.ts` |
| Unauthorized access | Middleware + `requireAdmin()` in every page and action | `middleware.ts`, `lib/session.ts` |
| Privacy | IPs stored only as salted hashes; street address not published | `lib/request.ts` |

**Notes:** the rate limiter is in-memory (per server instance). On serverless hosting,
use a shared store such as Upstash Redis if spam becomes an issue. Always deploy with HTTPS.

## Deploying (Vercel)

1. Push to GitHub and import the repo in Vercel.
2. Add the five environment variables (in the Vercel UI, enter `ADMIN_PASSWORD_HASH`
   **without** the `\` escapes, as a plain `$2a$12$…` value).
3. In MongoDB Atlas → Network Access, allow Vercel's IPs (or `0.0.0.0/0` with a strong password).
4. Run `npm run db:indexes:apply` once against the production database.

## Editing content

All text lives in `src/content/profile.ts`. Replace `public/images/gerald-hug.jpg` to change the photo.
