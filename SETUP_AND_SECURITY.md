# Setup & Security Guide

This is the one document to read fully before this system touches real
customers, real orders, or real payments. It covers exactly where every
secret goes, and the steps to take before a public launch.

---

## 1. The three `.env` files, and what belongs in each

| File | Who reads it | Can it contain secrets? |
|---|---|---|
| `frontend-admin/.env` | The browser (bundled into the JS) | **No.** Anything here is publicly visible in "View Source". |
| `frontend-customer/.env` | The browser (bundled into the JS) | **No.** Same as above. |
| `backend/.env` | Only your server | **Yes.** This is the only place real secrets belong. |

The golden rule: **if a key can charge money, delete data, or prove who you
are to a third-party service, it goes in `backend/.env` and nowhere else.**
A frontend `.env` should only ever hold things that are safe for a stranger
to read — an API base URL, a *publishable*/*public* key that's designed to
be exposed (PayMongo's public key, a Maps browser key restricted by domain).

None of the three `.env` files should ever be committed to git — the
provided `.gitignore` already excludes them. Only `.env.example` (with
blank/placeholder values) is meant to be committed.

## 2. First-time setup, step by step

1. **Backend first**, since both frontends need it running to do anything
   beyond browsing the demo data:
   ```bash
   cd backend
   composer install
   cp .env.example .env
   php artisan key:generate      # fills in APP_KEY — never type this by hand
   ```
2. Create a MySQL (or MariaDB) database and a **dedicated database user**
   for this app — not `root`, and not a user shared with other projects.
   Put those credentials in `backend/.env`'s `DB_*` variables.
3. Run the migrations and seed some starter data:
   ```bash
   php artisan migrate --seed
   ```
4. Start it: `php artisan serve` (defaults to `http://localhost:8000`).
5. **Each frontend**: `cp .env.example .env`, then `npm install && npm run
   dev`. The default `.env.example` values already point at
   `localhost:8000`, so local development works with no edits.
6. Log into the admin panel with the seeded admin account (see
   `database/seeders/DatabaseSeeder.php` for the exact email/password —
   **change this password immediately**, it's a placeholder).

## 3. Connecting the payment gateway (GCash + cards)

GCash and card payments should never be built by directly handling card
numbers or GCash credentials yourself — doing so pulls your whole system
into PCI-DSS scope. This project is wired to use **PayMongo** (a
BSP-licensed Philippine payment processor that supports GCash), but the same
pattern applies to any similar gateway (Xendit, etc.):

1. Create a PayMongo account at dashboard.paymongo.com and complete their
   KYC/business verification.
2. Dashboard → Developers → API Keys gives you a **public** key
   (`pk_live_...` / `pk_test_...`) and a **secret** key (`sk_live_...` /
   `sk_test_...`). Start with the test keys while you're developing.
3. Put them here, and only here:
   - `backend/.env` → `PAYMONGO_SECRET_KEY` (secret — server only)
   - `backend/.env` → `PAYMONGO_PUBLIC_KEY` (also fine to duplicate into the
     frontend's `.env` as `VITE_PAYMONGO_PUBLIC_KEY` — it's meant to be public)
   - Or enter the public/secret pair through **Admin → Settings → Security &
     API** once the backend is live — that screen stores the secret
     encrypted at rest (see `app/Models/IntegrationCredential.php`) and
     never displays it again after saving, only lets you rotate it.
4. Set up a webhook in the PayMongo dashboard pointing at your backend
   (e.g. `https://api.chickspops.com/api/webhooks/paymongo`) so payment
   confirmations reach your server even if the customer closes their
   browser mid-checkout. **This endpoint isn't built yet in this codebase
   — the models/config are ready for it, but you (or a developer) need to
   add the controller + verify `PAYMONGO_WEBHOOK_SECRET`'s signature before
   accepting a webhook as genuine.** Never process a payment based on the
   frontend alone telling you it succeeded.
5. Card/GCash tokenization should happen **client-side**, using PayMongo's
   own JS SDK in the browser — it hands you back a token/reference, and
   that's the only thing that should ever reach your backend (see
   `PaymentMethodController.php`'s `gatewayReference` field). Raw card
   numbers should never be typed into a form that submits to your own server.

## 4. Security checklist before going live

- [ ] `backend/.env`: set `APP_ENV=production` and `APP_DEBUG=false`. A
      debug error page in production can leak database credentials and
      source code to anyone who triggers an error.
- [ ] Regenerate `APP_KEY` for production — don't reuse the one from local
      development (`php artisan key:generate` on the production server).
- [ ] Serve everything over **HTTPS only**. Get a free certificate via
      Let's Encrypt if your host doesn't provide one automatically.
- [ ] `backend/config/cors.php` reads allowed origins from `FRONTEND_URLS`
      — set this to your real production domains only. Never set it to `*`
      once login/payment endpoints are live.
- [ ] Use a dedicated, least-privilege database user (see §2.2) — it should
      not have permission to drop tables or access other databases.
- [ ] Rate-limit sensitive endpoints. Laravel's `throttle` middleware is
      built in — e.g. add `->middleware('throttle:5,1')` to the login
      routes in `routes/api.php` to slow down brute-force attempts.
- [ ] Keep dependencies patched: `composer update` and `npm audit fix`
      periodically, especially for security advisories.
- [ ] Take regular, automated **database backups**, stored somewhere other
      than the same server (most managed DB hosts offer this out of the box).
- [ ] Set up basic uptime/error monitoring (even a free tier of something
      like UptimeRobot or Sentry) so you find out about problems before
      your customers do.
- [ ] Rotate the PayMongo keys (and any other credential) immediately if a
      developer with access to them ever leaves the project.
- [ ] Keep the admin panel (`frontend-admin`) on a **separate subdomain**
      from the customer storefront (e.g. `admin.chickspops.com` vs.
      `chickspops.com`) — this is already how the two projects are
      structured, and keeping them on separate deployments limits what an
      attacker who compromises one can reach.
- [ ] Enforce strong admin passwords and consider adding two-factor
      authentication for admin accounts before launch — Laravel Fortify is
      a common add-on for this.

## 5. Handling customer data responsibly (Philippines' Data Privacy Act)

This system stores personal data (names, addresses, order history) and is
built with a few Data Privacy Act (RA 10173) requirements in mind — but the
**law applies to your business, not to this code**, so a few things need a
human, not a framework:

- **Designate a Data Protection Officer (DPO)** — even a small business
  needs someone named as accountable for data handling. Fill in their name
  and contact in the Privacy Policy page before publishing.
- **Register with the National Privacy Commission** if you process
  sensitive personal data at scale, or process data of 1,000+ individuals —
  check current NPC thresholds at privacy.gov.ph, since these can change.
- **Data breach response**: the Act requires notifying the NPC and affected
  individuals within 72 hours of learning about a breach involving
  sensitive data or data likely to cause harm. Have a plan (even a simple
  one: who to call, what to say) before you need it.
- The account-deletion flow in this codebase **soft-deletes** the customer
  record (keeps it, marked deleted) rather than hard-deleting, specifically
  so order/transaction records survive for tax and accounting purposes —
  this matches what the Privacy Policy page tells customers. If your
  accountant needs a different retention period, adjust the policy text and
  a scheduled cleanup job to match.

## 6. Where secrets are and aren't stored in this codebase

- **Payment gateway keys**: `backend/.env` (server) or encrypted in the
  `integration_credentials` table via Settings → Security & API. Never in
  a frontend `.env`, never in the `settings` table (that one is plain JSON,
  by design, for non-secret preferences only).
- **Passwords**: hashed with bcrypt via Laravel's `password` => `hashed`
  cast — never stored or logged in plain text anywhere.
- **Payment methods**: only a masked display string and a gateway token
  reference are stored (see `payment_methods` table) — never a full card
  number, CVV, or GCash account number. Building it any other way would
  bring your whole system into PCI-DSS scope.
- **API tokens** (Sanctum): stored hashed in `personal_access_tokens`;
  the plain token is shown to the user exactly once, at login.

## 7. This document isn't legal or security advice

This guide reflects common, widely-recommended practices, but every
business's risk profile is different. For anything involving real payment
processing, real customer PII at scale, or regulatory compliance, get a
qualified security review and legal counsel involved before launch — the
same disclaimer that's on the Terms/Privacy/Data Usage pages applies here.
